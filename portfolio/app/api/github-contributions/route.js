import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const DAY_MS = 24 * 60 * 60 * 1000;
const LEVEL_COLORS = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'];

function fallbackUsername() {
  return (
    process.env.GITHUB_USERNAME ||
    process.env.NEXT_PUBLIC_GITHUB_USERNAME ||
    'itsaslanov'
  );
}

function normalizeUsername(username) {
  const value = (username || fallbackUsername()).trim();

  if (!/^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(value)) {
    return null;
  }

  return value;
}

function githubHeaders(accept = 'application/vnd.github+json') {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  const headers = {
    Accept: accept,
    'User-Agent': 'aziz-portfolio',
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

function normalizeYear(year, currentYear) {
  const value = Number(year);

  if (!Number.isInteger(value) || value < 2008 || value > currentYear) {
    return currentYear;
  }

  return value;
}

function toIsoDate(date) {
  return date.toISOString().slice(0, 10);
}

function levelFromCount(count, maxCount) {
  if (!count) return 0;
  if (maxCount <= 1) return 1;

  const ratio = count / maxCount;

  if (ratio >= 0.75) return 4;
  if (ratio >= 0.45) return 3;
  if (ratio >= 0.2) return 2;

  return 1;
}

function weekKey(date) {
  const start = new Date(date);
  start.setUTCDate(start.getUTCDate() - start.getUTCDay());
  return toIsoDate(start);
}

function normalizeWeeks(daysByDate, fromDate, toDate) {
  const displayStart = new Date(fromDate);
  displayStart.setUTCDate(displayStart.getUTCDate() - displayStart.getUTCDay());

  const displayEnd = new Date(toDate);
  displayEnd.setUTCDate(displayEnd.getUTCDate() + (6 - displayEnd.getUTCDay()));

  const maxCount = Math.max(
    0,
    ...Array.from(daysByDate.values()).map((day) => day.contributionCount)
  );
  const weeks = [];

  for (
    let cursor = new Date(displayStart);
    cursor <= displayEnd;
    cursor = new Date(cursor.getTime() + DAY_MS)
  ) {
    const date = toIsoDate(cursor);
    const firstDay = weekKey(cursor);
    const day = daysByDate.get(date);

    if (!weeks.length || weeks[weeks.length - 1].firstDay !== firstDay) {
      weeks.push({
        firstDay,
        days: Array.from({ length: 7 }, () => null),
      });
    }

    if (cursor >= fromDate && cursor <= toDate) {
      const count = day?.contributionCount || 0;
      const level = day?.level ?? levelFromCount(count, maxCount);

      weeks[weeks.length - 1].days[cursor.getUTCDay()] = {
        date,
        contributionCount: count,
        level,
        color: day?.color || LEVEL_COLORS[level],
      };
    }
  }

  return weeks;
}

function normalizeGraphqlCalendar(calendar, fromDate, toDate) {
  const daysByDate = new Map();
  const counts = [];

  for (const week of calendar.weeks || []) {
    for (const day of week.contributionDays || []) {
      const count = day.contributionCount || 0;

      counts.push(count);

      daysByDate.set(day.date, {
        contributionCount: count,
      });
    }
  }

  const maxCount = Math.max(0, ...counts);

  for (const [date, day] of daysByDate) {
    const level = levelFromCount(day.contributionCount, maxCount);

    daysByDate.set(date, {
      ...day,
      level,
      color: LEVEL_COLORS[level],
    });
  }

  return normalizeWeeks(daysByDate, fromDate, toDate);
}

async function fetchGraphqlContributions(
  username,
  fromDate,
  toDate,
  displayToDate = toDate
) {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;

  if (!token) {
    return null;
  }

  const query = `
    query ContributionCalendar($username: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $username) {
        login
        name
        url
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar {
            totalContributions
            weeks {
              firstDay
              contributionDays {
                date
                contributionCount
                color
              }
            }
          }
        }
      }
    }
  `;

  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'aziz-portfolio',
    },
    body: JSON.stringify({
      query,
      variables: {
        username,
        from: fromDate.toISOString(),
        to: toDate.toISOString(),
      },
    }),
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`GitHub GraphQL responded with ${response.status}`);
  }

  const payload = await response.json();
  const user = payload.data?.user;
  const calendar = user?.contributionsCollection?.contributionCalendar;

  if (!user || !calendar) {
    throw new Error('GitHub contribution calendar is unavailable.');
  }

  return {
    username: user.login,
    name: user.name || user.login,
    profileUrl: user.url,
    totalContributions: calendar.totalContributions || 0,
    weeks: normalizeGraphqlCalendar(calendar, fromDate, displayToDate),
    source: 'graphql',
  };
}

function extractAttribute(tag, attribute) {
  return tag.match(new RegExp(`${attribute}="([^"]*)"`))?.[1] || '';
}

function contributionCountFromText(text) {
  const count = text.match(/([\d,]+)\s+contribution/i)?.[1];

  return count ? Number(count.replace(/,/g, '')) || 0 : 0;
}

function stripTags(html) {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function decodeHtml(value = '') {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function absoluteGithubUrl(path) {
  if (!path) return `https://github.com`;
  if (path.startsWith('http')) return path;

  return `https://github.com${decodeHtml(path)}`;
}

async function fetchGithubAchievements(username) {
  const response = await fetch(`https://github.com/${encodeURIComponent(username)}`, {
    headers: githubHeaders('text/html'),
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`GitHub profile HTML responded with ${response.status}`);
  }

  const html = await response.text();
  const badgeRegex =
    /<a\b[^>]*href="([^"]*achievement=([^"&]+)[^"]*)"[^>]*>\s*<img\b[^>]*src="([^"]+)"[^>]*alt="Achievement:\s*([^"]+)"[^>]*class="achievement-badge-sidebar"[^>]*\/?>/g;
  const achievements = [];
  const seen = new Set();
  let match;

  while ((match = badgeRegex.exec(html))) {
    const slug = decodeHtml(match[2]);

    if (seen.has(slug)) continue;

    seen.add(slug);
    achievements.push({
      slug,
      name: decodeHtml(match[4]),
      imageUrl: decodeHtml(match[3]),
      url: absoluteGithubUrl(match[1]),
    });
  }

  return achievements;
}

async function fetchPublicCalendarContributions(
  username,
  fromDate,
  toDate,
  displayToDate = toDate
) {
  const response = await fetch(
    `https://github.com/users/${encodeURIComponent(
      username
    )}/contributions?from=${toIsoDate(fromDate)}&to=${toIsoDate(toDate)}`,
    {
      headers: {
        ...githubHeaders('text/html'),
        'User-Agent': 'aziz-portfolio',
      },
      cache: 'no-store',
    }
  );

  if (!response.ok) {
    throw new Error(`GitHub calendar responded with ${response.status}`);
  }

  const html = await response.text();
  const dayTags = html.match(/<td\b[^>]*ContributionCalendar-day[^>]*>/g) || [];
  const tooltipCounts = new Map();
  const tooltipRegex = /<tool-tip\b[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g;
  const daysByDate = new Map();
  let tooltipMatch;

  while ((tooltipMatch = tooltipRegex.exec(html))) {
    tooltipCounts.set(
      tooltipMatch[1],
      contributionCountFromText(stripTags(tooltipMatch[2]))
    );
  }

  for (const tag of dayTags) {
    const date = extractAttribute(tag, 'data-date');

    if (!date) continue;

    const id = extractAttribute(tag, 'id');
    const count =
      Number(extractAttribute(tag, 'data-count')) ||
      tooltipCounts.get(id) ||
      0;
    const level = Math.min(4, Math.max(0, Number(extractAttribute(tag, 'data-level')) || 0));

    daysByDate.set(date, {
      contributionCount: count,
      level,
      color: LEVEL_COLORS[level],
    });
  }

  if (daysByDate.size === 0) {
    throw new Error('GitHub public calendar is unavailable.');
  }

  const totalFromHeader = contributionCountFromText(
    stripTags(
      html.match(
        /<h2\b[^>]*id="js-contribution-activity-description"[^>]*>([\s\S]*?)<\/h2>/
      )?.[1] || ''
    )
  );
  const totalFromDays = Array.from(daysByDate.values()).reduce(
    (sum, day) => sum + day.contributionCount,
    0
  );

  return {
    username,
    name: username,
    profileUrl: `https://github.com/${username}`,
    totalContributions: totalFromHeader || totalFromDays,
    weeks: normalizeWeeks(daysByDate, fromDate, displayToDate),
    source: 'calendar',
  };
}

async function fetchGithubProfile(username) {
  const response = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}`,
    {
      headers: githubHeaders(),
      cache: 'no-store',
    }
  );

  if (!response.ok) {
    throw new Error(`GitHub profile responded with ${response.status}`);
  }

  const profile = await response.json();

  return {
    login: profile.login || username,
    name: profile.name || profile.login || username,
    profileUrl: profile.html_url || `https://github.com/${username}`,
    createdAt: profile.created_at || null,
  };
}

function buildYearList(profile, currentYear) {
  const createdAt = profile?.createdAt ? new Date(profile.createdAt) : null;
  const createdYear =
    createdAt && !Number.isNaN(createdAt.getTime())
      ? createdAt.getUTCFullYear()
      : Math.max(2021, currentYear - 5);
  const firstYear = Math.min(currentYear, Math.max(2008, createdYear));

  return Array.from(
    { length: currentYear - firstYear + 1 },
    (_, index) => currentYear - index
  );
}

function dateRangeForYear(year, now) {
  const currentYear = now.getUTCFullYear();
  const fromDate = new Date(Date.UTC(year, 0, 1));
  const displayToDate = new Date(Date.UTC(year, 11, 31, 23, 59, 59, 999));
  const toDate =
    year === currentYear
      ? new Date(now)
      : displayToDate;

  return { displayToDate, fromDate, toDate };
}

async function fetchEventsContributions(
  username,
  fromDate,
  toDate,
  profile,
  displayToDate = toDate
) {
  const headers = githubHeaders();
  const responses = await Promise.all(
    [1, 2, 3].map((page) =>
      fetch(
        `https://api.github.com/users/${encodeURIComponent(
          username
        )}/events/public?per_page=100&page=${page}`,
        {
          headers,
          cache: 'no-store',
        }
      )
    )
  );

  const failed = responses.find((response) => !response.ok);

  if (failed) {
    throw new Error(`GitHub Events responded with ${failed.status}`);
  }

  const pages = await Promise.all(responses.map((response) => response.json()));
  const daysByDate = new Map();

  for (const event of pages.flat()) {
    const eventDate = new Date(event.created_at);

    if (Number.isNaN(eventDate.getTime())) continue;
    if (eventDate < fromDate || eventDate > toDate) continue;

    const date = toIsoDate(eventDate);
    const current = daysByDate.get(date)?.contributionCount || 0;
    const amount =
      event.type === 'PushEvent'
        ? Math.max(1, event.payload?.commits?.length || 0)
        : 1;

    daysByDate.set(date, {
      contributionCount: current + amount,
    });
  }

  const weeks = normalizeWeeks(daysByDate, fromDate, displayToDate);
  const totalContributions = Array.from(daysByDate.values()).reduce(
    (sum, day) => sum + day.contributionCount,
    0
  );

  return {
    username,
    name: profile?.name || username,
    profileUrl: profile?.profileUrl || `https://github.com/${username}`,
    totalContributions,
    weeks,
    source: 'events',
  };
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const username = normalizeUsername(searchParams.get('username'));

  if (!username) {
    return NextResponse.json({ error: 'Invalid GitHub username.' }, { status: 400 });
  }

  const now = new Date();
  const currentYear = now.getUTCFullYear();
  const requestedYear = normalizeYear(searchParams.get('year'), currentYear);
  let profile = null;
  let achievements = [];

  try {
    [profile, achievements] = await Promise.all([
      fetchGithubProfile(username).catch(() => null),
      fetchGithubAchievements(username).catch(() => []),
    ]);
  } catch {
    profile = null;
  }

  const years = buildYearList(profile, currentYear);
  const year = years.includes(requestedYear) ? requestedYear : years[0];
  const { displayToDate, fromDate, toDate } = dateRangeForYear(year, now);
  const fallbackWeeks = normalizeWeeks(new Map(), fromDate, displayToDate);

  try {
    let lastError = null;
    const getProviderData = async (provider) => {
      try {
        return await provider();
      } catch (error) {
        lastError = error;
        return null;
      }
    };
    const data =
      (await getProviderData(() =>
        fetchGraphqlContributions(username, fromDate, toDate, displayToDate)
      )) ||
      (await getProviderData(() =>
        fetchPublicCalendarContributions(username, fromDate, toDate, displayToDate)
      )) ||
      (await getProviderData(() =>
        fetchEventsContributions(
          username,
          fromDate,
          toDate,
          profile,
          displayToDate
        )
      ));

    if (!data) {
      throw lastError || new Error('GitHub contributions are unavailable.');
    }

    return NextResponse.json({
      ...data,
      name: data.name || profile?.name || username,
      profileUrl: data.profileUrl || profile?.profileUrl || `https://github.com/${username}`,
      year,
      years,
      achievements,
      from: toIsoDate(fromDate),
      to: toIsoDate(toDate),
      displayTo: toIsoDate(displayToDate),
    });
  } catch (error) {
    return NextResponse.json(
      {
        username,
        name: profile?.name || username,
        profileUrl: profile?.profileUrl || `https://github.com/${username}`,
        totalContributions: 0,
        weeks: fallbackWeeks,
        year,
        years,
        achievements,
        from: toIsoDate(fromDate),
        to: toIsoDate(toDate),
        displayTo: toIsoDate(displayToDate),
        source: 'fallback',
        error: error.message,
      },
      { status: 200 }
    );
  }
}

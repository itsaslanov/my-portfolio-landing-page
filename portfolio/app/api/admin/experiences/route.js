import { NextResponse } from 'next/server';
import { requireAdmin, jsonError } from '@/app/utils/adminAuth';
import { fetchAdminExperiences } from '@/app/utils/portfolioSupabase';

export const dynamic = 'force-dynamic';

function cleanText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function cleanDate(value) {
  return cleanText(value) || null;
}

function cleanInteger(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function buildTranslationRows(experienceId, translations = {}) {
  return ['en', 'ko'].map((locale) => {
    const fallback = translations.en || {};
    const item = translations[locale] || fallback;

    return {
      experience_id: experienceId,
      locale,
      title: cleanText(item.title || fallback.title),
      description: cleanText(item.description || fallback.description),
    };
  });
}

export async function GET(request) {
  const auth = await requireAdmin(request);

  if (auth.error) {
    return auth.error;
  }

  try {
    const experiences = await fetchAdminExperiences(auth.supabase);
    return NextResponse.json({ experiences });
  } catch (error) {
    return jsonError(error.message, 500);
  }
}

export async function POST(request) {
  const auth = await requireAdmin(request);

  if (auth.error) {
    return auth.error;
  }

  const body = await request.json();
  const id = body.id || crypto.randomUUID();
  const translations = buildTranslationRows(id, body.translations);

  if (!translations[0].title) {
    return jsonError('English title is required.', 422);
  }

  if (!cleanText(body.company) || !cleanDate(body.periodStart)) {
    return jsonError('Company and start date are required.', 422);
  }

  const { error: experienceError } = await auth.supabase
    .from('experiences')
    .insert({
      id,
      company: cleanText(body.company),
      period_start: cleanDate(body.periodStart),
      period_end: cleanDate(body.periodEnd),
      sort_order: cleanInteger(body.sortOrder),
      is_published: Boolean(body.isPublished),
    });

  if (experienceError) {
    return jsonError(experienceError.message, 500);
  }

  const { error: translationError } = await auth.supabase
    .from('experience_translations')
    .upsert(translations, { onConflict: 'experience_id,locale' });

  if (translationError) {
    return jsonError(translationError.message, 500);
  }

  return NextResponse.json({ ok: true, id }, { status: 201 });
}

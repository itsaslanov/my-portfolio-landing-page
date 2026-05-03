import { NextResponse } from 'next/server';
import { requireAdmin, jsonError } from '@/app/utils/adminAuth';
import { fetchAdminWorks } from '@/app/utils/portfolioSupabase';
import { normalizeWorkCategory } from '@/app/utils/workCategories';

export const dynamic = 'force-dynamic';

function cleanText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function cleanInteger(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function buildTranslationRows(workId, translations = {}) {
  return ['en', 'ko'].map((locale) => {
    const fallback = translations.en || {};
    const item = translations[locale] || fallback;

    return {
      work_id: workId,
      locale,
      project_name: cleanText(item.projectName || fallback.projectName),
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
    const works = await fetchAdminWorks(auth.supabase);
    return NextResponse.json({ works });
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

  if (!translations[0].project_name) {
    return jsonError('English project name is required.', 422);
  }

  const { error: workError } = await auth.supabase.from('works').insert({
    id,
    work_category: normalizeWorkCategory(body.workCategory),
    used_tech: cleanText(body.usedTech),
    project_image: cleanText(body.projectImage),
    project_preview: cleanText(body.projectPreview),
    sort_order: cleanInteger(body.sortOrder),
    is_published: Boolean(body.isPublished),
  });

  if (workError) {
    return jsonError(workError.message, 500);
  }

  const { error: translationError } = await auth.supabase
    .from('work_translations')
    .upsert(translations, { onConflict: 'work_id,locale' });

  if (translationError) {
    return jsonError(translationError.message, 500);
  }

  return NextResponse.json({ ok: true, id }, { status: 201 });
}

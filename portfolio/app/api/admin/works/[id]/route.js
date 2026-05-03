import { NextResponse } from 'next/server';
import { requireAdmin, jsonError } from '@/app/utils/adminAuth';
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

export async function PATCH(request, { params }) {
  const auth = await requireAdmin(request);

  if (auth.error) {
    return auth.error;
  }

  const { id } = await params;
  const body = await request.json();
  const translations = buildTranslationRows(id, body.translations);

  if (!translations[0].project_name) {
    return jsonError('English project name is required.', 422);
  }

  const { error: workError } = await auth.supabase
    .from('works')
    .update({
      work_category: normalizeWorkCategory(body.workCategory),
      used_tech: cleanText(body.usedTech),
      project_image: cleanText(body.projectImage),
      project_preview: cleanText(body.projectPreview),
      sort_order: cleanInteger(body.sortOrder),
      is_published: Boolean(body.isPublished),
    })
    .eq('id', id);

  if (workError) {
    return jsonError(workError.message, 500);
  }

  const { error: translationError } = await auth.supabase
    .from('work_translations')
    .upsert(translations, { onConflict: 'work_id,locale' });

  if (translationError) {
    return jsonError(translationError.message, 500);
  }

  return NextResponse.json({ ok: true, id });
}

export async function DELETE(request, { params }) {
  const auth = await requireAdmin(request);

  if (auth.error) {
    return auth.error;
  }

  const { id } = await params;
  const { error } = await auth.supabase.from('works').delete().eq('id', id);

  if (error) {
    return jsonError(error.message, 500);
  }

  return NextResponse.json({ ok: true, id });
}

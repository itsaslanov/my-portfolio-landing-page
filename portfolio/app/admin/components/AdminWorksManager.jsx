'use client';

import { useEffect, useState } from 'react';
import {
  WORK_CATEGORY_OPTIONS,
  getWorkCategoryLabel,
  normalizeWorkCategory,
} from '@/app/utils/workCategories';
import { adminFetch } from './adminApi';
import {
  ClearIcon,
  EditIcon,
  PlusIcon,
  SaveIcon,
  TrashIcon,
} from './AdminActionIcons';
import AdminDataLoader from './AdminDataLoader';
import {
  adminAlert,
  adminButton,
  adminCheckbox,
  adminHint,
  adminIconButton,
  adminInput,
  adminLabel,
  adminPanel,
  adminPanelFooter,
  adminPanelHeader,
  adminRow,
  adminTextarea,
} from './adminStyles';

const emptyWork = {
  id: '',
  projectNameEn: '',
  descriptionEn: '',
  projectNameKo: '',
  descriptionKo: '',
  workCategory: 'development',
  usedTech: '',
  projectImage: '',
  projectPreview: '',
  sortOrder: 0,
  isPublished: true,
};

const ACCEPTED_IMAGE_TYPES = 'image/png,image/jpeg,image/webp,image/gif,image/avif';
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

function getImagePreviewSource(value) {
  if (!value) return '';

  if (
    value.startsWith('http://') ||
    value.startsWith('https://') ||
    value.startsWith('//') ||
    value.startsWith('data:') ||
    value.startsWith('blob:')
  ) {
    return value;
  }

  return value.startsWith('/') ? value : `/${value}`;
}

function workToForm(work) {
  return {
    id: work.id,
    projectNameEn: work.translations?.en?.projectName || '',
    descriptionEn: work.translations?.en?.description || '',
    projectNameKo: work.translations?.ko?.projectName || '',
    descriptionKo: work.translations?.ko?.description || '',
    workCategory: normalizeWorkCategory(work.workCategory),
    usedTech: work.usedTech || '',
    projectImage: work.projectImage || '',
    projectPreview: work.projectPreview || '',
    sortOrder: work.sortOrder || 0,
    isPublished: Boolean(work.isPublished),
  };
}

function FieldRow({ children, hint, label }) {
  return (
    <div className={adminRow}>
      <div>
        <p className={adminLabel}>{label}</p>
      </div>
      <div>
        {children}
        {hint && <p className={adminHint}>{hint}</p>}
      </div>
    </div>
  );
}

function formToPayload(form) {
  return {
    id: form.id || undefined,
    workCategory: normalizeWorkCategory(form.workCategory),
    usedTech: form.usedTech,
    projectImage: form.projectImage,
    projectPreview: form.projectPreview,
    sortOrder: Number(form.sortOrder),
    isPublished: form.isPublished,
    translations: {
      en: {
        projectName: form.projectNameEn,
        description: form.descriptionEn,
      },
      ko: {
        projectName: form.projectNameKo || form.projectNameEn,
        description: form.descriptionKo || form.descriptionEn,
      },
    },
  };
}

export default function AdminWorksManager() {
  const [works, setWorks] = useState([]);
  const [form, setForm] = useState(emptyWork);
  const [editingId, setEditingId] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const updateForm = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const loadWorks = async () => {
    setLoading(true);
    setError('');

    try {
      const payload = await adminFetch('/api/admin/works');
      setWorks(payload.works || []);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWorks();
  }, []);

  if (loading && works.length === 0) {
    return <AdminDataLoader label="Loading works..." />;
  }

  const resetForm = () => {
    setEditingId('');
    setForm(emptyWork);
  };

  const handleEdit = (work) => {
    setEditingId(work.id);
    setForm(workToForm(work));
    setMessage('');
    setError('');
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';

    if (!file) return;

    setMessage('');
    setError('');

    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file.');
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setError('Image must be 5 MB or smaller.');
      return;
    }

    setUploadingImage(true);

    try {
      const uploadForm = new FormData();
      uploadForm.append('file', file);

      const payload = await adminFetch('/api/admin/upload-image', {
        method: 'POST',
        body: uploadForm,
      });

      updateForm('projectImage', payload.url);
      setMessage('Image uploaded. Save the work to store it.');
    } catch (uploadError) {
      setError(uploadError.message);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');

    try {
      const path = editingId
        ? `/api/admin/works/${encodeURIComponent(editingId)}`
        : '/api/admin/works';
      const method = editingId ? 'PATCH' : 'POST';

      await adminFetch(path, {
        method,
        body: JSON.stringify(formToPayload(form)),
      });

      setMessage(editingId ? 'Work updated.' : 'Work created.');
      resetForm();
      await loadWorks();
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (work) => {
    const confirmed = window.confirm(`Delete "${work.translations?.en?.projectName || work.id}"?`);

    if (!confirmed) return;

    setError('');
    setMessage('');

    try {
      await adminFetch(`/api/admin/works/${encodeURIComponent(work.id)}`, {
        method: 'DELETE',
      });

      setMessage('Work deleted.');
      if (editingId === work.id) resetForm();
      await loadWorks();
    } catch (deleteError) {
      setError(deleteError.message);
    }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(330px,0.85fr)] lg:items-start lg:gap-6">
      <form
        onSubmit={handleSubmit}
        className={adminPanel}
      >
        <div className={adminPanelHeader}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-white">
                {editingId ? 'Edit work' : 'New work'}
              </h2>
              <p className="mt-1 text-sm font-semibold leading-6 text-neutral-500">
                Store English and Korean project content for the public portfolio.
              </p>
            </div>
            <span className="rounded-full border border-white/[0.10] bg-white/[0.045] px-3 py-1 text-xs font-bold text-neutral-400">
              {editingId ? 'Editing' : 'Creating'}
            </span>
          </div>
        </div>

        <FieldRow label="Project name">
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              className={adminInput}
              value={form.projectNameEn}
              onChange={(event) => updateForm('projectNameEn', event.target.value)}
              placeholder="English"
              required
            />
            <input
              className={adminInput}
              value={form.projectNameKo}
              onChange={(event) => updateForm('projectNameKo', event.target.value)}
              placeholder="Korean"
            />
          </div>
        </FieldRow>

        <FieldRow label="Description">
          <div className="grid gap-3 sm:grid-cols-2">
            <textarea
              className={adminTextarea}
              value={form.descriptionEn}
              onChange={(event) => updateForm('descriptionEn', event.target.value)}
              placeholder="English description"
            />
            <textarea
              className={adminTextarea}
              value={form.descriptionKo}
              onChange={(event) => updateForm('descriptionKo', event.target.value)}
              placeholder="Korean description"
            />
          </div>
        </FieldRow>

        <FieldRow
          label="Work type"
          hint="This controls where the post appears in the public Work section."
        >
          <div className="grid gap-2 sm:grid-cols-3">
            {WORK_CATEGORY_OPTIONS.map((option) => {
              const active = form.workCategory === option.value;

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => updateForm('workCategory', option.value)}
                  className={`min-h-[86px] rounded-md border px-3 py-3 text-left transition-colors duration-150 ${
                    active
                      ? 'border-[#5164ff]/60 bg-[#2F44CE]/[0.18] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.055),0_0_22px_rgba(47,68,206,0.16)]'
                      : 'border-white/[0.10] bg-black/25 text-neutral-400 hover:border-white/[0.18] hover:bg-white/[0.04] hover:text-neutral-200'
                  }`}
                  aria-pressed={active}
                >
                  <span className="block text-sm font-bold">
                    {option.labels.en}
                  </span>
                  <span className="mt-1 block text-xs font-semibold leading-5 text-neutral-500">
                    {option.descriptions.en}
                  </span>
                </button>
              );
            })}
          </div>
        </FieldRow>

        <FieldRow
          label="Tech stack"
          hint="Separate each technology with a comma and a space."
        >
          <input
            className={adminInput}
            value={form.usedTech}
            onChange={(event) => updateForm('usedTech', event.target.value)}
            placeholder="React, Next.js, Database"
          />
        </FieldRow>

        <FieldRow
          label="Image"
          hint="Upload an image to Database Storage, or keep using a public filename/URL."
        >
          <div className="grid gap-3">
            <input
              className={adminInput}
              value={form.projectImage}
              onChange={(event) => updateForm('projectImage', event.target.value)}
              placeholder="ui.png or https://"
            />

            <div className="flex flex-wrap items-center gap-2">
              <label
                className={`${adminButton.secondary} ${
                  uploadingImage ? 'pointer-events-none opacity-50' : ''
                }`}
              >
                {uploadingImage ? 'Uploading...' : 'Upload image'}
                <input
                  className="sr-only"
                  type="file"
                  accept={ACCEPTED_IMAGE_TYPES}
                  disabled={uploadingImage}
                  onChange={handleImageUpload}
                />
              </label>

              {form.projectImage && (
                <button
                  type="button"
                  disabled={uploadingImage}
                  onClick={() => updateForm('projectImage', '')}
                  className={adminButton.ghost}
                >
                  Remove image
                </button>
              )}
            </div>

            {form.projectImage && (
              <div className="overflow-hidden rounded-md border border-white/[0.10] bg-black/35 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.035)]">
                <img
                  className="aspect-[16/10] w-full rounded-[4px] object-cover"
                  src={getImagePreviewSource(form.projectImage)}
                  alt="Project preview"
                />
              </div>
            )}
          </div>
        </FieldRow>

        <FieldRow label="Preview URL">
          <input
            className={adminInput}
            value={form.projectPreview}
            onChange={(event) => updateForm('projectPreview', event.target.value)}
            placeholder="https://"
          />
        </FieldRow>

        <FieldRow label="Sort order">
          <input
            className={adminInput}
            type="number"
            value={form.sortOrder}
            onChange={(event) => updateForm('sortOrder', event.target.value)}
          />
        </FieldRow>

        <FieldRow
          label="Visibility"
          hint="Published projects appear on the public site."
        >
          <label className="flex items-start gap-3 text-sm font-semibold text-white">
            <input
              className={adminCheckbox}
              type="checkbox"
              checked={form.isPublished}
              onChange={(event) => updateForm('isPublished', event.target.checked)}
            />
            Published
          </label>
        </FieldRow>

        {(error || message) && (
          <div className="space-y-2 border-b border-white/[0.06] px-3.5 py-3.5 sm:px-5 sm:py-4">
            {error && <p className={adminAlert.error}>{error}</p>}
            {message && <p className={adminAlert.success}>{message}</p>}
          </div>
        )}

        <div className={adminPanelFooter}>
          <button
            type="button"
            onClick={resetForm}
            className={`${adminButton.secondary} mr-auto gap-2`}
          >
            <ClearIcon />
            <span>Clear all</span>
          </button>
          <button
            type="submit"
            disabled={saving || uploadingImage}
            className={`${adminButton.primary} gap-2`}
          >
            {editingId ? <SaveIcon /> : <PlusIcon />}
            <span>{saving ? 'Saving...' : editingId ? 'Save work' : 'Create work'}</span>
          </button>
        </div>
      </form>

      <section className={adminPanel}>
        <div className={adminPanelHeader}>
          <h2 className="text-lg font-bold text-white">Works</h2>
          <p className="mt-1 text-sm font-semibold text-neutral-500">
            Edit or remove existing portfolio projects.
          </p>
        </div>
        {loading ? (
          <p className="px-4 py-5 text-sm font-semibold text-neutral-400 sm:px-5">
            Loading works...
          </p>
        ) : works.length === 0 ? (
          <p className="px-4 py-5 text-sm font-semibold text-neutral-400 sm:px-5">
            No works have been created yet.
          </p>
        ) : (
          <div>
            {works.map((work) => (
              <article
                key={work.id}
                className="border-b border-white/[0.06] px-3.5 py-3.5 transition-colors duration-150 last:border-b-0 hover:bg-white/[0.026] sm:px-5 sm:py-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    {work.projectImage && (
                      <img
                        className="h-16 w-24 shrink-0 rounded-md border border-white/[0.10] bg-black/35 object-cover p-0.5"
                        src={getImagePreviewSource(work.projectImage)}
                        alt=""
                      />
                    )}
                    <div className="min-w-0">
                      <h3 className="font-bold text-white">
                        {work.translations?.en?.projectName || work.id}
                      </h3>
                      <p className="mt-1 text-sm text-neutral-400">
                        {work.usedTech || 'No tech stack'}
                      </p>
                      <p className="mt-1 text-xs text-neutral-500">
                        {getWorkCategoryLabel(work.workCategory)} /{' '}
                        {work.isPublished ? 'Published' : 'Draft'} / order{' '}
                        {work.sortOrder}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(work)}
                      className={adminIconButton.secondary}
                      aria-label="Edit work"
                      title="Edit work"
                    >
                      <EditIcon />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(work)}
                      className={adminIconButton.danger}
                      aria-label="Delete work"
                      title="Delete work"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

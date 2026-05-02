'use client';

import { useEffect, useState } from 'react';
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

const emptyExperience = {
  id: '',
  titleEn: '',
  descriptionEn: '',
  titleKo: '',
  descriptionKo: '',
  company: '',
  periodStart: '',
  periodEnd: '',
  sortOrder: 0,
  isPublished: true,
};

function experienceToForm(experience) {
  return {
    id: experience.id,
    titleEn: experience.translations?.en?.title || '',
    descriptionEn: experience.translations?.en?.description || '',
    titleKo: experience.translations?.ko?.title || '',
    descriptionKo: experience.translations?.ko?.description || '',
    company: experience.company || '',
    periodStart: experience.periodStart || '',
    periodEnd: experience.periodEnd || '',
    sortOrder: experience.sortOrder || 0,
    isPublished: Boolean(experience.isPublished),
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
    company: form.company,
    periodStart: form.periodStart,
    periodEnd: form.periodEnd || null,
    sortOrder: Number(form.sortOrder),
    isPublished: form.isPublished,
    translations: {
      en: {
        title: form.titleEn,
        description: form.descriptionEn,
      },
      ko: {
        title: form.titleKo || form.titleEn,
        description: form.descriptionKo || form.descriptionEn,
      },
    },
  };
}

export default function AdminExperiencesManager() {
  const [experiences, setExperiences] = useState([]);
  const [form, setForm] = useState(emptyExperience);
  const [editingId, setEditingId] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const updateForm = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const loadExperiences = async () => {
    setLoading(true);
    setError('');

    try {
      const payload = await adminFetch('/api/admin/experiences');
      setExperiences(payload.experiences || []);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExperiences();
  }, []);

  if (loading && experiences.length === 0) {
    return <AdminDataLoader label="Loading experiences..." />;
  }

  const resetForm = () => {
    setEditingId('');
    setForm(emptyExperience);
  };

  const handleEdit = (experience) => {
    setEditingId(experience.id);
    setForm(experienceToForm(experience));
    setMessage('');
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');

    try {
      const path = editingId
        ? `/api/admin/experiences/${encodeURIComponent(editingId)}`
        : '/api/admin/experiences';
      const method = editingId ? 'PATCH' : 'POST';

      await adminFetch(path, {
        method,
        body: JSON.stringify(formToPayload(form)),
      });

      setMessage(editingId ? 'Experience updated.' : 'Experience created.');
      resetForm();
      await loadExperiences();
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (experience) => {
    const confirmed = window.confirm(`Delete "${experience.translations?.en?.title || experience.id}"?`);

    if (!confirmed) return;

    setError('');
    setMessage('');

    try {
      await adminFetch(`/api/admin/experiences/${encodeURIComponent(experience.id)}`, {
        method: 'DELETE',
      });

      setMessage('Experience deleted.');
      if (editingId === experience.id) resetForm();
      await loadExperiences();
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
                {editingId ? 'Edit experience' : 'New experience'}
              </h2>
              <p className="mt-1 text-sm font-semibold leading-6 text-neutral-500">
                Manage timeline entries and localized descriptions.
              </p>
            </div>
            <span className="rounded-full border border-white/[0.10] bg-white/[0.045] px-3 py-1 text-xs font-bold text-neutral-400">
              {editingId ? 'Editing' : 'Creating'}
            </span>
          </div>
        </div>

        <FieldRow label="Title">
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              className={adminInput}
              value={form.titleEn}
              onChange={(event) => updateForm('titleEn', event.target.value)}
              placeholder="English"
              required
            />
            <input
              className={adminInput}
              value={form.titleKo}
              onChange={(event) => updateForm('titleKo', event.target.value)}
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

        <FieldRow label="Company">
          <input
            className={adminInput}
            value={form.company}
            onChange={(event) => updateForm('company', event.target.value)}
            placeholder="Company name"
            required
          />
        </FieldRow>

        <FieldRow
          label="Period"
          hint="Leave end date empty for current or ongoing roles."
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              className={adminInput}
              type="date"
              value={form.periodStart}
              onChange={(event) => updateForm('periodStart', event.target.value)}
              required
            />
            <input
              className={adminInput}
              type="date"
              value={form.periodEnd || ''}
              onChange={(event) => updateForm('periodEnd', event.target.value)}
            />
          </div>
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
          hint="Published experiences appear on the public site."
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
            disabled={saving}
            className={`${adminButton.primary} gap-2`}
          >
            {editingId ? <SaveIcon /> : <PlusIcon />}
            <span>
              {saving ? 'Saving...' : editingId ? 'Save experience' : 'Create experience'}
            </span>
          </button>
        </div>
      </form>

      <section className={adminPanel}>
        <div className={adminPanelHeader}>
          <h2 className="text-lg font-bold text-white">Experiences</h2>
          <p className="mt-1 text-sm font-semibold text-neutral-500">
            Edit or remove timeline entries.
          </p>
        </div>
        {loading ? (
          <p className="px-4 py-5 text-sm font-semibold text-neutral-400 sm:px-5">
            Loading experiences...
          </p>
        ) : experiences.length === 0 ? (
          <p className="px-4 py-5 text-sm font-semibold text-neutral-400 sm:px-5">
            No experiences have been created yet.
          </p>
        ) : (
          <div>
            {experiences.map((experience) => (
              <article
                key={experience.id}
                className="border-b border-white/[0.06] px-3.5 py-3.5 transition-colors duration-150 last:border-b-0 hover:bg-white/[0.026] sm:px-5 sm:py-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-white">
                      {experience.translations?.en?.title || experience.id}
                    </h3>
                    <p className="mt-1 text-sm text-neutral-400">
                      {experience.company}
                    </p>
                    <p className="mt-1 text-xs text-neutral-500">
                      {experience.periodStart} to {experience.periodEnd || 'present'} /{' '}
                      {experience.isPublished ? 'Published' : 'Draft'} / order{' '}
                      {experience.sortOrder}
                    </p>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(experience)}
                      className={adminIconButton.secondary}
                      aria-label="Edit experience"
                      title="Edit experience"
                    >
                      <EditIcon />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(experience)}
                      className={adminIconButton.danger}
                      aria-label="Delete experience"
                      title="Delete experience"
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

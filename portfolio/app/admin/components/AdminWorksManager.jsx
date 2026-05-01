'use client';

import { useEffect, useState } from 'react';
import { adminFetch } from './adminApi';
import {
  adminAlert,
  adminButton,
  adminCheckbox,
  adminHint,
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
  usedTech: '',
  projectImage: '',
  projectPreview: '',
  sortOrder: 0,
  isPublished: true,
};

function workToForm(work) {
  return {
    id: work.id,
    projectNameEn: work.translations?.en?.projectName || '',
    descriptionEn: work.translations?.en?.description || '',
    projectNameKo: work.translations?.ko?.projectName || '',
    descriptionKo: work.translations?.ko?.description || '',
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
    <div className="grid gap-6">
      <form
        onSubmit={handleSubmit}
        className={adminPanel}
      >
        <div className={adminPanelHeader}>
          <h2 className="text-base font-bold text-white">
            {editingId ? 'Edit work' : 'New work'}
          </h2>
          <p className="mt-1 text-sm leading-6 text-neutral-400">
            Store English and Korean project content for the public portfolio.
          </p>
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
          hint="Use a file in /public, such as ui.png, or paste a full image URL."
        >
          <input
            className={adminInput}
            value={form.projectImage}
            onChange={(event) => updateForm('projectImage', event.target.value)}
            placeholder="ui.png"
          />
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
          <div className="space-y-2 border-b border-white/[0.06] px-4 py-4 sm:px-5">
            {error && <p className={adminAlert.error}>{error}</p>}
            {message && <p className={adminAlert.success}>{message}</p>}
          </div>
        )}

        <div className={adminPanelFooter}>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className={adminButton.secondary}
            >
              Clear
            </button>
          )}
          <button
            type="submit"
            disabled={saving}
            className={adminButton.primary}
          >
            {saving ? 'Saving...' : editingId ? 'Save work' : 'Create work'}
          </button>
        </div>
      </form>

      <section className={adminPanel}>
        <div className={adminPanelHeader}>
          <h2 className="text-base font-bold text-white">Works</h2>
          <p className="mt-1 text-sm text-neutral-400">
            Edit or remove existing portfolio projects.
          </p>
        </div>
        {loading ? (
          <p className="px-5 py-5 text-sm text-neutral-400">Loading works...</p>
        ) : works.length === 0 ? (
          <p className="px-5 py-5 text-sm text-neutral-400">
            No works have been created yet.
          </p>
        ) : (
          <div>
            {works.map((work) => (
              <article
                key={work.id}
                className="border-b border-white/[0.06] px-4 py-4 transition last:border-b-0 hover:bg-white/[0.025] sm:px-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-white">
                      {work.translations?.en?.projectName || work.id}
                    </h3>
                    <p className="mt-1 text-sm text-neutral-400">
                      {work.usedTech || 'No tech stack'}
                    </p>
                    <p className="mt-1 text-xs text-neutral-500">
                      {work.isPublished ? 'Published' : 'Draft'} / order {work.sortOrder}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(work)}
                      className={adminButton.secondary}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(work)}
                      className={adminButton.danger}
                    >
                      Delete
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

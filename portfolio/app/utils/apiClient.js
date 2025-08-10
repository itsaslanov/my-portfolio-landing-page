import { API_BASE_URL } from '@/app/utils/api';

// -------------------
// GET user
// -------------------
export const fetchUser = async () => {
  const res = await fetch(`${API_BASE_URL}/api/user`);
  if(!res.ok) throw new Error("Failed to fetch user");

  return res.json();
}

// -------------------
// Fetch all work
// -------------------
export const fetchAllWork = async () => {
  const res = await fetch(`${API_BASE_URL}/api/work`);
  if(!res.ok) throw new Error("Failed to fetch work");

  return res.json();
}

// -------------------
// GET all experiences
// -------------------
export const fetchExperiences = async () => {
  const res = await fetch(`${API_BASE_URL}/api/experience`);
  if(!res.ok) throw new Error("Failed to fetch experiences");

  return res.json();
}

// -------------------------
// GET one experience by ID
// -------------------------
export const fetchExperienceById = async (id) => {
  const res = await fetch(`${API_BASE_URL}/api/experience/${id}`);
  if(!res.ok) throw new Error("Failed to fetch experience");

  return res.json();
}

// -------------------
// POST new experience
// -------------------
export const postExperience = async (experience) => {
  const res = await fetch(`${API_BASE_URL}/api/experience`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(experience),
  });

  if(!res.ok) throw new Error("Failed to post experience");

  return res.json(); // sends back the result
};

// ---------------------
// UPDATE new experience
// ---------------------
export const updateExperience = async (id, updateData) => {
  const res = await fetch(`${API_BASE_URL}/api/experience/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updateData)
  });

  if(!res.ok) throw new Error("Failed to update experience");

  return res.json();
}

// ------------------------
// DELETE experience by ID
// ------------------------
export const deleteExperience = async (id) => {
  const res = await fetch(`${API_BASE_URL}/api/experience/${id}`, {
    method: 'DELETE'
  });

  if(!res.ok) throw new Error("Failed to delete experience");

  return res.json();
}

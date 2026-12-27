const BASE_URL = 'https://adi-teacher-api.onrender.com';


export async function getAllSites(signal) {
  const res = await fetch(`${BASE_URL}/sites`, { signal });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}


export async function getSiteById(id, signal) {
  const res = await fetch(`${BASE_URL}/sites/${id}`, { signal });
  if (res.status === 404) {
    const err = new Error('NOT_FOUND');
    err.status = 404;
    throw err;
  }
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}
export const API_URL = 'http://localhost:4000';

export async function getFlats() {
  const response = await fetch(`${API_URL}/api/flats`);
  if (!response.ok) {
    throw new Error('Backend is not running. Start it with npm run dev in backend.');
  }
  return response.json();
}

export async function createFlat(form, images) {
  const formData = new FormData();

  Object.entries(form).forEach(([key, value]) => {
    formData.append(key, value);
  });

  images.forEach((image) => {
    formData.append('images', image);
  });

  const response = await fetch(`${API_URL}/api/flats`, {
    method: 'POST',
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Could not save flat');
  }

  return data;
}

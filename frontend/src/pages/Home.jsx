import { useEffect, useState } from 'react';
import { createFlat, getFlats } from '../api/flatApi';
import FlatFormModal, { initialFlatForm } from '../components/FlatFormModal';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ListingsSection from '../components/ListingsSection';

function Home() {
  const [flats, setFlats] = useState([]);
  const [form, setForm] = useState(initialFlatForm);
  const [images, setImages] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getFlats()
      .then(setFlats)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleImageChange = (event) => {
    setImages(Array.from(event.target.files).slice(0, 8));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');

    try {
      const newFlat = await createFlat(form, images);
      setFlats((current) => [newFlat, ...current]);
      setForm(initialFlatForm);
      setImages([]);
      setIsFormOpen(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <main>
      <Header onAddFlat={() => setIsFormOpen(true)} />
      <Hero flatCount={flats.length} onAddFlat={() => setIsFormOpen(true)} />

      {error && <div className="alert">{error}</div>}

      <ListingsSection flats={flats} loading={loading} />

      {isFormOpen && (
        <FlatFormModal
          form={form}
          images={images}
          saving={saving}
          onChange={handleChange}
          onClose={() => setIsFormOpen(false)}
          onImageChange={handleImageChange}
          onSubmit={handleSubmit}
        />
      )}
    </main>
  );
}

export default Home;

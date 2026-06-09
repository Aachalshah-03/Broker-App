import { useEffect, useMemo, useState } from 'react';

export const initialFlatForm = {
  title: '',
  location: '',
  price: '',
  configuration: '2 BHK',
  floor: '',
  facing: 'East',
  sqft: '',
  furnishing: 'Semi furnished',
  description: '',
  ownerName: '',
  phone: '',
};

function FlatFormModal({ form, images, saving, onChange, onClose, onImageChange, onSubmit }) {
  const previews = useMemo(() => images.map((file) => URL.createObjectURL(file)), [images]);

  useEffect(() => {
    return () => previews.forEach((url) => URL.revokeObjectURL(url));
  }, [previews]);

  return (
    <div className="modal-backdrop">
      <form className="flat-form" onSubmit={onSubmit}>
        <div className="form-header">
          <div>
            <p className="eyebrow">Owner form</p>
            <h2>Add your flat</h2>
          </div>
          <button className="icon-btn" onClick={onClose} type="button">
            x
          </button>
        </div>

        <div className="form-grid">
          <label>
            Flat title
            <input name="title" onChange={onChange} placeholder="2 BHK near Metro Station" required value={form.title} />
          </label>
          <label>
            Location
            <input name="location" onChange={onChange} placeholder="Whitefield, Bengaluru" required value={form.location} />
          </label>
          <label>
            Price
            <input min="0" name="price" onChange={onChange} placeholder="8500000" required type="number" value={form.price} />
          </label>
          <label>
            Sqft
            <input min="0" name="sqft" onChange={onChange} placeholder="1200" required type="number" value={form.sqft} />
          </label>
          <label>
            Configuration
            <select name="configuration" onChange={onChange} value={form.configuration}>
              <option>1 RK</option>
              <option>1 BHK</option>
              <option>2 BHK</option>
              <option>3 BHK</option>
              <option>4 BHK</option>
            </select>
          </label>
          <label>
            Floor
            <input name="floor" onChange={onChange} placeholder="5 of 12" value={form.floor} />
          </label>
          <label>
            Facing
            <select name="facing" onChange={onChange} value={form.facing}>
              <option>East</option>
              <option>West</option>
              <option>North</option>
              <option>South</option>
              <option>North-East</option>
              <option>South-West</option>
            </select>
          </label>
          <label>
            Furnishing
            <select name="furnishing" onChange={onChange} value={form.furnishing}>
              <option>Furnished</option>
              <option>Semi furnished</option>
              <option>Unfurnished</option>
            </select>
          </label>
          <label>
            Owner name
            <input name="ownerName" onChange={onChange} placeholder="Aachal Shah" value={form.ownerName} />
          </label>
          <label>
            Phone
            <input name="phone" onChange={onChange} placeholder="9876543210" value={form.phone} />
          </label>
          <label className="full">
            Description
            <textarea name="description" onChange={onChange} placeholder="Mention balcony, parking, society name, nearby places..." value={form.description} />
          </label>
          <label className="full upload-box">
            Multiple flat images
            <input accept="image/*" multiple onChange={onImageChange} type="file" />
          </label>
        </div>

        {previews.length > 0 && (
          <div className="preview-row">
            {previews.map((preview) => (
              <img alt="Selected flat preview" key={preview} src={preview} />
            ))}
          </div>
        )}

        <button className="primary-btn submit-btn" disabled={saving} type="submit">
          {saving ? 'Saving...' : 'Submit Flat'}
        </button>
      </form>
    </div>
  );
}

export default FlatFormModal;

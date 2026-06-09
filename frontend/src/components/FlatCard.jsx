import ImageSlider from './ImageSlider';

function FlatCard({ flat }) {
  return (
    <article className="flat-card">
      <ImageSlider images={flat.images} title={flat.title} />
      <div className="flat-body">
        <div className="flat-topline">
          <span>{flat.configuration}</span>
          <span>{flat.furnishing}</span>
        </div>
        <h3>{flat.title}</h3>
        <p className="location">{flat.location}</p>
        <div className="price-row">
          <strong>Rs {Number(flat.price).toLocaleString('en-IN')}</strong>
          <span>{flat.sqft} sqft</span>
        </div>
        <div className="facts">
          <span>Floor: {flat.floor || 'NA'}</span>
          <span>Facing: {flat.facing || 'NA'}</span>
        </div>
        {flat.description && <p className="description">{flat.description}</p>}
        <div className="owner-row">
          <span>{flat.ownerName || 'Owner'}</span>
          <a href={`tel:${flat.phone}`}>{flat.phone || 'Contact'}</a>
        </div>
      </div>
    </article>
  );
}

export default FlatCard;

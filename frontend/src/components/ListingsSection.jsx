import FlatCard from './FlatCard';

function ListingsSection({ flats, loading }) {
  return (
    <section className="listings">
      <div className="section-heading">
        <p className="eyebrow">Available flats</p>
        <h2>Fresh properties</h2>
      </div>

      {loading ? (
        <p className="status">Loading flats...</p>
      ) : flats.length ? (
        <div className="grid">
          {flats.map((flat) => (
            <FlatCard flat={flat} key={flat.id} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No flats added yet</h3>
          <p>Click Add Your Flat and submit your first property listing.</p>
        </div>
      )}
    </section>
  );
}

export default ListingsSection;

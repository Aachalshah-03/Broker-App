function Hero({ flatCount, onAddFlat }) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Broker-free flat selling</p>
        <h1>List your flat with photos, pricing and complete details.</h1>
        <p>
          Create a property listing with multiple images, configuration, floor, facing, square feet and furnishing status.
        </p>
        <button className="primary-btn" onClick={onAddFlat} type="button">
          Add Your Flat
        </button>
      </div>
      <div className="hero-panel">
        <span>Live Listings</span>
        <strong>{flatCount}</strong>
        <p>New flats appear on the homepage instantly after you submit the form.</p>
      </div>
    </section>
  );
}

export default Hero;

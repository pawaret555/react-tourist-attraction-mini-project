
function TripCard({ trip, onTagClick }) {
    const copyUrl = async () => {
      try {
        await navigator.clipboard.writeText(trip.url);
        alert("คัดลอกลิงก์เรียบร้อย!");
      } catch (error) {
        console.error("Copy failed:", error);
      }
    };
  
    return (
      <article className="trip-card">
        <div className="trip-images">
          <img
            className="main-image"
            src={trip.photos[0]}
            alt={trip.title}
          />
  
          <div className="small-images">
            {trip.photos.slice(1, 4).map((photo, index) => (
              <img
                key={index}
                src={photo}
                alt={`${trip.title} ${index + 2}`}
              />
            ))}
          </div>
        </div>
  
        <div className="trip-content">
          <h2>
            <a href={trip.url} target="_blank" rel="noopener noreferrer">
              {trip.title}
            </a>
          </h2>
  
          <p>
            {trip.description.length > 1000
              ? `${trip.description.slice(0, 1000)}...`
              : trip.description}
          </p>
  
          <div className="trip-tags">
  {trip.tags.map((tag) => (
    <button
      key={tag}
      className="trip-tag"
      onClick={() => onTagClick(tag)}
    >
      {tag}
    </button>
  ))}
</div>
  
          <div className="trip-actions">
            <button onClick={copyUrl} className="copy-button">
              Copy Link
            </button>
  
            <a
              href={trip.url}
              target="_blank"
              rel="noopener noreferrer"
              className="read-button"
            >
              อ่านต่อ →
            </a>
          </div>
        </div>
      </article>
    );
  }
  
  export default TripCard;
  
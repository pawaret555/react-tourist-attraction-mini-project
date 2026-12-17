
import { useState, useEffect } from "react";
import TripCard from "./components/TripCard";
import "./App.css";
import axios from "axios";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [trips, setTrips] = useState([]);

  async function getTrips() {
    const response = await axios.get(
      `http://localhost:4001/trips?keywords=${encodeURIComponent(searchTerm)}`
    );
  
    setTrips(response.data.data);
  }

  useEffect(() => {
    getTrips();
  },[searchTerm]);
    
  function handleTagClick(tag) {
    setSearchTerm((prev) => {
      const keywords = prev.trim().split(/\s+/).filter(Boolean);
  
      if (keywords.includes(tag)) {
        return prev;
      }
  
      return [...keywords, tag].join(" ");
    });
  }

  return (
    <main className="container">
      <h1>Tourist Attraction Search</h1>

      <input
        type="text"
        placeholder="ค้นหาสถานที่ท่องเที่ยว..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      <section className="trip-list">
        {trips.map((trip) => (
          <TripCard
          key={trip.eid}
          trip={trip}
          onTagClick={handleTagClick}
        />
        ))}

        {trips.length === 0 && (
          <p>ไม่พบสถานที่ท่องเที่ยว</p>
        )}
      </section>
    </main>
  );
}


export default App;

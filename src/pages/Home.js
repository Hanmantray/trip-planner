import { useState, useEffect } from "react";
import TripForm from "../components/TripForm";
import TripList from "../components/TripList";

function Home() {
  const [trips, setTrips] = useState([]);
  const [editingTrip, setEditingTrip] = useState(null);
  const [search, setSearch] = useState("");

  const fetchTrips = async () => {
    const res = await fetch("http://localhost:8080/api/trips", {
      credentials: "include"
    });

    const data = await res.json();
    setTrips(data);
  };

  useEffect(() => {
    fetchTrips();
  }, []);

  const saveTrip = async (trip) => {
    if (trip.id) {
      const res = await fetch(`http://localhost:8080/api/trips/${trip.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(trip)
      });

      const updated = await res.json();
      setTrips(trips.map(t => (t.id === updated.id ? updated : t)));
      setEditingTrip(null);
    } else {
      const res = await fetch("http://localhost:8080/api/trips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(trip)
      });

      const newTrip = await res.json();
      setTrips([...trips, newTrip]);
    }
  };

  const deleteTrip = async (id) => {
    await fetch(`http://localhost:8080/api/trips/${id}`, {
      method: "DELETE",
      credentials: "include"
    });

    setTrips(trips.filter(t => t.id !== id));
  };

  const filteredTrips = trips.filter(trip =>
    trip.destination.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Trip Planner Dashboard ✈️</h1>

        <input
          style={styles.search}
          placeholder="Search destination..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <TripForm saveTrip={saveTrip} editingTrip={editingTrip} />

        <TripList
          trips={filteredTrips}
          deleteTrip={deleteTrip}
          setEditingTrip={setEditingTrip}
        />
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to right, #667eea, #764ba2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "12px",
    width: "600px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
  },
  title: {
    textAlign: "center",
    marginBottom: "20px"
  },
  search: {
    width: "100%",
    padding: "10px",
    marginBottom: "20px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  }
};

export default Home;
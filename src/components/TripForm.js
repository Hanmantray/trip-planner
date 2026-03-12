import { useState, useEffect } from "react";

function TripForm({ saveTrip, editingTrip }) {
  const [trip, setTrip] = useState({
    destination: "",
    budget: "",
    startDate: "",
    endDate: ""
  });

  useEffect(() => {
    if (editingTrip) {
      setTrip(editingTrip);
    }
  }, [editingTrip]);

  const handleChange = (e) => {
    setTrip({ ...trip, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveTrip(trip);
    setTrip({
      destination: "",
      budget: "",
      startDate: "",
      endDate: ""
    });
  };

  return (
    <div style={styles.formContainer}>
      <h2 style={{ marginBottom: "15px" }}>
        {trip.id ? "Edit Trip" : "Add New Trip"}
      </h2>

      <input
        style={styles.input}
        name="destination"
        value={trip.destination}
        onChange={handleChange}
        placeholder="Destination"
      />

      <input
        style={styles.input}
        name="budget"
        value={trip.budget}
        onChange={handleChange}
        placeholder="Budget"
      />

      <input
        style={styles.input}
        type="date"
        name="startDate"
        value={trip.startDate}
        onChange={handleChange}
      />

      <input
        style={styles.input}
        type="date"
        name="endDate"
        value={trip.endDate}
        onChange={handleChange}
      />

      <button
        style={styles.button}
        onClick={handleSubmit}
        onMouseOver={(e) => {
          e.target.style.transform = "scale(1.05)";
          e.target.style.backgroundColor = "#0056b3";
        }}
        onMouseOut={(e) => {
          e.target.style.transform = "scale(1)";
          e.target.style.backgroundColor = "#007bff";
        }}
      >
        {trip.id ? "Update Trip" : "Add Trip"}
      </button>
    </div>
  );
}

const styles = {
  formContainer: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    marginBottom: "20px"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },
  button: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "all 0.3s ease"
  }
};

export default TripForm;
function TripList({ trips, deleteTrip, setEditingTrip }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Your Trips</h3>

      {trips.length === 0 && <p>No trips added yet.</p>}

      {trips.map((trip) => (
        <div key={trip.id} style={styles.card}>
          <p><strong>Destination:</strong> {trip.destination}</p>
          <p><strong>Budget:</strong> ₹{trip.budget}</p>
          <p><strong>Start:</strong> {trip.startDate}</p>
          <p><strong>End:</strong> {trip.endDate}</p>

          <div style={{ marginTop: "10px" }}>
            <button
              style={styles.editBtn}
              onClick={() => setEditingTrip(trip)}
            >
              Edit
            </button>

            <button
              style={styles.deleteBtn}
              onClick={() => deleteTrip(trip.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "white",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "10px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)"
  },
  editBtn: {
    backgroundColor: "#ffc107",
    color: "black",
    padding: "6px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginRight: "10px"
  },
  deleteBtn: {
    backgroundColor: "#dc3545",
    color: "white",
    padding: "6px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default TripList;
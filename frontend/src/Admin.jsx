function Admin({ appointments }) {
  return (
    <div>
      <h2>🧑‍⚕️ Admin Dashboard</h2>

      {appointments.map((a, i) => (
        <div key={i} className="appointment-card">
          <b>{a.patient_name}</b>
          <p>{a.doctor_name}</p>
          <p>{a.time_slot}</p>
          <span className="token">#{a.token_number}</span>
        </div>
      ))}
    </div>
  );
}

export default Admin;
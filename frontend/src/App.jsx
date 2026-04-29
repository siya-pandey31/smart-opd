import { useState, useEffect } from "react";
import Login from "./Login";
import Chatbot from "./Chatbot";

function App() {
  const [user, setUser] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({
    patient_name: "",
    doctor_name: "",
    time_slot: ""
  });

  const doctors = ["Dr Sharma", "Dr Mehta", "Dr Singh"];
  const slots = ["10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM"];

  // 🔄 Fetch appointments
  const fetchAppointments = async () => {
    try {
      const res = await fetch("http://98.88.28.14:5000/appointments");
      const data = await res.json();
      setAppointments(data.reverse());
    } catch (err) {
      console.error("Error fetching:", err);
    }
  };

  useEffect(() => {
    fetchAppointments();

    const interval = setInterval(() => {
      fetchAppointments();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // 📝 Book appointment
  const handleSubmit = async () => {
    console.log("Booking clicked");

    if (!form.patient_name || !form.doctor_name || !form.time_slot) {
      alert("Fill all fields");
      return;
    }

    try {
      const res = await fetch("http://98.88.28.14:5000/book",{
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      console.log("Booked:", data);

      setForm({
        patient_name: "",
        doctor_name: "",
        time_slot: ""
      });

      fetchAppointments();
    } catch (err) {
      console.error("Error booking:", err);
    }
  };

  // 🔐 Login screen
  if (!user) return <Login setUser={setUser} />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-blue-600 to-blue-900 text-white">

      {/* HEADER */}
      <div className="flex justify-between items-center p-6">
        <h1 className="text-2xl font-semibold">🏥 Smart OPD</h1>

        <button
          onClick={() => setUser(null)}
          className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      <div className="px-6">

        {/* 📊 STATS */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-xl">
            <p className="text-gray-200">Appointments</p>
            <h2 className="text-3xl font-bold">
              {appointments.length}
            </h2>
          </div>

          <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-xl">
            <p className="text-gray-200">Doctors</p>
            <h2 className="text-3xl font-bold">
              {doctors.length}
            </h2>
          </div>

          <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-xl">
            <p className="text-gray-200">Current Token</p>
            <h2 className="text-3xl font-bold text-green-300">
              {appointments[0]?.token_number || 0}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">

          {/* 📝 BOOKING PANEL */}
          {user.role !== "admin" && (
            <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-xl">
              <h3 className="text-lg mb-4">Book Appointment</h3>

              <input
                placeholder="Patient Name"
                value={form.patient_name}
                className="w-full mb-4 p-2 bg-white/20 rounded-lg placeholder-white/70 outline-none"
                onChange={(e) =>
                  setForm({ ...form, patient_name: e.target.value })
                }
              />

              <select
                value={form.doctor_name}
                className="w-full mb-4 p-2 bg-white/20 rounded-lg"
                onChange={(e) =>
                  setForm({ ...form, doctor_name: e.target.value })
                }
              >
                <option className="text-black" value="">
                  Select Doctor
                </option>
                {doctors.map((d, i) => (
                  <option key={i} className="text-black">
                    {d}
                  </option>
                ))}
              </select>

              <select
                value={form.time_slot}
                className="w-full mb-4 p-2 bg-white/20 rounded-lg"
                onChange={(e) =>
                  setForm({ ...form, time_slot: e.target.value })
                }
              >
                <option className="text-black" value="">
                  Select Slot
                </option>
                {slots.map((s, i) => (
                  <option key={i} className="text-black">
                    {s}
                  </option>
                ))}
              </select>

              <button
                onClick={handleSubmit}
                className="w-full bg-blue-700 py-2 rounded-lg hover:bg-blue-800 transition"
              >
                Book Appointment
              </button>
            </div>
          )}

          {/* 📋 LIVE QUEUE */}
          <div className="col-span-2 bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-xl">
            <h3 className="text-lg mb-4">Live Queue</h3>

            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-300 border-b border-white/20">
                  <th className="py-2">Patient</th>
                  <th>Doctor</th>
                  <th>Time</th>
                  <th>Token</th>
                </tr>
              </thead>

              <tbody>
                {appointments.map((a, i) => (
                  <tr key={i} className="border-b border-white/10">
                    <td className="py-2">{a.patient_name}</td>
                    <td>{a.doctor_name}</td>
                    <td>{a.time_slot}</td>
                    <td className="text-green-300 font-bold">
                      #{a.token_number}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>

      {/* 💬 CHATBOT */}
      <Chatbot />
    </div>
  );
}

export default App;
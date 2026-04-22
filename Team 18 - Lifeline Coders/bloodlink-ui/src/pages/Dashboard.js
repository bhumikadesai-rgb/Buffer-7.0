import BloodMap from "../components/BloodMap";
import { useState, useEffect } from "react";

function Dashboard() {
  const [requests, setRequests] = useState([]);
  const [donors, setDonors] = useState([]); // ✅ FIXED (array)
  const [visibleContacts, setVisibleContacts] = useState({});
  const [search, setSearch] = useState("");
  const [filterGroup, setFilterGroup] = useState("");
  const [stats, setStats] = useState({
    donors: 0,
    hospitals: 0,
    livesSaved: 0,
    requests: 0,
  });
  const handleShowContact = (id) => {
  setVisibleContacts((prev) => ({
    ...prev,
    [id]: true,
  }));
};

  useEffect(() => {
    // donors fetch
    fetch("http://localhost:8080/donors")
      .then((res) => res.json())
      .then((data) => setDonors(data))
      .catch((err) => console.error(err));

    // stats fetch
    fetch("http://localhost:8080/stats")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.error(err));

    // requests fetch
    fetch("http://localhost:8080/requests")
      .then((res) => res.json())
      .then((data) => setRequests(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold text-red-600 mb-8">
        BloodLink Dashboard ❤️
      </h1>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Total Donors</h2>
          <p className="text-3xl text-red-600">{stats.donors}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Blood Requests</h2>
          <p className="text-3xl text-red-600">{stats.requests}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Nearby Hospitals</h2>
          <p className="text-3xl text-red-600">{stats.hospitals}</p>
        </div>
      </div>

      {/* Requests */}
      <div className="bg-white rounded-xl shadow mt-10 p-6">
        <h2 className="text-2xl font-bold mb-4">Recent Blood Requests</h2>

        {requests.length === 0 ? (
          <p>No requests yet</p>
        ) : (
          requests.map((r, index) => (
            <div key={index} className="border p-3 rounded mb-2">
              🩸 {r.bloodGroup} needed in {r.location} <br />
              👤 {r.name} | 📞 {r.contact}
            </div>
          ))
        )}
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col md:flex-row gap-4 mt-10">
        <input
          type="text"
          placeholder="🔍 Search by name or city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-3 border rounded-lg w-full md:w-1/2"
        />

        <select
          value={filterGroup}
          onChange={(e) => setFilterGroup(e.target.value)}
          className="p-3 border rounded-lg"
        >
          <option value="">All Blood Groups</option>
          <option>A+</option>
          <option>A-</option>
          <option>B+</option>
          <option>B-</option>
          <option>O+</option>
          <option>O-</option>
          <option>AB+</option>
          <option>AB-</option>
        </select>
      </div>

      {/* Donors */}
      <div className="p-6 mt-6 bg-white rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-6 text-red-600">
          Available Donors 🩸
        </h2>

        {donors.length === 0 ? (
          <p>No donors available</p>
        ) : (
          donors
            .filter(
              (d) =>
                (filterGroup === "" || d.bloodGroup === filterGroup) &&
                (
                  (d.name || "").toLowerCase().includes(search.toLowerCase()) ||
                  (d.location || "").toLowerCase().includes(search.toLowerCase())
                )
                
            )
            .map((d, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-xl p-4 mb-3 flex justify-between items-center"
              >
                <div>
                  <h3 className="text-lg font-bold text-red-600">
                    {d.name}
                  </h3>
                  <p>📍 {d.location}</p>
                  <p>🩸 {d.bloodGroup}</p>
                </div>

                <div className="flex gap-2">
                {visibleContacts[d.id] ? (
                  <>
                    <a
                      href={`tel:${d.phone}`}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      📞 Call
                    </a>

                    <a
                      href={`https://wa.me/91${d.phone}`}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-green-500 text-white px-3 py-1 rounded"
                    >
                      💬 WhatsApp
                    </a>
                  </>
                ) : (
                  <button
                    onClick={() => handleShowContact(d.id)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    Request Contact
                  </button>
                )}
              </div>
              </div>
            ))
        )}
      </div>

      {/* Map */}
      <div className="mt-10 bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-bold mb-4">
          Live Blood Availability Map 🗺
        </h2>

        <BloodMap />
      </div>
    </div>
  );
}

export default Dashboard;
import { useState, useEffect } from "react";


function BloodBanks() {
  const [banks, setBanks] = useState([]);
  useEffect(() => {
  fetch("http://localhost:8080/bloodbanks")
    .then((res) => res.json())
    .then((data) => setBanks(data))
    .catch((err) => console.error(err));
}, []);
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-gray-100 p-8">

      {/* HEADING */}
      <h1 className="text-4xl font-bold text-red-600 mb-8">
        🏥 Blood Banks Near You
      </h1>

      {/* CARDS */}
      <div className="grid md:grid-cols-3 gap-6">

        <div className="grid md:grid-cols-3 gap-6">
        {banks.length === 0 ? (
          <p>No blood banks available</p>
        ) : (
          banks.map((b, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition duration-300"
            >
              <h2 className="text-xl font-bold text-red-600">{b.name}</h2>
              <p className="text-gray-600 mt-2">📍 {b.city}</p>
              <p className="text-gray-500 text-sm">📞 {b.phone}</p>
            </div>
          ))
        )}
      </div>

      </div>

    </div>
  );
}

export default BloodBanks;
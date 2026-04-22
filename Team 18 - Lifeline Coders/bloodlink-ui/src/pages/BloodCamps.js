import { useEffect, useState } from "react";

function BloodCamps() {

  const [camps, setCamps] = useState([]);
  const [selectedCamp, setSelectedCamp] = useState(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState(""); 

  useEffect(() => {
    fetch("http://localhost:8080/bloodcamps")
      .then(res => res.json())
      .then(data => setCamps(data));
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen p-10">

      <h1 className="text-4xl font-bold text-red-600 text-center mb-10">
        🩸 Blood Donation Camps
      </h1>

      {/* CAMP CARDS */}
      <div className="grid md:grid-cols-3 gap-8">

        {camps.map((camp, index) => (
          <div
            key={index}
            onClick={() => setSelectedCamp(camp)}
            className="bg-white p-6 rounded-xl shadow-lg cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition duration-300"
          >
            <h2 className="text-xl font-bold text-red-600">
              {camp.name}
            </h2>

            <p className="text-gray-600 mt-2">
              📍 {camp.location}
            </p>

            <p className="text-gray-600">
              📅 {camp.date}
            </p>
          </div>
        ))}

      </div>

      {/* ✅ POPUP MODAL */}
     {selectedCamp && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">

    <div className="bg-white rounded-xl p-8 w-[400px] shadow-xl">

      <h2 className="text-2xl font-bold text-red-600 mb-4">
        {selectedCamp.name}
      </h2>

      <p>📍 {selectedCamp.location}</p>
      <p>📅 {selectedCamp.date}</p>
      <p>⏰ {selectedCamp.time}</p>

      {/* ✅ REGISTRATION FORM */}
      <div className="mt-4 space-y-3">

        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-2 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Phone Number"
          className="w-full border p-2 rounded"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

      </div>

      {/* REGISTER BUTTON */}
      <button
        className="mt-6 w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
        onClick={() => {

          if (!name || !phone) {
            alert("Please fill all fields");
            return;
          }

          fetch("http://localhost:8080/registerCamp", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              name: name,
              phone: phone,
              campName: selectedCamp.name,
              location: selectedCamp.location,
              date: selectedCamp.date
            }),
          })
            .then(res => res.json())
            .then(data => {
              alert(data.message);
              setSelectedCamp(null);
              setName("");
              setPhone("");
            });

        }}
      >
        Register
      </button>

      {/* CLOSE */}
      <button
        className="mt-3 w-full border py-2 rounded-lg"
        onClick={() => setSelectedCamp(null)}
      >
        Close
      </button>

    </div>
  </div>
)}
    </div>
  );
}

export default BloodCamps;
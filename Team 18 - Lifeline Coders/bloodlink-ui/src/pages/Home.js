import { Link } from "react-router-dom";

import { useState, useEffect } from "react";
function Home() {
  const [requests, setRequests] = useState([]);
  const [stats, setStats] = useState({
    donors: 0,
    hospitals: 0,
    livesSaved: 0
  });

  useEffect(() => {
    fetch("http://localhost:8080/stats")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.error(err));

     fetch("http://localhost:8080/requests")
    .then((res) => res.json())
    .then((data) => setRequests(data))
    .catch((err) => console.error(err));
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* EMERGENCY ALERT */}
      {requests.length > 0 && (
        <div className="bg-gradient-to-r from-red-600 to-red-500 text-white text-center py-3 font-semibold shadow-md transition-all duration-300">
          🚨 {requests.length} Emergency Blood Request(s) Active Near You
        </div>
      )}

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 items-center gap-10">

        {/* LEFT SIDE */}
        <div>
          <h1 className="text-5xl font-bold text-gray-800 leading-tight">
            Donate Blood. <br />
            <span className="text-red-600">Save Lives.</span>
          </h1>

          {/* ✅ TAGLINE ADDED */}
          <p className="mt-4 text-red-500 font-semibold">
            💡 Connecting donors with patients in real-time
          </p>

          <p className="mt-4 text-gray-600 text-lg">
            BloodLink connects donors, hospitals, and patients instantly.
            Find blood availability near you and help save lives in real time.
          </p>

          {/* BUTTONS */}
          <div className="mt-8 flex gap-4">
            <Link to="/register">
              <button className="bg-red-600 text-white px-6 py-3 rounded-xl shadow hover:bg-red-700 hover:scale-105 transition duration-300">
                Become Donor ❤️
              </button>
            </Link>

            <Link to="/request">
              <button className="border border-red-600 text-red-600 px-6 py-3 rounded-xl hover:bg-red-50 hover:scale-105 transition duration-300">
                Request Blood
              </button>
            </Link>
            
          </div>
        </div>

        {/* RIGHT SIDE (OPTIONAL SPACE - YOU CAN ADD IMAGE LATER) */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-red-100">
  
        <h2 className="text-2xl font-bold text-red-600 mb-4">
          ❤️ Why Donate Blood?
        </h2>

        <ul className="text-gray-600 space-y-3">
          <li>✔ One donation can save up to 3 lives</li>
          <li>✔ Helps patients in emergency situations</li>
          <li>✔ Supports hospitals and blood banks</li>
          <li>✔ Safe and quick process</li>
        </ul>

        <div className="mt-6 text-sm text-gray-500">
          Be a hero. Donate blood today.
        </div>

      </div>

      </section>

      {/* ✅ STATS SECTION (MOVED OUTSIDE HERO FOR CLEAN UI) */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">

          <div className="shadow-lg p-8 rounded-xl hover:scale-105 transition">
            <h2 className="text-4xl font-bold text-red-600">{stats.donors}</h2>
            <p className="text-gray-600 mt-2">Registered Donors</p>
          </div>

          <div className="shadow-lg p-8 rounded-xl hover:scale-105 transition">
            <h2 className="text-4xl font-bold text-red-600">{stats.hospitals}</h2>
            <p className="text-gray-600 mt-2">Hospitals Connected</p>
          </div>

          <div className="shadow-lg p-8 rounded-xl hover:scale-105 transition">
            <h2 className="text-4xl font-bold text-red-600">{stats.livesSaved}</h2>
            <p className="text-gray-600 mt-2">Lives Saved</p>
          </div>

        </div>
      </section>

      {/* ✅ NEW SECTION (YOUR REQUIREMENT) */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-8 text-center">

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-105 transition">
         <Link to="/bloodbanks">
    <div className="shadow-lg p-8 rounded-xl hover:shadow-2xl hover:-translate-y-1 hover:bg-red-50 transition duration-300 cursor-pointer">
    <h2 className="text-4xl mb-2">🏥</h2>
    <h3 className="text-xl font-bold text-red-600">Blood Banks</h3>
    <p className="text-gray-600 mt-2">
      Find nearby blood banks with real-time availability.
    </p>
  </div>
</Link>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-105 transition">

          <Link to="/bloodcamps">
            <div className="shadow-lg p-8 rounded-xl hover:shadow-2xl hover:-translate-y-1 hover:bg-red-50 transition duration-300 cursor-pointer">

              <h2 className="text-4xl mb-2">🩸</h2>
              <h3 className="text-xl font-bold text-red-600">Blood Camps</h3>

              <p className="text-gray-600 mt-2">
                Discover upcoming donation camps and participate.
              </p>

            </div>
          </Link>

        </div>
        <Link to="/dashboard">
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-105 transition">
          <div className="shadow-lg p-8 rounded-xl hover:shadow-2xl hover:-translate-y-1 hover:bg-red-50 transition duration-300 cursor-pointer">
            <h2 className="text-4xl mb-2">🚑</h2>
            <h3 className="text-xl font-bold text-red-600">Hospitals</h3>
            <p className="text-gray-600 mt-2">
              View hospitals on live dashboard map.
            </p>
          </div>
        </div>
      </Link>

       
        

      </section>

    </div>
  );
}

export default Home;
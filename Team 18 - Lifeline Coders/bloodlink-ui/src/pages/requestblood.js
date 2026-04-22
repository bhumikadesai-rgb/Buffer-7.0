import { useState } from "react";

function Request() {
  const [form, setForm] = useState({
    patientName: "",
    bloodGroup: "",
    units: "",
    contact: "",
    email: "",
    state: "",
    city: "",
    urgency: "Normal",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const requestData = {
      name: form.patientName,
      bloodGroup: form.bloodGroup,
      location: form.city,
      contact: form.contact,
    };

    try {
      const res = await fetch("http://localhost:8080/emergency", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      });

      const msg = await res.text();
      alert(msg);
    } catch (err) {
      console.error(err);
      alert("Error submitting request");
    }
  };

  const inputStyle =
    "w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition shadow-sm bg-white";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 via-white to-pink-50 p-6">

      <div className="w-full max-w-4xl bg-white/70 backdrop-blur-xl shadow-2xl rounded-3xl p-8 border border-red-100">

        {/* Header */}
        <h1 className="text-4xl font-extrabold text-center text-red-600 mb-2">
          🚑 Blood Request Form
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Fill the details carefully to request blood quickly
        </p>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >

          {/* Patient Name */}
          <input
            type="text"
            name="patientName"
            placeholder="Patient Name"
            className={inputStyle}
            onChange={handleChange}
            required
          />

          {/* Blood Group */}
          <select
            name="bloodGroup"
            className={inputStyle}
            onChange={handleChange}
            required
          >
            <option value="">Select Blood Group</option>
            <option>A+</option>
            <option>B+</option>
            <option>O+</option>
            <option>AB+</option>
            <option>A-</option>
            <option>B-</option>
            <option>O-</option>
            <option>AB-</option>
          </select>

          {/* Units */}
          <input
            type="number"
            name="units"
            placeholder="Units Required"
            className={inputStyle}
            onChange={handleChange}
            required
          />

          {/* Contact */}
          <input
            type="text"
            name="contact"
            placeholder="Contact Number"
            className={inputStyle}
            onChange={handleChange}
            required
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email (Optional)"
            className={inputStyle}
            onChange={handleChange}
          />

          {/* Urgency */}
          <select
            name="urgency"
            className={inputStyle}
            onChange={handleChange}
          >
            <option>Normal</option>
            <option>Urgent</option>
            <option>Critical</option>
          </select>

          {/* State */}
          <input
            type="text"
            name="state"
            placeholder="State"
            className={inputStyle}
            onChange={handleChange}
            required
          />

          {/* City */}
          <input
            type="text"
            name="city"
            placeholder="City"
            className={inputStyle}
            onChange={handleChange}
            required
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="md:col-span-2 w-full bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold py-3 rounded-xl shadow-lg hover:scale-[1.02] hover:shadow-xl transition-all duration-300"
          >
            🚨 Submit Blood Request
          </button>
        </form>

        {/* Footer note */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Your request will be shared with nearby donors & hospitals
        </p>
      </div>
    </div>
  );
}

export default Request;
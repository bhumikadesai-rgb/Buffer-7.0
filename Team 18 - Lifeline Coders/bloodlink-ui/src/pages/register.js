import { useState } from "react";


function Register() {
 const [formData, setFormData] = useState({
  name: "",
  bloodGroup: "",
  city: "",
  phone: "",
  age: "",
  lastDonationDate: ""
});
const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};
const handleSubmit = (e) => {
  e.preventDefault();

  // 🛡️ Age validation
  if (!formData.age || formData.age < 18) {
    alert("Donor must be at least 18 years old");
    return;
  }

  // 📞 Phone validation (10 digits)
  const phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(formData.phone)) {
    alert("Enter a valid 10-digit phone number");
    return;
  }

  // 🩸 Blood group validation
  if (!formData.bloodGroup) {
    alert("Please select a blood group");
    return;
  }

  fetch("http://localhost:8080/donors", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(formData)
  })
    .then((res) => res.text())
    .then((data) => {
      alert(data);

      setFormData({
        name: "",
        bloodGroup: "",
        city: "",
        phone: "",
        age: "",
        lastDonationDate: ""
      });
    })
    .catch((err) => {
      console.error("Error:", err);
    });
};

  return (
    <div className="flex items-center justify-center min-h-screen bg-red-50">

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg w-[450px]">
        <h2 className="text-3xl font-bold text-center text-red-600 mb-6">
          Donor Registration ❤️
        </h2>

        <input
         type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Full Name"
          className="w-full p-3 border rounded-lg mb-4"
/>
        <input
        type="number"
        name="age"
        value={formData.age}
        onChange={handleChange}
        placeholder="Age"
         className="w-full p-3 border rounded-lg mb-4"
      />

        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone Number"
          className="w-full p-3 border rounded-lg mb-4"
        />

        <input
          type="text"
          name="city"
          value={formData.city}
          onChange={handleChange}
          placeholder="City"
          className="w-full p-3 border rounded-lg mb-4"
        />

       
        
       <input
        type="date"
        name="lastDonationDate"
        value={formData.lastDonationDate}
        onChange={handleChange}
         className="w-full p-3 border rounded-lg mb-4"
      />

        <select
          name="bloodGroup"
          value={formData.bloodGroup}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg mb-4"
        >
          <option value="">Select Blood Group</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="O+">O+</option>
          <option value="O-">O-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>
        </select>

        <button
          type="submit"
          className="w-full bg-red-600 text-white p-3 rounded-lg hover:bg-red-700"
        > 
                 Register as Donor
        </button>

        </form>
    </div>
  );
}

export default Register;
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";


import Home from "./pages/Home";
import Login from "./pages/login";
import Register from "./pages/register";
import RequestBlood from "./pages/requestblood";
import Dashboard from "./pages/Dashboard";
import BloodBanks from "./pages/BloodBanks";
import BloodCamps from "./pages/BloodCamps";


function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/request" element={<RequestBlood />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/BloodBanks" element={<BloodBanks />} />
        <Route path="/BloodCamps" element={<BloodCamps />} />

      </Routes>
      
    </div>
  );
}

export default App;
import { useEffect, useState } from "react";
import { getDonors } from "../api/bloodApi";

function DonorList() {
  const [donors, setDonors] = useState([]);

  useEffect(() => {
    getDonors()
      .then((res) => setDonors(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h2>Donors List</h2>

      {donors.map((d) => (
        <div key={d.id}>
          <p>Name: {d.name}</p>
          <p>Blood Group: {d.bloodGroup}</p>
          <p>Location: {d.location}</p>
        </div>
      ))}
    </div>
  );
}

export default DonorList;
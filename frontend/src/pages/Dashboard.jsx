import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import GrievanceCard from "../components/GrievanceCard";
import GrievanceForm from "../components/GrievanceForm";
import "../styles/dashboard.css";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const token = localStorage.getItem("token");

  const fetchData = async () => {
    try {
      const res = await api.get("/grievances", {
        headers: { Authorization: token },
      });
      setData(res.data);
    } catch (err) {
      alert("Error fetching data");
    }
  };

  const deleteItem = async (id) => {
    await api.delete(`/grievances/${id}`, {
      headers: { Authorization: token },
    });
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h2>Dashboard</h2>

        <GrievanceForm fetchData={fetchData} />

        {data.map(g => (
          <GrievanceCard key={g._id} g={g} onDelete={deleteItem} />
        ))}
      </div>
    </div>
  );
}
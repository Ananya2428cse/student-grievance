import { useState } from "react";
import api from "../services/api";

export default function GrievanceForm({ fetchData }) {
  const [form, setForm] = useState({});
  const token = localStorage.getItem("token");

  const submit = async () => {
    try {
      await api.post("/grievances", form, {
        headers: { Authorization: token },
      });
      setForm({});
      fetchData();
    } catch (err) {
      alert("Error adding grievance");
    }
  };

  return (
    <div>
      <h3>Add Grievance</h3>

      <input
        placeholder="Title"
        value={form.title || ""}
        onChange={e => setForm({ ...form, title: e.target.value })}
      />

      <input
        placeholder="Description"
        value={form.description || ""}
        onChange={e => setForm({ ...form, description: e.target.value })}
      />

      <input
        placeholder="Category (Academic/Hostel/Transport/Other)"
        value={form.category || ""}
        onChange={e => setForm({ ...form, category: e.target.value })}
      />

      <button onClick={submit}>Submit</button>
    </div>
  );
}
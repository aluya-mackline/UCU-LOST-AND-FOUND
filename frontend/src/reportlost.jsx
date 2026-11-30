import { useState } from "react";

export default function ReportLost() {
  const [form, setForm] = useState({
    title: "", description: "", location: "",
    dateLost: "", contact: "", category: "Other"
  });
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const res = await fetch(`${API_URL}/api/items/lost`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    setMsg(data.message);
  };

  return (
    <div style={{ padding: 20, maxWidth: 500, margin: "auto" }}>
      <h2>Report Lost Item</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <input name="title" placeholder="What did you lose? e.g. Black Wallet" onChange={handleChange} required />
        <select name="category" onChange={handleChange}>
          <option>Other</option><option>Phone</option><option>ID / Documents</option>
          <option>Bag</option><option>Keys</option><option>Money</option>
        </select>
        <textarea name="description" placeholder="Describe it - color, brand..." onChange={handleChange} required />
        <input name="location" placeholder="Where did you lose it? e.g. Arua Main Market" onChange={handleChange} required />
        <input type="date" name="dateLost" onChange={handleChange} required />
        <input name="contact" placeholder="Your phone number" onChange={handleChange} required />
        <button type="submit" style={{ padding: 10, background: "black", color: "white" }}>Submit Report</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  );
}

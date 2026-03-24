"use client";

import { useState } from "react";

export default function DonorPage() {
  const [form, setForm] = useState({
    user_id: "",
    blood_group: "",
    location: "",
    phone: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const res = await fetch("/api/donor", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-5">Add Donor</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-80">
        <input name="user_id" placeholder="User ID" onChange={handleChange} className="border p-2" />
        <input name="blood_group" placeholder="Blood Group" onChange={handleChange} className="border p-2" />
        <input name="location" placeholder="Location" onChange={handleChange} className="border p-2" />
        <input name="phone" placeholder="Phone" onChange={handleChange} className="border p-2" />

        <button className="bg-red-500 text-white p-2">Add Donor</button>
      </form>
    </div>
  );
}
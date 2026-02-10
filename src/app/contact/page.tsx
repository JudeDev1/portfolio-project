"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const router = useRouter();

  // 
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      router.push("/thank-you");
    } else {
      alert("Something went wrong!");
    }
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-800">
      <h2 className="font-bold text-2xl text-center py-6">
        Welcome To My Contact Page
      </h2>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 w-full max-w-md p-6 bg-white shadow-lg rounded"
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          onChange={handleChange}
          className="p-3 border rounded"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          onChange={handleChange}
          className="p-3 border rounded"
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows={6}
          onChange={handleChange}
          className="p-3 border rounded"
          required
        />

        <button
          type="submit"
          className="bg-blue-500 text-white py-3 rounded-2xl hover:bg-blue-600"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}

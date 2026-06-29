"use client";

import { useState } from "react";
import { Candidate } from "@/types/Candidate";
import {
  qualifications,
  experiences,
  sectors,
} from "@/data/CandidateData";
import { submitCandidate } from "@/lib/CandidateSubmit";

const initialForm: Candidate = {
  name: "",
  mobile: "",
  age: "",
  qualification: "",
  experience: "",
  sector: "",
  city: "",
  salary: "",
  message: "",
  agree: false,
};

export default function CandidateForm() {
  const [form, setForm] = useState<Candidate>(initialForm);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : value,
    }));
  };

  return (
    <section
      id="registration"
      className="max-w-6xl mx-auto px-5 py-16"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitCandidate(form);
        }}
        className="rounded-3xl bg-white shadow-xl border border-gray-200 p-8"
      >
        <h2 className="text-3xl font-bold text-center">
          Candidate Registration
        </h2>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Fill your details to receive suitable job opportunities.
        </p>

        <div className="grid md:grid-cols-2 gap-5">

          <input
            name="name"
            placeholder="Full Name *"
            value={form.name}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <input
            name="mobile"
            placeholder="Mobile Number *"
            value={form.mobile}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <input
            name="age"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <select
            name="qualification"
            value={form.qualification}
            onChange={handleChange}
            className="border rounded-xl p-3"
          >
            <option value="">Qualification *</option>

            {qualifications.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <select
            name="experience"
            value={form.experience}
            onChange={handleChange}
            className="border rounded-xl p-3"
          >
            <option value="">Experience</option>

            {experiences.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <select
            name="sector"
            value={form.sector}
            onChange={handleChange}
            className="border rounded-xl p-3"
          >
            <option value="">Job Sector *</option>

            {sectors.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <input
            name="city"
            placeholder="Preferred City"
            value={form.city}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <input
            name="salary"
            placeholder="Expected Salary"
            value={form.salary}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

        </div>

        <textarea
          name="message"
          rows={4}
          placeholder="Additional Message (Optional)"
          value={form.message}
          onChange={handleChange}
          className="border rounded-xl p-3 w-full mt-5"
        />

        <label className="flex gap-3 mt-6 text-sm text-gray-600">
          <input
            type="checkbox"
            name="agree"
            checked={form.agree}
            onChange={handleChange}
          />

          <span>
            मी सर्व अटी व शर्ती वाचल्या असून त्यास सहमती देत आहे.
            Registration Charges परत मिळणार नाहीत.
            अंतिम निवड कंपनीच्या निकषांनुसार होईल.
          </span>
        </label>

        <button
          type="submit"
          className="mt-8 w-full rounded-xl bg-blue-600 py-4 font-semibold text-white hover:bg-blue-700 transition"
        >
          Register Now →
        </button>
      </form>
    </section>
  );
}
"use client";

import { useState } from "react";
import { aiFaq } from "@/data/aiFaq";

export default function AIAssistant() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(
    "🙏 नमस्कार! मी AJF Job Assistant आहे. तुमचा प्रश्न विचारा."
  );

  const askAI = (text?: string) => {
    const q = (text || question).toLowerCase().trim();

    if (!q) return;

    const result = aiFaq.find((item) =>
      item.keywords.some((k) => q.includes(k.toLowerCase()))
    );

    setAnswer(
      result
        ? result.answer
        : "क्षमस्व, या प्रश्नाचे उत्तर सध्या उपलब्ध नाही. कृपया 9765890620 वर Call किंवा WhatsApp करा."
    );
  };

  const quickQuestions = [
    "Registration",
    "Fresher",
    "BPO",
    "Salary",
    "Documents",
    "Contact",
  ];

  return (
    <section
      id="ai"
      className="max-w-5xl mx-auto px-5 py-16"
    >
      <div className="rounded-3xl border bg-white shadow-xl p-8">

        <h2 className="text-3xl font-bold text-center">
          🤖 AJF Job Assistant
        </h2>

        <p className="text-center text-gray-500 mt-2">
          Marathi • Hindi • English
        </p>

        <div className="mt-8 rounded-2xl bg-slate-100 p-5 min-h-32">
          {answer}
        </div>

        <div className="mt-6 flex gap-3">

          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask your question..."
            className="flex-1 border rounded-xl px-4 py-3"
          />

          <button
            onClick={() => askAI()}
            className="rounded-xl bg-blue-600 px-6 text-white hover:bg-blue-700"
          >
            Ask
          </button>

        </div>

        <div className="flex flex-wrap gap-3 mt-8">

          {quickQuestions.map((item) => (
            <button
              key={item}
              onClick={() => {
                setQuestion(item);
                askAI(item);
              }}
              className="rounded-full border px-4 py-2 hover:bg-blue-50"
            >
              {item}
            </button>
          ))}

        </div>

      </div>
    </section>
  );
}
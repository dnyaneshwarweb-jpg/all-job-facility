"use client";

import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const faqData = [
  {
    question: "Registration Charges परत मिळतात का?",
    answer:
      "नाही. Registration / Service Charges हे Non-Refundable आहेत.",
  },
  {
    question: "Registration केल्यावर Job Confirm मिळते का?",
    answer:
      "नाही. अंतिम निवड संबंधित कंपनीच्या पात्रता व Interview वर अवलंबून असते.",
  },
  {
    question: "कोणकोणत्या प्रकारच्या Jobs उपलब्ध आहेत?",
    answer:
      "BPO, Office, Industry, Labour, Promoter आणि इतर अनेक क्षेत्रांमध्ये संधी उपलब्ध आहेत.",
  },
  {
    question: "Documents कोणते लागतील?",
    answer:
      "Aadhar Card, Resume, Education Documents आणि आवश्यक कागदपत्रे.",
  },
  {
    question: "WhatsApp वर माहिती मिळेल का?",
    answer:
      "होय. आमच्या WhatsApp वर संपर्क करून अधिक माहिती मिळवू शकता.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-5">

        <h2 className="text-4xl font-bold text-center">
          Frequently Asked Questions
        </h2>

        <p className="text-center text-gray-600 mt-4">
          उमेदवारांकडून वारंवार विचारले जाणारे प्रश्न
        </p>

        <div className="mt-10 space-y-4">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className="border rounded-xl bg-white shadow-sm"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex justify-between items-center p-5 text-left"
              >
                <span className="font-semibold">
                  {faq.question}
                </span>

                <FaChevronDown
                  className={`transition ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-5 pb-5 text-gray-600">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
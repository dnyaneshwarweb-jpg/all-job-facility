"use client";

import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { site } from "@/data/site";

export default function AnnouncementBar() {
  return (
    <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-green-600 text-white text-sm">
      <div className="max-w-7xl mx-auto px-5 py-2 flex flex-col md:flex-row items-center justify-between gap-2">

        {/* Left */}
        <div className="font-medium text-center md:text-left">
          🎉 Registration Open • Fresher & Experienced Candidates Welcome
        </div>

        {/* Right */}
        <div className="flex items-center gap-5">

          <a
            href={`tel:${site.phone}`}
            className="flex items-center gap-2 hover:opacity-80 transition"
          >
            <FaPhoneAlt />
            {site.phone}
          </a>

          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            className="flex items-center gap-2 hover:opacity-80 transition"
          >
            <FaWhatsapp />
            WhatsApp
          </a>

        </div>

      </div>
    </div>
  );
}
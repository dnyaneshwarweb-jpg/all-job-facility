import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-5 py-14">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Company */}

          <div>

            <h2 className="text-2xl font-bold">
              {site.name}
            </h2>

            <p className="text-slate-400 mt-4 leading-7">
              Trusted Job Placement Consultancy providing
              placement support for Fresher and Experienced
              candidates across Maharashtra.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="font-bold text-lg mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-slate-300">

              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#faq">FAQ</a>
              <a href="#contact">Contact</a>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="font-bold text-lg mb-4">
              Contact
            </h3>

            <div className="space-y-4 text-slate-300">

              <p className="flex items-center gap-3">
                <FaPhoneAlt />
                {site.phone}
              </p>

              <a
                href={`https://wa.me/${site.whatsapp}`}
                className="flex items-center gap-3"
              >
                <FaWhatsapp />
                WhatsApp
              </a>

              <a
                href={site.map}
                target="_blank"
                className="flex items-center gap-3"
              >
                <FaMapMarkerAlt />
                Google Maps
              </a>

            </div>

          </div>

        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">

          <p className="text-slate-400 text-sm">
            © 2026 {site.name}. All Rights Reserved.
          </p>

          <p className="text-sm text-slate-400">
            Designed & Developed by{" "}
            <span className="font-semibold text-blue-400">
              DnyanuX
            </span>
          </p>

        </div>

      </div>

    </footer>
  );
}
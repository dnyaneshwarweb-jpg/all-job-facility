import {
  FaArrowRight,
  FaPhoneAlt,
  FaWhatsapp,
  FaBriefcase,
  FaUsers,
  FaBuilding,
  FaShieldAlt,
} from "react-icons/fa";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="absolute -top-40 -left-32 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-green-200/20 blur-3xl" />

      <div className="max-w-7xl mx-auto px-5 py-16 lg:py-24 relative z-10">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left */}

          <div>

            <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 text-blue-700 px-4 py-2 text-sm font-semibold">
              🚀 Maharashtra Trusted Placement Consultancy
            </span>

            <h1 className="mt-6 text-4xl lg:text-6xl font-extrabold leading-tight text-slate-900">
              तुमच्या
              <span className="text-blue-600">
                {" "}स्वप्नातील नोकरी
              </span>
              <br />
              कडे पहिले पाऊल टाका.
            </h1>

            <p className="mt-6 text-lg text-slate-600 leading-8">
              {site.tagline.english}
            </p>

            <p className="mt-3 font-semibold text-orange-600">
              {site.tagline.hindi}
            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <button className="bg-blue-600 hover:bg-blue-700 transition text-white px-7 py-3 rounded-xl font-semibold flex items-center gap-2">
                Apply Now
                <FaArrowRight />
              </button>

              <a
                href={`https://wa.me/${site.whatsapp}`}
                className="bg-green-600 hover:bg-green-700 transition text-white px-7 py-3 rounded-xl font-semibold flex items-center gap-2"
              >
                <FaWhatsapp />
                WhatsApp
              </a>

              <a
                href={`tel:${site.phone}`}
                className="border border-blue-600 text-blue-600 hover:bg-blue-50 transition px-7 py-3 rounded-xl font-semibold flex items-center gap-2"
              >
                <FaPhoneAlt />
                Call Now
              </a>

            </div>

            <div className="grid grid-cols-2 gap-4 mt-12">

              <div className="bg-white rounded-2xl shadow-md p-5">
                <FaUsers className="text-blue-600 text-2xl mb-3" />
                <h3 className="text-2xl font-bold">
                  1000+
                </h3>
                <p className="text-gray-600 text-sm">
                  Happy Candidates
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-md p-5">
                <FaBuilding className="text-green-600 text-2xl mb-3" />
                <h3 className="text-2xl font-bold">
                  200+
                </h3>
                <p className="text-gray-600 text-sm">
                  Hiring Opportunities
                </p>
              </div>

            </div>

          </div>

          {/* Right */}

          <div className="relative">

            <div className="rounded-3xl bg-white shadow-2xl border border-gray-100 p-8">

              <div className="rounded-2xl bg-gradient-to-br from-blue-100 to-green-100 h-[420px] flex flex-col justify-center items-center">

                <FaBriefcase className="text-7xl text-blue-600 mb-6" />

                <h2 className="text-3xl font-bold text-center">
                  {site.name}
                </h2>

                <p className="text-gray-600 text-center mt-3 px-8">
                  Trusted Job Consultancy helping Fresher & Experienced
                  candidates find better career opportunities.
                </p>

              </div>

            </div>

            <div className="absolute -top-5 -left-5 bg-white rounded-2xl shadow-xl px-5 py-4">

              <div className="flex items-center gap-3">

                <FaShieldAlt className="text-green-600 text-2xl" />

                <div>

                  <h4 className="font-bold">
                    Trusted Service
                  </h4>

                  <p className="text-xs text-gray-500">
                    Transparent Process
                  </p>

                </div>

              </div>

            </div>

            <div className="absolute -bottom-5 -right-5 bg-blue-600 text-white rounded-2xl px-6 py-4 shadow-xl">

              <h4 className="text-2xl font-bold">
                Registration
              </h4>

              <p className="text-sm">
                Open Now
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
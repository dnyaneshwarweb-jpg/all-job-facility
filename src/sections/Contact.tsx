import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";
import { site } from "@/data/site";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-5">

        <div className="text-center">
          <h2 className="text-4xl font-bold">
            Contact Us
          </h2>

          <p className="text-gray-600 mt-4">
            आम्हाला संपर्क करा. आमची टीम तुमच्या मदतीसाठी सदैव तयार आहे.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-12">

          {/* Contact Cards */}

          <div className="space-y-5">

            <div className="bg-white rounded-2xl shadow p-6 flex gap-4">
              <FaPhoneAlt className="text-blue-600 text-2xl" />

              <div>
                <h3 className="font-bold">Call Us</h3>
                <a href={`tel:${site.phone}`}>
                  {site.phone}
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow p-6 flex gap-4">
              <FaWhatsapp className="text-green-600 text-2xl" />

              <div>
                <h3 className="font-bold">WhatsApp</h3>

                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                >
                  Chat Now
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow p-6 flex gap-4">
              <FaEnvelope className="text-red-500 text-2xl" />

              <div>
                <h3 className="font-bold">Email</h3>
                <p>info@alljobfacility.in</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow p-6 flex gap-4">
              <FaMapMarkerAlt className="text-orange-500 text-2xl" />

              <div>
                <h3 className="font-bold">Location</h3>

                <a
                  href={site.map}
                  target="_blank"
                >
                  Open Google Maps
                </a>
              </div>
            </div>

          </div>

          {/* Map */}

          <div className="bg-white rounded-2xl shadow p-4 min-h-[350px] flex items-center justify-center">

            <p className="text-gray-500">
              Google Map Placeholder
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
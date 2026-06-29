import {
  FaHandshake,
  FaBriefcase,
  FaUserTie,
  FaHeadset,
} from "react-icons/fa";

const features = [
  {
    icon: <FaHandshake className="text-3xl text-blue-600" />,
    title: "Trusted Consultancy",
    description:
      "विश्वासार्ह आणि पारदर्शक जॉब कन्सल्टन्सी सेवा.",
  },
  {
    icon: <FaBriefcase className="text-3xl text-green-600" />,
    title: "Multiple Job Opportunities",
    description:
      "BPO, Industry, Office, Labour आणि अनेक क्षेत्रांमध्ये नोकरीच्या संधी.",
  },
  {
    icon: <FaUserTie className="text-3xl text-orange-500" />,
    title: "Career Guidance",
    description:
      "इंटरव्ह्यू, करिअर आणि प्लेसमेंटसाठी योग्य मार्गदर्शन.",
  },
  {
    icon: <FaHeadset className="text-3xl text-purple-600" />,
    title: "Quick Support",
    description:
      "Call आणि WhatsApp द्वारे जलद मदत उपलब्ध.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-5">
        <h2 className="text-4xl font-bold text-center">
          Why Choose Us?
        </h2>

        <p className="text-center text-gray-600 mt-4">
          आम्हाला का निवडाल?
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {features.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-lg transition"
            >
              {item.icon}

              <h3 className="text-xl font-semibold mt-4">
                {item.title}
              </h3>

              <p className="text-gray-600 mt-3">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
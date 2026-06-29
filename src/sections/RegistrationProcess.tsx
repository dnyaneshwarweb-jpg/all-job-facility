const steps = [
  {
    number: "01",
    title: "Registration",
    description:
      "Candidate registration करून आवश्यक माहिती जमा केली जाईल.",
  },
  {
    number: "02",
    title: "Document Verification",
    description:
      "सर्व आवश्यक कागदपत्रांची पडताळणी केली जाईल.",
  },
  {
    number: "03",
    title: "Job Matching",
    description:
      "तुमच्या पात्रतेनुसार योग्य नोकरी शोधली जाईल.",
  },
  {
    number: "04",
    title: "Interview Process",
    description:
      "संबंधित कंपनीमध्ये मुलाखतीसाठी मार्गदर्शन केले जाईल.",
  },
  {
    number: "05",
    title: "Final Selection",
    description:
      "अंतिम निवड संबंधित कंपनीच्या नियम व पात्रतेनुसार होईल.",
  },
];

const RegistrationProcess = () => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-5">

        <h2 className="text-4xl font-bold text-center">
          Registration Process
        </h2>

        <p className="text-center text-gray-600 mt-4">
          आमची सोपी आणि पारदर्शक प्रक्रिया
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mt-12">
          {steps.map((step) => (
            <div
              key={step.number}
              className="border rounded-2xl p-6 text-center hover:shadow-lg transition"
            >
              <div className="text-4xl font-bold text-blue-600">
                {step.number}
              </div>

              <h3 className="text-xl font-semibold mt-4">
                {step.title}
              </h3>

              <p className="text-gray-600 mt-3">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default RegistrationProcess;
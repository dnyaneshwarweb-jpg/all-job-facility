"use client";

const AgreementForm = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-5">

        <h2 className="text-4xl font-bold text-center">
          Candidate Agreement
        </h2>

        <p className="text-center text-gray-600 mt-4">
          कृपया खालील अटी मान्य करून पुढे जा.
        </p>

        <form className="bg-white rounded-2xl shadow-lg p-8 mt-10 space-y-5">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full border rounded-xl p-3"
          />

          <input
            type="tel"
            placeholder="Mobile Number"
            className="w-full border rounded-xl p-3"
          />

          <div className="space-y-3">

            <label className="flex gap-3 items-start">
              <input type="checkbox" />
              <span>
                मी सर्व अटी व शर्ती वाचल्या आहेत.
              </span>
            </label>

            <label className="flex gap-3 items-start">
              <input type="checkbox" />
              <span>
                Registration / Service Charges non-refundable आहेत.
              </span>
            </label>

            <label className="flex gap-3 items-start">
              <input type="checkbox" />
              <span>
                Final Selection संबंधित कंपनीच्या पात्रतेनुसार होईल.
              </span>
            </label>

          </div>

          <button className="w-full bg-blue-600 text-white py-3 rounded-xl">
            I Agree & Continue
          </button>

        </form>

      </div>
    </section>
  );
};

export default AgreementForm;
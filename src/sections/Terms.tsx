const terms = [
  "रजिस्ट्रेशन / सर्व्हिस चार्जेस लागू होऊ शकतात.",
  "भरलेले चार्जेस कोणत्याही परिस्थितीत परत मिळणार नाहीत.",
  "रजिस्ट्रेशन केल्याने नोकरीची हमी मिळत नाही.",
  "अंतिम निवड संबंधित कंपनीच्या पात्रता व नियमांनुसार होईल.",
  "उमेदवाराने दिलेली माहिती खरी व अचूक असणे आवश्यक आहे.",
  "इंटरव्ह्यू आणि जॉइनिंग प्रक्रिया संबंधित कंपनीच्या धोरणानुसार असेल.",
];

const Terms = () => {
  return (
    <section className="py-20 bg-red-50">
      <div className="max-w-6xl mx-auto px-5">
        <h2 className="text-4xl font-bold text-center">
          Terms & Conditions
        </h2>

        <div className="mt-10 bg-white rounded-2xl shadow p-8">
          <ul className="space-y-4">
            {terms.map((item) => (
              <li
                key={item}
                className="flex gap-3"
              >
                <span className="text-red-600 font-bold">✓</span>

                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Terms;
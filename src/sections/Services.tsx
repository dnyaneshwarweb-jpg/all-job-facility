import { site } from "@/data/site";

const Services = () => {
  return (
    <section
      id="services"
      className="py-20"
    >
      <div className="max-w-7xl mx-auto px-5">

        <h2 className="text-4xl font-bold text-center">
          Our Services
        </h2>

        <p className="text-center text-gray-600 mt-4">
          आम्ही विविध प्रकारच्या रोजगार सेवा उपलब्ध करून देतो.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">

          {site.services.map((service) => (

            <div
              key={service}
              className="border rounded-2xl p-6 shadow-sm hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold">
                {service}
              </h3>
            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Services;
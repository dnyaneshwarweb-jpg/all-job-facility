"use client";

import Image from "next/image";

export default function PaymentSection() {
  return (
    <section
      id="payment"
      className="max-w-4xl mx-auto px-5 py-16"
    >
      <div className="rounded-3xl border bg-white p-8 shadow-xl text-center">

        <h2 className="text-3xl font-bold">
          Registration Payment
        </h2>

        <p className="mt-3 text-gray-600">
          कृपया Registration Charges भरल्यानंतर
          खालील QR Code स्कॅन करून Payment करा.
        </p>

        <div className="my-8 flex justify-center">

          <Image
            src="/payment/upi-qr.png"
            alt="UPI QR"
            width={280}
            height={280}
            className="rounded-2xl border"
          />

        </div>

        <h3 className="text-xl font-semibold">
          Scan & Pay via Any UPI App
        </h3>

        <p className="text-gray-500 mt-2">
          PhonePe • Google Pay • Paytm • BHIM
        </p>

        <a
          href="https://wa.me/919765890620"
          target="_blank"
          className="inline-block mt-8 rounded-xl bg-green-600 px-8 py-4 font-semibold text-white hover:bg-green-700 transition"
        >
          I've Completed Payment ✅
        </a>

      </div>
    </section>
  );
}
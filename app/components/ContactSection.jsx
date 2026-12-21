"use client";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 px-6 bg-white">
      <h2 className="text-4xl font-bold text-blue-800 text-center mb-8">
        Contact 4U
      </h2>

      <div className="max-w-4xl mx-auto text-blue-800 text-lg space-y-6">
        <p>
          Reach out to us for enquiries, project discussions, or partnerships —
          our team will respond quickly and reliably.
        </p>

        <p>
          Send us your project documents at the email below, and our expert
          estimator will provide reliable pricing with fast, efficient
          scheduling.
        </p>
        <p>
          <strong>Phone:</strong> +1 214 443 1002
        </p>
        <p>
          <strong>Email:</strong>{" "}
          <a
            href="mailto:sales@4uengg.com"
            className="font-semibold text-blue-700 hover:underline"
          >
            sales@4uengg.com
          </a>
        </p>
      </div>
    </section>
  );
}

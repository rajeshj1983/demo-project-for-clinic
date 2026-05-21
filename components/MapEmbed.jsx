export default function MapEmbed() {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-soft dark:border-slate-800">
      {/* Replace this iframe with the clinic's exact Google Maps embed when available. */}
      <iframe
        title="Clinic location map"
        src="https://www.google.com/maps?q=New%20York%20Dental%20Clinic&output=embed"
        className="h-96 w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        aria-label="Embedded map showing the dental clinic location placeholder"
      />
    </div>
  );
}

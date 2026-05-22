import Link from 'next/link';
import { clinicInfo } from '../data/clinicData';
import { sitePath } from '../lib/sitePath';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-clinic-50 dark:bg-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(31,199,166,0.18),transparent_28%),radial-gradient(circle_at_90%_15%,rgba(22,131,216,0.18),transparent_32%)]" aria-hidden="true" />
      <div className="container-page relative grid min-h-[calc(100vh-5rem)] items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
        <div>
          <p className="mb-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-clinic-700 shadow-sm dark:bg-slate-900 dark:text-clinic-100">
            New patient appointments available this week
          </p>
          {/* Replace clinic name and tagline in data/clinicData.js */}
          <h1 className="max-w-4xl text-4xl font-black leading-tight text-slate-950 sm:text-5xl lg:text-6xl dark:text-white">
            {clinicInfo.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-300">
            {clinicInfo.tagline} Comprehensive preventive, cosmetic, orthodontic, and implant dentistry in a calm modern clinic.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="focus-ring inline-flex items-center justify-center rounded-full bg-clinic-600 px-6 py-3 text-base font-bold text-white shadow-soft transition hover:bg-clinic-700">
              Book Appointment
            </Link>
            <a href={`tel:${clinicInfo.phone}`} className="focus-ring inline-flex items-center justify-center rounded-full border border-clinic-200 bg-white px-6 py-3 text-base font-bold text-clinic-700 transition hover:bg-clinic-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white">
              Call Now
            </a>
          </div>
          <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-4">
            {[
              ['15+', 'Years'],
              ['4.9/5', 'Rating'],
              ['8k+', 'Smiles'],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl bg-white/80 p-4 shadow-sm dark:bg-slate-900/80">
                <dt className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</dt>
                <dd className="mt-1 text-2xl font-black text-clinic-700 dark:text-clinic-100">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative">
          <img
            src={sitePath('/images/clinic-hero.svg')}
            alt="Friendly dental clinic treatment room illustration"
            className="h-auto w-full rounded-[2rem] shadow-soft"
          />
        </div>
      </div>
    </section>
  );
}

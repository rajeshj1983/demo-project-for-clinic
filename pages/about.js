import Head from 'next/head';
import Link from 'next/link';
import { clinicInfo } from '../data/clinicData';
import { sitePath } from '../lib/sitePath';

export default function About() {
  return (
    <>
      <Head>
        <title>{`About Us | ${clinicInfo.name}`}</title>
        <meta name="description" content={`Learn about ${clinicInfo.name}, a modern dental clinic focused on comfort, prevention, and clear treatment planning.`} />
      </Head>
      <section className="section-padding bg-clinic-50 dark:bg-slate-950">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-clinic-700 dark:text-clinic-100">About Us</p>
            <h1 className="mt-3 text-4xl font-black text-slate-950 dark:text-white sm:text-5xl">Dental care built around clarity and comfort</h1>
            <p className="mt-6 text-lg leading-8 text-slate-700 dark:text-slate-300">
              {/* Customize this clinic story for the real practice. */}
              {clinicInfo.name} blends advanced treatment planning with a warm, calm patient experience. Every visit is designed to feel organized, transparent, and respectful of your time.
            </p>
            <Link href="/contact" className="focus-ring mt-8 inline-flex rounded-full bg-clinic-600 px-6 py-3 font-bold text-white shadow-soft hover:bg-clinic-700">
              Schedule a Visit
            </Link>
          </div>
          <img src={sitePath('/images/clinic-team.svg')} alt="Dental clinic team illustration" className="w-full rounded-3xl shadow-soft" />
        </div>
      </section>
      <section className="section-padding bg-white dark:bg-slate-900">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {[
            ['Comfort First', 'Gentle communication, modern anesthesia options, and a calm appointment flow.'],
            ['Transparent Plans', 'Clear explanations, simple choices, and treatment plans tailored to each patient.'],
            ['Modern Dentistry', 'Digital imaging, preventive care, cosmetic planning, orthodontics, and implants.'],
          ].map(([title, copy]) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
              <h2 className="text-xl font-bold text-slate-950 dark:text-white">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{copy}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

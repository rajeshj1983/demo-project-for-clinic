import Head from 'next/head';
import ContactForm from '../components/ContactForm';
import MapEmbed from '../components/MapEmbed';
import { clinicInfo } from '../data/clinicData';

export default function Contact() {
  return (
    <>
      <Head>
        <title>{`Contact | ${clinicInfo.name}`}</title>
        <meta name="description" content={`Book an appointment or contact ${clinicInfo.name}.`} />
      </Head>
      <section className="section-padding bg-clinic-50 dark:bg-slate-950">
        <div className="container-page">
          <p className="text-sm font-bold uppercase tracking-wide text-clinic-700 dark:text-clinic-100">Contact</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black text-slate-950 dark:text-white sm:text-5xl">Book an appointment</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-300">
            Tell us what you need and our front desk team will follow up with available times.
          </p>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <ContactForm />
            <aside className="space-y-6">
              <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
                {/* Replace address, phone, email, and hours in data/clinicData.js */}
                <h2 className="text-2xl font-bold text-slate-950 dark:text-white">Visit the clinic</h2>
                <dl className="mt-5 space-y-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  <div><dt className="font-bold text-slate-950 dark:text-white">Address</dt><dd>{clinicInfo.address}</dd></div>
                  <div><dt className="font-bold text-slate-950 dark:text-white">Phone</dt><dd><a className="text-clinic-700 dark:text-clinic-100" href={`tel:${clinicInfo.phone}`}>{clinicInfo.phone}</a></dd></div>
                  <div><dt className="font-bold text-slate-950 dark:text-white">Email</dt><dd><a className="text-clinic-700 dark:text-clinic-100" href={`mailto:${clinicInfo.email}`}>{clinicInfo.email}</a></dd></div>
                  <div><dt className="font-bold text-slate-950 dark:text-white">Hours</dt><dd>{clinicInfo.hours}</dd></div>
                </dl>
              </div>
              <MapEmbed />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

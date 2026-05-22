import Head from 'next/head';
import Link from 'next/link';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import DoctorCard from '../components/DoctorCard';
import TestimonialCarousel from '../components/TestimonialCarousel';
import { clinicInfo, doctors, services, testimonials } from '../data/clinicData';
import { sitePath } from '../lib/sitePath';

export default function Home() {
  return (
    <>
      <Head>
        <title>{clinicInfo.name} | Modern Family Dental Clinic</title>
        <meta name="description" content={`${clinicInfo.name} provides gentle preventive, cosmetic, orthodontic, and implant dental care.`} />
        <meta property="og:title" content={`${clinicInfo.name} | Gentle Dental Care`} />
        <meta property="og:description" content={clinicInfo.tagline} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={sitePath('/images/clinic-hero.svg')} />
      </Head>
      <Hero />

      <section className="section-padding bg-white dark:bg-slate-950">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-clinic-700 dark:text-clinic-100">Services</p>
              <h2 className="mt-3 text-3xl font-black text-slate-950 dark:text-white sm:text-4xl">Complete care under one roof</h2>
            </div>
            <Link href="/services" className="focus-ring rounded-full border border-slate-200 px-5 py-3 text-sm font-bold text-clinic-700 dark:border-slate-700 dark:text-clinic-100">
              View all services
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {services.map((service) => <ServiceCard key={service.title} {...service} />)}
          </div>
        </div>
      </section>

      <section className="section-padding bg-clinic-50 dark:bg-slate-900">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-clinic-700 dark:text-clinic-100">Doctors</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950 dark:text-white sm:text-4xl">Experienced clinicians, thoughtful care</h2>
            <p className="mt-5 text-slate-700 dark:text-slate-300">Meet a team focused on clear communication, gentle treatment, and long-term dental health.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {doctors.map((doctor) => <DoctorCard key={doctor.name} doctor={doctor} />)}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white dark:bg-slate-950">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-clinic-700 dark:text-clinic-100">Testimonials</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950 dark:text-white sm:text-4xl">Patients notice the difference</h2>
            <p className="mt-5 text-slate-700 dark:text-slate-300">Realistic demo reviews show how approved patient stories can build trust throughout the website.</p>
          </div>
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>
    </>
  );
}

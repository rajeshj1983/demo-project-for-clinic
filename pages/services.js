import Head from 'next/head';
import ServiceCard from '../components/ServiceCard';
import { clinicInfo, services } from '../data/clinicData';

export default function Services() {
  return (
    <>
      <Head>
        <title>{`Services | ${clinicInfo.name}`}</title>
        <meta name="description" content={`Explore dental cleaning, root canal, braces, cosmetic dentistry, and implant services at ${clinicInfo.name}.`} />
      </Head>
      <section className="section-padding bg-clinic-50 dark:bg-slate-950">
        <div className="container-page">
          <p className="text-sm font-bold uppercase tracking-wide text-clinic-700 dark:text-clinic-100">Services</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black text-slate-950 dark:text-white sm:text-5xl">Preventive, restorative, and cosmetic dentistry</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-300">
            {/* Update service copy in data/clinicData.js */}
            Choose care that fits your smile goals, schedule, and comfort level.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => <ServiceCard key={service.title} {...service} />)}
          </div>
        </div>
      </section>
    </>
  );
}

import Head from 'next/head';
import DoctorCard from '../components/DoctorCard';
import { clinicInfo, doctors } from '../data/clinicData';

export default function Doctors() {
  return (
    <>
      <Head>
        <title>{`Doctors | ${clinicInfo.name}`}</title>
        <meta name="description" content={`Meet the dentists and specialists at ${clinicInfo.name}.`} />
      </Head>
      <section className="section-padding bg-white dark:bg-slate-950">
        <div className="container-page">
          <p className="text-sm font-bold uppercase tracking-wide text-clinic-700 dark:text-clinic-100">Doctors</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black text-slate-950 dark:text-white sm:text-5xl">A friendly team for every stage of care</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-300">
            {/* Update doctor profiles and photos in data/clinicData.js and public/images. */}
            From routine checkups to smile transformations, our clinicians keep treatment clear and patient-centered.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {doctors.map((doctor) => <DoctorCard key={doctor.name} doctor={doctor} />)}
          </div>
        </div>
      </section>
    </>
  );
}

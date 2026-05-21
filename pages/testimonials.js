import Head from 'next/head';
import TestimonialCarousel from '../components/TestimonialCarousel';
import { clinicInfo, testimonials } from '../data/clinicData';

export default function Testimonials() {
  return (
    <>
      <Head>
        <title>{`Testimonials | ${clinicInfo.name}`}</title>
        <meta name="description" content={`Read patient testimonials for ${clinicInfo.name}.`} />
      </Head>
      <section className="section-padding bg-clinic-50 dark:bg-slate-950">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-clinic-700 dark:text-clinic-100">Testimonials</p>
            <h1 className="mt-3 text-4xl font-black text-slate-950 dark:text-white sm:text-5xl">Reviews that build patient confidence</h1>
            <p className="mt-6 text-lg leading-8 text-slate-700 dark:text-slate-300">
              {/* Replace demo testimonials with approved patient reviews in data/clinicData.js. */}
              Use the carousel controls or keyboard arrow keys to browse patient stories.
            </p>
          </div>
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>
    </>
  );
}

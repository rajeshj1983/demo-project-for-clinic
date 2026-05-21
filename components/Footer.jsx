import Link from 'next/link';
import { clinicInfo } from '../data/clinicData';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="container-page grid gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">{clinicInfo.name}</h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600 dark:text-slate-300">{clinicInfo.tagline}</p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-slate-950 dark:text-white">Visit</h3>
          {/* Replace address, phone, email, and hours in data/clinicData.js */}
          <address className="mt-3 not-italic text-sm leading-6 text-slate-600 dark:text-slate-300">
            {clinicInfo.address}<br />
            <a className="focus-ring rounded text-clinic-700 dark:text-clinic-100" href={`tel:${clinicInfo.phone}`}>{clinicInfo.phone}</a><br />
            <a className="focus-ring rounded text-clinic-700 dark:text-clinic-100" href={`mailto:${clinicInfo.email}`}>{clinicInfo.email}</a>
          </address>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-slate-950 dark:text-white">Quick Links</h3>
          <div className="mt-3 grid gap-2 text-sm">
            {['About', 'Services', 'Doctors', 'Contact'].map((label) => (
              <Link key={label} href={`/${label.toLowerCase()}`} className="focus-ring rounded text-slate-600 hover:text-clinic-700 dark:text-slate-300 dark:hover:text-white">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 px-4 py-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        © {new Date().getFullYear()} {clinicInfo.name}. Demo website for presentation purposes.
      </div>
    </footer>
  );
}

import Link from 'next/link';
import PropTypes from 'prop-types';
import { sitePath } from '../lib/sitePath';

export default function DoctorCard({ doctor }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <img src={sitePath(doctor.image)} alt={`Portrait of ${doctor.name}`} className="h-72 w-full object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-950 dark:text-white">{doctor.name}</h3>
        <p className="mt-1 font-semibold text-clinic-700 dark:text-clinic-100">{doctor.specialization}</p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{doctor.credentials}</p>
        <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{doctor.bio}</p>
        <Link href="/contact" className="focus-ring mt-5 inline-flex rounded-full bg-clinic-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-clinic-700">
          Appointment
        </Link>
      </div>
    </article>
  );
}

DoctorCard.propTypes = {
  doctor: PropTypes.shape({
    name: PropTypes.string.isRequired,
    specialization: PropTypes.string.isRequired,
    credentials: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    bio: PropTypes.string.isRequired,
  }).isRequired,
};

import PropTypes from 'prop-types';

const icons = {
  sparkle: '✦',
  shield: '▣',
  align: '≋',
  smile: '☺',
  implant: '+',
};

export default function ServiceCard({ title, description, icon }) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-clinic-50 text-2xl font-black text-clinic-700 group-hover:bg-clinic-600 group-hover:text-white dark:bg-slate-800 dark:text-clinic-100">
        <span aria-hidden="true">{icons[icon] || '•'}</span>
      </div>
      <h3 className="mt-5 text-xl font-bold text-slate-950 dark:text-white">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
    </article>
  );
}

ServiceCard.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  icon: PropTypes.string.isRequired,
};

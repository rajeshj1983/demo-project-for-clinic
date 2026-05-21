import { useState } from 'react';

const initialValues = {
  name: '',
  email: '',
  phone: '',
  preferredDate: '',
  message: '',
};

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = 'Name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = 'Enter a valid email.';
    if (!/^[0-9()+\-\s]{7,}$/.test(values.phone)) nextErrors.phone = 'Enter a valid phone number.';
    if (!values.preferredDate) nextErrors.preferredDate = 'Choose a preferred date.';
    if (values.message.trim().length < 10) nextErrors.message = 'Message must be at least 10 characters.';
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
    if (Object.keys(nextErrors).length === 0) setValues(initialValues);
  };

  const inputClass = 'focus-ring mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white';

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900 sm:p-8" noValidate>
      {submitted && (
        <div className="mb-6 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-100" role="status">
          Thank you. Your appointment request has been received.
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {[
          ['name', 'Name', 'text'],
          ['email', 'Email', 'email'],
          ['phone', 'Phone', 'tel'],
          ['preferredDate', 'Preferred Date', 'date'],
        ].map(([id, label, type]) => (
          <label key={id} className="text-sm font-bold text-slate-700 dark:text-slate-200">
            {label}
            <input
              id={id}
              name={id}
              type={type}
              value={values[id]}
              onChange={(event) => setValues({ ...values, [id]: event.target.value })}
              className={inputClass}
              aria-invalid={Boolean(errors[id])}
              aria-describedby={errors[id] ? `${id}-error` : undefined}
            />
            {errors[id] && <span id={`${id}-error`} className="mt-1 block text-xs text-red-600">{errors[id]}</span>}
          </label>
        ))}
      </div>

      <label className="mt-5 block text-sm font-bold text-slate-700 dark:text-slate-200">
        Message
        <textarea
          id="message"
          name="message"
          rows="5"
          value={values.message}
          onChange={(event) => setValues({ ...values, message: event.target.value })}
          className={inputClass}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && <span id="message-error" className="mt-1 block text-xs text-red-600">{errors.message}</span>}
      </label>

      <button type="submit" className="focus-ring mt-6 w-full rounded-full bg-clinic-600 px-6 py-3 text-base font-bold text-white shadow-soft transition hover:bg-clinic-700 sm:w-auto">
        Send Request
      </button>
    </form>
  );
}

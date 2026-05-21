import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';

export default function TestimonialCarousel({ testimonials }) {
  const [index, setIndex] = useState(0);
  const regionRef = useRef(null);
  const current = testimonials[index];

  const goTo = (nextIndex) => {
    setIndex((nextIndex + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(() => goTo(index + 1), 7000);
    return () => clearInterval(timer);
  }, [index, testimonials.length]);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') goTo(index - 1);
    if (event.key === 'ArrowRight') goTo(index + 1);
  };

  return (
    <section
      ref={regionRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="focus-ring rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900 sm:p-10"
      aria-roledescription="carousel"
      aria-label="Patient testimonials"
    >
      <div aria-live="polite">
        <div className="flex items-center gap-3">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-clinic-600 text-base font-black text-white">
            {current.initials}
          </div>
          <div>
            <p className="font-bold text-slate-950 dark:text-white">{current.name}</p>
            <p className="text-sm text-amber-500" aria-label={`${current.rating} out of 5 stars`}>
              {'★'.repeat(current.rating)}
            </p>
          </div>
        </div>
        <blockquote className="mt-6 text-xl font-semibold leading-9 text-slate-800 dark:text-slate-100">
          “{current.quote}”
        </blockquote>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <button type="button" onClick={() => goTo(index - 1)} className="focus-ring rounded-full border border-slate-200 px-4 py-2 text-sm font-bold dark:border-slate-700" aria-label="Previous testimonial">
          Prev
        </button>
        <div className="flex gap-2" role="tablist" aria-label="Select testimonial">
          {testimonials.map((testimonial, itemIndex) => (
            <button
              key={testimonial.name}
              type="button"
              onClick={() => goTo(itemIndex)}
              className={`focus-ring h-3 w-3 rounded-full ${itemIndex === index ? 'bg-clinic-600' : 'bg-slate-300 dark:bg-slate-700'}`}
              aria-label={`Show testimonial from ${testimonial.name}`}
              aria-selected={itemIndex === index}
            />
          ))}
        </div>
        <button type="button" onClick={() => goTo(index + 1)} className="focus-ring rounded-full border border-slate-200 px-4 py-2 text-sm font-bold dark:border-slate-700" aria-label="Next testimonial">
          Next
        </button>
      </div>
      <p className="sr-only">Use left and right arrow keys to move between testimonials.</p>
    </section>
  );
}

TestimonialCarousel.propTypes = {
  testimonials: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      initials: PropTypes.string.isRequired,
      rating: PropTypes.number.isRequired,
      quote: PropTypes.string.isRequired,
    })
  ).isRequired,
};

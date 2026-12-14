import {useEffect, useState, type FormEvent} from 'react';
import {motion} from 'motion/react';
import {AlertCircle, CheckCircle2, Phone, RotateCcw} from 'lucide-react';
import {BUSINESS_INFO, SERVICES} from '../data/business';

interface ContactFormProps {
  initialVehicleOrServiceNote?: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  vehicle: string;
  service: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  vehicle?: string;
  message?: string;
}

const EMPTY_FORM: FormState = {
  fullName: '',
  email: '',
  phone: '',
  vehicle: '',
  service: '',
  message: '',
};

export function ContactForm({initialVehicleOrServiceNote = ''}: ContactFormProps) {
  const [form, setForm] = useState<FormState>({
    ...EMPTY_FORM,
    service: initialVehicleOrServiceNote,
    message: initialVehicleOrServiceNote
      ? `Service enquiry regarding: ${initialVehicleOrServiceNote}`
      : '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedDemo, setSubmittedDemo] = useState<FormState | null>(null);

  useEffect(() => {
    if (initialVehicleOrServiceNote) {
      setForm((prev) => ({
        ...prev,
        service: initialVehicleOrServiceNote,
        message: `Service enquiry regarding: ${initialVehicleOrServiceNote}`,
      }));
      setSubmittedDemo(null);
    }
  }, [initialVehicleOrServiceNote]);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (!values.vehicle.trim() || values.vehicle.trim().length < 3) {
      nextErrors.vehicle = 'Please enter your vehicle make and model (e.g., 2018 Honda Civic).';
    }

    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a brief message describing your service enquiry.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedDemo({...form});
  };

  const handleReset = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setSubmittedDemo(null);
  };

  const inputBaseClass =
    'mt-2 block w-full rounded-lg border bg-[#0B0C0E] px-3.5 py-2.5 text-sm text-white transition-colors placeholder:text-zinc-500 focus:outline-none focus:ring-1';
  const validBorder = 'border-white/[0.12] focus:border-orange-500 focus:ring-orange-500';
  const errorBorder = 'border-red-500/70 focus:border-red-400 focus:ring-red-400';

  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#14161B] p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/[0.08] pb-5">
        <div>
          <p className="text-sm font-medium text-orange-400">Demonstration Form</p>
          <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Service Enquiry
          </h2>
        </div>
        <span className="text-xs text-zinc-400">Concept Preview · Not Sent to Shop</span>
      </div>

      {submittedDemo ? (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{opacity: 0, y: 8}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
          className="mt-6 rounded-lg border border-orange-500/40 bg-[#1B1E25] p-6"
        >
          <div className="flex items-start gap-3.5">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-orange-400"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Demonstration Confirmation Only
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Your form inputs passed client-side validation. Because this is an{' '}
                <strong className="text-white">unofficial website redesign concept</strong> with no
                backend connected to {BUSINESS_INFO.name},{' '}
                <strong className="text-white">no enquiry was sent or delivered</strong>.
              </p>
            </div>
          </div>

          <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-zinc-400">Full Name</dt>
              <dd className="mt-0.5 font-medium text-white">{submittedDemo.fullName}</dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-400">Email</dt>
              <dd className="mt-0.5 font-medium text-white">{submittedDemo.email}</dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-400">Phone</dt>
              <dd className="mt-0.5 font-mono font-medium text-white tabular-nums">
                {submittedDemo.phone}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-400">Vehicle Make &amp; Model</dt>
              <dd className="mt-0.5 font-medium text-orange-400">{submittedDemo.vehicle}</dd>
            </div>
            {submittedDemo.service && (
              <div className="sm:col-span-2">
                <dt className="text-xs text-zinc-400">Selected Service</dt>
                <dd className="mt-0.5 font-medium text-white">{submittedDemo.service}</dd>
              </div>
            )}
            <div className="sm:col-span-2">
              <dt className="text-xs text-zinc-400">Message</dt>
              <dd className="mt-0.5 text-zinc-200">{submittedDemo.message}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-all duration-150 hover:-translate-y-0.5 hover:bg-orange-400 active:scale-[0.98]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#14161B] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-all duration-150 hover:border-white/30 hover:text-white active:scale-[0.98]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset Form</span>
            </button>
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-zinc-200">
                Full Name <span className="text-orange-400">*</span>
              </label>
              <input
                id="contact-name"
                name="fullName"
                type="text"
                autoComplete="name"
                value={form.fullName}
                onChange={(e) => {
                  setForm({...form, fullName: e.target.value});
                  if (errors.fullName) setErrors({...errors, fullName: undefined});
                }}
                placeholder="Jordan Taylor"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'contact-error-name' : undefined}
                className={`${inputBaseClass} ${errors.fullName ? errorBorder : validBorder}`}
              />
              {errors.fullName && (
                <p
                  id="contact-error-name"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.fullName}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-zinc-200">
                Email <span className="text-orange-400">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => {
                  setForm({...form, email: e.target.value});
                  if (errors.email) setErrors({...errors, email: undefined});
                }}
                placeholder="driver@example.ca"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-error-email' : undefined}
                className={`${inputBaseClass} ${errors.email ? errorBorder : validBorder}`}
              />
              {errors.email && (
                <p
                  id="contact-error-email"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-phone" className="block text-sm font-medium text-zinc-200">
                Phone <span className="text-orange-400">*</span>
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={(e) => {
                  setForm({...form, phone: e.target.value});
                  if (errors.phone) setErrors({...errors, phone: undefined});
                }}
                placeholder="604-555-0199"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'contact-error-phone' : undefined}
                className={`${inputBaseClass} font-mono placeholder:font-sans ${
                  errors.phone ? errorBorder : validBorder
                }`}
              />
              {errors.phone && (
                <p
                  id="contact-error-phone"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-vehicle" className="block text-sm font-medium text-zinc-200">
                Vehicle Make and Model <span className="text-orange-400">*</span>
              </label>
              <input
                id="contact-vehicle"
                name="vehicle"
                type="text"
                value={form.vehicle}
                onChange={(e) => {
                  setForm({...form, vehicle: e.target.value});
                  if (errors.vehicle) setErrors({...errors, vehicle: undefined});
                }}
                placeholder="e.g. 2019 Toyota Corolla"
                aria-invalid={Boolean(errors.vehicle)}
                aria-describedby={errors.vehicle ? 'contact-error-vehicle' : undefined}
                className={`${inputBaseClass} ${errors.vehicle ? errorBorder : validBorder}`}
              />
              {errors.vehicle && (
                <p
                  id="contact-error-vehicle"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.vehicle}</span>
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="contact-service" className="block text-sm font-medium text-zinc-200">
              Service Category (Optional)
            </label>
            <select
              id="contact-service"
              name="service"
              value={form.service}
              onChange={(e) => setForm({...form, service: e.target.value})}
              className={`${inputBaseClass} ${validBorder}`}
            >
              <option value="">Select a service or leave blank</option>
              {SERVICES.map((service) => (
                <option key={service.id} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-zinc-200">
              Message <span className="text-orange-400">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              value={form.message}
              onChange={(e) => {
                setForm({...form, message: e.target.value});
                if (errors.message) setErrors({...errors, message: undefined});
              }}
              placeholder="Tell us what repair, diagnostic, or maintenance service your vehicle needs..."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-error-message' : undefined}
              className={`${inputBaseClass} ${errors.message ? errorBorder : validBorder}`}
            />
            {errors.message && (
              <p
                id="contact-error-message"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.message}</span>
              </p>
            )}
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center">
            <p className="text-xs leading-relaxed text-zinc-400">
              Demonstration form only — no backend connected and no messages are sent to Art&apos;s
              Automotive.
            </p>
            <button
              type="submit"
              className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-orange-500 px-6 py-2.5 text-sm font-semibold text-zinc-950 transition-all duration-150 hover:-translate-y-0.5 hover:bg-orange-400 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 whitespace-nowrap shrink-0"
            >
              Submit Demo Enquiry
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

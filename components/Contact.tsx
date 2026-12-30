'use client';

import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { toast } from 'sonner';
import Dialog from './Dialog';
import { Copy, Check, ArrowUpRight } from 'lucide-react';
import { contact } from '@/data/contact';
import { sendContact } from '@/lib/sendContact';

type Values = {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
};
type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;

const EMPTY: Values = { firstName: '', lastName: '', email: '', message: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MESSAGE_MAX = 2000;

function validate(values: Values): Errors {
  const errors: Errors = {};
  const email = values.email.trim();

  if (!email) errors.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(email))
    errors.email = 'Please enter a valid email address.';

  if (!values.message.trim()) errors.message = 'Please write a message.';

  return errors;
}

const inputClass =
  'w-full rounded-lg border border-line bg-page px-3 py-2 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink disabled:opacity-60 aria-invalid:border-ink aria-invalid:ring-1 aria-invalid:ring-ink';

const labelClass = 'mb-1.5 block text-xs font-medium text-ink';

export default function Contact({ mailEnabled }: { mailEnabled: boolean }) {
  const [open, show] = useState(false),
    [copied, setCopied] = useState(false);
  const [values, setValues] = useState<Values>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [notice, setNotice] = useState('');
  const [sending, setSending] = useState(false);

  const errors = validate(values);
  const showError = (field: Field) =>
    (touched[field] || submitted) && errors[field] ? errors[field] : undefined;

  const onChange =
    (field: Field) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setNotice('');
      setValues((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const onBlur = (field: Field) => () =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    setSubmitted(true);

    if (Object.keys(errors).length > 0) {
      setNotice('Please fix the highlighted fields.');
      const firstInvalid = errors.email ? 'contact-email' : 'contact-message';
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    if (!mailEnabled) {
      const body = [
        values.message,
        '',
        values.firstName + ' ' + values.lastName,
        values.email,
      ].join('\n');
      window.location.href =
        'mailto:' +
        contact.email +
        '?subject=Portfolio%20inquiry&body=' +
        encodeURIComponent(body);
      setNotice(
        `Finish sending in your email app. If it didn't open, email me at ${contact.email}.`
      );
      return;
    }
    setSending(true);
    try {
      const result = await sendContact({
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      });
      if (!result) throw new Error('Mail unavailable');
      toast.success('Message sent. Thank you, I will get back to you soon.');
      show(false);
      setValues(EMPTY);
      setTouched({});
      setSubmitted(false);
    } catch {
      setNotice(
        `Something went wrong. Please try again or email me at ${contact.email}.`
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <small>07 / Contact</small>
      <h2>
        Let’s build something
        <br />
        <em>together.</em>
      </h2>
      <p>
        I’m looking for my first full-time software engineering role. If you
        think I’d be a good fit for your team, I’d love to hear from you.
      </p>
      <div className="actions">
        <button
          className="btn primary"
          onClick={() => {
            setNotice('');
            show(true);
          }}
        >
          Write to me <ArrowUpRight size={16} />
        </button>
        <button
          className="btn"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(contact.email);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            } catch {
              toast.info(contact.email);
            }
          }}
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? 'Copied' : 'Copy email'}
        </button>
      </div>
      <a href={'mailto:' + contact.email}>{contact.email}</a>
      <div className="links">
        {contact.socials.slice(0, 2).map((s) => (
          <a key={s.label} href={s.href}>
            {s.label} ↗
          </a>
        ))}
        <a href="/resume.pdf">Résumé ↗</a>
      </div>
      {open && (
        <Dialog title="Write to Shivani" close={() => show(false)}>
          <h3>Write to me</h3>
          <form onSubmit={onSubmit} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-first" className={labelClass}>
                  First Name
                </label>
                <input
                  id="contact-first"
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  maxLength={60}
                  value={values.firstName}
                  onChange={onChange('firstName')}
                  disabled={sending}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="contact-last" className={labelClass}>
                  Last Name
                </label>
                <input
                  id="contact-last"
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  maxLength={60}
                  value={values.lastName}
                  onChange={onChange('lastName')}
                  disabled={sending}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-email" className={labelClass}>
                Email <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={120}
                required
                value={values.email}
                onChange={onChange('email')}
                onBlur={onBlur('email')}
                disabled={sending}
                aria-invalid={Boolean(showError('email'))}
                aria-describedby={
                  showError('email') ? 'contact-email-error' : undefined
                }
                className={inputClass}
              />
              {showError('email') && (
                <p
                  id="contact-email-error"
                  role="alert"
                  className="text-ink mt-1.5 text-xs font-medium"
                >
                  {showError('email')}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className={labelClass}>
                Message <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                maxLength={MESSAGE_MAX}
                required
                value={values.message}
                onChange={onChange('message')}
                onBlur={onBlur('message')}
                disabled={sending}
                aria-invalid={Boolean(showError('message'))}
                aria-describedby={
                  showError('message') ? 'contact-message-error' : undefined
                }
                className={`${inputClass} resize-y`}
              />
              <div className="mt-1.5 flex justify-between gap-4">
                <p
                  id="contact-message-error"
                  role={showError('message') ? 'alert' : undefined}
                  className="text-ink text-xs font-medium"
                >
                  {showError('message')}
                </p>
                <p className="text-muted text-xs">
                  {values.message.length}/{MESSAGE_MAX}
                </p>
              </div>
            </div>

            {notice && <p role="status">{notice}</p>}
            <div className="flex justify-end">
              <button
                className="btn primary"
                type="submit"
                disabled={sending}
                aria-busy={sending}
              >
                {sending
                  ? 'Sending…'
                  : mailEnabled
                    ? 'Send message'
                    : 'Open email draft'}
              </button>
            </div>
          </form>
        </Dialog>
      )}
    </>
  );
}

import { useState } from 'react';
import { Send } from 'lucide-react';
import { profile } from '../data/profile';

const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;
const empty = { name: '', email: '', message: '' };

export function validate(v) {
  const errors = {};
  if (v.name.trim().length < 2) errors.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) errors.email = 'Enter an email address like name@example.com.';
  if (v.message.trim().length < 10) errors.message = 'Write a message of at least 10 characters.';
  return errors;
}

const fields = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Your email', type: 'email', autoComplete: 'email' },
  { name: 'message', label: 'Message', multiline: true },
];

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState({ kind: 'idle', text: '' });

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
    setResult({ kind: 'idle', text: '' });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstBad = Object.keys(found)[0];
    if (firstBad) {
      e.target.elements[firstBad].focus();
      return;
    }
    if (endpoint) {
      setResult({ kind: 'sending', text: '' });
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error('Request failed');
        setValues(empty);
        setResult({ kind: 'ok', text: 'Message sent. Thank you for getting in touch.' });
      } catch {
        setResult({ kind: 'bad', text: 'The message was not sent. Check your connection and try again.' });
      }
    } else if (profile.email) {
      const subject = encodeURIComponent(`Portfolio message from ${values.name}`);
      const body = encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setResult({ kind: 'ok', text: `Your email app should open with a draft. Press send there, or write to ${profile.email}.` });
    } else {
      setResult({ kind: 'bad', text: 'Nothing was sent: this form is not connected to an inbox yet.' });
    }
  };

  return (
    <form noValidate onSubmit={onSubmit} className="card space-y-5 p-7">
      {fields.map((f) => {
        const Control = f.multiline ? 'textarea' : 'input';
        const id = `cf-${f.name}`;
        return (
          <div key={f.name}>
            <label htmlFor={id} className="mb-2 block font-semibold">{f.label}</label>
            <Control
              id={id} name={f.name} value={values[f.name]} onChange={onChange} className="field"
              {...(f.multiline ? { rows: 5 } : { type: f.type, autoComplete: f.autoComplete })}
              aria-invalid={Boolean(errors[f.name])} aria-describedby={errors[f.name] ? `${id}-error` : undefined}
            />
            {errors[f.name] && <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-rose-700">{errors[f.name]}</p>}
          </div>
        );
      })}
      <button type="submit" className="btn btn-primary" disabled={result.kind === 'sending'}>
        <Send size={18} /> {result.kind === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p role="status" className={`font-semibold ${result.kind === 'bad' ? 'text-rose-700' : 'text-steel'}`}>{result.text}</p>
    </form>
  );
}

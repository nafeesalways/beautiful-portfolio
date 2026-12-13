import { useState, type FormEvent } from 'react';
import { Check, Send } from 'lucide-react';

// The owner's EmailJS account delivers messages to his inbox; these three IDs are public by design.
const EMAILJS = { service: 'service_kmf7srw', template: 'template_1wvr1j8', publicKey: 'br6B0NL6-tYg9bedZ' } as const;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = 'idle' | 'sending' | 'sent' | 'failed';

/** Returns the first problem with a message, or null when it can be sent. */
export function validateMessage(name: string, email: string, message: string): string | null {
  if (!name.trim() || name.length > 100) return 'Please enter your name (up to 100 characters).';
  if (!EMAIL_PATTERN.test(email.trim()) || email.length > 255) return 'Please enter a valid email address.';
  if (message.trim().length < 10) return 'Please write a message of at least 10 characters.';
  if (message.length > 2000) return 'Please keep your message under 2000 characters.';
  return null;
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? ''), email = String(data.get('email') ?? ''), message = String(data.get('message') ?? '');
    const problem = validateMessage(name, email, message);
    if (problem) { setError(problem); setStatus('idle'); return; }
    setError(null); setStatus('sending');
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ service_id: EMAILJS.service, template_id: EMAILJS.template, user_id: EMAILJS.publicKey,
          // The template's own field names come first; the aliases cover the common EmailJS defaults.
          template_params: { 'Your Name': name.trim(), email: email.trim(), message: message.trim(), name: name.trim(), from_name: name.trim(), from_email: email.trim(), reply_to: email.trim() } }),
      });
      if (!response.ok) throw new Error(`EmailJS responded ${response.status}`);
      form.reset(); setStatus('sent');
    } catch {
      setStatus('failed');
    }
  }

  return <form className="contact-form" onSubmit={submit} noValidate>
    <label>Your name<input name="name" type="text" autoComplete="name" maxLength={100} placeholder="Your name" required/></label>
    <label>Your email<input name="email" type="email" autoComplete="email" maxLength={255} placeholder="you@example.com" required/></label>
    <label>Message<textarea name="message" rows={5} maxLength={2000} placeholder="Tell me a little about your idea…" required/></label>
    <button className="pixel-button" type="submit" disabled={status === 'sending'}>{status === 'sent' ? <Check size={16}/> : <Send size={16}/>} {status === 'sending' ? 'Sending…' : 'Send message'}</button>
    <p className="form-status" role="status" aria-live="polite" data-state={error ? 'failed' : status}>
      {error ?? (status === 'sent' ? "Message sent! I'll get back to you soon." : status === 'failed' ? 'Something went wrong. Please try again or email me directly.' : '')}
    </p>
  </form>;
}

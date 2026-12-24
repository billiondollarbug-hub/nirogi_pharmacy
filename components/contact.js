'use client';

import { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState('');
  const [failed, setFailed] = useState(false);
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    setStatus('');
    setFailed(false);

    const data = new FormData(event.currentTarget);
    const body = {
      name: data.get('name'),
      email: data.get('email'),
      purpose: data.get('purpose'),
      message: data.get('message') || '',
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const result = await res.json();

      if (res.ok) {
        setStatus('Thank you! Your enquiry has been sent. We will get back to you soon.');
        event.target.reset();
      } else {
        setFailed(true);
        setStatus(result.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setFailed(true);
      setStatus('Could not send your message. Please check your connection and try again.');
    } finally {
      setSending(false);
    }
  }

  return (
<form className="contact-form" onSubmit={handleSubmit}>
<div className="form-grid">
<div className="form-field">
<label htmlFor="contact-name">Your name *</label>
<input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Enter your name" required />
</div>
<div className="form-field">
<label htmlFor="contact-email">Email address *</label>
<input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
</div>
</div>
<div className="form-field">
<label htmlFor="contact-purpose">What would you like to do? *</label>
<select defaultValue="" id="contact-purpose" name="purpose" required>
<option value="">Select an option</option>
<option value="Book a demo">Book a demo</option>
<option value="Ask about Nirogi">Ask about Nirogi</option>
<option value="Discuss plans and pricing">Discuss plans and pricing</option>
<option value="Something else">Something else</option>
</select>
</div>
<div className="form-field">
<label htmlFor="contact-message">Message</label>
<textarea id="contact-message" name="message" placeholder="Tell us about your pharmacy or what you would like to know.">
</textarea>
</div>
<button className="btn" type="submit" disabled={sending}>
  {sending ? 'Sending...' : 'Book a demo'} <span>→</span>
</button>
<div className={failed ? 'form-status error' : 'form-status'} role="status" aria-live="polite">{status}</div>
</form>
  );
}

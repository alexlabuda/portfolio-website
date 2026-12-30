"use client";

import { useState, FormEvent, useRef } from 'react';

const contactLinks = [
  { label: 'Email', text: 'alexlabuda@gmail.com', href: 'mailto:alexlabuda@gmail.com' },
  { label: 'Meeting', text: 'Schedule a meeting', href: 'mailto:alexlabuda@gmail.com?subject=Meeting%20Request' },
  { label: 'LinkedIn', text: 'linkedin.com/in/alex-labuda', href: 'https://www.linkedin.com/in/alex-labuda' },
  { label: 'GitHub', text: 'github.com/alexlabuda', href: 'https://github.com/alexlabuda' },
];

type FieldError = {
  message: string;
};

type FormErrors = {
  first_name?: FieldError;
  last_name?: FieldError;
  email?: FieldError;
  subject?: FieldError;
  message?: FieldError;
  terms?: FieldError;
};

// Shared look for the text fields. The outline is dark enough to see on white.
const fieldClasses = (hasError: boolean): string =>
  `mt-1.5 block w-full rounded border bg-white px-3 py-2.5 ${hasError ? 'border-red-700' : 'border-gray-500'}`;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    subject: '',
    message: '',
    terms: true
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const statusRef = useRef<HTMLDivElement>(null);

  // Returns the errors, in the order the fields appear on the page
  const validateForm = (): FormErrors => {
    const errors: FormErrors = {};

    // First name validation
    if (!formData.first_name.trim()) {
      errors.first_name = { message: 'First name is required' };
    } else if (formData.first_name.trim().length < 2) {
      errors.first_name = { message: 'First name must be at least 2 characters' };
    }

    // Last name validation
    if (!formData.last_name.trim()) {
      errors.last_name = { message: 'Last name is required' };
    } else if (formData.last_name.trim().length < 2) {
      errors.last_name = { message: 'Last name must be at least 2 characters' };
    }

    // Email validation
    if (!formData.email.trim()) {
      errors.email = { message: 'Email is required' };
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      errors.email = { message: 'Invalid email address' };
    }

    // Subject validation
    if (!formData.subject.trim()) {
      errors.subject = { message: 'Subject is required' };
    } else if (formData.subject.trim().length < 3) {
      errors.subject = { message: 'Subject must be at least 3 characters' };
    }

    // Message validation
    if (!formData.message.trim()) {
      errors.message = { message: 'Message is required' };
    } else if (formData.message.trim().length < 10) {
      errors.message = { message: 'Message must be at least 10 characters' };
    }

    // Terms validation
    if (!formData.terms) {
      errors.terms = { message: 'You must agree to the terms' };
    }

    setFormErrors(errors);
    return errors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
      
      // Clear error for this field when changed
      if (formErrors[name as keyof FormErrors]) {
        setFormErrors(prev => ({
          ...prev,
          [name]: undefined
        }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
      
      // Clear error for this field when changed
      if (formErrors[name as keyof FormErrors]) {
        setFormErrors(prev => ({
          ...prev,
          [name]: undefined
        }));
      }
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const errors: FormErrors = { ...formErrors };
    
    // Validate individual field on blur
    switch (name) {
      case 'first_name':
        if (!value.trim()) {
          errors.first_name = { message: 'First name is required' };
        } else if (value.trim().length < 2) {
          errors.first_name = { message: 'First name must be at least 2 characters' };
        } else {
          delete errors.first_name;
        }
        break;
      case 'last_name':
        if (!value.trim()) {
          errors.last_name = { message: 'Last name is required' };
        } else if (value.trim().length < 2) {
          errors.last_name = { message: 'Last name must be at least 2 characters' };
        } else {
          delete errors.last_name;
        }
        break;
      case 'email':
        if (!value.trim()) {
          errors.email = { message: 'Email is required' };
        } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
          errors.email = { message: 'Invalid email address' };
        } else {
          delete errors.email;
        }
        break;
      case 'subject':
        if (!value.trim()) {
          errors.subject = { message: 'Subject is required' };
        } else if (value.trim().length < 3) {
          errors.subject = { message: 'Subject must be at least 3 characters' };
        } else {
          delete errors.subject;
        }
        break;
      case 'message':
        if (!value.trim()) {
          errors.message = { message: 'Message is required' };
        } else if (value.trim().length < 10) {
          errors.message = { message: 'Message must be at least 10 characters' };
        } else {
          delete errors.message;
        }
        break;
      case 'terms':
        if (type === 'checkbox' && !(e.target as HTMLInputElement).checked) {
          errors.terms = { message: 'You must agree to the terms' };
        } else {
          delete errors.terms;
        }
        break;
    }
    
    setFormErrors(errors);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Validate all fields before submission
    const [firstErrorField] = Object.keys(validateForm());
    if (firstErrorField) {
      document.getElementById(firstErrorField)?.focus();
      return;
    }
    
    // Hidden field that only bots fill in. Formspree drops messages where it has a value.
    const honeypot = new FormData(e.currentTarget).get('_gotcha');
    
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('https://formspree.io/f/xnnpbnnz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, _gotcha: honeypot }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        // Reset form
        setFormData({
          first_name: '',
          last_name: '',
          email: '',
          subject: '',
          message: '',
          terms: true
        });
        setFormErrors({});
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      
      // Scroll status message into view and focus for screen readers
      if (statusRef.current) {
        statusRef.current.focus();
      }
    }
  };

  return (
    <div className="page-width py-12 sm:py-16">
      <h1 className="text-title">Get in touch</h1>
      <p className="mt-5 max-w-2xl text-xl leading-relaxed">
        Questions about marketing measurement, or want to compare notes? I&apos;d like to hear from you.
      </p>

      <div className="mt-12 grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
        <section aria-labelledby="contact-form-heading">
          <h2 className="text-heading" id="contact-form-heading">Send a message</h2>
          <div
            ref={statusRef}
            aria-live="polite"
            aria-atomic="true"
            tabIndex={-1}
            className="sr-only"
          >
            {submitStatus === 'success' ? 'Your message has been sent successfully.' : ''}
            {submitStatus === 'error' ? 'There was an error sending your message.' : ''}
          </div>

          <div className="mt-6">
            {submitStatus === 'success' ? (
              <div className="border-t-2 border-ink pt-5" role="status">
                <h3 className="text-subheading">Message sent</h3>
                <p className="mt-2">Thank you for reaching out. I&apos;ll get back to you as soon as possible.</p>
                <button type="button" onClick={() => setSubmitStatus('idle')} className="text-link mt-4">
                  Send another message
                </button>
              </div>
            ) : (
            <form 
              onSubmit={handleSubmit} 
              className="flex flex-col h-full"
              aria-labelledby="contact-form-heading"
              noValidate
            >
              {submitStatus === 'error' && (
                <div 
                  className="mb-6 border-l-4 border-red-700 bg-panel p-4" 
                  role="alert"
                >
                  <p>There was a problem sending your message. Please try again or email me directly.</p>
                </div>
              )}
              
              <div className="space-y-6 flex-grow">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="first_name" className="block text-base font-semibold">
                      First name
                    </label>
                    <input
                      type="text"
                      name="first_name"
                      id="first_name"
                      value={formData.first_name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-required="true"
                      aria-invalid={formErrors.first_name ? "true" : "false"}
                      aria-describedby={formErrors.first_name ? "first_name-error" : undefined}
                      required
                      className={fieldClasses(Boolean(formErrors.first_name))}
                    />
                    {formErrors.first_name && (
                      <p className="mt-1 text-base text-red-700" id="first_name-error">
                        {formErrors.first_name.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="last_name" className="block text-base font-semibold">
                      Last name
                    </label>
                    <input
                      type="text"
                      name="last_name"
                      id="last_name"
                      value={formData.last_name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-required="true"
                      aria-invalid={formErrors.last_name ? "true" : "false"}
                      aria-describedby={formErrors.last_name ? "last_name-error" : undefined}
                      required
                      className={fieldClasses(Boolean(formErrors.last_name))}
                    />
                    {formErrors.last_name && (
                      <p className="mt-1 text-base text-red-700" id="last_name-error">
                        {formErrors.last_name.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-base font-semibold">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-required="true"
                    aria-invalid={formErrors.email ? "true" : "false"}
                    aria-describedby={formErrors.email ? "email-error" : undefined}
                    required
                    className={fieldClasses(Boolean(formErrors.email))}
                  />
                  {formErrors.email && (
                    <p className="mt-1 text-base text-red-700" id="email-error">
                      {formErrors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="subject" className="block text-base font-semibold">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    id="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-required="true"
                    aria-invalid={formErrors.subject ? "true" : "false"}
                    aria-describedby={formErrors.subject ? "subject-error" : undefined}
                    required
                    className={fieldClasses(Boolean(formErrors.subject))}
                  />
                  {formErrors.subject && (
                    <p className="mt-1 text-base text-red-700" id="subject-error">
                      {formErrors.subject.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-base font-semibold">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={8}
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-required="true"
                    aria-invalid={formErrors.message ? "true" : "false"}
                    aria-describedby={formErrors.message ? "message-error" : undefined}
                    required
                    className={`${fieldClasses(Boolean(formErrors.message))} h-[200px]`}
                  ></textarea>
                  {formErrors.message && (
                    <p className="mt-1 text-base text-red-700" id="message-error">
                      {formErrors.message.message}
                    </p>
                  )}
                </div>

                {/* Honeypot field to prevent spam */}
                <div className="hidden" aria-hidden="true">
                  <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
                </div>
              </div>

              <div className="mt-auto pt-6">
                <div className="flex items-start mb-6">
                  <div className="flex h-6 items-center">
                    <input
                      id="terms"
                      name="terms"
                      type="checkbox"
                      checked={formData.terms}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-required="true"
                      aria-invalid={formErrors.terms ? "true" : "false"}
                      aria-describedby={formErrors.terms ? "terms-error" : undefined}
                      required
                      className="h-5 w-5 accent-primary-600"
                    />
                  </div>
                  <div className="ml-3">
                    <label htmlFor="terms" className="text-base">
                      I agree to receiving communications from Alex Labuda
                    </label>
                    {formErrors.terms && (
                      <p className="mt-1 text-base text-red-700" id="terms-error">
                        {formErrors.terms.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    // Keep focus in the current field while pressing. Otherwise its error message appears
                    // first and moves this button out from under the pointer, so the click is lost.
                    onMouseDown={(e) => e.preventDefault()}
                    className="rounded bg-primary-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-75"
                  >
                    {isSubmitting ? 'Sending...' : 'Send message'}
                  </button>
                </div>
              </div>
            </form>
            )}
          </div>
        </section>

        <section aria-labelledby="other-ways-heading">
          <h2 id="other-ways-heading" className="text-heading">Other ways to reach me</h2>
          <dl className="mt-6 divide-y divide-rule border-y border-rule">
            {contactLinks.map(({ label, text, href }) => (
              <div key={label} className="py-4">
                <dt className="text-base text-muted">{label}</dt>
                <dd>
                  <a href={href} className="text-link">{text}</a>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}

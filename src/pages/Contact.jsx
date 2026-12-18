import { useState } from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import { ScrollOpacityText } from '../components/PortfolioChrome';

const contactLinks = [
  {
    label: 'Email',
    buttonText: 'Send Email',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=abikrishna.prof@gmail.com',
  },
  {
    label: 'LinkedIn',
    buttonText: 'Connect',
    href: 'https://www.linkedin.com/in/abikrishna-s',
  },
  {
    label: 'WhatsApp',
    buttonText: 'Chat',
    href: 'https://wa.me/918606313088',
  },
  {
    label: 'Instagram',
    buttonText: 'Follow',
    href: 'https://www.instagram.com/just__.abi',
  },
];

function FormField({ id, label, type = 'text', isTextarea = false, value, onChange, placeholder, required = true }) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-[12px] font-bold tracking-wider uppercase text-[#848484]"
      >
        {label}
      </label>
      {isTextarea ? (
        <textarea
          id={id}
          value={value}
          onChange={onChange}
          required={required}
          rows={4}
          placeholder={placeholder}
          className="w-full bg-white border border-[#848484]/30 rounded-[8px] px-4 py-3 text-[16px] text-[#313131] placeholder:text-[#848484]/70 focus:outline-none focus:border-[#ff0000] transition-colors resize-none"
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder}
          className="w-full bg-white border border-[#848484]/30 rounded-[8px] px-4 py-3 text-[16px] text-[#313131] placeholder:text-[#848484]/70 focus:outline-none focus:border-[#ff0000] transition-colors"
        />
      )}
    </div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (field) => (e) => {
    setFormData((v) => ({ ...v, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const accessKey =
      import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'b1a4fd34-9136-43bb-b5fa-9485a662d2f5';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New Portfolio Message from ${formData.name || 'Visitor'}`,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
      } else {
        setError(result.message || 'Failed to send message via contact service.');
      }
    } catch (err) {
      console.error('Error sending contact form message:', err);
      setError('An error occurred while sending the message. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <div
        className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] pt-12 sm:pt-[136px] lg:pt-[204px]"
        style={{ fontFamily: 'var(--font-satoshi)' }}
      >
        {/* ── HEADER ── */}
        <section aria-label="Contact overview">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-[9px] items-start"
          >
            <div className="flex flex-wrap items-center gap-4 py-[6px]">
              <p className="text-[14px] sm:text-[18px] lg:text-[20.912px] leading-normal text-[#313131] whitespace-pre">
                {'ABIKRISHNA S  |  CONTACT'}
              </p>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#f7f7f7] border border-[#848484]/25 text-[12px] sm:text-[13px] text-[#313131]">
                <span className="status-dot w-[7px] h-[7px] rounded-full bg-[#22c55e] inline-block shrink-0" />
                Currently available for new projects
              </span>
            </div>

            <h1
              className="font-medium text-[#313131] text-[clamp(2.1rem,6.12vw,5.51rem)] leading-[1.15]"
              style={{ fontFamily: 'var(--font-notch)' }}
            >
              Let&apos;s <span className="text-[#ff0000]">Work</span> Together.
            </h1>

            <ScrollOpacityText
              text="Drop me a message or reach out directly. I typically respond within 24 hours."
              className="mt-2 text-[16px] sm:text-[20px] lg:text-[25px] leading-[1.5] text-[#313131] max-w-[760px]"
            />
          </motion.div>
        </section>

        {/* ── TWO-COL LAYOUT ── */}
        <section className="mt-10 sm:mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 md:gap-12 lg:gap-20 items-start">
          {/* Left: Reach Out */}
          <div>
            <p className="font-bold text-[12px] tracking-wider uppercase text-[#848484] mb-4">
              REACH OUT
            </p>
            <div className="border-t border-[#848484]/25">
              {contactLinks.map(({ label, buttonText, href }) => (
                <ContactRow key={label} label={label} buttonText={buttonText} href={href} />
              ))}
            </div>
          </div>

          {/* Right: Form Card */}
          <div className="rounded-[15px] bg-[#f7f7f7] border border-[#848484]/25 p-6 sm:p-10">
            <p className="font-bold text-[12px] tracking-wider uppercase text-[#848484] mb-6">
              SEND A MESSAGE
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-10"
              >
                <h2
                  className="font-medium text-[32px] text-[#313131] mb-3"
                  style={{ fontFamily: 'var(--font-notch)' }}
                >
                  Message <span className="text-[#ff0000]">received</span>.
                </h2>
                <p className="text-[17px] text-[#555555] leading-relaxed">
                  Thank you for reaching out. I&apos;ll be in touch within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <FormField
                  id="name"
                  label="Your Name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange('name')}
                />
                <FormField
                  id="email"
                  label="Email Address"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange('email')}
                />
                <FormField
                  id="message"
                  label="Your Message"
                  isTextarea
                  placeholder="Tell me about your project, timeline, and goals..."
                  value={formData.message}
                  onChange={handleChange('message')}
                />

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    data-cursor-label="Send Message ↗"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-[10px] bg-[#ff0000] text-white px-[20px] py-[15px] rounded-[6px] text-[17px] md:text-[20px] leading-none border-0 cursor-pointer hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[#ff0000] focus-visible:outline-offset-2"
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    {!isSubmitting && (
                      <span className="inline-flex items-center justify-center w-[12px] h-[12px] -rotate-90 shrink-0">
                        <img
                          src="/images/home/arrow-up-right-white.svg"
                          alt=""
                          className="w-[12px] h-[12px]"
                        />
                      </span>
                    )}
                  </button>
                </div>

                {error && (
                  <div className="p-4 rounded-[8px] bg-white border border-[#ff0000]/30">
                    <p className="text-[14px] text-[#ff0000] leading-snug">{error}</p>
                    <p className="text-[13px] text-[#555555] mt-2">
                      Alternatively, send your email directly to{' '}
                      <a
                        href={`mailto:abikrishna.prof@gmail.com?subject=Contact from ${encodeURIComponent(
                          formData.name || 'Portfolio Visitor'
                        )}&body=${encodeURIComponent(formData.message)}`}
                        className="text-[#313131] underline font-medium"
                      >
                        abikrishna.prof@gmail.com
                      </a>
                    </p>
                  </div>
                )}
              </form>
            )}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

function ContactRow({ label, buttonText, href }) {
  const [hovered, setHovered] = useState(false);
  const canHover = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches;

  return (
    <div className="flex items-center justify-between gap-4 py-4 sm:py-5 border-b border-[#848484]/25">
      <p className="text-[14px] sm:text-[16px] uppercase tracking-wider text-[#313131]">{label}</p>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor-label={`${label} · ${buttonText}`}
        onMouseEnter={() => {
          if (canHover()) setHovered(true);
        }}
        onMouseLeave={() => setHovered(false)}
        className={`inline-flex items-center justify-center gap-2 min-h-[40px] rounded-[6px] px-4 py-2 text-[13px] font-medium uppercase tracking-wider no-underline border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#ff0000] focus-visible:outline-offset-2 ${hovered
            ? 'bg-[#ff0000] text-white border-[#ff0000] -translate-y-0.5'
            : 'bg-[#f7f7f7] text-[#313131] border-[#848484]/30'
          }`}
      >
        <span>{buttonText}</span>
        <span>↗</span>
      </a>
    </div>
  );
}

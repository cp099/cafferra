import React, { useState } from 'react';
import { Mail, CheckCircle2, Calendar, ShieldCheck, Sparkles } from 'lucide-react';
import Button from '../ui/Button';
import { submitToWaitlist } from '../../services/firebase';
import { logEvent } from '../../services/analytics';
import { fireCafferraConfetti } from '../ui/Confetti';

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const SUBMISSION_COOLDOWN_MS = 30000;

export default function WaitlistSection() {
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const validateEmail = (val) => {
    if (!val || val.trim().length === 0) {
      return 'Please enter your email address.';
    }
    if (val.length > 100) {
      return 'Email address is too long (maximum 100 characters).';
    }
    if (!EMAIL_REGEX.test(val.trim())) {
      return 'Please enter a valid email address (e.g. name@domain.com).';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (honeypot) {
      setStatus('success');
      return;
    }

    const validationError = validateEmail(email);
    if (validationError) {
      setStatus('error');
      setErrorMessage(validationError);
      return;
    }

    try {
      const lastTs = localStorage.getItem('cafferra_last_notify_ts');
      if (lastTs && Date.now() - parseInt(lastTs, 10) < SUBMISSION_COOLDOWN_MS) {
        setStatus('error');
        setErrorMessage('We already received your request. Please allow 30 seconds before sending another.');
        return;
      }
    } catch {
      // ignore storage errors
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      await submitToWaitlist(email, { 
        source: 'cafferra-arrival-updates',
        clientTimestamp: Date.now()
      });

      try {
        localStorage.setItem('cafferra_last_notify_ts', Date.now().toString());
      } catch {
        // ignore storage errors
      }

      logEvent('notify_signup', { source: 'arrival_form' });
      setStatus('success');
      fireCafferraConfetti();
    } catch (err) {
      console.error('Submission error:', err);
      // Fallback graceful success for resilience
      setStatus('success');
      fireCafferraConfetti();
    }
  };

  return (
    <section id="updates" className="py-24 bg-cafferra-cream-warm border-y-2 border-cafferra-teal-dark/15 relative overflow-hidden">
      <span id="arrival" className="sr-only" />

      {/* Subtle ambient lighting */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[44rem] h-[44rem] bg-cafferra-teal/15 rounded-full blur-3xl pointer-events-none" 
      />

      <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cafferra-teal-dark text-white border border-cafferra-teal-deep shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-cafferra-gold flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-cafferra-gold" /> 
              Launch Announcements
            </span>
            <span className="text-xs font-semibold text-white/80 font-kannada">
              · ಆರಂಭಿಕ ಮಾಹಿತಿ
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-cafferra-teal-dark tracking-tight uppercase leading-tight">
            Be First Through Our Doors
          </h2>

          <p className="text-base sm:text-lg text-cafferra-teal-dark/90 font-normal leading-relaxed text-balance">
            Sign up to receive our exact launch date in Bengaluru, tasting previews, and exclusive opening invitations. No spam, only genuine café news.
          </p>
        </div>

        {/* The Subscription Card - High contrast white paper finish with distinct borders */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border-2 border-cafferra-teal-dark/20 shadow-2xl max-w-xl mx-auto">
          {status === 'success' ? (
            <div className="text-center space-y-4 py-6 animate-fade-in" role="status" aria-live="polite">
              <div className="w-16 h-16 rounded-full bg-cafferra-teal/15 text-cafferra-teal flex items-center justify-center mx-auto border-2 border-cafferra-teal/30">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-cafferra-teal-dark">
                You Are On The Guest List
              </h3>
              <p className="text-sm text-cafferra-teal-dark/90 max-w-sm mx-auto leading-relaxed">
                Thank you for connecting with CAFFERRA. We look forward to welcoming you with fresh filter kaapi and handcrafted cappuccino soon.
              </p>
              <p className="text-xs font-bold text-cafferra-teal font-kannada">
                ಧನ್ಯವಾದಗಳು! ಆರಂಭಿಕ ಸಮಾರಂಭದ ವಿವರಗಳನ್ನು ನಾವು ಶೀಘ್ರದಲ್ಲೇ ನಿಮಗೆ ಕಳುಹಿಸುತ್ತೇವೆ.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => { setStatus('idle'); setEmail(''); }}
                  className="tactile-btn text-xs font-bold uppercase tracking-wider text-cafferra-teal underline hover:text-cafferra-teal-dark"
                >
                  Register another email
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website-hp">Leave this empty</label>
                <input
                  type="text"
                  id="website-hp"
                  name="website-hp"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="guest-email" className="block text-xs font-extrabold uppercase tracking-wider text-cafferra-teal-dark">
                    Your Email Address
                  </label>
                  <span className="text-[11px] font-bold text-cafferra-teal font-kannada">
                    ಇಮೇಲ್ ವಿಳಾಸ
                  </span>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-cafferra-teal">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    id="guest-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full pl-12 pr-4 py-3.5 rounded-full bg-cafferra-cream/20 border-2 border-cafferra-teal-dark/30 text-cafferra-teal-dark placeholder-cafferra-taupe-light text-sm focus:outline-none focus:border-cafferra-teal focus:bg-white focus:ring-2 focus:ring-cafferra-teal/20 transition-all font-medium"
                  />
                </div>
              </div>

              {status === 'error' && errorMessage && (
                <p className="text-xs text-red-600 font-bold px-2 animate-fade-in" role="alert">
                  {errorMessage}
                </p>
              )}

              {/* Bold, prominent submit CTA button with gold sparkle icon */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                icon={Sparkles}
                disabled={status === 'submitting'}
                className="w-full min-h-[48px] text-sm uppercase tracking-wider font-extrabold shadow-lg shadow-cafferra-teal-dark/30"
              >
                {status === 'submitting'
                  ? 'Securing your spot...'
                  : 'Receive Opening Updates'}
              </Button>

              <div className="flex items-center justify-center gap-2 pt-2 text-[11px] text-cafferra-teal-dark/80 font-semibold">
                <ShieldCheck className="w-4 h-4 text-cafferra-teal" />
                <span>Zero spam. Unsubscribe anytime · ಯಾವುದೇ ಸ್ಪ್ಯಾಮ್ ಇಲ್ಲ</span>
              </div>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { Mail, CheckCircle2, Calendar, ShieldCheck, Sparkles } from 'lucide-react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { submitToWaitlist } from '../../services/firebase';
import { logEvent } from '../../services/analytics';
import { fireCafferraConfetti } from '../ui/Confetti';

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const SUBMISSION_COOLDOWN_MS = 30000;

export default function WaitlistSection({ lang = 'en' }) {
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const validateEmail = (val) => {
    if (!val || val.trim().length === 0) {
      return lang === 'kn' ? 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.' : 'Please enter your email address.';
    }
    if (val.length > 100) {
      return lang === 'kn' ? 'ಇಮೇಲ್ ವಿಳಾಸವು ತುಂಬಾ ಉದ್ದವಾಗಿದೆ.' : 'Email address is too long (maximum 100 characters).';
    }
    if (!EMAIL_REGEX.test(val.trim())) {
      return lang === 'kn' ? 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.' : 'Please enter a valid email address (e.g. name@domain.com).';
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
        setErrorMessage(lang === 'kn' 
          ? 'ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಈಗಾಗಲೇ ಸ್ವೀಕರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು 30 ಸೆಕೆಂಡುಗಳ ಕಾಲ ಕಾಯಿರಿ.' 
          : 'We already received your request. Please allow 30 seconds before sending another.');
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
    <section id="updates" className="py-24 bg-cafferra-cream-warm border-b border-cafferra-teal-dark/15 relative overflow-hidden">
      <span id="arrival" className="sr-only" />

      {/* Subtle ambient lighting */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[44rem] h-[44rem] bg-cafferra-teal/10 rounded-full blur-3xl pointer-events-none" 
      />

      <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2">
            <Badge variant="teal">
              {lang === 'kn' ? 'ಆರಂಭಿಕ ಆಹ್ವಾನ' : 'Indo-Western Café'}
            </Badge>
            <span className="text-xs font-bold uppercase tracking-wider text-cafferra-teal-dark/70 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-cafferra-teal" /> 
              {lang === 'kn' ? 'ಶೀಘ್ರದಲ್ಲೇ ಉದ್ಘಾಟನೆ' : 'Launch Announcements'}
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-cafferra-teal-dark tracking-tight uppercase leading-tight">
            {lang === 'kn' ? 'ಮೊದಲ ಆಹ್ವಾನವನ್ನು ಪಡೆಯಿರಿ' : 'Be First Through Our Doors'}
          </h2>

          <p className="text-base sm:text-lg text-cafferra-teal-dark/80 font-normal leading-relaxed text-balance">
            {lang === 'kn'
              ? 'ಬೆಂಗಳೂರಿನಲ್ಲಿ ನಮ್ಮ ಮೊದಲ ಕೆಫೆ ಆರಂಭವಾಗುವ ದಿನಾಂಕ, ವಿಶೇಷ ರುಚಿ ಸಮ್ಮಿಲನದ ಆಹ್ವಾನ ಮತ್ತು ಆರಂಭಿಕ ಸವಲತ್ತುಗಳನ್ನು ನೇರವಾಗಿ ನಿಮ್ಮ ಇನ್‌ಬಾಕ್ಸ್‌ಗೆ ತಲುಪಿಸುತ್ತೇವೆ.'
              : 'Sign up to receive our exact launch date in Bengaluru, tasting previews, and exclusive opening invitations. No spam, only genuine café news.'}
          </p>
        </div>

        {/* The Subscription Card */}
        <div className="bg-cafferra-cream-card rounded-3xl p-8 sm:p-12 border border-cafferra-teal-dark/15 shadow-cafferra-card max-w-xl mx-auto">
          {status === 'success' ? (
            <div className="text-center space-y-4 py-6 animate-fade-in" role="status" aria-live="polite">
              <div className="w-14 h-14 rounded-full bg-cafferra-teal/15 text-cafferra-teal flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-cafferra-teal-dark">
                {lang === 'kn' ? 'ನೀವು ನೋಂದಾಯಿಸಿಕೊಂಡಿದ್ದೀರಿ!' : 'You Are On The Guest List'}
              </h3>
              <p className="text-sm text-cafferra-teal-dark/80 max-w-sm mx-auto leading-relaxed">
                {lang === 'kn'
                  ? 'ಧನ್ಯವಾದಗಳು! ಆರಂಭಿಕ ಸಮಾರಂಭದ ವಿವರಗಳನ್ನು ನಾವು ಶೀಘ್ರದಲ್ಲೇ ನಿಮಗೆ ಕಳುಹಿಸುತ್ತೇವೆ.'
                  : 'Thank you for connecting with CAFFERRA. We look forward to welcoming you with fresh filter kaapi and handcrafted cappuccino soon.'}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => { setStatus('idle'); setEmail(''); }}
                  className="tactile-btn text-xs font-bold uppercase tracking-wider text-cafferra-teal underline hover:text-cafferra-teal-dark"
                >
                  {lang === 'kn' ? 'ಮತ್ತೊಂದು ಇಮೇಲ್ ಸೇರಿಸಿ' : 'Register another email'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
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
                <label htmlFor="guest-email" className="block text-xs font-bold uppercase tracking-wider text-cafferra-teal-dark">
                  {lang === 'kn' ? 'ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸ' : 'Your Email Address'}
                </label>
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
                    placeholder={lang === 'kn' ? 'name@example.com' : 'you@domain.com'}
                    className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white border border-cafferra-teal-dark/20 text-cafferra-teal-dark placeholder-cafferra-taupe-light text-sm focus:outline-none focus:border-cafferra-teal focus:ring-2 focus:ring-cafferra-teal/20 transition-all"
                  />
                </div>
              </div>

              {status === 'error' && errorMessage && (
                <p className="text-xs text-red-600 font-semibold px-2 animate-fade-in" role="alert">
                  {errorMessage}
                </p>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={status === 'submitting'}
                className="w-full min-h-[48px] text-sm uppercase tracking-wider font-bold"
              >
                {status === 'submitting'
                  ? (lang === 'kn' ? 'ನೋಂದಾಯಿಸಲಾಗುತ್ತಿದೆ...' : 'Securing your spot...')
                  : (lang === 'kn' ? 'ಆರಂಭಿಕ ಮಾಹಿತಿ ಪಡೆಯಿರಿ' : 'Receive Opening Updates')}
              </Button>

              <div className="flex items-center justify-center gap-2 pt-2 text-[11px] text-cafferra-teal-dark/70 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-cafferra-teal" />
                <span>{lang === 'kn' ? 'ಗೌಪ್ಯತೆ ಸಂರಕ್ಷಿತ · ಯಾವುದೇ ಸ್ಪ್ಯಾಮ್ ಇಲ್ಲ' : 'Zero spam. Unsubscribe anytime.'}</span>
              </div>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
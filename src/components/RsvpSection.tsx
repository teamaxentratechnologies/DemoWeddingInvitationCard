import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, MessageCircle, Send } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerFlourish, FloralDivider } from './Ornaments';

interface RsvpFormState {
  guestName: string;
  mobile: string;
  guestCount: string;
  selectedEvents: string[];
  message: string;
}

interface FormErrors {
  guestName?: string;
  mobile?: string;
  selectedEvents?: string;
}

function buildWhatsAppUrl(data: RsvpFormState): string {
  const couple = `${weddingConfig.couple.groomFirst} & ${weddingConfig.couple.brideFirst}`;
  const eventsText = data.selectedEvents.join(', ');

  const lines = [
    `Namaste! RSVP for ${couple}'s Wedding (${weddingConfig.date.displayDate})`,
    '',
    `Guest Name: ${data.guestName.trim()}`,
    `Mobile Number: ${data.mobile.trim()}`,
    `Number of Guests: ${data.guestCount}`,
    `Functions Attending: ${eventsText}`,
  ];

  if (data.message.trim()) {
    lines.push(`Special Message: ${data.message.trim()}`);
  }

  lines.push('', 'Looking forward to celebrating with both families!');

  const number = weddingConfig.rsvp.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/**
 * Functional RSVP confirmation form with strict validation and genuine WhatsApp
 * pre-filled message integration (transparently noting that no database is used).
 */
export function RsvpSection() {
  const [form, setForm] = useState<RsvpFormState>({
    guestName: '',
    mobile: '',
    guestCount: '2',
    selectedEvents: ['Wedding Ceremony', 'Reception'],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const toggleEvent = (eventName: string) => {
    setForm((prev) => {
      const exists = prev.selectedEvents.includes(eventName);
      return {
        ...prev,
        selectedEvents: exists
          ? prev.selectedEvents.filter((item) => item !== eventName)
          : [...prev.selectedEvents, eventName],
      };
    });
    if (errors.selectedEvents) {
      setErrors((prev) => ({ ...prev, selectedEvents: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.guestName.trim() || form.guestName.trim().length < 2) {
      nextErrors.guestName = 'Please enter your full name.';
    }
    const digits = form.mobile.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (form.selectedEvents.length === 0) {
      nextErrors.selectedEvents = 'Please select at least one wedding function.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    const url = buildWhatsAppUrl(form);
    setSubmittedUrl(url);
    // Use an anchor click compatible with iFrame/popup blockers rather than window.open directly
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    setSubmittedUrl(null);
  };

  return (
    <section
      id="rsvp"
      className="relative paper-texture py-20 sm:py-28 lg:py-32 px-5 sm:px-8 overflow-x-clip"
    >
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-12 sm:mb-14">
          <p className="text-xs uppercase tracking-[0.26em] text-[#8F6B24]">
            Kindly Reply By {weddingConfig.rsvp.replyByDate}
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.25rem,4.5vw,3.6rem)] font-medium text-[#3A0E19] leading-[1.1]">
            RSVP Confirmation
          </h2>
          <FloralDivider className="my-5" />
          <p className="text-[15px] sm:text-base text-[#5C4448] leading-relaxed max-w-xl mx-auto">
            Please share your attendance details below. Submitting opens
            WhatsApp with your pre-filled RSVP message ready to send directly to
            our family coordinator.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative border border-[#C49A45]/45 bg-[#FBF7F0] p-7 sm:p-11 md:p-12 shadow-[0_18px_45px_rgba(42,24,27,0.06)]"
        >
          <CornerFlourish
            position="tl"
            color="#B08633"
            className="absolute top-1.5 left-1.5 h-10 w-10 opacity-75"
          />
          <CornerFlourish
            position="br"
            color="#B08633"
            className="absolute bottom-1.5 right-1.5 h-10 w-10 opacity-75"
          />

          <AnimatePresence mode="wait">
            {submittedUrl ? (
              <motion.div
                key="rsvp-success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center text-center py-6"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 16 }}
                  className="h-16 w-16 rounded-full border border-[#B08633] bg-[#5B1426] text-[#DFC27D] flex items-center justify-center mb-6"
                >
                  <Check className="h-8 w-8" strokeWidth={1.6} />
                </motion.div>

                <h3 className="font-serif text-3xl sm:text-4xl text-[#3A0E19]">
                  Thank You, {form.guestName.trim()}
                </h3>
                <p className="mt-3 max-w-md text-[15px] text-[#5C4448] leading-relaxed">
                  Your RSVP message is prepared for{' '}
                  <span className="font-medium text-[#2A181B]">
                    {weddingConfig.rsvp.contactDisplay}
                  </span>
                  . Please tap send inside WhatsApp to complete your reply.
                </p>

                <div className="mt-6 w-full max-w-md border-y border-[#E8DAC5] py-4 text-sm text-[#5C4448] space-y-1.5 text-left">
                  <p>
                    <span className="text-[#8F6B24] uppercase tracking-[0.14em] text-[11px] mr-2">
                      Guests
                    </span>
                    <span className="text-[#2A181B] font-medium tabular-nums">
                      {form.guestCount}
                    </span>
                  </p>
                  <p>
                    <span className="text-[#8F6B24] uppercase tracking-[0.14em] text-[11px] mr-2">
                      Functions
                    </span>
                    <span className="text-[#2A181B]">
                      {form.selectedEvents.join(', ')}
                    </span>
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#5B1426] hover:bg-[#3A0E19] text-[#FBF7F0] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Open WhatsApp Again</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="border border-[#B08633]/60 hover:border-[#5B1426] text-[#3A0E19] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer"
                  >
                    Edit Details
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="rsvp-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#8F6B24] mb-2"
                    >
                      Guest Name *
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      value={form.guestName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, guestName: e.target.value }));
                        if (errors.guestName) {
                          setErrors((prev) => ({ ...prev, guestName: undefined }));
                        }
                      }}
                      placeholder="Your full name"
                      className="w-full border border-[#C49A45]/45 bg-[#FFFDF9] px-4 py-3 text-sm text-[#2A181B] placeholder:text-[#9A8487] focus:border-[#5B1426] focus:outline-none focus:ring-1 focus:ring-[#5B1426]"
                    />
                    {errors.guestName && (
                      <p className="mt-1.5 text-xs text-[#8C1D2C]">{errors.guestName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-mobile"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#8F6B24] mb-2"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="rsvp-mobile"
                      type="tel"
                      value={form.mobile}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, mobile: e.target.value }));
                        if (errors.mobile) {
                          setErrors((prev) => ({ ...prev, mobile: undefined }));
                        }
                      }}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full border border-[#C49A45]/45 bg-[#FFFDF9] px-4 py-3 text-sm text-[#2A181B] placeholder:text-[#9A8487] focus:border-[#5B1426] focus:outline-none focus:ring-1 focus:ring-[#5B1426] tabular-nums"
                    />
                    {errors.mobile && (
                      <p className="mt-1.5 text-xs text-[#8C1D2C]">{errors.mobile}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rsvp-guests"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#8F6B24] mb-2"
                  >
                    Number of Guests
                  </label>
                  <select
                    id="rsvp-guests"
                    value={form.guestCount}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, guestCount: e.target.value }))
                    }
                    className="w-full sm:w-56 border border-[#C49A45]/45 bg-[#FFFDF9] px-4 py-3 text-sm text-[#2A181B] focus:border-[#5B1426] focus:outline-none focus:ring-1 focus:ring-[#5B1426] tabular-nums"
                  >
                    {['1', '2', '3', '4', '5', '6+'].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === '1' ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>

                <fieldset>
                  <legend className="block text-[11px] uppercase tracking-[0.18em] text-[#8F6B24] mb-3">
                    Which functions will you attend? *
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {weddingConfig.events.map((ev) => {
                      const checked = form.selectedEvents.includes(ev.name);
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          onClick={() => toggleEvent(ev.name)}
                          aria-pressed={checked}
                          className={`flex items-center justify-between px-4 py-3 text-left text-sm border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A45] ${
                            checked
                              ? 'border-[#5B1426] bg-[#5B1426] text-[#FBF7F0]'
                              : 'border-[#C49A45]/40 bg-[#FFFDF9] text-[#2A181B] hover:border-[#5B1426]'
                          }`}
                        >
                          <span className="truncate">{ev.name}</span>
                          <span
                            className={`h-4 w-4 shrink-0 ml-2 border flex items-center justify-center ${
                              checked
                                ? 'border-[#DFC27D] text-[#DFC27D]'
                                : 'border-[#C49A45]/60'
                            }`}
                          >
                            {checked && <Check className="h-3 w-3" strokeWidth={2.5} />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.selectedEvents && (
                    <p className="mt-2 text-xs text-[#8C1D2C]">
                      {errors.selectedEvents}
                    </p>
                  )}
                </fieldset>

                <div>
                  <label
                    htmlFor="rsvp-message"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#8F6B24] mb-2"
                  >
                    Special Message or Wishes
                  </label>
                  <textarea
                    id="rsvp-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share your blessings, song request, or dietary note..."
                    className="w-full border border-[#C49A45]/45 bg-[#FFFDF9] px-4 py-3 text-sm text-[#2A181B] placeholder:text-[#9A8487] focus:border-[#5B1426] focus:outline-none focus:ring-1 focus:ring-[#5B1426] resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col items-center gap-3">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#5B1426] hover:bg-[#3A0E19] text-[#FBF7F0] px-10 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A45]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Submit RSVP via WhatsApp</span>
                  </button>
                  <p className="text-xs text-[#5C4448] text-center">
                    Opens WhatsApp directly with your details pre-filled — no
                    account or database storage required.
                  </p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { FiX } from 'react-icons/fi';
import Magnetic from '../common/Magnetic';
import IosEmoji from '../common/IosEmoji';

function getAvatarUrl(name, image) {
  if (image && !image.includes('pravatar')) {
    return image;
  }
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'User')}&background=random&size=256`;
}

function TestimonialAvatar({ name, image }) {
  const avatarUrl = getAvatarUrl(name, image);
  return (
    <div className="w-10 h-10 rounded-full overflow-hidden border-[2.5px] border-[#111111] bg-[#FFD60A] shrink-0">
      <img src={avatarUrl} alt={name} className="w-full h-full object-cover" loading="lazy" />
    </div>
  );
}

const CARD_TOP_ACCENTS = ['#FFD60A', '#38BDF8', '#4ADE80', '#A78BFA', '#FF8A00'];

function ComicTestimonialCard({ testimonial, accentBg }) {
  return (
    <div className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[380px] rounded-[20px] border-[3.5px] border-[#111111] bg-[#FFF8E7] shadow-[5px_5px_0px_#111111] overflow-hidden flex flex-col">
      <div
        className="px-5 py-2 border-b-[3px] border-[#111111] flex items-center justify-center gap-2"
        style={{ backgroundColor: accentBg }}
      >
        <div
          className="text-lg tracking-widest relative inline-block bg-clip-text text-transparent"
          style={{
            backgroundImage: `linear-gradient(to right, #111111 ${(testimonial.rating / 5) * 100}%, rgba(17,17,17,0.22) ${(testimonial.rating / 5) * 100}%)`,
          }}
        >
          ★★★★★
        </div>
        <span className="font-mono font-black text-xs text-[#111111]">
          {Number(testimonial.rating).toFixed(1)}
        </span>
      </div>

      <div className="p-5 flex flex-col gap-4 flex-1 justify-between">
        <p className="font-body font-semibold text-xs md:text-sm leading-relaxed text-[#111111] text-center">
          &ldquo;{testimonial.text}&rdquo;
        </p>

        <div className="flex items-center justify-start gap-3 pt-3 border-t-[2.5px] border-dashed border-[#111111]/35">
          <TestimonialAvatar name={testimonial.name} image={testimonial.image} />
          <div className="flex flex-col items-start">
            <span className="font-display uppercase text-sm tracking-wide text-[#111111]">
              {testimonial.name}
            </span>
            <span className="font-mono text-[10px] font-bold uppercase text-[#111111]/70">
              {testimonial.role}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const sectionRef = useRef(null);
  const closeTimerRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [hoverRating, setHoverRating] = useState(0);

  const [formData, setFormData] = useState({
    name: '',
    role: '',
    rating: 0,
    message: '',
  });

  const fetchTestimonials = async () => {
    if (!supabase) return;
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .eq('approved', true)
        .order('created_at', { ascending: false });

      if (!error && Array.isArray(data)) {
        setTestimonials(data.map((item) => ({ ...item, text: item.message })));
      }
    } catch (err) {
      console.error('Failed to fetch testimonials:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!supabase) {
      setStatusMessage({ type: 'error', text: 'Testimonials service is currently unavailable.' });
      return;
    }

    if (formData.rating === 0) {
      setStatusMessage({ type: 'error', text: 'Please select a rating (stars) before submitting.' });
      return;
    }

    setIsSubmitting(true);
    try {
      const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name.trim())}&background=random&size=256`;

      const { error } = await supabase
        .from('testimonials')
        .insert([
          {
            name: formData.name.trim(),
            role: formData.role.trim(),
            rating: formData.rating,
            message: formData.message.trim(),
            image: avatarUrl,
            approved: true,
          },
        ]);

      if (error) {
        console.error(error);
        setStatusMessage({ type: 'error', text: 'Failed to submit testimonial. Please try again.' });
        return;
      }

      setFormData({ name: '', role: '', rating: 0, message: '' });
      fetchTestimonials();
      setStatusMessage({ type: 'success', text: 'Thank you! Your testimonial has been added.' });

      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      closeTimerRef.current = window.setTimeout(() => {
        setIsModalOpen(false);
        setStatusMessage(null);
        if (sectionRef.current) {
          sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 1500);
    } catch (err) {
      console.error(err);
      setStatusMessage({ type: 'error', text: 'An unexpected error occurred. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (!supabase) return undefined;
    let cancelled = false;

    const load = async () => {
      try {
        const { data, error } = await supabase
          .from('testimonials')
          .select('*')
          .eq('approved', true)
          .order('created_at', { ascending: false });

        if (!cancelled && !error && Array.isArray(data)) {
          setTestimonials(data.map((item) => ({ ...item, text: item.message })));
        }
      } catch (err) {
        console.error('Failed to fetch testimonials:', err);
      }
    };

    load();

    const channel = supabase
      .channel('testimonials-live')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'testimonials' }, () => {
        load();
      })
      .subscribe();
    return () => {
      cancelled = true;
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      supabase.removeChannel(channel);
    };
  }, []);

  const repeatToFill = (items, minCount = 4) => {
    if (items.length === 0) return [];
    const base = [];
    while (base.length < minCount) {
      base.push(...items);
    }
    return [...base, ...base];
  };

  const row1 = repeatToFill(testimonials);
  const row2 = repeatToFill([...testimonials].reverse());

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative z-20 w-full border-b-[4px] border-[#111111]"
    >
      <div className="relative w-full comic-halftone-pink pt-20 md:pt-28 pb-20 md:pb-24 overflow-hidden">
        {/* Heading */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-10 mb-12 relative z-30">
          <div className="relative flex flex-col items-center text-center">
            <span className="inline-block mb-3 px-3.5 py-1 rounded-full bg-[#FFD60A] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] font-mono text-[11px] font-black uppercase tracking-[0.2em] text-[#111111]">
              PEER REVIEWS & FEEDBACK
            </span>
            <h2
              className="comic-stroke-title uppercase"
              style={{ fontSize: 'clamp(3rem, 7.5vw, 6.2rem)' }}
            >
              WHAT PEOPLE <span style={{ color: '#FFD60A' }}>SAY</span>
            </h2>

            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden md:block absolute right-8 lg:right-24 -top-4"
            >
              <IosEmoji emoji="😍" size={96} />
            </motion.div>

            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              className="hidden md:block absolute left-8 lg:left-24 -bottom-4"
            >
              <IosEmoji emoji="😲" size={88} />
            </motion.div>
          </div>
        </div>

        {/* Marquee */}
        {testimonials.length > 0 && (
          <div className="relative flex flex-col gap-6 w-full overflow-hidden py-4 z-20">
            <motion.div
              className="flex gap-6 px-3"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ ease: 'linear', duration: 40, repeat: Infinity }}
              style={{ width: 'max-content' }}
            >
              {row1.map((testimonial, idx) => (
                <ComicTestimonialCard
                  key={`r1-${testimonial.id ?? testimonial.name}-${idx}`}
                  testimonial={testimonial}
                  accentBg={CARD_TOP_ACCENTS[idx % CARD_TOP_ACCENTS.length]}
                />
              ))}
            </motion.div>

            <motion.div
              className="flex gap-6 px-3"
              animate={{ x: ['-50%', '0%'] }}
              transition={{ ease: 'linear', duration: 45, repeat: Infinity }}
              style={{ width: 'max-content' }}
            >
              {row2.map((testimonial, idx) => (
                <ComicTestimonialCard
                  key={`r2-${testimonial.id ?? testimonial.name}-${idx}`}
                  testimonial={testimonial}
                  accentBg={CARD_TOP_ACCENTS[(idx + 2) % CARD_TOP_ACCENTS.length]}
                />
              ))}
            </motion.div>
          </div>
        )}

        {/* CTA + Submission Form */}
        <div className="relative mt-14 md:mt-20 w-full max-w-6xl mx-auto px-5 sm:px-6 z-30 flex items-center justify-center">
          <motion.div layout className="w-full flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-20">
            <motion.div layout className="flex flex-col items-center text-center max-w-md w-full bg-[#FFF8E7] border-[4px] border-[#111111] rounded-[24px] p-6 sm:p-8 shadow-[7px_7px_0px_#111111]">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="mb-4"
              >
                <IosEmoji emoji="🤝" size={110} />
              </motion.div>

              <h3 className="font-display uppercase text-3xl sm:text-4xl text-[#111111] leading-none">
                Share Your <span className="text-[#FF5D8F]">Experience</span>
              </h3>

              <p className="mt-3 font-body font-medium text-sm text-[#111111]/85 leading-relaxed">
                Your words help shape meaningful collaborations and inspire future work experiences.
              </p>

              <AnimatePresence mode="popLayout">
                {!isModalOpen && (
                  <Magnetic>
                    <motion.button
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      onClick={() => setIsModalOpen(true)}
                      whileHover={{ y: -2 }}
                      whileTap={{ x: 3, y: 3 }}
                      className="mt-6 px-6 py-3 rounded-full border-[3px] border-[#111111] bg-[#FFD60A] shadow-[4px_4px_0px_#111111] font-mono text-[11px] font-black uppercase tracking-[0.12em] text-[#111111] cursor-pointer hover:bg-[#38BDF8] transition-colors"
                    >
                      Share Your Experience
                    </motion.button>
                  </Magnetic>
                )}
              </AnimatePresence>
            </motion.div>

            <AnimatePresence mode="popLayout">
              {isModalOpen && (
                <motion.div
                  initial={{ opacity: 0, x: 36 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 36 }}
                  transition={{ duration: 0.4 }}
                  className="w-full max-w-lg lg:w-1/2"
                >
                  <div className="relative w-full bg-[#FFF8E7] border-[4px] border-[#111111] rounded-[24px] p-6 sm:p-8 shadow-[8px_8px_0px_#111111]">
                    <button
                      onClick={() => {
                        setIsModalOpen(false);
                        setStatusMessage(null);
                      }}
                      aria-label="Close form"
                      className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#FF5D8F] border-[2.5px] border-[#111111] shadow-[2px_2px_0px_#111111] flex items-center justify-center text-[#111111] cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                    >
                      <FiX className="w-4 h-4 stroke-[3]" />
                    </button>

                    <h3 className="text-2xl md:text-3xl font-display uppercase mb-6 text-[#111111]">
                      Share Your Experience
                    </h3>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="font-mono text-[11px] font-black uppercase tracking-wider text-[#111111]">
                          Your Name
                        </label>
                        <input
                          required
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full border-[3px] border-[#111111] bg-white rounded-xl px-4 py-2.5 font-body font-medium text-[#111111] focus:outline-none focus:bg-[#FFD60A]/25"
                          placeholder="You are?"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="font-mono text-[11px] font-black uppercase tracking-wider text-[#111111]">
                          Role
                        </label>
                        <input
                          required
                          type="text"
                          value={formData.role}
                          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                          className="w-full border-[3px] border-[#111111] bg-white rounded-xl px-4 py-2.5 font-body font-medium text-[#111111] focus:outline-none focus:bg-[#FFD60A]/25"
                          placeholder="What are you to lalith?"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="font-mono text-[11px] font-black uppercase tracking-wider text-[#111111]">
                          Rating
                        </label>
                        <div className="flex gap-2">
                          {[1, 2, 3, 4, 5].map((star) => {
                            const activeRating = hoverRating || formData.rating;
                            return (
                              <div
                                key={star}
                                className="relative text-3xl cursor-pointer"
                                onMouseLeave={() => setHoverRating(0)}
                              >
                                <span className="text-[#111111]/20">★</span>
                                <div
                                  className="absolute top-0 left-0 w-1/2 h-full z-10"
                                  onMouseEnter={() => setHoverRating(star - 0.5)}
                                  onClick={() => setFormData({ ...formData, rating: star - 0.5 })}
                                />
                                <div
                                  className="absolute top-0 right-0 w-1/2 h-full z-10"
                                  onMouseEnter={() => setHoverRating(star)}
                                  onClick={() => setFormData({ ...formData, rating: star })}
                                />
                                <div
                                  className="absolute top-0 left-0 h-full overflow-hidden pointer-events-none text-[#FFD60A] transition-all"
                                  style={{
                                    width: activeRating >= star ? '100%' : activeRating >= star - 0.5 ? '50%' : '0%',
                                    WebkitTextStroke: '1px #111111',
                                  }}
                                >
                                  ★
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="font-mono text-[11px] font-black uppercase tracking-wider text-[#111111]">
                          Your Message
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full border-[3px] border-[#111111] bg-white rounded-xl px-4 py-2.5 font-body font-medium text-[#111111] focus:outline-none focus:bg-[#FFD60A]/25 resize-none"
                          placeholder="Working with Lalith was..."
                        />
                      </div>

                      {statusMessage && (
                        <div
                          className={`p-3 rounded-xl border-[2.5px] border-[#111111] font-mono text-xs font-bold ${
                            statusMessage.type === 'error' ? 'bg-[#FF5D8F] text-[#111111]' : 'bg-[#4ADE80] text-[#111111]'
                          }`}
                        >
                          {statusMessage.text}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`mt-2 w-full rounded-full border-[3px] border-[#111111] bg-[#111111] text-[#FFD60A] shadow-[4px_4px_0px_#38BDF8] font-mono text-xs font-black uppercase tracking-wider py-3.5 transition-all ${
                          isSubmitting
                            ? 'opacity-60 cursor-wait'
                            : 'cursor-pointer hover:bg-[#FFD60A] hover:text-[#111111] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none'
                        }`}
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit Testimonial'}
                      </button>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

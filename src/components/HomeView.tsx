import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  BUSINESS_SERVICES_CARDS,
  COUNTRY_CODES,
  COUNTRY_OPTIONS,
  EDITORIAL_SLIDES,
  ESTATES_IMAGE,
  HERO_IMAGE,
  MEMBER_TESTIMONIALS,
  MEMBERSHIP_SERVICES_CARDS,
  NOTED_ARTICLES,
  TRAVEL_IMAGE,
} from '../data/quintessentiallyData';
import type {
  AboutSectionId,
  DivisionId,
  EnquirySubmission,
  EnquiryTeamId,
  NotedArticle,
  RoutePage,
} from '../types/quintessentially';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  onNavigate: (page: RoutePage) => void;
  onSelectDivision: (divisionId: DivisionId) => void;
  onSelectAboutSection: (section: AboutSectionId) => void;
  onOpenArticle: (article: NotedArticle) => void;
  onOpenEnquiry: (teamId?: EnquiryTeamId) => void;
  onSaveEnquiry: (enquiry: EnquirySubmission) => void;
}

function useRevealRef() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

export function HomeView({
  onNavigate,
  onSelectDivision,
  onSelectAboutSection,
  onOpenArticle,
  onOpenEnquiry,
  onSaveEnquiry,
}: HomeViewProps) {
  const gridReveal = useRevealRef();
  const membershipReveal = useRevealRef();
  const businessReveal = useRevealRef();
  const testimonialsReveal = useRevealRef();
  const contactReveal = useRevealRef();

  // Editorial 3rd-card nested slide state
  const [editorialSlideIdx, setEditorialSlideIdx] = useState(0);
  const [editorialPaused, setEditorialPaused] = useState(false);

  // Membership horizontal slider ref + scroll position state
  const membershipScrollRef = useRef<HTMLDivElement>(null);
  const [membershipProgress, setMembershipProgress] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  // Testimonials carousel state
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [testimonialPaused, setTestimonialPaused] = useState(false);

  // Inline Private Membership Enquiry Form state
  const [salutation, setSalutation] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [country, setCountry] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('44');
  const [phone, setPhone] = useState('');
  const [howHeard, setHowHeard] = useState('');
  const [message, setMessage] = useState('');
  const [newsletterOptIn, setNewsletterOptIn] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Auto-advance editorial card slides unless paused or reduced-motion preferred
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || editorialPaused) return;

    const timer = window.setInterval(() => {
      setEditorialSlideIdx((prev) => (prev + 1) % EDITORIAL_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [editorialPaused]);

  // Auto-advance testimonials unless paused or reduced-motion preferred
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || testimonialPaused) return;

    const timer = window.setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % MEMBER_TESTIMONIALS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [testimonialPaused]);

  const updateMembershipScrollMetrics = () => {
    const el = membershipScrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft < maxScroll - 4);
    setMembershipProgress(maxScroll > 0 ? Math.min(1, el.scrollLeft / maxScroll) : 0);
  };

  useEffect(() => {
    updateMembershipScrollMetrics();
    window.addEventListener('resize', updateMembershipScrollMetrics);
    return () => window.removeEventListener('resize', updateMembershipScrollMetrics);
  }, []);

  const scrollMembershipCarousel = (direction: 'prev' | 'next') => {
    const el = membershipScrollRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.75, 620);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const handleOpenEditorialSlide = (slug: string) => {
    const match = NOTED_ARTICLES.find((a) => a.slug === slug) ?? NOTED_ARTICLES[0];
    onOpenArticle(match);
  };

  const handleOpenServiceCard = (page: RoutePage, divisionId?: DivisionId) => {
    if (divisionId) {
      onSelectDivision(divisionId);
    }
    onNavigate(page);
  };

  const handleInlineFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!firstName.trim() || !lastName.trim()) {
      setFormError('Please enter your first and last name.');
      return;
    }
    if (!country) {
      setFormError('Please select your country of residence.');
      return;
    }
    if (!emailValid) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!phone.trim()) {
      setFormError('Please enter your phone number.');
      return;
    }
    if (!message.trim()) {
      setFormError('Please let us know how we can help you.');
      return;
    }
    if (!termsAccepted) {
      setFormError('Please confirm that you agree with the Terms & Conditions and Privacy Policy.');
      return;
    }

    setFormError(null);
    setIsSubmitting(true);

    const payload: EnquirySubmission = {
      id: `INQ-${Math.floor(1000 + Math.random() * 9000)}`,
      teamId: 'individual',
      teamLabel: 'Private Membership',
      salutation: salutation || undefined,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      country,
      email: trimmedEmail,
      countryCode,
      phone: phone.trim(),
      howDidYouHear: howHeard.trim() || undefined,
      newsletterOptIn,
      notes: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    window.setTimeout(() => {
      onSaveEnquiry(payload);
      setIsSubmitting(false);
      setFormSubmitted(true);
    }, 650);
  };

  return (
    <div className="bg-white text-[#191919]">
      {/* SECTION 1: Split Hero (#home_hero_scrollable) */}
      <section
        id="home_hero_scrollable"
        className="bg-[#191919] text-[#F2F2F2] w-full overflow-hidden"
      >
        <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-12 items-center min-h-[560px] lg:min-h-[680px]">
          {/* Mobile image first (matching order-reverse on mobile) */}
          <div className="md:hidden w-full aspect-[4/3] bg-[#191919] overflow-hidden">
            <ResilientImage
              src={HERO_IMAGE}
              alt="Private concierge lounge overlooking limestone cliffs and quiet waters"
              className="w-full h-full object-cover"
              loading="eager"
              fetchPriority="high"
            />
          </div>

          {/* Left Copy Column */}
          <div className="md:col-span-6 lg:col-span-6 px-5 sm:px-10 lg:px-16 py-10 md:py-16 flex justify-center md:justify-end">
            <div className="w-full max-w-[597px]">
              <h1 className="q-hero-stagger-1 font-editorial text-[34px] sm:text-[46px] lg:text-[59px] leading-[1.2] lg:leading-[72px] text-[#F2F2F2] mb-6 lg:mb-8">
                Expect the best.
                <br />
                <i className="italic">Experience better.</i>
              </h1>
              <p className="q-hero-stagger-2 text-[14px] sm:text-[16px] leading-[22px] sm:leading-[24px] text-[#F2F2F2]/90">
                For 25 years we have been the ultimate destination for discerning individuals and
                businesses seeking industry-leading concierge services worldwide. From exclusive
                access to travel planning, our lifestyle managers do it all with unparalleled
                personalisation and attention to detail. We don’t just save you time and effort,
                we elevate every aspect your life.
              </p>

              <div className="q-hero-stagger-3 mt-8 lg:mt-10 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('membership')}
                  className="q-btn-white-filled w-full sm:w-auto"
                >
                  Private membership
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('corporate')}
                  className="q-btn-dark-cutout w-full sm:w-auto"
                >
                  Corporate membership
                </button>
              </div>
            </div>
          </div>

          {/* Right Split Feature Image on Desktop */}
          <div className="hidden md:block md:col-span-6 lg:col-span-6 h-full min-h-[560px] lg:min-h-[680px] bg-[#191919]">
            <ResilientImage
              src={HERO_IMAGE}
              alt="Discerning private concierge salon at Quintessentially"
              className="w-full h-full object-cover object-center"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: 3-Column Showcase Grid (#homepage-grid-section) */}
      <section
        ref={gridReveal.ref}
        id="homepage-grid-section"
        className={`pt-10 md:pt-20 pb-6 q-reveal ${gridReveal.visible ? 'q-reveal-visible' : ''}`}
      >
        <div className="max-w-[1920px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 lg:gap-4 items-stretch">
            {/* Card 1: Private membership */}
            <article className="bg-white q-card-shadow flex flex-col justify-between relative">
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('membership')}
                  className="block w-full aspect-square overflow-hidden bg-[#191919]"
                  aria-label="Explore Private membership"
                >
                  <ResilientImage
                    src={TRAVEL_IMAGE}
                    alt="Private concierge travel and balcony dining experiences"
                    className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                  />
                </button>
                <div className="p-6 xl:p-10 pb-24">
                  <h2 className="font-editorial text-[26px] xl:text-[39px] leading-[1.2] text-[#191919] mb-5">
                    <button
                      type="button"
                      onClick={() => onNavigate('membership')}
                      className="text-left hover:opacity-75 transition-opacity"
                    >
                      Private membership
                    </button>
                  </h2>
                  <p className="text-[16px] leading-[21px] text-[#666666]">
                    Bespoke concierge and lifestyle management services for discerning individuals
                    seeking highly personalised, one-to-one attention, access to the inaccessible,
                    and the invaluable gift of time.
                  </p>
                </div>
              </div>
              <div className="px-6 xl:px-10 pb-8 xl:pb-10">
                <button
                  type="button"
                  onClick={() => onNavigate('membership')}
                  className="q-btn-black-outline w-full sm:w-auto"
                >
                  Learn more
                </button>
              </div>
            </article>

            {/* Card 2: Corporate membership */}
            <article className="bg-white q-card-shadow flex flex-col justify-between relative">
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('corporate')}
                  className="block w-full aspect-square overflow-hidden bg-[#191919]"
                  aria-label="Explore Corporate membership"
                >
                  <ResilientImage
                    src={ESTATES_IMAGE}
                    alt="Corporate membership hospitality and executive salon"
                    className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                  />
                </button>
                <div className="p-6 xl:p-10 pb-24">
                  <h2 className="font-editorial text-[26px] xl:text-[39px] leading-[1.2] text-[#191919] mb-5">
                    <button
                      type="button"
                      onClick={() => onNavigate('corporate')}
                      className="text-left hover:opacity-75 transition-opacity"
                    >
                      Corporate membership
                    </button>
                  </h2>
                  <p className="text-[16px] leading-[21px] text-[#666666]">
                    Extending our service beyond individuals, we leverage our unique positioning to
                    help brands and businesses better serve and connect with their audiences and
                    staff.
                  </p>
                </div>
              </div>
              <div className="px-6 xl:px-10 pb-8 xl:pb-10">
                <button
                  type="button"
                  onClick={() => onNavigate('corporate')}
                  className="q-btn-black-outline w-full sm:w-auto"
                >
                  Learn more
                </button>
              </div>
            </article>

            {/* Card 3: Editorial (with horizontal sliding 4-slide top image story carousel) */}
            <article className="bg-white q-card-shadow flex flex-col justify-between relative">
              <div>
                <div
                  className="relative aspect-square overflow-hidden bg-[#191919]"
                  onMouseEnter={() => setEditorialPaused(true)}
                  onMouseLeave={() => setEditorialPaused(false)}
                >
                  <div
                    className="flex h-full transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ transform: `translateX(-${editorialSlideIdx * 100}%)` }}
                  >
                    {EDITORIAL_SLIDES.map((slide) => (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => handleOpenEditorialSlide(slide.articleSlug)}
                        className="block w-full h-full shrink-0 text-left relative group"
                      >
                        <ResilientImage
                          src={slide.image}
                          alt={slide.imageAlt}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                        />
                        <div
                          className="absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-[#212121]/90 via-[#212121]/55 to-transparent pointer-events-none"
                          aria-hidden="true"
                        />
                        <div className="absolute inset-x-0 top-0 p-5 sm:p-8 z-10 space-y-3">
                          <h3 className="font-editorial text-[26px] sm:text-[32px] leading-[1.08] text-white">
                            {slide.title}
                          </h3>
                          <p className="text-[15px] leading-[20px] text-white/95 line-clamp-3">
                            {slide.excerpt}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Slide Pagination Bullets */}
                  <div
                    className="absolute bottom-3 inset-x-0 flex items-center justify-center gap-2 z-20"
                    role="tablist"
                    aria-label="Featured Noted articles"
                  >
                    {EDITORIAL_SLIDES.map((slide, idx) => {
                      const isActive = idx === editorialSlideIdx;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`View story ${idx + 1}: ${slide.title}`}
                          onClick={() => setEditorialSlideIdx(idx)}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            isActive
                              ? 'bg-white opacity-100 scale-110'
                              : 'bg-white opacity-55 hover:opacity-85'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="p-6 xl:p-10 pb-24">
                  <h2 className="font-editorial text-[26px] xl:text-[39px] leading-[1.2] text-[#191919] mb-5">
                    <button
                      type="button"
                      onClick={() => onNavigate('noted')}
                      className="text-left hover:opacity-75 transition-opacity"
                    >
                      Editorial
                    </button>
                  </h2>
                  <p className="text-[16px] leading-[21px] text-[#666666]">
                    Consistently connected to the most important global happenings, Quintessentially’s
                    finger is on the pulse. Discover what’s new and now worldwide with our editorial
                    section, Noted.
                  </p>
                </div>
              </div>
              <div className="px-6 xl:px-10 pb-8 xl:pb-10">
                <button
                  type="button"
                  onClick={() => onNavigate('noted')}
                  className="q-btn-black-outline w-full sm:w-auto"
                >
                  Learn more
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 3: Membership Services Carousel (#home_membership_slider) */}
      <section
        ref={membershipReveal.ref}
        id="home_membership_slider"
        className={`pt-12 md:pt-16 pb-4 q-reveal ${membershipReveal.visible ? 'q-reveal-visible' : ''}`}
      >
        <div className="max-w-[1920px] mx-auto">
          <div className="px-5 md:px-10 mb-6 flex flex-col items-start gap-4">
            <h2 className="font-editorial text-[26px] md:text-[39px] leading-[1.2] text-[#191919]">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="text-left hover:opacity-75 transition-opacity"
              >
                Membership services
              </button>
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="q-btn-black-outline"
            >
              Learn more
            </button>
          </div>

          <div className="relative">
            {/* Scrollable horizontal card track */}
            <div
              ref={membershipScrollRef}
              onScroll={updateMembershipScrollMetrics}
              className="flex gap-3 overflow-x-auto q-no-scrollbar px-5 md:px-10 pb-6 scroll-smooth snap-x snap-mandatory"
            >
              {MEMBERSHIP_SERVICES_CARDS.map((card) => (
                <article
                  key={card.id}
                  className="snap-start shrink-0 w-[85vw] sm:w-[360px] lg:w-[calc(33.333%-8px)] lg:max-w-[605px] bg-white q-card-shadow flex flex-col justify-between"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => handleOpenServiceCard(card.targetPage, card.divisionId)}
                      className="block w-full aspect-square overflow-hidden bg-[#191919]"
                      aria-label={`Explore ${card.title}`}
                    >
                      <ResilientImage
                        src={card.image}
                        alt={card.imageAlt}
                        className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                      />
                    </button>
                    <div className="p-6 xl:p-10 pb-10">
                      <h3 className="font-editorial text-[25px] xl:text-[39px] leading-[1.2] text-[#191919] mb-4">
                        <button
                          type="button"
                          onClick={() => handleOpenServiceCard(card.targetPage, card.divisionId)}
                          className="text-left hover:opacity-75 transition-opacity"
                        >
                          {card.title}
                        </button>
                      </h3>
                      <p className="text-[16px] leading-[21px] text-[#666666]">
                        {card.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 xl:px-10 pb-8 xl:pb-10">
                    <button
                      type="button"
                      onClick={() => handleOpenServiceCard(card.targetPage, card.divisionId)}
                      className="q-btn-black-outline w-full sm:w-auto"
                    >
                      Learn more
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Desktop Translucent Prev/Next Controls with smooth Swiper-like fade */}
            <button
              type="button"
              onClick={() => scrollMembershipCarousel('prev')}
              disabled={!canScrollPrev}
              aria-label="Previous membership services"
              className={`hidden md:flex items-center justify-center w-11 h-11 bg-[#F2F2F2]/90 hover:bg-[#F2F2F2] text-[#191919] shadow-md absolute left-11 top-1/2 -translate-y-1/2 z-10 transition-all duration-300 ${
                canScrollPrev ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollMembershipCarousel('next')}
              disabled={!canScrollNext}
              aria-label="Next membership services"
              className={`hidden md:flex items-center justify-center w-11 h-11 bg-[#F2F2F2]/90 hover:bg-[#F2F2F2] text-[#191919] shadow-md absolute right-11 top-1/2 -translate-y-1/2 z-10 transition-all duration-300 ${
                canScrollNext ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            {/* Mobile Horizontal Progress Indicator */}
            <div className="md:hidden mx-5 h-[3px] bg-black/10 overflow-hidden">
              <div
                className="h-full bg-[#191919] transition-all duration-150"
                style={{ width: `${Math.max(20, membershipProgress * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Business Services (#home_business_slider) */}
      <section
        ref={businessReveal.ref}
        id="home_business_slider"
        className={`pt-12 md:pt-16 pb-16 md:pb-24 q-reveal ${businessReveal.visible ? 'q-reveal-visible' : ''}`}
      >
        <div className="max-w-[1920px] mx-auto px-5 md:px-10">
          <div className="mb-6 flex flex-col items-start gap-4">
            <h2 className="font-editorial text-[26px] md:text-[39px] leading-[1.2] text-[#191919]">
              <button
                type="button"
                onClick={() => onNavigate('corporate')}
                className="text-left hover:opacity-75 transition-opacity"
              >
                Business services
              </button>
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('corporate')}
              className="q-btn-black-outline"
            >
              Learn more
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 lg:gap-4 items-stretch">
            {BUSINESS_SERVICES_CARDS.map((card) => (
              <article
                key={card.id}
                className="bg-white q-card-shadow flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => handleOpenServiceCard(card.targetPage, card.divisionId)}
                    className="block w-full aspect-square overflow-hidden bg-[#191919]"
                    aria-label={`Explore ${card.title}`}
                  >
                    <ResilientImage
                      src={card.image}
                      alt={card.imageAlt}
                      className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                    />
                  </button>
                  <div className="p-6 xl:p-10 pb-10">
                    <h3 className="font-editorial text-[25px] xl:text-[39px] leading-[1.2] text-[#191919] mb-4">
                      <button
                        type="button"
                        onClick={() => handleOpenServiceCard(card.targetPage, card.divisionId)}
                        className="text-left hover:opacity-75 transition-opacity"
                      >
                        {card.title}
                      </button>
                    </h3>
                    <p className="text-[16px] leading-[21px] text-[#666666]">{card.description}</p>
                  </div>
                </div>
                <div className="px-6 xl:px-10 pb-8 xl:pb-10">
                  <button
                    type="button"
                    onClick={() => handleOpenServiceCard(card.targetPage, card.divisionId)}
                    className="q-btn-black-outline w-full sm:w-auto"
                  >
                    Learn more
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Member Testimonials (#pm_testimonials) */}
      <section
        ref={testimonialsReveal.ref}
        id="pm_testimonials"
        className={`bg-[#191919] text-[#FAFAFA] py-14 md:py-20 px-6 q-reveal ${
          testimonialsReveal.visible ? 'q-reveal-visible' : ''
        }`}
        onMouseEnter={() => setTestimonialPaused(true)}
        onMouseLeave={() => setTestimonialPaused(false)}
      >
        <div className="max-w-[590px] mx-auto text-center">
          <h2 className="font-editorial text-[25px] md:text-[39px] leading-[1.25] md:leading-[55px] text-[#FAFAFA] mb-8 md:mb-12">
            Here&apos;s what our members have to say
          </h2>

          {/* Horizontal sliding testimonial track */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(-${testimonialIdx * 100}%)` }}
            >
              {MEMBER_TESTIMONIALS.map((quote, idx) => (
                <div
                  key={idx}
                  className="w-full shrink-0 min-h-[140px] flex items-center justify-center px-1"
                >
                  <p className="text-[15px] md:text-[16px] leading-[22px] md:leading-[24px] text-[#FAFAFA]">
                    {quote}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                setTestimonialIdx(
                  (prev) => (prev - 1 + MEMBER_TESTIMONIALS.length) % MEMBER_TESTIMONIALS.length
                )
              }
              aria-label="Previous testimonial"
              className="p-1.5 text-[#FAFAFA]/60 hover:text-[#FAFAFA] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="flex items-center justify-center gap-2 flex-wrap">
              {MEMBER_TESTIMONIALS.map((_, idx) => {
                const isActive = idx === testimonialIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Show testimonial ${idx + 1}`}
                    aria-pressed={isActive}
                    onClick={() => setTestimonialIdx(idx)}
                    className="p-0.5 focus-visible:outline-2 focus-visible:outline-white rounded-full transition-transform duration-200 hover:scale-110"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="10"
                      height="10"
                      viewBox="0 0 10 10"
                      fill={isActive ? '#FAFAFA' : 'none'}
                      aria-hidden="true"
                      className="transition-all duration-300"
                    >
                      <circle cx="5" cy="5" r="4.5" stroke="white" />
                    </svg>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() =>
                setTestimonialIdx((prev) => (prev + 1) % MEMBER_TESTIMONIALS.length)
              }
              aria-label="Next testimonial"
              className="p-1.5 text-[#FAFAFA]/60 hover:text-[#FAFAFA] transition-colors"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 6: Inline Private Membership Enquiry Form (#anchor_contact) */}
      <section
        ref={contactReveal.ref}
        id="anchor_contact"
        className={`py-16 md:py-20 px-4 q-reveal ${
          contactReveal.visible ? 'q-reveal-visible' : ''
        }`}
        style={{
          background: 'linear-gradient(0deg, #F2F2F2 0%, #E5E5E5 100%)',
        }}
      >
        <div className="max-w-[620px] mx-auto">
          {formSubmitted ? (
            <div className="text-center py-8 space-y-4">
              <h3 className="font-editorial text-[31.25px] leading-[38px] text-[#191919]">
                Thank you!
              </h3>
              <p className="text-[16px] leading-[24px] text-[#191919]">
                We have received your submission. Thank you for getting in touch. A member of our
                team will be in touch soon to discuss your enquiry.
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setFormSubmitted(false);
                    setFirstName('');
                    setLastName('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                    setHowHeard('');
                  }}
                  className="q-btn-black-outline"
                >
                  Submit another enquiry
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="text-center mb-10 space-y-2">
                <h3 className="font-editorial text-[25px] md:text-[31.25px] leading-[32px] md:leading-[38px] text-[#191919]">
                  Want to enquire about private membership? Fill out the form below.
                </h3>
                <p className="font-editorial text-[20px] md:text-[22px] text-[#191919]">
                  For all other enquiries, click{' '}
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry('corporate')}
                    className="underline hover:opacity-75 transition-opacity"
                  >
                    here
                  </button>
                  .
                </p>
              </div>

              <form onSubmit={handleInlineFormSubmit} className="space-y-3" noValidate>
                {formError && (
                  <div
                    role="alert"
                    className="p-3 bg-white border border-red-400 text-[13px] text-red-800 text-center"
                  >
                    {formError}
                  </div>
                )}

                {/* Salutation */}
                <div className="q-select-wrapper">
                  <label htmlFor="home-salutation" className="sr-only">
                    Salutation
                  </label>
                  <select
                    id="home-salutation"
                    value={salutation}
                    onChange={(e) => setSalutation(e.target.value)}
                    className="w-full h-[45px] bg-transparent border-0 border-b-2 border-[#666666] px-2.5 text-[14px] font-semibold text-[#666666] focus:outline-none focus:border-[#191919] transition-colors"
                  >
                    <option value="">Salutation</option>
                    <option value="Mr.">Mr.</option>
                    <option value="Mrs.">Mrs.</option>
                    <option value="Ms.">Ms.</option>
                    <option value="Miss.">Miss.</option>
                  </select>
                </div>

                {/* First Name & Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="home-first-name" className="sr-only">
                      First Name
                    </label>
                    <input
                      id="home-first-name"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First name *"
                      maxLength={40}
                      className="q-underline-input w-full h-[45px] bg-transparent border-0 border-b-2 border-[#666666] px-2.5 text-[14px] font-semibold text-[#191919] placeholder:text-[#666666] focus:outline-none focus:border-[#191919] transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="home-last-name" className="sr-only">
                      Last Name
                    </label>
                    <input
                      id="home-last-name"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Last name *"
                      maxLength={80}
                      className="q-underline-input w-full h-[45px] bg-transparent border-0 border-b-2 border-[#666666] px-2.5 text-[14px] font-semibold text-[#191919] placeholder:text-[#666666] focus:outline-none focus:border-[#191919] transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* Country of Residence */}
                <div className="q-select-wrapper">
                  <label htmlFor="home-country" className="sr-only">
                    Country of residence
                  </label>
                  <select
                    id="home-country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full h-[45px] bg-transparent border-0 border-b-2 border-[#666666] px-2.5 text-[14px] font-semibold text-[#666666] focus:outline-none focus:border-[#191919] transition-colors"
                    required
                  >
                    <option value="">Country of residence *</option>
                    {COUNTRY_OPTIONS.map((c) => (
                      <option key={c} value={c} className="text-[#191919]">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Email Address */}
                <div>
                  <label htmlFor="home-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="home-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address *"
                    maxLength={80}
                    className="q-underline-input w-full h-[45px] bg-transparent border-0 border-b-2 border-[#666666] px-2.5 text-[14px] font-semibold text-[#191919] placeholder:text-[#666666] focus:outline-none focus:border-[#191919] transition-colors"
                    required
                  />
                </div>

                {/* Country Code & Phone Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="q-select-wrapper">
                    <label htmlFor="home-country-code" className="sr-only">
                      Country Code
                    </label>
                    <select
                      id="home-country-code"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="w-full h-[45px] bg-transparent border-0 border-b-2 border-[#666666] px-2.5 text-[14px] font-semibold text-[#666666] focus:outline-none focus:border-[#191919] transition-colors"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={`${c.code}-${c.label}`} value={c.code} className="text-[#191919]">
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="home-phone" className="sr-only">
                      Phone Number
                    </label>
                    <input
                      id="home-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone number *"
                      maxLength={40}
                      className="q-underline-input w-full h-[45px] bg-transparent border-0 border-b-2 border-[#666666] px-2.5 text-[14px] font-semibold text-[#191919] placeholder:text-[#666666] focus:outline-none focus:border-[#191919] transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* How did you hear about us? */}
                <div>
                  <label htmlFor="home-heard" className="sr-only">
                    How did you hear about us?
                  </label>
                  <input
                    id="home-heard"
                    type="text"
                    value={howHeard}
                    onChange={(e) => setHowHeard(e.target.value)}
                    placeholder="How did you hear about us?"
                    maxLength={200}
                    className="q-underline-input w-full h-[45px] bg-transparent border-0 border-b-2 border-[#666666] px-2.5 text-[14px] font-semibold text-[#191919] placeholder:text-[#666666] focus:outline-none focus:border-[#191919] transition-colors"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="home-message" className="sr-only">
                    Message
                  </label>
                  <textarea
                    id="home-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Let us know how we can help you… *"
                    className="q-underline-input w-full min-h-[120px] bg-transparent border-0 border-b-2 border-[#666666] p-2.5 text-[14px] font-semibold text-[#191919] placeholder:text-[#666666] focus:outline-none focus:border-[#191919] transition-colors"
                    required
                  />
                </div>

                {/* Circular Checkboxes with smooth inner-dot fade */}
                <div className="pt-3 space-y-3">
                  <label className="flex items-start gap-3 cursor-pointer text-[12px] font-semibold text-[#666666] leading-[16px]">
                    <input
                      type="checkbox"
                      checked={newsletterOptIn}
                      onChange={(e) => setNewsletterOptIn(e.target.checked)}
                      className="q-circle-checkbox mt-0.5"
                    />
                    <span className="pt-0.5">
                      I would like to subscribe to Quintessentially&apos;s Noted Newsletter
                    </span>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer text-[12px] font-semibold text-[#666666] leading-[16px]">
                    <input
                      type="checkbox"
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                      className="q-circle-checkbox mt-0.5"
                    />
                    <span className="pt-0.5">
                      I confirm that I have read and agree with the{' '}
                      <button
                        type="button"
                        onClick={() => {
                          onSelectAboutSection('legal');
                          onNavigate('about');
                        }}
                        className="underline text-[#191919]"
                      >
                        Terms &amp; Conditions
                      </button>{' '}
                      and{' '}
                      <button
                        type="button"
                        onClick={() => {
                          onSelectAboutSection('legal');
                          onNavigate('about');
                        }}
                        className="underline text-[#191919]"
                      >
                        Privacy Policy
                      </button>{' '}
                      *
                    </span>
                  </label>
                </div>

                <p className="text-center text-[12px] font-semibold text-[#B91C1C] pt-1">
                  * Indicates required field
                </p>

                <div className="pt-4 flex justify-center">
                  {isSubmitting ? (
                    <div
                      className="h-[41px] flex items-center justify-center"
                      aria-live="polite"
                      aria-label="Submitting enquiry"
                    >
                      <span className="dot-flashing" />
                    </div>
                  ) : (
                    <button
                      type="submit"
                      className="q-btn-submit-light w-full sm:w-auto"
                    >
                      Submit
                    </button>
                  )}
                </div>
              </form>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

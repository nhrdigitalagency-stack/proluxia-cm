import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { DIVISIONS } from '../data/quintessentiallyData';
import type { ConciergeRequest, DivisionId, RoutePage } from '../types/quintessentially';
import { ResilientImage } from './ResilientImage';

interface ServicesViewProps {
  selectedDivisionId: DivisionId;
  onSelectDivision: (divisionId: DivisionId) => void;
  onSubmitServiceRequest: (
    request: Omit<
      ConciergeRequest,
      'id' | 'status' | 'managerName' | 'managerNote' | 'createdAt'
    >
  ) => void;
  onNavigate: (page: RoutePage) => void;
}

export function ServicesView({
  selectedDivisionId,
  onSelectDivision,
  onSubmitServiceRequest,
  onNavigate,
}: ServicesViewProps) {
  const activeDivision =
    DIVISIONS.find((d) => d.id === selectedDivisionId) ?? DIVISIONS[0];

  const [city, setCity] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [partySize, setPartySize] = useState('2');
  const [briefTitle, setBriefTitle] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleBriefSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!briefTitle.trim() || !city.trim() || !targetDate.trim()) {
      setError('Please provide a request summary, destination or city, and target date.');
      return;
    }
    setError(null);
    onSubmitServiceRequest({
      title: briefTitle.trim(),
      division: activeDivision.id,
      city: city.trim(),
      targetDate: targetDate.trim(),
      partySize: Math.max(1, Number.parseInt(partySize, 10) || 2),
    });
    setBriefTitle('');
    setCity('');
    setTargetDate('');
    setSubmitted(true);
  };

  return (
    <div className="bg-white text-[#191919]">
      {/* Header Banner */}
      <section className="bg-[#191919] text-[#F2F2F2] py-16 lg:py-20 px-5 md:px-10">
        <div className="max-w-[1440px] mx-auto space-y-4">
          <p className="text-[12px] tracking-[0.16em] uppercase text-[#AFAFAF]">
            What we do
          </p>
          <h1 className="font-editorial text-[36px] lg:text-[54px] leading-[1.15]">
            Membership services
          </h1>
          <p className="text-[16px] leading-[24px] text-[#AFAFAF] max-w-2xl">
            Explore our nine specialist concierge practices—or file an immediate service brief
            directly into your Member Portal queue.
          </p>
        </div>
      </section>

      {/* Division Selector Strip */}
      <div className="bg-[#F2F2F2] border-b border-black/10">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 flex items-center gap-2 overflow-x-auto q-no-scrollbar py-4">
          {DIVISIONS.map((division) => {
            const isActive = division.id === activeDivision.id;
            return (
              <button
                key={division.id}
                type="button"
                onClick={() => {
                  onSelectDivision(division.id);
                  setSubmitted(false);
                  setError(null);
                }}
                className={
                  isActive
                    ? 'q-btn-dark-cutout shrink-0'
                    : 'q-btn-black-outline shrink-0'
                }
              >
                {division.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Division Detail + Interactive Brief Form */}
      <section className="py-14 lg:py-20 px-5 md:px-10">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            {activeDivision.image && (
              <div className="aspect-[16/10] overflow-hidden q-card-shadow bg-[#191919]">
                <ResilientImage
                  src={activeDivision.image}
                  alt={activeDivision.imageAlt || activeDivision.title}
                  className="w-full h-full object-cover"
                  fallbackLabel={activeDivision.title}
                />
              </div>
            )}

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[12px] text-[#666666] tracking-[0.14em] uppercase">
                <span>Division {activeDivision.index}</span>
                <span aria-hidden="true">·</span>
                <span>{activeDivision.subtitle}</span>
              </div>
              <h2 className="font-editorial text-[34px] lg:text-[46px] leading-[1.15]">
                {activeDivision.title}
              </h2>
              <p className="text-[16px] text-[#666666] leading-[24px]">
                {activeDivision.description}
              </p>
            </div>

            <div className="pt-6 border-t border-black/10">
              <h3 className="text-[12px] tracking-[0.16em] uppercase text-[#666666] mb-4">
                Core capabilities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeDivision.capabilities.map((cap) => (
                  <div
                    key={cap}
                    className="p-4 bg-[#F2F2F2] text-[14px] text-[#191919]"
                  >
                    {cap}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-[#F2F2F2] space-y-2">
              <p className="text-[12px] tracking-[0.14em] uppercase text-[#666666]">
                Representative member request
              </p>
              <p className="font-editorial italic text-[22px] text-[#191919]">
                “{activeDivision.representativeRequest}”
              </p>
            </div>
          </div>

          {/* Interactive Service Brief Form */}
          <aside className="lg:col-span-5 bg-[#F2F2F2] q-card-shadow p-8 lg:p-10 space-y-6">
            <div className="space-y-2 border-b border-black/10 pb-5">
              <p className="text-[12px] tracking-[0.16em] uppercase text-[#666666]">
                Direct Concierge Desk
              </p>
              <h3 className="font-editorial text-[28px] leading-[1.2]">
                Submit a {activeDivision.title} brief
              </h3>
              <p className="text-[13px] text-[#666666] leading-relaxed">
                Requests filed here appear immediately inside your Member Portal queue.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-white space-y-4">
                <div className="flex items-center gap-2 text-[#191919]">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <h4 className="font-editorial text-[24px]">Brief received</h4>
                </div>
                <p className="text-[14px] text-[#666666] leading-relaxed">
                  Your request has been logged with the {activeDivision.title} desk and is now
                  visible in your Member Portal.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('portal')}
                    className="q-btn-dark-cutout inline-flex items-center gap-2"
                  >
                    <span>Open Member Portal</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="q-btn-black-outline"
                  >
                    New brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBriefSubmit} className="space-y-4" noValidate>
                {error && (
                  <div
                    role="alert"
                    className="p-3 bg-white border border-red-400 text-[13px] text-red-800"
                  >
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="service-brief-title" className="sr-only">
                    Request Summary
                  </label>
                  <input
                    id="service-brief-title"
                    type="text"
                    value={briefTitle}
                    onChange={(e) => setBriefTitle(e.target.value)}
                    placeholder={`Request summary (e.g. ${activeDivision.title} arrangement) *`}
                    className="q-underline-input w-full h-[45px] bg-transparent border-0 border-b-2 border-[#666666] px-2 text-[14px] font-semibold text-[#191919] placeholder:text-[#666666] focus:outline-none focus:border-[#191919] transition-colors"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="service-brief-city" className="sr-only">
                    Destination / City
                  </label>
                  <input
                    id="service-brief-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Destination / City *"
                    className="q-underline-input w-full h-[45px] bg-transparent border-0 border-b-2 border-[#666666] px-2 text-[14px] font-semibold text-[#191919] placeholder:text-[#666666] focus:outline-none focus:border-[#191919] transition-colors"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="service-brief-date" className="sr-only">
                      Target Date
                    </label>
                    <input
                      id="service-brief-date"
                      type="text"
                      value={targetDate}
                      onChange={(e) => setTargetDate(e.target.value)}
                      placeholder="Target date (e.g. 18 May 2027) *"
                      className="q-underline-input w-full h-[45px] bg-transparent border-0 border-b-2 border-[#666666] px-2 text-[14px] font-semibold text-[#191919] placeholder:text-[#666666] focus:outline-none focus:border-[#191919] transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="service-brief-party" className="sr-only">
                      Guests / Party Size
                    </label>
                    <input
                      id="service-brief-party"
                      type="number"
                      min={1}
                      max={200}
                      value={partySize}
                      onChange={(e) => setPartySize(e.target.value)}
                      placeholder="Party size"
                      className="q-underline-input w-full h-[45px] bg-transparent border-0 border-b-2 border-[#666666] px-2 text-[14px] font-semibold text-[#191919] tabular-nums focus:outline-none focus:border-[#191919] transition-colors"
                    />
                  </div>
                </div>

                <div className="pt-3">
                  <button type="submit" className="q-btn-submit-light w-full">
                    Log Concierge Brief
                  </button>
                </div>
              </form>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}

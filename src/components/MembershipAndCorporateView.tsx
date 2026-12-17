import { Check } from 'lucide-react';
import {
  COMPARISON_ROWS,
  ESTATES_IMAGE,
  HERO_IMAGE,
  MEMBERSHIP_TIERS,
  TRAVEL_IMAGE,
} from '../data/quintessentiallyData';
import type { EnquiryTeamId, RoutePage } from '../types/quintessentially';
import { ResilientImage } from './ResilientImage';

interface MembershipAndCorporateViewProps {
  mode: 'membership' | 'corporate' | 'experiences';
  onNavigate: (page: RoutePage) => void;
  onOpenEnquiry: (teamId?: EnquiryTeamId) => void;
}

export function MembershipAndCorporateView({
  mode,
  onNavigate,
  onOpenEnquiry,
}: MembershipAndCorporateViewProps) {
  const isCorporate = mode === 'corporate';
  const isExperiences = mode === 'experiences';

  const heroTitle = isExperiences
    ? 'Quintessentially Experiences'
    : isCorporate
    ? 'Corporate membership'
    : 'Private membership';

  const heroCopy = isExperiences
    ? 'Our global events agency builds lasting connections between luxury businesses and high-value audiences—leading in events & experience strategy, activations & events, guest management, and rewards.'
    : isCorporate
    ? 'Extending our service beyond individuals, we leverage our unique positioning to help brands and businesses better serve and connect with their audiences and staff.'
    : 'Bespoke concierge and lifestyle management services for discerning individuals seeking highly personalised, one-to-one attention, access to the inaccessible, and the invaluable gift of time.';

  const heroImg = isExperiences ? TRAVEL_IMAGE : isCorporate ? ESTATES_IMAGE : HERO_IMAGE;

  return (
    <div className="bg-white text-[#191919]">
      {/* Dark Split Banner matching Quintessentially style */}
      <section className="bg-[#191919] text-[#F2F2F2]">
        <div className="max-w-[1920px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 px-6 sm:px-10 lg:px-16 py-14 lg:py-24 space-y-6">
            <h1 className="font-editorial text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.15]">
              {heroTitle}
            </h1>
            <p className="text-[16px] leading-[24px] text-[#F2F2F2]/85 max-w-xl">
              {heroCopy}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onOpenEnquiry(
                    isExperiences ? 'experiences' : isCorporate ? 'corporate' : 'individual'
                  )
                }
                className="q-btn-white-filled"
              >
                Make an enquiry
              </button>
              <button
                type="button"
                onClick={() => onNavigate(isCorporate ? 'membership' : 'corporate')}
                className="q-btn-dark-cutout"
              >
                {isCorporate ? 'Private membership' : 'Corporate membership'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:h-[540px] bg-[#191919] overflow-hidden">
            <ResilientImage
              src={heroImg}
              alt={heroTitle}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Tiers Grid */}
      <section className="py-16 lg:py-24 px-5 md:px-10">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-10 space-y-2">
            <h2 className="font-editorial text-[30px] md:text-[39px]">
              Membership options
            </h2>
            <p className="text-[16px] text-[#666666]">
              Tailored structures for individuals, principals, and global businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
            {MEMBERSHIP_TIERS.map((tier) => {
              const highlighted =
                (isCorporate && tier.id === 'corporate') ||
                (!isCorporate && !isExperiences && tier.id === 'elite');
              return (
                <article
                  key={tier.id}
                  className={`p-8 lg:p-10 q-card-shadow flex flex-col justify-between space-y-8 ${
                    highlighted
                      ? 'bg-[#191919] text-[#F2F2F2]'
                      : 'bg-white text-[#191919]'
                  }`}
                >
                  <div className="space-y-4">
                    <p className="text-[12px] uppercase tracking-[0.12em] text-[#AFAFAF]">
                      {tier.audience}
                    </p>
                    <h3 className="font-editorial text-[32px] leading-[1.2]">{tier.name}</h3>
                    <p
                      className={`text-[15px] leading-[22px] ${
                        highlighted ? 'text-[#F2F2F2]/85' : 'text-[#666666]'
                      }`}
                    >
                      {tier.summary}
                    </p>
                    <ul
                      className={`pt-4 space-y-3 border-t ${
                        highlighted ? 'border-white/15' : 'border-black/10'
                      }`}
                    >
                      {tier.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-[14px]">
                          <Check className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`pt-6 border-t space-y-4 ${
                      highlighted ? 'border-white/15' : 'border-black/10'
                    }`}
                  >
                    <p
                      className={`text-[12px] ${
                        highlighted ? 'text-[#AFAFAF]' : 'text-[#666666]'
                      }`}
                    >
                      {tier.consultationNote}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenEnquiry(tier.id === 'corporate' ? 'corporate' : 'individual')
                      }
                      className={highlighted ? 'q-btn-white-filled' : 'q-btn-black-outline'}
                    >
                      Enquire now
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capability Comparison */}
      <section className="py-16 lg:py-20 bg-[#F2F2F2] px-5 md:px-10">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="font-editorial text-[30px] md:text-[39px] mb-8">
            Scope of service
          </h2>

          <div className="overflow-x-auto bg-white q-card-shadow">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-black/10 text-[12px] tracking-[0.12em] uppercase text-[#666666]">
                  <th className="py-4 px-6 font-semibold">Service Pillar</th>
                  <th className="py-4 px-6 font-semibold">Private membership</th>
                  <th className="py-4 px-6 font-semibold">Elite &amp; bespoke</th>
                  <th className="py-4 px-6 font-semibold">Corporate membership</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 text-[14px]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F2F2F2]/60">
                    <td className="py-5 px-6 font-semibold text-[#191919]">{row.feature}</td>
                    <td className="py-5 px-6 text-[#666666]">{row.privateTier}</td>
                    <td className="py-5 px-6 text-[#191919] font-medium">{row.eliteTier}</td>
                    <td className="py-5 px-6 text-[#666666]">{row.corporateTier}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

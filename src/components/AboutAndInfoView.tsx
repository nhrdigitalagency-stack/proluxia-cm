import { useState } from 'react';
import {
  FAQS_LIST,
  GLOBAL_OFFICES,
  HERO_IMAGE,
  NOTED_IMAGE,
} from '../data/quintessentiallyData';
import type { AboutSectionId, EnquiryTeamId, RoutePage } from '../types/quintessentially';
import { ResilientImage } from './ResilientImage';

interface AboutAndInfoViewProps {
  activeSection: AboutSectionId;
  onSelectSection: (section: AboutSectionId) => void;
  onNavigate: (page: RoutePage) => void;
  onOpenEnquiry: (teamId?: EnquiryTeamId) => void;
}

const SECTION_TABS: { id: AboutSectionId; label: string }[] = [
  { id: 'story', label: 'Our story' },
  { id: 'foundation', label: 'The foundation' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'locations', label: 'Our locations' },
  { id: 'careers', label: 'Careers' },
  { id: 'legal', label: 'Terms & Privacy' },
];

export function AboutAndInfoView({
  activeSection,
  onSelectSection,
  onNavigate,
  onOpenEnquiry,
}: AboutAndInfoViewProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [selectedRegion, setSelectedRegion] = useState<string>('All');

  const regions = ['All', 'Europe & UK', 'North America', 'Middle East', 'Asia-Pacific'];
  const offices =
    selectedRegion === 'All'
      ? GLOBAL_OFFICES
      : GLOBAL_OFFICES.filter((o) => o.region === selectedRegion);

  return (
    <div className="bg-white text-[#191919]">
      {/* Monochrome Dark Banner */}
      <section className="bg-[#191919] text-[#F2F2F2] py-16 md:py-20 px-6 md:px-10">
        <div className="max-w-[1440px] mx-auto space-y-4">
          <p className="text-[12px] uppercase tracking-[0.18em] text-[#AFAFAF]">
            Quintessentially Group
          </p>
          <h1 className="font-editorial text-[36px] md:text-[54px] leading-[1.15]">
            {SECTION_TABS.find((t) => t.id === activeSection)?.label ?? 'About us'}
          </h1>
          <p className="text-[16px] leading-[24px] text-[#AFAFAF] max-w-2xl">
            For 25 years, Quintessentially has connected discerning individuals and global
            organisations with specialist lifestyle managers across continents.
          </p>
        </div>
      </section>

      {/* Section Navigation Strip */}
      <div className="bg-[#F2F2F2] border-b border-black/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-4 flex items-center gap-3 overflow-x-auto q-no-scrollbar">
          {SECTION_TABS.map((tab) => {
            const active = tab.id === activeSection;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectSection(tab.id)}
                className={active ? 'q-btn-dark-cutout shrink-0' : 'q-btn-black-outline shrink-0'}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content Area */}
      <section className="py-14 md:py-20 px-6 md:px-10">
        <div className="max-w-[1440px] mx-auto">
          {activeSection === 'story' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <h2 className="font-editorial text-[32px] md:text-[39px] leading-[1.2]">
                  Founded in London in 2000. Elevated globally.
                </h2>
                <p className="text-[16px] leading-[24px] text-[#666666]">
                  Created as a private members’ concierge desk in Soho and Marylebone,
                  Quintessentially pioneered modern luxury lifestyle management—built around real
                  human relationships rather than automated call centres.
                </p>
                <p className="text-[16px] leading-[24px] text-[#666666]">
                  Today, our specialist divisions span bespoke travel, real estate, dining and
                  nightlife, fine art advisory, education placement, private events, and brand
                  experiences—supporting members 24/7/365 across every major time zone.
                </p>
                <div className="pt-3 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('membership')}
                    className="q-btn-black-outline"
                  >
                    Explore Private membership
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry('individual')}
                    className="q-btn-dark-cutout"
                  >
                    Make an enquiry
                  </button>
                </div>
              </div>
              <div className="lg:col-span-6 aspect-[4/3] overflow-hidden q-card-shadow">
                <ResilientImage
                  src={HERO_IMAGE}
                  alt="Quintessentially London salon"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          {activeSection === 'foundation' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 aspect-[4/3] overflow-hidden q-card-shadow">
                <ResilientImage
                  src={NOTED_IMAGE}
                  alt="Quintessentially Foundation cultural gathering"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 space-y-5">
                <h2 className="font-editorial text-[32px] md:text-[39px] leading-[1.2]">
                  The Quintessentially Foundation
                </h2>
                <p className="text-[16px] leading-[24px] text-[#666666]">
                  Established to harness the generosity and global reach of our community, the
                  Foundation works in partnership with grassroots charities to improve the
                  education, health, and welfare of disadvantaged young people and communities.
                </p>
                <p className="text-[16px] leading-[24px] text-[#666666]">
                  Through annual philanthropic galas, bespoke cycling challenges, and member
                  giving initiatives, the Foundation channels sustained support where it creates
                  lasting social impact.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry('partnerships')}
                    className="q-btn-black-outline"
                  >
                    Partner with us
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'faqs' && (
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="font-editorial text-[32px] md:text-[39px] leading-[1.2] text-center mb-8">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-black/10 border-y border-black/10">
                {FAQS_LIST.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.question} className="py-5">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 text-left font-editorial text-[22px] text-[#191919] hover:opacity-80 transition-opacity"
                      >
                        <span>{faq.question}</span>
                        <span
                          className={`text-[20px] font-sans shrink-0 transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : 'rotate-0'
                          }`}
                        >
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="pt-3 text-[15px] leading-[23px] text-[#666666]">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeSection === 'locations' && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-editorial text-[32px] md:text-[39px]">
                  Our Global Offices
                </h2>
                <div className="flex flex-wrap gap-2">
                  {regions.map((region) => (
                    <button
                      key={region}
                      type="button"
                      onClick={() => setSelectedRegion(region)}
                      className={
                        selectedRegion === region
                          ? 'q-btn-dark-cutout'
                          : 'q-btn-black-outline'
                      }
                    >
                      {region}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {offices.map((office) => (
                  <article
                    key={office.id}
                    className="bg-white q-card-shadow p-7 flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-2">
                      <p className="text-[12px] uppercase tracking-[0.12em] text-[#666666]">
                        {office.region} · {office.timezone}
                      </p>
                      <h3 className="font-editorial text-[28px] text-[#191919]">
                        {office.city}
                      </h3>
                      <p className="text-[14px] text-[#666666]">{office.address}</p>
                      <p className="text-[13px] text-[#666666] pt-1">{office.specialty}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenEnquiry('individual')}
                      className="q-btn-black-outline self-start"
                    >
                      Contact {office.city} desk
                    </button>
                  </article>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'careers' && (
            <div className="max-w-3xl mx-auto space-y-6 text-center">
              <h2 className="font-editorial text-[32px] md:text-[39px]">
                Careers at Quintessentially
              </h2>
              <p className="text-[16px] leading-[24px] text-[#666666]">
                Our reputation is built upon resourceful, culturally fluent people—from Lifestyle
                Managers and Travel Specialists to Brand Experience Producers. We welcome
                applications from dedicated service professionals across our global offices.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry('partnerships')}
                  className="q-btn-black-outline"
                >
                  Submit a general enquiry
                </button>
              </div>
            </div>
          )}

          {activeSection === 'legal' && (
            <div className="max-w-3xl mx-auto space-y-8">
              <div className="space-y-2">
                <h2 className="font-editorial text-[30px]">Terms &amp; Conditions</h2>
                <p className="text-[15px] leading-[23px] text-[#666666]">
                  Membership of Quintessentially is subject to application approval, annual
                  subscription terms, and adherence to member conduct standards across partner
                  venues and travel suppliers.
                </p>
              </div>
              <div className="space-y-2 pt-4 border-t border-black/10">
                <h2 className="font-editorial text-[30px]">Website Privacy Notice</h2>
                <p className="text-[15px] leading-[23px] text-[#666666]">
                  Information submitted via enquiry forms in this preview is stored locally in your
                  browser solely to demonstrate interactive request and application tracking. No
                  external server transmission occurs in this demonstration environment.
                </p>
              </div>
              <div className="space-y-2 pt-4 border-t border-black/10">
                <h2 className="font-editorial text-[30px]">Supplier Code of Conduct</h2>
                <p className="text-[15px] leading-[23px] text-[#666666]">
                  Quintessentially expects all hospitality, aviation, real estate, and event
                  partners globally to uphold fair employment, ethical sourcing, and strict client
                  confidentiality.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

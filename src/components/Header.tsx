import { useState } from 'react';
import { ChevronLeft, ChevronRight, LogIn } from 'lucide-react';
import type {
  AboutSectionId,
  DivisionId,
  EnquiryTeamId,
  RoutePage,
} from '../types/quintessentially';
import { QuintessentiallyMark } from './QuintessentiallyMark';

interface HeaderProps {
  currentPage: RoutePage;
  onNavigate: (page: RoutePage) => void;
  onSelectDivision: (divisionId: DivisionId) => void;
  onSelectAboutSection: (section: AboutSectionId) => void;
  onOpenEnquiry: (teamId?: EnquiryTeamId) => void;
}

type MobileSubmenuKey = 'membership' | 'services' | 'about' | null;

export function Header({
  currentPage,
  onNavigate,
  onSelectDivision,
  onSelectAboutSection,
  onOpenEnquiry,
}: HeaderProps) {
  const [openDropdown, setOpenDropdown] = useState<MobileSubmenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<MobileSubmenuKey>(null);

  const closeAll = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileSubmenu(null);
  };

  const goPage = (page: RoutePage) => {
    closeAll();
    onNavigate(page);
  };

  const goDivision = (divisionId: DivisionId) => {
    closeAll();
    onSelectDivision(divisionId);
    onNavigate('services');
  };

  const goAbout = (section: AboutSectionId) => {
    closeAll();
    onSelectAboutSection(section);
    onNavigate('about');
  };

  return (
    <header className="sticky top-0 z-50 bg-[#191919] text-[#F2F2F2] border-b border-white/10">
      <div className="max-w-[1920px] mx-auto px-5 sm:px-9 lg:px-10 h-[78px] xl:h-[72px] flex items-center justify-between gap-4">
        {/* Left Logo */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => goPage('home')}
            aria-label="Quintessentially Home"
            className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2F2F2]"
          >
            <QuintessentiallyMark className="w-10 h-10" color="#F2F2F2" />
          </button>
        </div>

        {/* Center Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center justify-center gap-7 flex-1"
          onMouseLeave={() => setOpenDropdown(null)}
        >
          {/* Membership Dropdown */}
          <div
            className="relative py-5"
            onMouseEnter={() => setOpenDropdown('membership')}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'membership' ? null : 'membership'))
              }
              aria-expanded={openDropdown === 'membership'}
              className={`q-nav-link text-[14px] leading-5 tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors ${
                currentPage === 'membership' || currentPage === 'corporate'
                  ? 'q-nav-active text-white'
                  : 'text-[#F2F2F2] hover:text-white'
              }`}
            >
              Membership
            </button>
            {openDropdown === 'membership' && (
              <div className="q-dropdown-reveal absolute left-0 top-full w-60 bg-[#191919] border border-white/15 shadow-2xl py-4 px-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => goPage('membership')}
                  className="block w-full text-left text-[14px] text-[#F2F2F2] hover:text-white hover:underline underline-offset-4 py-1 transition-colors"
                >
                  Private membership
                </button>
                <button
                  type="button"
                  onClick={() => goPage('corporate')}
                  className="block w-full text-left text-[14px] text-[#F2F2F2] hover:text-white hover:underline underline-offset-4 py-1 transition-colors"
                >
                  Corporate membership
                </button>
              </div>
            )}
          </div>

          {/* What we do (2-Column Dropdown) */}
          <div
            className="relative py-5"
            onMouseEnter={() => setOpenDropdown('services')}
          >
            <button
              type="button"
              onClick={() => goPage('services')}
              aria-expanded={openDropdown === 'services'}
              className={`q-nav-link text-[14px] leading-5 tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors ${
                currentPage === 'services'
                  ? 'q-nav-active text-white'
                  : 'text-[#F2F2F2] hover:text-white'
              }`}
            >
              What we do
            </button>
            {openDropdown === 'services' && (
              <div className="q-dropdown-reveal absolute left-0 top-full w-[440px] bg-[#191919] border border-white/15 shadow-2xl p-6 grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#AFAFAF] pb-1 border-b border-white/10">
                    Our services
                  </p>
                  <button
                    type="button"
                    onClick={() => goDivision('travel')}
                    className="block w-full text-left text-[14px] text-[#F2F2F2] hover:underline underline-offset-4 py-0.5"
                  >
                    Travel
                  </button>
                  <button
                    type="button"
                    onClick={() => goDivision('restaurants')}
                    className="block w-full text-left text-[14px] text-[#F2F2F2] hover:underline underline-offset-4 py-0.5"
                  >
                    Restaurants &amp; nightlife
                  </button>
                  <button
                    type="button"
                    onClick={() => goDivision('lifestyle')}
                    className="block w-full text-left text-[14px] text-[#F2F2F2] hover:underline underline-offset-4 py-0.5"
                  >
                    Lifestyle services
                  </button>
                  <button
                    type="button"
                    onClick={() => goDivision('events')}
                    className="block w-full text-left text-[14px] text-[#F2F2F2] hover:underline underline-offset-4 py-0.5"
                  >
                    Private events
                  </button>
                  <button
                    type="button"
                    onClick={() => goDivision('exclusive-access')}
                    className="block w-full text-left text-[14px] text-[#F2F2F2] hover:underline underline-offset-4 py-0.5"
                  >
                    Exclusive access
                  </button>
                  <button
                    type="button"
                    onClick={() => goDivision('estates')}
                    className="block w-full text-left text-[14px] text-[#F2F2F2] hover:underline underline-offset-4 py-0.5"
                  >
                    Real estate
                  </button>
                  <button
                    type="button"
                    onClick={() => goDivision('art')}
                    className="block w-full text-left text-[14px] text-[#F2F2F2] hover:underline underline-offset-4 py-0.5"
                  >
                    Art
                  </button>
                </div>

                <div className="space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#AFAFAF] pb-1 border-b border-white/10">
                    Additional services
                  </p>
                  <button
                    type="button"
                    onClick={() => goDivision('weddings')}
                    className="block w-full text-left text-[14px] text-[#F2F2F2] hover:underline underline-offset-4 py-0.5"
                  >
                    Weddings
                  </button>
                  <button
                    type="button"
                    onClick={() => goPage('experiences')}
                    className="block w-full text-left text-[14px] text-[#F2F2F2] hover:underline underline-offset-4 py-0.5"
                  >
                    Brand events
                  </button>
                  <button
                    type="button"
                    onClick={() => goDivision('education')}
                    className="block w-full text-left text-[14px] text-[#F2F2F2] hover:underline underline-offset-4 py-0.5"
                  >
                    Education
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Events agency */}
          <button
            type="button"
            onClick={() => goPage('experiences')}
            className={`q-nav-link text-[14px] leading-5 tracking-[0.01em] whitespace-nowrap shrink-0 py-5 transition-colors ${
              currentPage === 'experiences'
                ? 'q-nav-active text-white'
                : 'text-[#F2F2F2] hover:text-white'
            }`}
          >
            Events agency
          </button>

          {/* About us Dropdown */}
          <div
            className="relative py-5"
            onMouseEnter={() => setOpenDropdown('about')}
          >
            <button
              type="button"
              onClick={() => goAbout('story')}
              aria-expanded={openDropdown === 'about'}
              className={`q-nav-link text-[14px] leading-5 tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors ${
                currentPage === 'about'
                  ? 'q-nav-active text-white'
                  : 'text-[#F2F2F2] hover:text-white'
              }`}
            >
              About us
            </button>
            {openDropdown === 'about' && (
              <div className="q-dropdown-reveal absolute left-0 top-full w-64 bg-[#191919] border border-white/15 shadow-2xl py-4 px-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => goAbout('story')}
                  className="block w-full text-left text-[14px] text-[#F2F2F2] hover:underline underline-offset-4 py-1"
                >
                  Our story
                </button>
                <button
                  type="button"
                  onClick={() => goAbout('foundation')}
                  className="block w-full text-left text-[14px] text-[#F2F2F2] hover:underline underline-offset-4 py-1"
                >
                  The foundation
                </button>
                <button
                  type="button"
                  onClick={() => goPage('portal')}
                  className="block w-full text-left text-[14px] text-[#F2F2F2] hover:underline underline-offset-4 py-1"
                >
                  Our member-exclusive portal
                </button>
                <button
                  type="button"
                  onClick={() => goAbout('faqs')}
                  className="block w-full text-left text-[14px] text-[#F2F2F2] hover:underline underline-offset-4 py-1"
                >
                  FAQs
                </button>
                <button
                  type="button"
                  onClick={() => goAbout('locations')}
                  className="block w-full text-left text-[14px] text-[#F2F2F2] hover:underline underline-offset-4 py-1"
                >
                  Our locations
                </button>
              </div>
            )}
          </div>

          {/* Editorial */}
          <button
            type="button"
            onClick={() => goPage('noted')}
            className={`q-nav-link text-[14px] leading-5 tracking-[0.01em] whitespace-nowrap shrink-0 py-5 transition-colors ${
              currentPage === 'noted'
                ? 'q-nav-active text-white'
                : 'text-[#F2F2F2] hover:text-white'
            }`}
          >
            Editorial
          </button>

          {/* Contact */}
          <button
            type="button"
            onClick={() => {
              closeAll();
              onOpenEnquiry('individual');
            }}
            className="q-nav-link text-[14px] leading-5 tracking-[0.01em] whitespace-nowrap shrink-0 py-5 text-[#F2F2F2] hover:text-white transition-colors"
          >
            Contact
          </button>
        </nav>

        {/* Right Actions: Request a call | Login + Mobile Hamburger */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => {
              closeAll();
              onOpenEnquiry('individual');
            }}
            className="q-btn-white-filled shrink-0"
          >
            Request a call
          </button>

          <div className="hidden xl:flex items-center pl-4 border-l border-white/30">
            <button
              type="button"
              onClick={() => goPage('portal')}
              className="q-login-link inline-flex items-center gap-2 text-[14px] leading-none text-[#F2F2F2] hover:text-white whitespace-nowrap shrink-0 relative py-1"
            >
              <span>Login</span>
              <LogIn className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setMobileSubmenu(null);
            }}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="xl:hidden p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#F2F2F2] hover:text-white"
          >
            <span className="relative w-6 h-5 flex flex-col justify-between">
              <span
                className={`block w-6 h-[1.5px] bg-current transition-all duration-300 ease-in-out origin-center ${
                  mobileOpen ? 'translate-y-[9px] rotate-45' : ''
                }`}
              />
              <span
                className={`block w-6 h-[1.5px] bg-current transition-all duration-200 ease-in-out ${
                  mobileOpen ? 'opacity-0 scale-x-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block w-6 h-[1.5px] bg-current transition-all duration-300 ease-in-out origin-center ${
                  mobileOpen ? '-translate-y-[9.5px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="q-drawer-enter xl:hidden fixed inset-x-0 top-[78px] bottom-0 z-50 bg-[#191919] text-[#F2F2F2] overflow-y-auto border-t border-white/10">
          <div className="px-6 py-6 flex flex-col justify-between min-h-full">
            {mobileSubmenu === null ? (
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => setMobileSubmenu('membership')}
                  className="w-full flex items-center justify-between py-4 text-left text-[17px] border-b border-white/10"
                >
                  <span>Membership</span>
                  <ChevronRight className="w-4 h-4 text-[#AFAFAF]" />
                </button>
                <button
                  type="button"
                  onClick={() => setMobileSubmenu('services')}
                  className="w-full flex items-center justify-between py-4 text-left text-[17px] border-b border-white/10"
                >
                  <span>What we do</span>
                  <ChevronRight className="w-4 h-4 text-[#AFAFAF]" />
                </button>
                <button
                  type="button"
                  onClick={() => goPage('experiences')}
                  className="w-full flex items-center justify-between py-4 text-left text-[17px] border-b border-white/10"
                >
                  <span>Events agency</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMobileSubmenu('about')}
                  className="w-full flex items-center justify-between py-4 text-left text-[17px] border-b border-white/10"
                >
                  <span>About us</span>
                  <ChevronRight className="w-4 h-4 text-[#AFAFAF]" />
                </button>
                <button
                  type="button"
                  onClick={() => goPage('noted')}
                  className="w-full flex items-center justify-between py-4 text-left text-[17px] border-b border-white/10"
                >
                  <span>Editorial</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeAll();
                    onOpenEnquiry('individual');
                  }}
                  className="w-full flex items-center justify-between py-4 text-left text-[17px] border-b border-white/10"
                >
                  <span>Contact</span>
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setMobileSubmenu(null)}
                  className="inline-flex items-center gap-2 py-3 text-[15px] text-[#AFAFAF] border-b border-white/10 w-full"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                {mobileSubmenu === 'membership' && (
                  <div className="pt-2 space-y-2">
                    <button
                      type="button"
                      onClick={() => goPage('membership')}
                      className="block w-full text-left py-2.5 text-[16px]"
                    >
                      Private membership
                    </button>
                    <button
                      type="button"
                      onClick={() => goPage('corporate')}
                      className="block w-full text-left py-2.5 text-[16px]"
                    >
                      Corporate membership
                    </button>
                  </div>
                )}

                {mobileSubmenu === 'services' && (
                  <div className="pt-2 space-y-5">
                    <div className="space-y-1.5">
                      <p className="text-xs uppercase tracking-[0.14em] text-[#AFAFAF]">
                        Our services
                      </p>
                      <button
                        type="button"
                        onClick={() => goDivision('travel')}
                        className="block w-full text-left py-2 text-[16px]"
                      >
                        Travel
                      </button>
                      <button
                        type="button"
                        onClick={() => goDivision('restaurants')}
                        className="block w-full text-left py-2 text-[16px]"
                      >
                        Restaurants &amp; nightlife
                      </button>
                      <button
                        type="button"
                        onClick={() => goDivision('lifestyle')}
                        className="block w-full text-left py-2 text-[16px]"
                      >
                        Lifestyle services
                      </button>
                      <button
                        type="button"
                        onClick={() => goDivision('events')}
                        className="block w-full text-left py-2 text-[16px]"
                      >
                        Private events
                      </button>
                      <button
                        type="button"
                        onClick={() => goDivision('exclusive-access')}
                        className="block w-full text-left py-2 text-[16px]"
                      >
                        Exclusive access
                      </button>
                      <button
                        type="button"
                        onClick={() => goDivision('estates')}
                        className="block w-full text-left py-2 text-[16px]"
                      >
                        Real estate
                      </button>
                      <button
                        type="button"
                        onClick={() => goDivision('art')}
                        className="block w-full text-left py-2 text-[16px]"
                      >
                        Art
                      </button>
                    </div>
                    <div className="space-y-1.5 pt-2 border-t border-white/10">
                      <p className="text-xs uppercase tracking-[0.14em] text-[#AFAFAF]">
                        Additional services
                      </p>
                      <button
                        type="button"
                        onClick={() => goDivision('weddings')}
                        className="block w-full text-left py-2 text-[16px]"
                      >
                        Weddings
                      </button>
                      <button
                        type="button"
                        onClick={() => goPage('experiences')}
                        className="block w-full text-left py-2 text-[16px]"
                      >
                        Brand events
                      </button>
                      <button
                        type="button"
                        onClick={() => goDivision('education')}
                        className="block w-full text-left py-2 text-[16px]"
                      >
                        Education
                      </button>
                    </div>
                  </div>
                )}

                {mobileSubmenu === 'about' && (
                  <div className="pt-2 space-y-2">
                    <button
                      type="button"
                      onClick={() => goAbout('story')}
                      className="block w-full text-left py-2.5 text-[16px]"
                    >
                      Our story
                    </button>
                    <button
                      type="button"
                      onClick={() => goAbout('foundation')}
                      className="block w-full text-left py-2.5 text-[16px]"
                    >
                      The foundation
                    </button>
                    <button
                      type="button"
                      onClick={() => goPage('portal')}
                      className="block w-full text-left py-2.5 text-[16px]"
                    >
                      Our member-exclusive portal
                    </button>
                    <button
                      type="button"
                      onClick={() => goAbout('faqs')}
                      className="block w-full text-left py-2.5 text-[16px]"
                    >
                      FAQs
                    </button>
                    <button
                      type="button"
                      onClick={() => goAbout('locations')}
                      className="block w-full text-left py-2.5 text-[16px]"
                    >
                      Our locations
                    </button>
                  </div>
                )}
              </div>
            )}

            <div className="pt-8 mt-6 border-t border-white/10">
              <button
                type="button"
                onClick={() => goPage('portal')}
                className="inline-flex items-center gap-2 text-[14px] text-[#F2F2F2]"
              >
                <span>Login</span>
                <LogIn className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

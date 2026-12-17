import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import type { AboutSectionId, EnquiryTeamId, RoutePage } from '../types/quintessentially';
import { QuintessentiallyMark } from './QuintessentiallyMark';

interface FooterProps {
  onNavigate: (page: RoutePage) => void;
  onSelectAboutSection: (section: AboutSectionId) => void;
  onOpenEnquiry: (teamId?: EnquiryTeamId) => void;
}

export function Footer({
  onNavigate,
  onSelectAboutSection,
  onOpenEnquiry,
}: FooterProps) {
  const [openCol, setOpenCol] = useState<'membership' | 'services' | 'support' | null>(null);

  const toggleCol = (col: 'membership' | 'services' | 'support') => {
    setOpenCol((prev) => (prev === col ? null : col));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goAbout = (section: AboutSectionId) => {
    onSelectAboutSection(section);
    onNavigate('about');
  };

  return (
    <footer className="bg-[#191919] text-[#F2F2F2]">
      <div className="max-w-[1920px] mx-auto px-6 sm:px-10 py-14 lg:py-20 relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/15">
          {/* Left Column: Mark + Wordmark + Socials */}
          <div className="md:col-span-4 space-y-6">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-3 font-editorial text-2xl text-[#F2F2F2] hover:opacity-85 transition-opacity"
            >
              <QuintessentiallyMark className="w-8 h-8" color="#F2F2F2" />
              <span>Quintessentially</span>
            </button>

            <div className="space-y-3">
              <p className="text-[14px] text-[#AFAFAF]">Find us on social</p>
              <ul className="flex items-center gap-5">
                <li>
                  <a
                    href="https://www.facebook.com/QuintessentiallyLondon"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="text-white hover:opacity-75 transition-opacity"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 17.9895 4.3882 22.954 10.125 23.8542V15.4688H7.07812V12H10.125V9.35625C10.125 6.34875 11.9166 4.6875 14.6576 4.6875C15.9701 4.6875 17.3438 4.92188 17.3438 4.92188V7.875H15.8306C14.34 7.875 13.875 8.80008 13.875 9.75V12H17.2031L16.6711 15.4688H13.875V23.8542C19.6118 22.954 24 17.9895 24 12Z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/quintessentially/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="text-white hover:opacity-75 transition-opacity"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2.16094C15.2063 2.16094 15.5859 2.175 16.8469 2.23125C18.0188 2.28281 18.6516 2.47969 19.0734 2.64375C19.6313 2.85938 20.0344 3.12188 20.4516 3.53906C20.8734 3.96094 21.1313 4.35938 21.3469 4.91719C21.5109 5.33906 21.7078 5.97656 21.7594 7.14375C21.8156 8.40937 21.8297 8.78906 21.8297 11.9906C21.8297 15.1969 21.8156 15.5766 21.7594 16.8375C21.7078 18.0094 21.5109 18.6422 21.3469 19.0641C21.1313 19.6219 20.8687 20.025 20.4516 20.4422C20.0297 20.8641 19.6313 21.1219 19.0734 21.3375C18.6516 21.5016 18.0141 21.6984 16.8469 21.75C15.5813 21.8062 15.2016 21.8203 12 21.8203C8.79375 21.8203 8.41406 21.8062 7.15313 21.75C5.98125 21.6984 5.34844 21.5016 4.92656 21.3375C4.36875 21.1219 3.96563 20.8594 3.54844 20.4422C3.12656 20.0203 2.86875 19.6219 2.65313 19.0641C2.48906 18.6422 2.29219 18.0047 2.24063 16.8375C2.18438 15.5719 2.17031 15.1922 2.17031 11.9906C2.17031 8.78438 2.18438 8.40469 2.24063 7.14375C2.29219 5.97187 2.48906 5.33906 2.65313 4.91719C2.86875 4.35938 3.13125 3.95625 3.54844 3.53906C3.97031 3.11719 4.36875 2.85938 4.92656 2.64375C5.34844 2.47969 5.98594 2.28281 7.15313 2.23125C8.41406 2.175 8.79375 2.16094 12 2.16094ZM12 0C8.74219 0 8.33438 0.0140625 7.05469 0.0703125C5.77969 0.126563 4.90313 0.332812 4.14375 0.628125C3.35156 0.9375 2.68125 1.34531 2.01563 2.01562C1.34531 2.68125 0.9375 3.35156 0.628125 4.13906C0.332812 4.90313 0.126563 5.775 0.0703125 7.05C0.0140625 8.33437 0 8.74219 0 12C0 15.2578 0.0140625 15.6656 0.0703125 16.9453C0.126563 18.2203 0.332812 19.0969 0.628125 19.8563C0.9375 20.6484 1.34531 21.3188 2.01563 21.9844C2.68125 22.65 3.35156 23.0625 4.13906 23.3672C4.90313 23.6625 5.775 23.8687 7.05 23.925C8.32969 23.9812 8.7375 23.9953 11.9953 23.9953C15.2531 23.9953 15.6609 23.9812 16.9406 23.925C18.2156 23.8687 19.0922 23.6625 19.8516 23.3672C20.6391 23.0625 21.3094 22.65 21.975 21.9844C22.6406 21.3188 23.0531 20.6484 23.3578 19.8609C23.6531 19.0969 23.8594 18.225 23.9156 16.95C23.9719 15.6703 23.9859 15.2625 23.9859 12.0047C23.9859 8.74688 23.9719 8.33906 23.9156 7.05938C23.8594 5.78438 23.6531 4.90781 23.3578 4.14844C23.0625 3.35156 22.6547 2.68125 21.9844 2.01562C21.3188 1.35 20.6484 0.9375 19.8609 0.632812C19.0969 0.3375 18.225 0.13125 16.95 0.075C15.6656 0.0140625 15.2578 0 12 0Z" />
                      <path d="M12 5.83594C8.59688 5.83594 5.83594 8.59688 5.83594 12C5.83594 15.4031 8.59688 18.1641 12 18.1641C15.4031 18.1641 18.1641 15.4031 18.1641 12C18.1641 8.59688 15.4031 5.83594 12 5.83594ZM12 15.9984C9.79219 15.9984 8.00156 14.2078 8.00156 12C8.00156 9.79219 9.79219 8.00156 12 8.00156C14.2078 8.00156 15.9984 9.79219 15.9984 12C15.9984 14.2078 14.2078 15.9984 12 15.9984Z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/quintessentially"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="text-white hover:opacity-75 transition-opacity"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://open.spotify.com/user/quintessentially.group"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Spotify"
                    className="text-white hover:opacity-75 transition-opacity"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.tiktok.com/@quintessentiallyofficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="text-white hover:opacity-75 transition-opacity"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.74a4.85 4.85 0 0 1-1.01-.05z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://uk.pinterest.com/QuintessentiallyLifestyle/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Pinterest"
                    className="text-white hover:opacity-75 transition-opacity"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 2: Membership */}
          <div className="md:col-span-2 space-y-3">
            <p className="hidden md:block text-[14px] font-semibold text-white">Membership</p>
            <button
              type="button"
              onClick={() => toggleCol('membership')}
              aria-expanded={openCol === 'membership'}
              className="md:hidden w-full flex items-center justify-between text-[15px] font-semibold text-white py-2 border-b border-white/10"
            >
              <span>Membership</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  openCol === 'membership' ? 'rotate-180' : ''
                }`}
              />
            </button>
            <ul
              className={`space-y-2.5 text-[14px] text-[#AFAFAF] ${
                openCol === 'membership' ? 'block' : 'hidden md:block'
              }`}
            >
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('membership')}
                  className="hover:text-white transition-colors text-left"
                >
                  Private membership
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('corporate')}
                  className="hover:text-white transition-colors text-left"
                >
                  Corporate membership
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenEnquiry('individual')}
                  className="hover:text-white transition-colors text-left"
                >
                  Become a member
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="md:col-span-2 space-y-3">
            <p className="hidden md:block text-[14px] font-semibold text-white">Services</p>
            <button
              type="button"
              onClick={() => toggleCol('services')}
              aria-expanded={openCol === 'services'}
              className="md:hidden w-full flex items-center justify-between text-[15px] font-semibold text-white py-2 border-b border-white/10"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  openCol === 'services' ? 'rotate-180' : ''
                }`}
              />
            </button>
            <ul
              className={`space-y-2.5 text-[14px] text-[#AFAFAF] ${
                openCol === 'services' ? 'block' : 'hidden md:block'
              }`}
            >
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-white transition-colors text-left"
                >
                  Membership services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('corporate')}
                  className="hover:text-white transition-colors text-left"
                >
                  Corporate services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('experiences')}
                  className="hover:text-white transition-colors text-left"
                >
                  Events agency
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Support */}
          <div className="md:col-span-3 space-y-3">
            <p className="hidden md:block text-[14px] font-semibold text-white">Support</p>
            <button
              type="button"
              onClick={() => toggleCol('support')}
              aria-expanded={openCol === 'support'}
              className="md:hidden w-full flex items-center justify-between text-[15px] font-semibold text-white py-2 border-b border-white/10"
            >
              <span>Support</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  openCol === 'support' ? 'rotate-180' : ''
                }`}
              />
            </button>
            <ul
              className={`space-y-2.5 text-[14px] text-[#AFAFAF] ${
                openCol === 'support' ? 'block' : 'hidden md:block'
              }`}
            >
              <li>
                <button
                  type="button"
                  onClick={() => goAbout('legal')}
                  className="hover:text-white transition-colors text-left"
                >
                  Supplier Code of Conduct
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goAbout('legal')}
                  className="hover:text-white transition-colors text-left"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goAbout('legal')}
                  className="hover:text-white transition-colors text-left"
                >
                  Website Privacy Notice
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goAbout('careers')}
                  className="hover:text-white transition-colors text-left"
                >
                  Careers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('noted')}
                  className="hover:text-white transition-colors text-left"
                >
                  Newsletter
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goAbout('story')}
                  className="hover:text-white transition-colors text-left"
                >
                  What is a concierge service?
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goAbout('faqs')}
                  className="hover:text-white transition-colors text-left"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenEnquiry('individual')}
                  className="hover:text-white transition-colors text-left"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Back to top Row */}
        <div className="pt-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-center text-[13px] text-[#AFAFAF]">
          <div className="md:col-span-4">
            <p>Quintessentially.com &copy; 2026 All rights reserved.</p>
          </div>
          <div className="md:col-span-2">
            <button
              type="button"
              onClick={() => goAbout('legal')}
              className="hover:text-white transition-colors text-left"
            >
              Supplier Code of Conduct
            </button>
          </div>
          <div className="md:col-span-2">
            <button
              type="button"
              onClick={() => goAbout('legal')}
              className="hover:text-white transition-colors text-left"
            >
              Terms &amp; Conditions
            </button>
          </div>
          <div className="md:col-span-3">
            <button
              type="button"
              onClick={() => goAbout('legal')}
              className="hover:text-white transition-colors text-left"
            >
              Privacy Policy
            </button>
          </div>
          <div className="md:col-span-1 flex md:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center text-[#F2F2F2] hover:bg-[#F2F2F2] hover:text-[#191919] transition-colors -rotate-90"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

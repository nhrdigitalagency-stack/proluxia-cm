import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  COUNTRY_CODES,
  COUNTRY_OPTIONS,
  ENQUIRY_TEAMS,
} from '../data/quintessentiallyData';
import type {
  AboutSectionId,
  EnquirySubmission,
  EnquiryTeamId,
  RoutePage,
} from '../types/quintessentially';

interface EnquiryModalProps {
  isOpen: boolean;
  presetTeam: EnquiryTeamId | null;
  onClose: () => void;
  onSaveEnquiry: (enquiry: EnquirySubmission) => void;
  onNavigate: (page: RoutePage) => void;
  onSelectAboutSection: (section: AboutSectionId) => void;
}

export function EnquiryModal({
  isOpen,
  presetTeam,
  onClose,
  onSaveEnquiry,
  onNavigate,
  onSelectAboutSection,
}: EnquiryModalProps) {
  const [selectedTeamId, setSelectedTeamId] = useState<EnquiryTeamId | ''>(
    presetTeam ?? ''
  );
  const [salutation, setSalutation] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [country, setCountry] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('44');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [completedRef, setCompletedRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSelectedTeamId(presetTeam ?? '');
      setCompletedRef(null);
      setError(null);
    }
  }, [isOpen, presetTeam]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeTeam = ENQUIRY_TEAMS.find((t) => t.id === selectedTeamId);

  const resetAndClose = () => {
    setCompletedRef(null);
    setError(null);
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setCountry('');
    setSalutation('');
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!activeTeam) return;

    const trimmedEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!firstName.trim() || !lastName.trim()) {
      setError('Please enter your first and last name.');
      return;
    }
    if (!emailValid) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!notes.trim()) {
      setError('Please include a brief summary of your enquiry.');
      return;
    }

    setError(null);
    setSubmitting(true);

    const refId = `INQ-${Math.floor(1000 + Math.random() * 9000)}`;
    const payload: EnquirySubmission = {
      id: refId,
      teamId: activeTeam.id,
      teamLabel: activeTeam.label,
      salutation: salutation || undefined,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      country: country || undefined,
      email: trimmedEmail,
      countryCode,
      phone: phone.trim(),
      notes: notes.trim(),
      submittedAt: new Date().toISOString(),
    };

    window.setTimeout(() => {
      onSaveEnquiry(payload);
      setSubmitting(false);
      setCompletedRef(refId);
    }, 650);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="formJourneyModalLabel"
      className="q-modal-backdrop fixed inset-0 z-50 bg-black/75 overflow-y-auto px-4 py-8 flex items-start md:items-center justify-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="q-modal-dialog relative w-full max-w-[900px] bg-[#1E1E1E] text-[#F2F2F2] shadow-2xl px-6 sm:px-12 py-16 md:py-20 my-auto">
        {/* Back button when a team form is active */}
        {selectedTeamId && !completedRef && (
          <button
            type="button"
            onClick={() => {
              setSelectedTeamId('');
              setError(null);
            }}
            aria-label="Back to team selection"
            className="absolute top-5 left-5 p-2 text-[#F2F2F2] hover:opacity-75 transition-opacity"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        {/* Close circle matching #formJourneyModal .close */}
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close"
          className="group absolute top-4 right-4 w-10 h-10 rounded-full bg-[#F2F2F2] hover:bg-[#1E1E1E] border border-transparent hover:border-[#F2F2F2] flex items-center justify-center transition-colors"
        >
          <span className="relative w-[18px] h-[18px] block">
            <span className="absolute left-0 top-[8px] w-[18px] h-[2px] bg-[#1E1E1E] group-hover:bg-[#F2F2F2] rotate-45 transition-colors" />
            <span className="absolute left-0 top-[8px] w-[18px] h-[2px] bg-[#1E1E1E] group-hover:bg-[#F2F2F2] -rotate-45 transition-colors" />
          </span>
        </button>

        {/* Step 1: Team Selection */}
        {!activeTeam && !completedRef && (
          <div className="q-dropdown-reveal max-w-[460px] mx-auto text-center space-y-6">
            <h2
              id="formJourneyModalLabel"
              className="font-editorial text-[32px] sm:text-[39px] leading-[1.2] text-[#F2F2F2]"
            >
              Make an enquiry
            </h2>
            <div className="text-[15px] leading-[22px] text-[#AFAFAF] space-y-4">
              <p>
                If you already know which team at Quintessentially you want to contact, please
                select from the list below to be directed to the relevant form.
              </p>
              <p>
                Alternatively, please find the contact details for your local Quintessentially
                office{' '}
                <button
                  type="button"
                  onClick={() => {
                    resetAndClose();
                    onSelectAboutSection('locations');
                    onNavigate('about');
                  }}
                  className="underline text-[#F2F2F2] hover:opacity-80"
                >
                  here
                </button>
                .
              </p>
            </div>

            <div className="pt-4 q-select-wrapper q-select-dark">
              <label htmlFor="form_journey_select" className="sr-only">
                Select a team to contact
              </label>
              <select
                id="form_journey_select"
                value={selectedTeamId}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === 'careers') {
                    resetAndClose();
                    onSelectAboutSection('careers');
                    onNavigate('about');
                    return;
                  }
                  setSelectedTeamId(val as EnquiryTeamId);
                }}
                className="w-full h-[46px] bg-transparent border-0 border-b-2 border-[#AFAFAF] text-[#F2F2F2] px-2 text-[14px] font-semibold focus:outline-none focus:border-white transition-colors"
              >
                <option value="" className="text-[#191919]">
                  Please select...
                </option>
                {ENQUIRY_TEAMS.map((team) => (
                  <option key={team.id} value={team.id} className="text-[#191919]">
                    {team.label}
                  </option>
                ))}
                <option value="careers" className="text-[#191919]">
                  Careers
                </option>
              </select>
            </div>
          </div>
        )}

        {/* Step 2: Selected Team Underline Form */}
        {activeTeam && !completedRef && (
          <div className="q-dropdown-reveal max-w-[460px] mx-auto space-y-6">
            <div className="text-center space-y-3">
              <h2
                id="formJourneyModalLabel"
                className="font-editorial text-[32px] sm:text-[39px] leading-[1.2] text-[#F2F2F2]"
              >
                {activeTeam.id === 'individual' ? 'Apply for membership' : activeTeam.label}
              </h2>
              <p className="text-[15px] leading-[22px] text-[#AFAFAF]">{activeTeam.subtitle}</p>
            </div>

            {error && (
              <div
                role="alert"
                className="p-3 border border-red-400/70 bg-red-950/40 text-red-200 text-[13px] text-center"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3" noValidate>
              <div className="q-select-wrapper q-select-dark">
                <label htmlFor="modal-salutation" className="sr-only">
                  Salutation
                </label>
                <select
                  id="modal-salutation"
                  value={salutation}
                  onChange={(e) => setSalutation(e.target.value)}
                  className="w-full h-[45px] bg-transparent border-0 border-b-2 border-[#AFAFAF] px-2.5 text-[14px] font-semibold text-[#AFAFAF] focus:outline-none focus:border-white transition-colors"
                >
                  <option value="" className="text-[#191919]">
                    Salutation
                  </option>
                  <option value="Mr." className="text-[#191919]">
                    Mr.
                  </option>
                  <option value="Mrs." className="text-[#191919]">
                    Mrs.
                  </option>
                  <option value="Ms." className="text-[#191919]">
                    Ms.
                  </option>
                  <option value="Miss." className="text-[#191919]">
                    Miss.
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="modal-first-name" className="sr-only">
                    First name
                  </label>
                  <input
                    id="modal-first-name"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name *"
                    className="q-underline-input w-full h-[45px] bg-transparent border-0 border-b-2 border-[#AFAFAF] px-2.5 text-[14px] font-semibold text-[#F2F2F2] placeholder:text-[#AFAFAF] focus:outline-none focus:border-white transition-colors"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="modal-last-name" className="sr-only">
                    Last name
                  </label>
                  <input
                    id="modal-last-name"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last name *"
                    className="q-underline-input w-full h-[45px] bg-transparent border-0 border-b-2 border-[#AFAFAF] px-2.5 text-[14px] font-semibold text-[#F2F2F2] placeholder:text-[#AFAFAF] focus:outline-none focus:border-white transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="q-select-wrapper q-select-dark">
                <label htmlFor="modal-country" className="sr-only">
                  Country of residence
                </label>
                <select
                  id="modal-country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full h-[45px] bg-transparent border-0 border-b-2 border-[#AFAFAF] px-2.5 text-[14px] font-semibold text-[#AFAFAF] focus:outline-none focus:border-white transition-colors"
                >
                  <option value="" className="text-[#191919]">
                    Country of residence
                  </option>
                  {COUNTRY_OPTIONS.map((c) => (
                    <option key={c} value={c} className="text-[#191919]">
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="modal-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="modal-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address *"
                  className="q-underline-input w-full h-[45px] bg-transparent border-0 border-b-2 border-[#AFAFAF] px-2.5 text-[14px] font-semibold text-[#F2F2F2] placeholder:text-[#AFAFAF] focus:outline-none focus:border-white transition-colors"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="q-select-wrapper q-select-dark">
                  <label htmlFor="modal-country-code" className="sr-only">
                    Country code
                  </label>
                  <select
                    id="modal-country-code"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="w-full h-[45px] bg-transparent border-0 border-b-2 border-[#AFAFAF] px-2.5 text-[14px] font-semibold text-[#AFAFAF] focus:outline-none focus:border-white transition-colors"
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={`${c.code}-${c.label}`} value={c.code} className="text-[#191919]">
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="modal-phone" className="sr-only">
                    Phone number
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone number"
                    className="q-underline-input w-full h-[45px] bg-transparent border-0 border-b-2 border-[#AFAFAF] px-2.5 text-[14px] font-semibold text-[#F2F2F2] placeholder:text-[#AFAFAF] focus:outline-none focus:border-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="modal-notes" className="sr-only">
                  Message
                </label>
                <textarea
                  id="modal-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Let us know how we can help you… *"
                  className="q-underline-input w-full min-h-[110px] bg-transparent border-0 border-b-2 border-[#AFAFAF] p-2.5 text-[14px] font-semibold text-[#F2F2F2] placeholder:text-[#AFAFAF] focus:outline-none focus:border-white transition-colors"
                  required
                />
              </div>

              <div className="pt-5 flex justify-center">
                {submitting ? (
                  <div
                    className="h-[36px] flex items-center justify-center"
                    aria-live="polite"
                    aria-label="Submitting enquiry"
                  >
                    <span className="dot-flashing light" />
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="q-btn-white-filled px-10"
                  >
                    Submit
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {completedRef && (
          <div className="q-dropdown-reveal max-w-[460px] mx-auto text-center space-y-5 py-6">
            <h2
              id="formJourneyModalLabel"
              className="font-editorial text-[34px] leading-[1.2] text-[#F2F2F2]"
            >
              Thank you!
            </h2>
            <p className="text-[15px] leading-[22px] text-[#AFAFAF]">
              We have received your submission ({completedRef}). A specialist from our{' '}
              <span className="text-white">{activeTeam?.label ?? 'Membership'}</span> team will
              respond to {email} shortly.
            </p>
            <div className="pt-3">
              <button
                type="button"
                onClick={resetAndClose}
                className="q-btn-white-filled px-8"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

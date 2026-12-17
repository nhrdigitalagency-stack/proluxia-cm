import { useState, type FormEvent } from 'react';
import { Calendar, Check, Plus, Trash2 } from 'lucide-react';
import { DIVISIONS } from '../data/quintessentiallyData';
import type {
  ConciergeRequest,
  ConciergeRequestStatus,
  DivisionId,
  MemberCalendarEvent,
} from '../types/quintessentially';

interface MemberPortalViewProps {
  requests: ConciergeRequest[];
  events: MemberCalendarEvent[];
  onAddRequest: (
    request: Omit<
      ConciergeRequest,
      'id' | 'status' | 'managerName' | 'managerNote' | 'createdAt'
    >
  ) => void;
  onUpdateStatus: (id: string, status: ConciergeRequestStatus) => void;
  onDeleteRequest: (id: string) => void;
  onToggleRsvp: (eventId: string) => void;
}

const STATUS_FILTERS: ('All' | ConciergeRequestStatus)[] = [
  'All',
  'Confirmed',
  'In Progress',
  'Awaiting Member',
];

export function MemberPortalView({
  requests,
  events,
  onAddRequest,
  onUpdateStatus,
  onDeleteRequest,
  onToggleRsvp,
}: MemberPortalViewProps) {
  const [statusFilter, setStatusFilter] = useState<'All' | ConciergeRequestStatus>('All');
  const [showNewForm, setShowNewForm] = useState(false);

  const [title, setTitle] = useState('');
  const [division, setDivision] = useState<DivisionId>('travel');
  const [city, setCity] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [partySize, setPartySize] = useState('2');
  const [formError, setFormError] = useState<string | null>(null);

  const filteredRequests =
    statusFilter === 'All'
      ? requests
      : requests.filter((r) => r.status === statusFilter);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !city.trim() || !targetDate.trim()) {
      setFormError('Please enter a request title, destination city, and target date.');
      return;
    }
    setFormError(null);
    onAddRequest({
      title: title.trim(),
      division,
      city: city.trim(),
      targetDate: targetDate.trim(),
      partySize: Math.max(1, Number.parseInt(partySize, 10) || 2),
    });
    setTitle('');
    setCity('');
    setTargetDate('');
    setPartySize('2');
    setShowNewForm(false);
  };

  return (
    <div className="bg-white text-[#191919] min-h-[75vh]">
      {/* Portal Header */}
      <section className="bg-[#191919] text-[#F2F2F2] py-14 lg:py-16 px-5 md:px-10">
        <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="text-[12px] tracking-[0.18em] uppercase text-[#AFAFAF]">
              Member Portal
            </p>
            <h1 className="font-editorial text-[34px] lg:text-[50px] leading-[1.15]">
              Our member-exclusive portal
            </h1>
            <p className="text-[15px] text-[#AFAFAF] max-w-2xl">
              Submit concierge briefs directly to your Lifestyle Manager, track active requests,
              and RSVP to upcoming private member events. Changes persist locally in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowNewForm((prev) => !prev)}
            className="q-btn-white-filled inline-flex items-center gap-2 self-start lg:self-end shrink-0"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{showNewForm ? 'Close request form' : 'New concierge request'}</span>
          </button>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-12 lg:py-16 space-y-16">
        {showNewForm && (
          <section className="q-dropdown-reveal bg-[#F2F2F2] q-card-shadow p-8 space-y-6">
            <div className="border-b border-black/10 pb-4">
              <h2 className="font-editorial text-[28px]">Log a new concierge request</h2>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {formError && (
                <div
                  role="alert"
                  className="p-3 bg-white border border-red-400 text-[13px] text-red-800"
                >
                  {formError}
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="lg:col-span-2">
                  <label htmlFor="portal-req-title" className="sr-only">
                    Request Description
                  </label>
                  <input
                    id="portal-req-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Request description *"
                    className="q-underline-input w-full h-[45px] bg-transparent border-0 border-b-2 border-[#666666] px-2 text-[14px] font-semibold text-[#191919] placeholder:text-[#666666] focus:outline-none focus:border-[#191919] transition-colors"
                    required
                  />
                </div>

                <div className="q-select-wrapper">
                  <label htmlFor="portal-req-division" className="sr-only">
                    Division
                  </label>
                  <select
                    id="portal-req-division"
                    value={division}
                    onChange={(e) => setDivision(e.target.value as DivisionId)}
                    className="w-full h-[45px] bg-transparent border-0 border-b-2 border-[#666666] px-2 text-[14px] font-semibold text-[#191919] focus:outline-none focus:border-[#191919] transition-colors"
                  >
                    {DIVISIONS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="portal-req-city" className="sr-only">
                    City / Destination
                  </label>
                  <input
                    id="portal-req-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City / Destination *"
                    className="q-underline-input w-full h-[45px] bg-transparent border-0 border-b-2 border-[#666666] px-2 text-[14px] font-semibold text-[#191919] placeholder:text-[#666666] focus:outline-none focus:border-[#191919] transition-colors"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="portal-req-date" className="sr-only">
                    Target Date
                  </label>
                  <input
                    id="portal-req-date"
                    type="text"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    placeholder="Target date (e.g. 22 May 2027) *"
                    className="q-underline-input w-full h-[45px] bg-transparent border-0 border-b-2 border-[#666666] px-2 text-[14px] font-semibold text-[#191919] placeholder:text-[#666666] focus:outline-none focus:border-[#191919] transition-colors"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="portal-req-party" className="sr-only">
                    Party Size
                  </label>
                  <input
                    id="portal-req-party"
                    type="number"
                    min={1}
                    max={200}
                    value={partySize}
                    onChange={(e) => setPartySize(e.target.value)}
                    className="q-underline-input w-full h-[45px] bg-transparent border-0 border-b-2 border-[#666666] px-2 text-[14px] font-semibold text-[#191919] tabular-nums focus:outline-none focus:border-[#191919] transition-colors"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button type="submit" className="q-btn-submit-light">
                  Submit request
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewForm(false)}
                  className="q-btn-black-outline"
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Active Concierge Requests Table */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-editorial text-[32px]">Active concierge briefs</h2>
            <div
              role="tablist"
              aria-label="Filter concierge requests by status"
              className="flex flex-wrap items-center gap-2"
            >
              {STATUS_FILTERS.map((status) => {
                const isActive = statusFilter === status;
                return (
                  <button
                    key={status}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setStatusFilter(status)}
                    className={isActive ? 'q-btn-dark-cutout' : 'q-btn-black-outline'}
                  >
                    {status}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredRequests.length === 0 ? (
            <div className="p-10 bg-[#F2F2F2] text-center space-y-2">
              <p className="font-editorial text-[26px]">No requests match this status</p>
              <p className="text-[14px] text-[#666666]">
                Switch filters or log a new concierge request above.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto bg-white q-card-shadow">
              <table className="w-full text-left border-collapse min-w-[860px]">
                <thead>
                  <tr className="bg-[#F2F2F2] border-b border-black/10 text-[12px] tracking-[0.12em] uppercase text-[#666666]">
                    <th className="py-3.5 px-5 font-semibold">Reference</th>
                    <th className="py-3.5 px-5 font-semibold">Brief &amp; Manager Note</th>
                    <th className="py-3.5 px-5 font-semibold">City</th>
                    <th className="py-3.5 px-5 font-semibold">Date</th>
                    <th className="py-3.5 px-5 font-semibold">Guests</th>
                    <th className="py-3.5 px-5 font-semibold">Status</th>
                    <th className="py-3.5 px-5 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10 text-[14px]">
                  {filteredRequests.map((req) => (
                    <tr key={req.id} className="align-top hover:bg-[#F2F2F2]/50">
                      <td className="py-5 px-5 font-mono text-[12px] tabular-nums text-[#666666] whitespace-nowrap">
                        {req.id}
                      </td>
                      <td className="py-5 px-5 space-y-1 max-w-md">
                        <p className="font-semibold text-[#191919]">{req.title}</p>
                        <p className="text-[12px] text-[#666666]">
                          Manager: {req.managerName} · {req.managerNote}
                        </p>
                      </td>
                      <td className="py-5 px-5 text-[#666666] whitespace-nowrap">{req.city}</td>
                      <td className="py-5 px-5 text-[#666666] tabular-nums whitespace-nowrap">
                        {req.targetDate}
                      </td>
                      <td className="py-5 px-5 text-[#666666] tabular-nums">{req.partySize}</td>
                      <td className="py-5 px-5 whitespace-nowrap">
                        <span
                          className={`text-[12px] font-semibold uppercase tracking-[0.06em] ${
                            req.status === 'Confirmed'
                              ? 'text-[#1E6B47]'
                              : req.status === 'Awaiting Member'
                              ? 'text-[#9A5B13]'
                              : 'text-[#191919]'
                          }`}
                        >
                          {req.status}
                        </span>
                      </td>
                      <td className="py-5 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-3">
                          {req.status !== 'Confirmed' && (
                            <button
                              type="button"
                              onClick={() => onUpdateStatus(req.id, 'Confirmed')}
                              className="text-[12px] tracking-[0.08em] uppercase text-[#191919] underline hover:opacity-75 font-semibold"
                            >
                              Approve
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onDeleteRequest(req.id)}
                            aria-label={`Withdraw request ${req.id}`}
                            className="p-1.5 text-[#666666] hover:text-red-700 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Member Calendar */}
        <section className="space-y-6 pt-4 border-t border-black/10">
          <div className="space-y-1">
            <p className="text-[12px] tracking-[0.16em] uppercase text-[#666666]">
              Global Member Calendar
            </p>
            <h2 className="font-editorial text-[32px]">
              Upcoming private gatherings &amp; allocations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {events.map((evt) => (
              <article
                key={evt.id}
                className="p-7 bg-white q-card-shadow flex flex-col justify-between space-y-5"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#666666]">
                    <span className="font-semibold text-[#191919]">{evt.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{evt.city}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{evt.dateLabel}</span>
                  </div>
                  <h3 className="font-editorial text-[26px] text-[#191919]">{evt.title}</h3>
                  <p className="text-[14px] text-[#666666] leading-[21px]">{evt.description}</p>
                </div>

                <div className="pt-4 border-t border-black/10 flex items-center justify-between gap-4">
                  <span className="text-[12px] text-[#666666] inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#191919]" aria-hidden="true" />
                    <span>{evt.capacityNote}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleRsvp(evt.id)}
                    className={
                      evt.rsvped
                        ? 'q-btn-dark-cutout inline-flex items-center gap-1.5'
                        : 'q-btn-black-outline inline-flex items-center gap-1.5'
                    }
                  >
                    {evt.rsvped && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    <span>{evt.rsvped ? 'Attendance requested' : 'Request place'}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

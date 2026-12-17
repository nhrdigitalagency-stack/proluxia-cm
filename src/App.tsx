import { useEffect, useState } from 'react';
import { AboutAndInfoView } from './components/AboutAndInfoView';
import { EnquiryModal } from './components/EnquiryModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { MemberPortalView } from './components/MemberPortalView';
import { MembershipAndCorporateView } from './components/MembershipAndCorporateView';
import { NotedView } from './components/NotedView';
import { ServicesView } from './components/ServicesView';
import {
  INITIAL_CALENDAR_EVENTS,
  INITIAL_PORTAL_REQUESTS,
} from './data/quintessentiallyData';
import type {
  AboutSectionId,
  ConciergeRequest,
  ConciergeRequestStatus,
  DivisionId,
  EnquirySubmission,
  EnquiryTeamId,
  MemberCalendarEvent,
  NotedArticle,
  RoutePage,
} from './types/quintessentially';

const REQUESTS_STORAGE_KEY = 'quintessentially_portal_requests_v2';
const EVENTS_STORAGE_KEY = 'quintessentially_calendar_events_v2';
const ENQUIRIES_STORAGE_KEY = 'quintessentially_enquiries_v2';

const VALID_PAGES: RoutePage[] = [
  'home',
  'membership',
  'corporate',
  'experiences',
  'services',
  'noted',
  'about',
  'portal',
];

function getInitialPage(): RoutePage {
  const hash = window.location.hash.replace('#', '') as RoutePage;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<RoutePage>(getInitialPage);
  const [selectedDivisionId, setSelectedDivisionId] = useState<DivisionId>('travel');
  const [selectedAboutSection, setSelectedAboutSection] = useState<AboutSectionId>('story');
  const [selectedArticle, setSelectedArticle] = useState<NotedArticle | null>(null);

  const [requests, setRequests] = useState<ConciergeRequest[]>(() =>
    loadFromStorage(REQUESTS_STORAGE_KEY, INITIAL_PORTAL_REQUESTS)
  );
  const [events, setEvents] = useState<MemberCalendarEvent[]>(() =>
    loadFromStorage(EVENTS_STORAGE_KEY, INITIAL_CALENDAR_EVENTS)
  );
  const [enquiries, setEnquiries] = useState<EnquirySubmission[]>(() =>
    loadFromStorage(ENQUIRIES_STORAGE_KEY, [])
  );

  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryPresetTeam, setEnquiryPresetTeam] = useState<EnquiryTeamId | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify(requests));
    } catch {
      // Ignore storage quota errors
    }
  }, [requests]);

  useEffect(() => {
    try {
      window.localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(events));
    } catch {
      // Ignore storage quota errors
    }
  }, [events]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(enquiries));
    } catch {
      // Ignore storage quota errors
    }
  }, [enquiries]);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialPage();
      setCurrentPage(next);
      if (next !== 'noted') {
        setSelectedArticle(null);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: RoutePage) => {
    setCurrentPage(page);
    if (page !== 'noted') {
      setSelectedArticle(null);
    }
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEnquiry = (teamId?: EnquiryTeamId) => {
    setEnquiryPresetTeam(teamId ?? null);
    setEnquiryOpen(true);
  };

  const handleAddRequest = (
    input: Omit<
      ConciergeRequest,
      'id' | 'status' | 'managerName' | 'managerNote' | 'createdAt'
    >
  ) => {
    const managerByDivision: Record<DivisionId, string> = {
      travel: 'Sophie Ashworth',
      restaurants: 'Kenji Takahashi',
      'exclusive-access': 'Julian Croft',
      lifestyle: 'Oliver Sterling',
      estates: 'Hélène de Varenne',
      education: 'Eleanor Vance',
      art: 'Clara Beaumont',
      weddings: 'Camilla Rossi',
      events: 'Julian Croft',
    };

    const newReq: ConciergeRequest = {
      ...input,
      id: `REQ-${Math.floor(4100 + Math.random() * 899)}`,
      status: 'In Progress',
      managerName: managerByDivision[input.division],
      managerNote: 'Brief received and assigned to regional specialist desk.',
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setRequests((prev) => [newReq, ...prev]);
  };

  const handleUpdateRequestStatus = (id: string, status: ConciergeRequestStatus) => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === id
          ? {
              ...req,
              status,
              managerNote:
                status === 'Confirmed'
                  ? 'Member confirmed allocation; itinerary and credentials finalised.'
                  : req.managerNote,
            }
          : req
      )
    );
  };

  const handleDeleteRequest = (id: string) => {
    setRequests((prev) => prev.filter((req) => req.id !== id));
  };

  const handleToggleRsvp = (eventId: string) => {
    setEvents((prev) =>
      prev.map((evt) =>
        evt.id === eventId ? { ...evt, rsvped: !evt.rsvped } : evt
      )
    );
  };

  const handleSaveEnquiry = (enquiry: EnquirySubmission) => {
    setEnquiries((prev) => [enquiry, ...prev]);
  };

  const handleOpenArticle = (article: NotedArticle) => {
    setSelectedArticle(article);
    setCurrentPage('noted');
    window.location.hash = 'noted';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToService = (divisionId: DivisionId) => {
    setSelectedDivisionId(divisionId);
    setSelectedArticle(null);
    navigate('services');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#191919]">
      <Header
        currentPage={currentPage}
        onNavigate={navigate}
        onSelectDivision={setSelectedDivisionId}
        onSelectAboutSection={setSelectedAboutSection}
        onOpenEnquiry={handleOpenEnquiry}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomeView
            onNavigate={navigate}
            onSelectDivision={setSelectedDivisionId}
            onSelectAboutSection={setSelectedAboutSection}
            onOpenArticle={handleOpenArticle}
            onOpenEnquiry={handleOpenEnquiry}
            onSaveEnquiry={handleSaveEnquiry}
          />
        )}

        {(currentPage === 'membership' ||
          currentPage === 'corporate' ||
          currentPage === 'experiences') && (
          <MembershipAndCorporateView
            mode={currentPage}
            onNavigate={navigate}
            onOpenEnquiry={handleOpenEnquiry}
          />
        )}

        {currentPage === 'services' && (
          <ServicesView
            selectedDivisionId={selectedDivisionId}
            onSelectDivision={setSelectedDivisionId}
            onSubmitServiceRequest={handleAddRequest}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'noted' && (
          <NotedView
            selectedArticle={selectedArticle}
            onSelectArticle={setSelectedArticle}
            onNavigateToService={handleNavigateToService}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'about' && (
          <AboutAndInfoView
            activeSection={selectedAboutSection}
            onSelectSection={setSelectedAboutSection}
            onNavigate={navigate}
            onOpenEnquiry={handleOpenEnquiry}
          />
        )}

        {currentPage === 'portal' && (
          <MemberPortalView
            requests={requests}
            events={events}
            onAddRequest={handleAddRequest}
            onUpdateStatus={handleUpdateRequestStatus}
            onDeleteRequest={handleDeleteRequest}
            onToggleRsvp={handleToggleRsvp}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onSelectAboutSection={setSelectedAboutSection}
        onOpenEnquiry={handleOpenEnquiry}
      />

      <EnquiryModal
        isOpen={enquiryOpen}
        presetTeam={enquiryPresetTeam}
        onClose={() => setEnquiryOpen(false)}
        onSaveEnquiry={handleSaveEnquiry}
        onNavigate={navigate}
        onSelectAboutSection={setSelectedAboutSection}
      />
    </div>
  );
}

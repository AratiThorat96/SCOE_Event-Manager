import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Link, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { clubActivities, galleryItems, initialEvents } from './data';
import { EventItem, NewEventForm, RegistrationRecord } from './types';
import EventCard from './components/EventCard';
import Navigation from './components/Navigation';

const defaultRegistration = {
  fullName: '',
  email: '',
  phone: '',
  prn: '',
  department: 'Computer Engineering',
  year: 'Second Year',
  section: 'A',
  accommodation: 'No',
  interests: '',
  experience: '',
  emergencyContact: '',
  portfolioUrl: '',
  paymentMode: 'UPI',
  transactionId: '',
  notes: '',
  consent: false,
};

const defaultEventForm: NewEventForm = {
  title: '',
  category: 'Technical',
  organizer: '',
  club: '',
  date: '',
  time: '',
  location: '',
  capacity: 120,
  price: 'Free',
  image: '',
  videoUrl: '',
  summary: '',
  description: '',
  highlights: '',
};

const storageEventsKey = 'scoe-react-events';
const storageRegistrationsKey = 'scoe-react-registrations';

function App() {
  const [events, setEvents] = useState<EventItem[]>(() => {
    const stored = localStorage.getItem(storageEventsKey);
    return stored ? JSON.parse(stored) : initialEvents;
  });
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>(() => {
    const stored = localStorage.getItem(storageRegistrationsKey);
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem(storageEventsKey, JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem(storageRegistrationsKey, JSON.stringify(registrations));
  }, [registrations]);

  const stats = useMemo(
    () => [
      { label: 'Live events', value: String(events.length).padStart(2, '0') },
      { label: 'Club communities', value: String(clubActivities.length).padStart(2, '0') },
      { label: 'Registrations logged', value: String(registrations.length).padStart(2, '0') },
    ],
    [events.length, registrations.length],
  );

  const addEvent = (form: NewEventForm) => {
    const item: EventItem = {
      id: `${form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
      title: form.title,
      category: form.category,
      organizer: form.organizer,
      club: form.club,
      date: form.date,
      time: formatTime(form.time),
      location: form.location,
      attendees: 0,
      capacity: Number(form.capacity),
      price: form.price,
      image: form.image,
      videoUrl: form.videoUrl,
      summary: form.summary,
      description: form.description,
      highlights: form.highlights.split(',').map((item) => item.trim()).filter(Boolean),
      agenda: [
        { time: formatTime(form.time), item: 'Main session begins' },
        { time: '01:00 PM', item: 'Networking and activity zone' },
      ],
      speakers: [{ name: form.organizer, role: 'Event lead' }],
    };

    setEvents((current) => [item, ...current]);
  };

  const registerForEvent = (record: Omit<RegistrationRecord, 'id'>) => {
    setRegistrations((current) => [{ ...record, id: crypto.randomUUID() }, ...current]);
    setEvents((current) =>
      current.map((event) =>
        event.id === record.eventId
          ? { ...event, attendees: Math.min(event.attendees + 1, event.capacity) }
          : event,
      ),
    );
  };

  return (
    <div className="app-shell">
      <Navigation />

      <Routes>
        <Route path="/" element={<HomePage events={events} stats={stats} />} />
        <Route path="/events" element={<EventsPage events={events} />} />
        <Route path="/events/:eventId" element={<EventDetailsPage events={events} />} />
        <Route path="/clubs" element={<ClubsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/register/:eventId" element={<RegistrationPage events={events} onSubmit={registerForEvent} />} />
        <Route path="/create-event" element={<CreateEventPage onSubmit={addEvent} />} />
      </Routes>
    </div>
  );
}

function HomePage({
  events,
  stats,
}: {
  events: EventItem[];
  stats: { label: string; value: string }[];
}) {
  const featured = events[0];

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">College Event Management System</p>
          <h1>Professional event discovery, club activity management, and registration in one React app.</h1>
          <p className="hero-text">
            Redesigned for a campus audience with richer event details, club storytelling, gallery media, and a cleaner
            registration workflow.
          </p>
          <div className="hero-actions">
            <Link className="button primary" to="/events">
              Explore events
            </Link>
            <Link className="button secondary" to="/clubs">
              View clubs
            </Link>
          </div>
          <div className="stats-grid">
            {stats.map((item) => (
              <article key={item.label} className="stat-card">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </div>

        <div className="hero-panel">
          <div className="hero-spotlight">
            <span className="pill">{featured.category}</span>
            <h2>{featured.title}</h2>
            <p>{featured.summary}</p>
            <div className="spotlight-meta">
              <span>{featured.date}</span>
              <span>{featured.location}</span>
            </div>
            <Link className="button dark" to={`/events/${featured.id}`}>
              Event details
            </Link>
          </div>
          <img src={featured.image} alt={featured.title} />
        </div>
      </section>

      <section className="section-block">
        <div className="section-head">
          <div>
            <p className="eyebrow">Featured lineup</p>
            <h2>Upcoming experiences built for participation, not just listing.</h2>
          </div>
          <Link className="text-link" to="/events">
            Browse all events
          </Link>
        </div>
        <div className="card-grid">
          {events.slice(0, 3).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      <section className="section-block split-layout">
        <div className="video-card">
          <div className="section-head compact">
            <div>
              <p className="eyebrow">Built-in media</p>
              <h2>Use images and video to give events more context.</h2>
            </div>
          </div>
          <div className="video-frame">
            <iframe
              src={featured.videoUrl}
              title={`${featured.title} preview`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
        <div className="club-highlight">
          <p className="eyebrow">Club activity overview</p>
          <h2>Student clubs can publish achievements, current initiatives, and upcoming runs.</h2>
          {clubActivities.map((club) => (
            <article key={club.id} className="club-row">
              <strong>{club.name}</strong>
              <span>{club.tagline}</span>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function EventsPage({ events }: { events: EventItem[] }) {
  return (
    <main className="page-shell">
      <section className="page-header">
        <p className="eyebrow">Events</p>
        <h1>Browse campus events with richer details, media, and capacity tracking.</h1>
      </section>
      <div className="card-grid">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </main>
  );
}

function EventDetailsPage({ events }: { events: EventItem[] }) {
  const { eventId } = useParams();
  const event = events.find((item) => item.id === eventId) ?? events[0];

  return (
    <main className="page-shell">
      <section className="details-hero">
        <img src={event.image} alt={event.title} />
        <div className="details-copy">
          <span className="pill">{event.category}</span>
          <h1>{event.title}</h1>
          <p>{event.description}</p>
          <div className="details-grid">
            <article>
              <strong>Organizer</strong>
              <span>{event.organizer}</span>
            </article>
            <article>
              <strong>Club</strong>
              <span>{event.club}</span>
            </article>
            <article>
              <strong>Date & time</strong>
              <span>
                {event.date} at {event.time}
              </span>
            </article>
            <article>
              <strong>Price</strong>
              <span>{event.price}</span>
            </article>
          </div>
          <Link className="button primary" to={`/register/${event.id}`}>
            Register now
          </Link>
        </div>
      </section>

      <section className="section-block detail-panels">
        <article className="panel">
          <h2>Event highlights</h2>
          <div className="chips">
            {event.highlights.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
          <h3>Agenda</h3>
          <div className="agenda-list">
            {event.agenda.map((item) => (
              <div key={`${item.time}-${item.item}`} className="agenda-row">
                <strong>{item.time}</strong>
                <span>{item.item}</span>
              </div>
            ))}
          </div>
        </article>
        <article className="panel">
          <h2>Speakers and media</h2>
          {event.speakers.map((speaker) => (
            <div key={speaker.name} className="speaker-row">
              <strong>{speaker.name}</strong>
              <span>{speaker.role}</span>
            </div>
          ))}
          <div className="video-frame compact-frame">
            <iframe
              src={event.videoUrl}
              title={`${event.title} media`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </article>
      </section>
    </main>
  );
}

function ClubsPage() {
  return (
    <main className="page-shell">
      <section className="page-header">
        <p className="eyebrow">Club activities</p>
        <h1>Club pages now highlight actual activity, achievements, and the next participation window.</h1>
      </section>
      <div className="club-grid">
        {clubActivities.map((club) => (
          <article key={club.id} className="club-card">
            <img src={club.image} alt={club.name} />
            <div className="club-card-body">
              <span className="club-accent" style={{ backgroundColor: club.color }} />
              <h2>{club.name}</h2>
              <p>{club.tagline}</p>
              <p className="muted">{club.focus}</p>
              <strong>{club.lead}</strong>
              <div className="list-block">
                <h3>Achievements</h3>
                {club.achievements.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div className="list-block">
                <h3>Upcoming activity</h3>
                {club.upcoming.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

function GalleryPage() {
  return (
    <main className="page-shell">
      <section className="page-header">
        <p className="eyebrow">Gallery</p>
        <h1>A media gallery for event posters, photos, and campus highlight videos.</h1>
      </section>
      <div className="gallery-grid">
        {galleryItems.map((item) => (
          <article key={item.id} className="gallery-card">
            <img src={item.thumbnail} alt={item.title} />
            <div className="gallery-body">
              <span className="pill">{item.type}</span>
              <h3>{item.title}</h3>
              <a className="text-link" href={item.url} target="_blank" rel="noreferrer">
                Open media
              </a>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

function RegistrationPage({
  events,
  onSubmit,
}: {
  events: EventItem[];
  onSubmit: (record: Omit<RegistrationRecord, 'id'>) => void;
}) {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const event = events.find((item) => item.id === eventId) ?? events[0];
  const [form, setForm] = useState(defaultRegistration);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit({ ...form, eventId: event.id });
    setForm(defaultRegistration);
    navigate('/events');
  };

  return (
    <main className="page-shell narrow">
      <section className="registration-layout">
        <aside className="registration-side">
          <p className="eyebrow">Registration</p>
          <h1>{event.title}</h1>
          <p>{event.summary}</p>
          <div className="side-meta">
            <span>{event.date}</span>
            <span>{event.time}</span>
            <span>{event.location}</span>
          </div>
          <img src={event.image} alt={event.title} />
        </aside>
        <form className="registration-form" onSubmit={handleSubmit}>
          <h2>Participant details</h2>
          <div className="form-grid">
            <label>
              Full name
              <input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
            </label>
            <label>
              Email
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </label>
            <label>
              Phone
              <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </label>
            <label>
              PRN
              <input required value={form.prn} onChange={(e) => setForm({ ...form, prn: e.target.value })} />
            </label>
            <label>
              Department
              <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}>
                <option>Computer Engineering</option>
                <option>Information Technology</option>
                <option>E&amp;TC</option>
                <option>Mechanical</option>
                <option>Civil</option>
              </select>
            </label>
            <label>
              Year
              <select value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })}>
                <option>First Year</option>
                <option>Second Year</option>
                <option>Third Year</option>
                <option>Final Year</option>
              </select>
            </label>
            <label>
              Section
              <input value={form.section} onChange={(e) => setForm({ ...form, section: e.target.value })} />
            </label>
            <label>
              Accommodation needed
              <select value={form.accommodation} onChange={(e) => setForm({ ...form, accommodation: e.target.value })}>
                <option>No</option>
                <option>Yes</option>
              </select>
            </label>
            <label className="full-width">
              Areas of interest
              <input
                placeholder="UI design, coding, sports management..."
                value={form.interests}
                onChange={(e) => setForm({ ...form, interests: e.target.value })}
              />
            </label>
            <label className="full-width">
              Experience or achievements
              <textarea rows={3} value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} />
            </label>
            <label>
              Emergency contact
              <input required value={form.emergencyContact} onChange={(e) => setForm({ ...form, emergencyContact: e.target.value })} />
            </label>
            <label>
              Portfolio or profile URL
              <input value={form.portfolioUrl} onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })} />
            </label>
            <label>
              Payment mode
              <select value={form.paymentMode} onChange={(e) => setForm({ ...form, paymentMode: e.target.value })}>
                <option>UPI</option>
                <option>Card</option>
                <option>Cash Desk</option>
              </select>
            </label>
            <label>
              Transaction ID
              <input required value={form.transactionId} onChange={(e) => setForm({ ...form, transactionId: e.target.value })} />
            </label>
            <label className="full-width">
              Notes for organizers
              <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            </label>
          </div>
          <label className="checkbox-row">
            <input type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} required />
            <span>I confirm the information is correct and I agree to event participation guidelines.</span>
          </label>
          <button className="button primary wide" type="submit">
            Confirm registration
          </button>
        </form>
      </section>
    </main>
  );
}

function CreateEventPage({ onSubmit }: { onSubmit: (form: NewEventForm) => void }) {
  const navigate = useNavigate();
  const [form, setForm] = useState(defaultEventForm);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit({
      ...form,
      image:
        form.image ||
        'https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1200&q=80',
      videoUrl: form.videoUrl || 'https://www.youtube.com/embed/ysz5S6PUM-U',
    });
    setForm(defaultEventForm);
    navigate('/events');
  };

  return (
    <main className="page-shell narrow">
      <section className="page-header">
        <p className="eyebrow">Create event</p>
        <h1>Publish a polished event card with media, summary, and highlight details.</h1>
      </section>
      <form className="registration-form create-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Event title
            <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </label>
          <label>
            Category
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as NewEventForm['category'] })}>
              <option>Technical</option>
              <option>Workshop</option>
              <option>Sports</option>
              <option>Cultural</option>
              <option>Leadership</option>
            </select>
          </label>
          <label>
            Organizer
            <input required value={form.organizer} onChange={(e) => setForm({ ...form, organizer: e.target.value })} />
          </label>
          <label>
            Club or committee
            <input required value={form.club} onChange={(e) => setForm({ ...form, club: e.target.value })} />
          </label>
          <label>
            Date
            <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </label>
          <label>
            Time
            <input required type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
          </label>
          <label>
            Location
            <input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </label>
          <label>
            Capacity
            <input required type="number" min="1" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })} />
          </label>
          <label>
            Price
            <input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          </label>
          <label>
            Poster image URL
            <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          </label>
          <label className="full-width">
            Video embed URL
            <input value={form.videoUrl} onChange={(e) => setForm({ ...form, videoUrl: e.target.value })} />
          </label>
          <label className="full-width">
            Short summary
            <textarea rows={2} required value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} />
          </label>
          <label className="full-width">
            Full description
            <textarea rows={4} required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </label>
          <label className="full-width">
            Highlights
            <input placeholder="Add comma-separated points" value={form.highlights} onChange={(e) => setForm({ ...form, highlights: e.target.value })} />
          </label>
        </div>
        <button className="button primary wide" type="submit">
          Publish event
        </button>
      </form>
    </main>
  );
}

function formatTime(value: string) {
  const [hours, minutes] = value.split(':').map(Number);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) {
    return value;
  }

  const suffix = hours >= 12 ? 'PM' : 'AM';
  const normalizedHours = hours % 12 || 12;
  return `${String(normalizedHours).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${suffix}`;
}

export default App;

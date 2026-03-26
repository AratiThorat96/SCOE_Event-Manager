import { ClubActivity, EventItem, GalleryItem } from './types';

export const initialEvents: EventItem[] = [
  {
    id: 'innovation-summit',
    title: 'Campus Innovation Summit 2026',
    category: 'Technical',
    organizer: 'School of Computer Engineering',
    club: 'CodeCell',
    date: '2026-04-18',
    time: '09:30 AM',
    location: 'Main Auditorium, SCOE',
    attendees: 168,
    capacity: 250,
    price: 'INR 299',
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    summary: 'Keynotes, startup demos, and a high-energy campus showcase for product ideas.',
    description:
      'A flagship college event bringing together student founders, project teams, and mentors for a full day of demos, talks, and networking. The summit includes curated booths, jury reviews, and a placement-focused showcase evening.',
    highlights: ['Prototype expo', 'Mentor clinics', 'Placement desk', 'Live jury feedback'],
    agenda: [
      { time: '09:30 AM', item: 'Opening note and innovation showcase' },
      { time: '11:00 AM', item: 'Product storytelling workshop' },
      { time: '01:00 PM', item: 'Startup booth walk and networking lunch' },
      { time: '03:30 PM', item: 'Final pitches and awards' },
    ],
    speakers: [
      { name: 'Dr. Meenal Joshi', role: 'Dean, Emerging Technologies' },
      { name: 'Rohan Patekar', role: 'Founder, Buildstack Labs' },
    ],
  },
  {
    id: 'design-jam',
    title: 'Design Jam and Media Sprint',
    category: 'Workshop',
    organizer: 'Department of Information Technology',
    club: 'Pixel Guild',
    date: '2026-04-24',
    time: '10:00 AM',
    location: 'Digital Media Studio',
    attendees: 84,
    capacity: 120,
    price: 'Free',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.youtube.com/embed/ysz5S6PUM-U',
    summary: 'Hands-on UI, short-form video production, and portfolio reviews for creative teams.',
    description:
      'Students collaborate across design, content, and development to produce event microsites, promo reels, and live social media assets in a one-day sprint guided by faculty and alumni.',
    highlights: ['Figma lab', 'Video direction', 'Branding critique', 'Portfolio clinic'],
    agenda: [
      { time: '10:00 AM', item: 'Creative brief and team formation' },
      { time: '12:00 PM', item: 'Rapid design challenge' },
      { time: '02:00 PM', item: 'Editing and reel production' },
      { time: '05:00 PM', item: 'Showcase and critique' },
    ],
    speakers: [
      { name: 'Anuja Bhosale', role: 'Senior Product Designer, HyperGrid' },
      { name: 'Arpit Sinha', role: 'Creative Producer, Campus Media' },
    ],
  },
  {
    id: 'club-league',
    title: 'Inter-Club Championship League',
    category: 'Sports',
    organizer: 'Student Activity Council',
    club: 'SCOE Sports Forum',
    date: '2026-05-02',
    time: '07:30 AM',
    location: 'College Turf and Indoor Arena',
    attendees: 210,
    capacity: 320,
    price: 'INR 149',
    image:
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://www.youtube.com/embed/ScMzIvxBSi4',
    summary: 'A campus-wide league with futsal, badminton, chess, and relay formats.',
    description:
      'The championship format encourages every club and department to field teams and build a stronger campus culture. The day closes with performances, prize distribution, and wellness booths.',
    highlights: ['Team league format', 'Mixed sports roster', 'Wellness stalls', 'Evening ceremony'],
    agenda: [
      { time: '07:30 AM', item: 'Registrations and opening warm-up' },
      { time: '09:00 AM', item: 'League fixtures begin' },
      { time: '01:30 PM', item: 'Indoor finals and chess rounds' },
      { time: '06:00 PM', item: 'Closing ceremony' },
    ],
    speakers: [
      { name: 'Prof. Vikram Dange', role: 'Sports Convenor' },
      { name: 'Aditi Kulkarni', role: 'Campus Wellness Coach' },
    ],
  },
];

export const clubActivities: ClubActivity[] = [
  {
    id: 'codecell',
    name: 'CodeCell',
    tagline: 'Hackathons, product builds, and engineering practice.',
    lead: 'Lead: Sanket Patil',
    focus: 'Competitive coding, product engineering, and peer-led mentorship.',
    color: '#a3e635',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    achievements: ['Hosted 4 coding contests this semester', '3 teams shortlisted for state hackathons'],
    upcoming: ['Night Hack sprint', 'DSA interview circle', 'Open source onboarding'],
  },
  {
    id: 'pixel-guild',
    name: 'Pixel Guild',
    tagline: 'Visual design, campus branding, and media production.',
    lead: 'Lead: Rutuja Shinde',
    focus: 'Brand systems, event creatives, reels, photography, and motion graphics.',
    color: '#f9a826',
    image:
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
    achievements: ['Built the annual fest identity', 'Shot 25+ event reels and aftermovies'],
    upcoming: ['Design jam', 'Photography walk', 'Motion graphics bootcamp'],
  },
  {
    id: 'cultural-collective',
    name: 'Cultural Collective',
    tagline: 'Dance, music, hosting, and stage curation.',
    lead: 'Lead: Aarya More',
    focus: 'Performance curation, event hosting, stage management, and artist coordination.',
    color: '#fb7185',
    image:
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80',
    achievements: ['Won inter-college performance showcase', 'Curated 2 sold-out cultural nights'],
    upcoming: ['Open mic series', 'Battle of bands', 'Anchor training workshop'],
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    type: 'image',
    title: 'Summit keynote',
    url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'g2',
    type: 'image',
    title: 'Club studio setup',
    url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'g3',
    type: 'video',
    title: 'Campus highlight reel',
    url: 'https://www.youtube.com/embed/tgbNymZ7vqY',
    thumbnail:
      'https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=900&q=80',
  },
];

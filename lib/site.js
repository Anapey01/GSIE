// Chapter details and content. Edit this file to update the site.
// Anything left empty stays hidden, so visitors never see a dead link.

export const SITE = {
  // Optional sign-up page (Google Form, etc.). While empty, the button opens a WhatsApp chat with the membership contact.
  membershipUrl: '',
  email: 'info@ghieustedchapter.com',
  phone: '',
  instagram: '',
  linkedin: 'https://www.linkedin.com/in/ghie-usted-chapter-705316363',
  facebook: '',
};

// Shown after "About".
export const FOUNDER = {
  name: 'Gifty Ama Ablorde Gliku',
  about: 'Founder and first president of the GhIE student chapter at USTED.',
  image: '/images/chapter/founder.jpg',
};

// Shown after the founder. The first of the two photos is upright, the second is wide.
export const INAUGURATION = {
  title: 'The chapter was inaugurated in 2025',
  about: 'Students and guests came together on campus to mark the start of the GhIE student chapter at USTED.',
  group: { image: '/images/chapter/inauguration-group.jpg', alt: 'Students and guests standing together outside a campus building at the inauguration' },
  photos: [
    { image: '/images/chapter/inauguration-speech.jpg', alt: 'A speaker at the lectern, holding a microphone', caption: 'At the lectern' },
    { image: '/images/chapter/inauguration-listening.jpg', alt: 'Students seated in rows, listening and taking notes', caption: 'Students taking notes' },
  ],
};

// Shown just before the executives. Patrons are edited in the portal; this copy is only used if it cannot be reached.
export const PATRONS = [
  {
    name: 'Ing. Edmund Antwi',
    qualifications: '',
    about: 'Patron of the GhIE student chapter at USTED.',
    image: '/images/chapter/patron-portrait.jpg',
  },
  {
    name: 'Ing. Prof. Emmanuel Appiah-Kubi',
    qualifications: 'PhD, SPE-GhIE',
    about: 'Patron of the GhIE student chapter at USTED.',
    image: '/images/chapter/first-patron.jpg',
  },
];

// Names and roles follow the chapter's "Newly elected executives" flyer.
// Leave `name` empty until it is confirmed; only the role will show.
// Photos in executives/framed are cropped to 720x989 with the face in the same place.
export const EXECUTIVES = [
  { role: 'President', name: 'Emmanuel Sarfo Kantanka', image: '/images/executives/framed/emmanuel-sarfo-kantanka.jpg' },
  { role: 'Vice President', name: 'Salamatu Osman', image: '/images/executives/framed/exec-5.jpg' },
  { role: 'Secretary', name: 'Amos Kwasi Nyarko Boamah', image: '/images/executives/framed/amos-kwasi-nyarko-boamah.jpg' },
  { role: 'Treasurer', name: 'Lois Oforiwaa Tinda', image: '/images/executives/framed/lois-oforiwaa.jpg' },
  { role: 'Organiser', name: 'Surazu Adams', image: '/images/executives/framed/exec-7.jpg' },
  { role: 'Membership Coordinator', name: 'Boampong Karikari Cyprian', image: '/images/executives/framed/exec-8.jpg' },
  { role: 'Media', name: 'Elizabeth Acquah', image: '/images/executives/framed/elizabeth.jpg' },
  { role: 'Financial Secretary', name: 'Edling Gyeduah', image: '/images/executives/framed/exec-6.jpg' },
  { role: 'WinE President', name: 'Harriet Owusu Anokye', image: '/images/executives/framed/exec-9.jpg' },
];

// From the chapter's membership registration flyer.
export const MEMBERSHIP = {
  fee: 'GH₵265',
  includes: ['GhIE branded Lacoste', 'Electronic membership card', 'GhIE dues', 'Membership certificate'],
  contact: { name: 'Cyprian', role: 'Membership Coordinator', phone: '+233 59 775 8175' },
};

// Shown when the portal's database cannot be reached. The first story is shown large on the homepage.
// Each story has its own page at /news/<slug>. `body` is the full story: leave an empty line between paragraphs.
// `photos` is the album on that page (`downloadable: false` hides a photo's download button); `url` is an optional link to read more elsewhere.
const photo = (url, width, height, downloadable = true) => ({ url, width, height, downloadable });

export const NEWS = [
  {
    slug: 'from-student-member-to-professional-engineer',
    isoDate: '2026-12-18',
    date: '18 December 2026',
    title: 'From Student Member to Professional Engineer',
    summary:
      'The chapter invited Ing. David Arthur and Ing. Brian Toorisong Puozaa to speak to students at the Opoku Ware II Hall JCRC. The theme was “The Roadmap Ahead”.',
    body: '',
    image: '/images/chapter/classroom-talk.jpg',
    alt: 'A speaker with one hand raised in front of a full classroom',
    url: '',
    photos: [
      photo('/images/chapter/classroom-talk.jpg', 1080, 810),
      photo('/images/chapter/guest-speaker.jpg', 810, 1080),
      photo('/images/chapter/students-listening.jpg', 810, 1080),
      photo('/images/chapter/after-the-seminar.jpg', 1080, 607),
    ],
  },
  {
    slug: 'ghie-branch-1-annual-dinner-and-awards-2026',
    isoDate: '2026-12-12',
    date: '12 December 2026',
    title: 'An evening at the GhIE Branch\u00a01 Annual Dinner and Awards',
    summary: 'Chapter members were at the branch’s 2026 dinner and awards night at Amonu Gardens, Asokwa.',
    body: '',
    image: '/images/chapter/annual-dinner-speech.jpg',
    alt: 'A guest speaking into a microphone on the lawn at the annual dinner',
    url: '',
    photos: [
      photo('/images/chapter/annual-dinner-speech.jpg', 1860, 1240),
      photo('/images/chapter/annual-dinner-group.jpg', 2400, 1350),
      photo('/images/chapter/annual-dinner-women.jpg', 2000, 1334),
    ],
  },
  {
    slug: 'young-engineers-forum-56th-ghie-agm',
    isoDate: '2026-03-16',
    date: '16–20 March 2026',
    title: 'Young Engineers Forum at the 56th GhIE Annual General Meeting',
    summary:
      'The forum was part of the GhIE Annual General Meeting and Conference at the Volta Serene Hotel in Ho. The theme was “Engineering the Food Security and Sustainable Agriculture Value Chain”.',
    body: '',
    image: '/images/ghie-young-engineers.jpg',
    alt: 'Ten young engineers standing together at the Young Engineers Forum',
    url: '',
    photos: [],
  },
];

// Shown under "Life in the chapter". Photos 1 and 4 are shown large (use landscape), 2 and 3 small (use portrait).
export const GALLERY = [
  { image: '/images/chapter/annual-dinner-women.jpg', alt: 'Eight women in evening wear at the annual dinner', caption: 'Annual Dinner and Awards' },
  { image: '/images/chapter/guest-speaker.jpg', alt: 'A guest speaker holding a microphone in front of a whiteboard', caption: 'Chapter seminar, December 2026' },
  { image: '/images/chapter/students-listening.jpg', alt: 'Students seated in a classroom, listening', caption: 'Students at the seminar' },
  { image: '/images/chapter/after-the-seminar.jpg', alt: 'Students and speakers standing together at the front of the classroom', caption: 'After the seminar' },
];

// A full-width row of portraits below the gallery. Use four photos, cropped 4:5.
export const MEMBERS = {
  caption: 'Members at a chapter meeting',
  photos: [
    { image: '/images/chapter/member-1.jpg', alt: 'A member smiling, in a red WinE Lacoste shirt' },
    { image: '/images/chapter/member-2.jpg', alt: 'A member standing, in a white GhIE USTED Chapter Lacoste shirt' },
    { image: '/images/chapter/member-3.jpg', alt: 'A seated member in a red WinE Lacoste shirt' },
    { image: '/images/chapter/member-4.jpg', alt: 'A seated member in a white GhIE USTED Chapter Lacoste shirt' },
  ],
};

// Past events drop off the list automatically. Example:
// { date: '2027-02-12', title: 'Intro to Arduino', time: '2:00 PM – 4:30 PM', venue: 'Engineering Lab 1', url: '' }
export const EVENTS = [];

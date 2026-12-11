/* =====================================================================
   HOTEL CONFIGURATION  –  edit this file to customise the whole site
   ---------------------------------------------------------------------
   * Anything marked [PLACEHOLDER] is dummy data and must be replaced.
   * Images: full URL, a file in /public (e.g. "/images/rooms/deluxe-1.jpg"),
     or an Unsplash photo id (demo photos).
   * Set demoMode:false once real content is in place.
   ===================================================================== */
const HOTEL = {
  demoMode: true,

  /* ---------- Identity ---------- */
  name: 'The Aurelian',                        // [PLACEHOLDER]
  tagline: 'A heritage retreat by the lake',   // [PLACEHOLDER]
  city: 'Udaipur',
  region: 'Rajasthan',
  country: 'IN',
  currency: '₹',
  siteUrl: 'https://www.example-hotel.com',    // [PLACEHOLDER] used for SEO tags
  starRating: 4,                               // [PLACEHOLDER] only the official classification
  description:
    'The Aurelian is a boutique heritage hotel in Udaipur offering lake-view rooms, Rajasthani and global dining, ' +
    'a courtyard pool and personal service. Send a direct enquiry for the best rates.', // [PLACEHOLDER]

  /* ---------- Contact ([PLACEHOLDER] – all of it) ---------- */
  contact: {
    phone: '+91 00000 00000',
    phoneRaw: '+910000000000',
    whatsapp: '910000000000',                  // country code + number, no + or spaces
    email: 'reservations@example-hotel.com',
    address: '00 Lake Palace Road, Old City, Udaipur, Rajasthan 313001',
    lat: 24.5764, lng: 73.68,
    hours: 'Front desk open 24 hours'
  },
  social: { instagram: '', facebook: '', tripadvisor: '', youtube: '' }, // add URLs to show icons

  /* Optional: Formspree / Getform / your API URL. Enquiries are POSTed as JSON.
     Leave empty to let visitors send via WhatsApp / email. */
  formEndpoint: '',

  /* ---------- Hero (Home page) ---------- */
  hero: {
    eyebrow: 'Udaipur · Rajasthan',
    title: 'Stay where the city slows down',
    rotating: ['with lake-view mornings', 'in a courtyard of calm', 'beside the old city', 'close to everything'],
    text: 'A boutique heritage hotel with warm hospitality, honest comfort and a view worth waking up for.',
    images: ['1566073771259-6a8506099945', '1542314831-068cd1dbfeb4', '1520250497591-112f2f40a3f4'],
    video: '' // optional .mp4 path in /public
  },
  pageHero: { // header image for the Rooms & Booking page
    image: '1445019980597-93fa8acb246c'
  },

  /* ---------- Rooms ---------- */
  rooms: [
    {
      id: 'deluxe', category: 'Deluxe', name: 'Deluxe Room', price: 4500, size: '28 m²', guests: 2, bed: 'King or twin',
      blurb: 'A calm, light-filled room with handcrafted furniture and a work nook.',
      description: 'Warm wood, soft linens and a quiet palette make this our most popular room for couples and solo travellers. Large windows bring in the morning light.',
      amenities: ['Air conditioning', 'Free Wi-Fi', 'Smart TV', 'Tea & coffee', 'Rain shower', 'Safe'],
      images: ['1631049307264-da0ec9d70304', '1584132967334-10e028bd69f7', '1578683010236-d716f9a3f461']
    },
    {
      id: 'premier', category: 'Premier', name: 'Premier Lake-View Room', price: 6800, size: '36 m²', guests: 3, bed: 'King + sofa bed',
      blurb: 'More space, a private balcony and the best view from the property.',
      description: 'A generous room with a furnished balcony overlooking the water. Sit-out area, premium toiletries and evening turn-down are included.',
      amenities: ['Private balcony', 'Lake view', 'Air conditioning', 'Free Wi-Fi', 'Mini bar', 'Bathtub'],
      images: ['1618773928121-c32242e63f39', '1590490360182-c33d57733427', '1560448204-e02f11c3d0e2']
    },
    {
      id: 'executive', category: 'Suite', name: 'Executive Suite', price: 9500, size: '52 m²', guests: 4, bed: 'King + twin',
      blurb: 'Separate living room and bedroom, ideal for families and longer stays.',
      description: 'A suite with a distinct lounge, dining table and walk-in wardrobe. Perfect for families or guests who like room to spread out.',
      amenities: ['Separate lounge', 'Dining area', 'Two TVs', 'Air conditioning', 'Free Wi-Fi', 'Complimentary breakfast'],
      images: ['1582719478250-c89cae4dc85b', '1611892440504-42a792e24d32', '1522708323590-d24dbb6b0267']
    },
    {
      id: 'royal', category: 'Signature Suite', name: 'Royal Heritage Suite', price: 15000, size: '78 m²', guests: 4, bed: 'Super king',
      blurb: 'Our signature suite with an arched terrace, soaking tub and butler service.',
      description: 'The finest address in the hotel: hand-painted ceilings, a private terrace, a freestanding tub and dedicated butler assistance for the length of your stay.',
      amenities: ['Private terrace', 'Butler service', 'Soaking tub', 'Lounge & dining', 'Airport transfer', 'Complimentary breakfast'],
      images: ['1551882547-ff40c63fe5fa', '1496417263034-38ec4f0b665a', '1445019980597-93fa8acb246c']
    }
  ],
  featuredRoomIds: ['premier', 'royal'], // shown on the Home page

  /* ---------- Facilities – list ONLY what the hotel really has ----------
     icon keys: pool restaurant wifi parking roomservice conference garden spa gym ac laundry shuttle power */
  facilities: [
    { icon: 'pool', title: 'Swimming Pool', text: 'A quiet courtyard pool, open from morning to dusk.' },
    { icon: 'restaurant', title: 'Restaurant', text: 'All-day dining with regional and continental menus.' },
    { icon: 'wifi', title: 'Free Wi-Fi', text: 'Complimentary high-speed internet throughout the property.' },
    { icon: 'parking', title: 'Secure Parking', text: 'On-site parking for guests with staff assistance.' },
    { icon: 'roomservice', title: 'Room Service', text: 'In-room dining and requests handled by the front desk.' },
    { icon: 'conference', title: 'Conference Hall', text: 'A flexible hall for meetings, small events and celebrations.' },
    { icon: 'garden', title: 'Garden & Courtyard', text: 'Landscaped outdoor spaces for evenings and morning tea.' },
    { icon: 'shuttle', title: 'Airport Transfers', text: 'Pick-up and drop on request, arranged in advance.' }
  ],
  facilitiesNote: '[PLACEHOLDER] Confirm every facility with the hotel before launch.',

  /* ---------- Offers ([PLACEHOLDER] terms) ---------- */
  offers: [
    { tag: 'Direct booking', title: 'Book Direct, Save 10%', text: 'Enquire directly with us for our best available rate and a complimentary room upgrade subject to availability.', terms: 'Valid on direct enquiries only. Subject to availability.' },
    { tag: 'Seasonal', title: 'Festive Season Package', text: 'Two nights with breakfast, a heritage walk and a candlelit dinner by the courtyard.', terms: 'Dates and rates on request. Blackout dates apply.' },
    { tag: 'Long stay', title: 'Stay 4, Pay 3', text: 'A softer rate for longer stays, with laundry for two garments daily.', terms: 'Minimum four consecutive nights.' }
  ],

  /* ---------- About ---------- */
  about: {
    title: 'A home, not just a hotel',
    story: [
      'The Aurelian began as a family residence and became a small hotel built around one idea: guests should feel looked after, never processed. [PLACEHOLDER — replace with the real story.]',
      'Every room is individually furnished with local craftsmanship, and our team knows guests by name. Whether you are here for a weekend or a month, we aim to make the stay feel unhurried.'
    ],
    image: '1564501049412-61c2a3083791',
    image2: '1517248135467-4c7edcad34c4',
    philosophy: 'Warm, attentive hospitality — rooted in the place we live in.',
    points: [
      { title: 'Personal service', text: 'A small team that remembers your preferences.' },
      { title: 'Local character', text: 'Craft, cuisine and design drawn from the region.' },
      { title: 'Honest pricing', text: 'Clear rates, no hidden charges, direct contact.' },
      { title: 'Central yet calm', text: "Walkable to the old city, quiet once you're inside." }
    ]
  },

  /* ---------- Gallery ---------- */
  galleryCategories: ['All', 'Rooms', 'Interiors', 'Dining', 'Outdoor'],
  gallery: [
    { cat: 'Rooms', img: '1631049307264-da0ec9d70304', alt: 'Deluxe room with king bed' },
    { cat: 'Rooms', img: '1618773928121-c32242e63f39', alt: 'Premier room bedroom' },
    { cat: 'Outdoor', img: '1571896349842-33c89424de2d', alt: 'Hotel pool at golden hour' },
    { cat: 'Dining', img: '1414235077428-338989a2e8c0', alt: 'Restaurant plated dish' },
    { cat: 'Interiors', img: '1496417263034-38ec4f0b665a', alt: 'Hotel lobby and lounge' },
    { cat: 'Rooms', img: '1590490360182-c33d57733427', alt: 'Suite with seating area' },
    { cat: 'Outdoor', img: '1540541338287-41700207dee6', alt: 'Poolside loungers' },
    { cat: 'Dining', img: '1517248135467-4c7edcad34c4', alt: 'Restaurant dining room' },
    { cat: 'Interiors', img: '1551882547-ff40c63fe5fa', alt: 'Elegant suite interior' },
    { cat: 'Outdoor', img: '1564501049412-61c2a3083791', alt: 'Hotel exterior' },
    { cat: 'Dining', img: '1559339352-11d035aa65de', alt: 'Breakfast service' },
    { cat: 'Interiors', img: '1522708323590-d24dbb6b0267', alt: 'Lounge interior detail' },
    { cat: 'Rooms', img: '1582719478250-c89cae4dc85b', alt: 'Executive suite' },
    { cat: 'Outdoor', img: '1445019980597-93fa8acb246c', alt: 'Hotel evening view' }
  ],

  /* ---------- Nearby attractions ([PLACEHOLDER] distances) ---------- */
  attractions: [
    { name: 'City Palace', distance: '0.8 km', time: '10 min walk', text: 'A sprawling palace complex with museums, courtyards and lake views.' },
    { name: 'Lake Pichola Boat Ride', distance: '1.0 km', time: '12 min walk', text: 'Sunset boat rides past island palaces and ghats.' },
    { name: 'Jagdish Temple', distance: '0.9 km', time: '11 min walk', text: 'A 17th-century Indo-Aryan temple in the heart of the old city.' },
    { name: 'Saheliyon Ki Bari', distance: '4.5 km', time: '15 min drive', text: 'Fountain gardens built for royal ladies-in-waiting.' },
    { name: 'Airport (UDR)', distance: '24 km', time: '45 min drive', text: 'We can arrange a pick-up on request.' }
  ],

  /* ---------- Reviews ----------
     Do NOT invent reviews. These are SAMPLE text and are shown with a "SAMPLE" badge.
     Replace with real, verifiable reviews and set verified:true plus a source. */
  reviews: [
    { name: 'Guest name', place: 'City', rating: 5, text: 'Sample review text. Replace this with a real, verified guest review and set verified to true.', source: '', verified: false },
    { name: 'Guest name', place: 'City', rating: 5, text: 'Sample review text. Replace this with a real, verified guest review and set verified to true.', source: '', verified: false },
    { name: 'Guest name', place: 'City', rating: 4, text: 'Sample review text. Replace this with a real, verified guest review and set verified to true.', source: '', verified: false }
  ],
  rating: { value: null, count: null, source: '' }, // fill ONLY with a real platform rating

  /* ---------- FAQ ([PLACEHOLDER] answers) ---------- */
  faqs: [
    { q: 'What are the check-in and check-out times?', a: 'Check-in is from 2:00 PM and check-out is until 11:00 AM. Early check-in and late check-out are subject to availability.' },
    { q: 'How do I make a booking?', a: 'Send an enquiry through this website, WhatsApp or phone. Our team will confirm availability and share the final rate. A booking is only confirmed once you receive written confirmation from the hotel.' },
    { q: 'Is breakfast included?', a: 'Breakfast inclusion depends on the room and package. Please ask when you enquire.' },
    { q: 'Do you offer airport pick-up?', a: 'Yes, on request and at an additional charge. Please share your flight details in advance.' },
    { q: 'Are pets allowed?', a: 'Please contact us before booking so we can confirm our current pet policy.' },
    { q: 'What is the cancellation policy?', a: 'See the booking policies section. Policies may vary by season and package.' }
  ],

  /* ---------- Policies ([PLACEHOLDER]) ---------- */
  policies: [
    { label: 'Check-in', value: 'From 2:00 PM' },
    { label: 'Check-out', value: 'Until 11:00 AM' },
    { label: 'Cancellation', value: 'Free cancellation up to 72 hours before arrival. [PLACEHOLDER]' },
    { label: 'Payment', value: 'Payment details are shared by the hotel after your enquiry is confirmed.' },
    { label: 'Taxes', value: 'Displayed rates are indicative and exclude applicable taxes.' },
    { label: 'ID', value: 'A valid government photo ID is required for every adult guest.' },
    { label: 'Children', value: 'Children are welcome. Extra bed charges may apply.' }
  ],
  policyNote: 'Prices shown are starting rates per room per night and may vary by date and availability. The hotel confirms the final price and availability by reply to your enquiry.',

  mapZoom: 15
};

export default HOTEL;

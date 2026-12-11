// @ts-nocheck
/* eslint-disable */

import { useState, useEffect, useMemo } from 'react';
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  onSnapshot,
  getDoc
} from 'firebase/firestore';
import {
  Plane,
  Hotel,
  ShieldCheck,
  Calendar,
  MapPin,
  CheckCircle2,
  Circle,
  Plus,
  ExternalLink,
  Luggage,
  Globe,
  Bookmark,
  Users,
  ArrowLeft,
  Clock,
  Navigation,
  Trash2,
  Edit3,
  Copy,
  Check,
  Sparkles,
  Train,
  Camera,
  Map as MapIcon,
  List as ListIcon,
  RotateCcw,
  Compass,
  Link as LinkIcon,
  X,
  FileDown,
  Printer
} from 'lucide-react';

// --- FIREBASE INITIALIZATION ---
// Connected to the user's "partner-travel-buddy" project in Firebase.
const firebaseConfig = {
  apiKey: "AIzaSyCzIIgLfrolg5Qpu3UDnYIOUzT_4x1VOac",
  authDomain: "partner-travel-buddy.firebaseapp.com",
  projectId: "partner-travel-buddy",
  storageBucket: "partner-travel-buddy.firebasestorage.app",
  messagingSenderId: "445467543334",
  appId: "1:445467543334:web:671e9548601bc2fa71a3e7",
  measurementId: "G-GW19M7PK91"
};

let app;
let auth;
let db;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
} catch (initError) {
  console.error("Firebase initialization error:", initError);
}

const appId = 'voyage-together-hub';

// --- SEED / DEFAULT WORKSPACE DATA ---
const DEFAULT_WORKSPACE_DATA = {
  workspaceName: "Our Travel Studio",
  activeTripId: "trip-italy-2026",
  wishlistCategories: [
    "Food & Dining",
    "Museums & Art",
    "Boutique Stay",
    "Architecture & Culture",
    "Bucket Experience"
  ],
  wishlistCountries: ["Italy", "Japan", "Peru", "United Kingdom"],
  trips: [
    {
      id: "trip-italy-2026",
      title: "Northern Italy Art & Mosaic Odyssey",
      subtitle: "Milan • Ravenna • Bologna • Venice",
      dates: "Oct 12 – Oct 22, 2026",
      status: "upcoming",
      coverImage: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=1200&q=80",
      tasks: [
        { id: "t1", label: "Book Round-Trip Flights", completed: true, category: "Transport", dueDate: "2026-06-15" },
        { id: "t2", label: "Reserve Boutique Hotels (4 Cities)", completed: true, category: "Stay", dueDate: "2026-07-01" },
        { id: "t3", label: "Purchase Comprehensive Travel Insurance", completed: true, category: "Admin", dueDate: "2026-08-15" },
        { id: "t4", label: "Book Trenitalia High-Speed Rail Passes", completed: false, category: "Transport", dueDate: "2026-09-10" },
        { id: "t5", label: "Reserve Last Supper & Basilica Tickets", completed: false, category: "Activities", dueDate: "2026-09-20" },
        { id: "t6", label: "Final Packing & Document Check", completed: false, category: "Prep", dueDate: "2026-10-08" }
      ],
      flights: {
        summary: "Cathay Pacific • CX 233 / CX 234",
        outbound: {
          airline: "Cathay Pacific",
          flightNo: "CX 233",
          route: "HKG → MXP (Milan Malpensa)",
          date: "Oct 12, 2026 • 00:50 – 07:40",
          bookingRef: "VYT89K",
          seats: "14A, 14C",
          portalUrl: "https://www.cathaypacific.com"
        },
        inbound: {
          airline: "Cathay Pacific",
          flightNo: "CX 234",
          route: "MXP → HKG",
          date: "Oct 22, 2026 • 12:15 – 06:25 (+1)",
          bookingRef: "VYT89K",
          seats: "14A, 14C",
          portalUrl: "https://www.cathaypacific.com"
        },
        notes: "Check-in opens 48 hours prior. Priority baggage allowance included (2x 23kg each)."
      },
      hotels: [
        {
          id: "h1",
          name: "Room Mate Giulia",
          city: "Milan",
          dates: "Oct 12 – Oct 14 (2 Nights)",
          address: "Via Silvio Pellico 4, 20121 Milano MI",
          confirmation: "RMG-99402",
          bookingUrl: "https://www.booking.com",
          notes: "Steps from Galleria Vittorio Emanuele II. Breakfast included."
        },
        {
          id: "h2",
          name: "Palazzo Bezzi Hotel",
          city: "Ravenna",
          dates: "Oct 14 – Oct 17 (3 Nights)",
          address: "Via di Roma 45, 48121 Ravenna RA",
          confirmation: "PBZ-44120",
          bookingUrl: "https://www.expedia.com",
          notes: "Walking distance to Basilica di San Vitale and Dante's Tomb."
        },
        {
          id: "h3",
          name: "Art Hotel Orologio",
          city: "Bologna",
          dates: "Oct 17 – Oct 19 (2 Nights)",
          address: "Via IV Novembre 10, 40123 Bologna BO",
          confirmation: "AHO-77218",
          bookingUrl: "https://www.booking.com",
          notes: "Overlooking Piazza Maggiore. Ask for a quiet courtyard room."
        },
        {
          id: "h4",
          name: "Ca' Sagredo Hotel",
          city: "Venice",
          dates: "Oct 19 – Oct 22 (3 Nights)",
          address: "Campo Santa Sofia 4198/99, Cannaregio, Venice",
          confirmation: "CSG-31094",
          bookingUrl: "https://www.slh.com",
          notes: "Grand Canal palace hotel. Take Vaporetto Line 1 to Ca' d'Oro stop."
        }
      ],
      insurance: {
        provider: "Allianz Global Travel Shield",
        policyNumber: "ALZ-2026-8849201",
        coverageDates: "Oct 11 – Oct 23, 2026",
        emergencyPhone: "+1 (800) 555-0199 (24/7 Worldwide)",
        medicalLimit: "$500,000 USD per person",
        portalUrl: "https://www.allianztravelinsurance.com",
        notes: "Covers delayed rail connections, lost luggage up to $3,000, and zero-deductible medical."
      },
      itinerary: [
        {
          id: "day-1",
          dayLabel: "Day 1 • Oct 12",
          city: "Florence",
          title: "Renaissance Masterpieces: Uffizi & Bargello Sprint",
          coverPhoto: "https://images.unsplash.com/photo-1543429258-c5ca3e1c2f7a?auto=format&fit=crop&w=900&q=80",
          dailySummary: "3 Museums • ~6.8 km walking • Timed entries at 08:45 & 14:30",
          blocks: [
            {
              id: "b1-1",
              startTime: "08:00",
              endTime: "08:30",
              duration: "30m",
              category: "Dining",
              title: "Espresso & Cornetto at Caffè Rivoire",
              photo: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80",
              ticketStatus: "Walk-in",
              notes: "Stand at the marble counter in Piazza della Signoria before the Uffizi doors open.",
              transitToNext: "3 min walk across Piazza della Signoria to Uffizi Gate 1",
              coords: { x: 24, y: 32 },
              externalLink: "https://www.rivoire.it"
            },
            {
              id: "b1-2",
              startTime: "08:45",
              endTime: "12:15",
              duration: "3h 30m",
              category: "Museum / Gallery",
              title: "Uffizi Galleries (2nd Floor → 1st Floor Route)",
              photo: "https://images.unsplash.com/photo-1543429258-c5ca3e1c2f7a?auto=format&fit=crop&w=600&q=80",
              ticketStatus: "Timed Ticket Booked",
              notes: "Start top floor: Botticelli Rooms (10–14), Leonardo Room 35, Caravaggio Medusa. Store large backpacks at free cloakroom.",
              transitToNext: "6 min walk north via Via dei Calzaiuoli",
              coords: { x: 30, y: 28 },
              externalLink: "https://www.uffizi.it"
            },
            {
              id: "b1-3",
              startTime: "12:30",
              endTime: "13:45",
              duration: "1h 15m",
              category: "Dining",
              title: "Quick Schiacciata Lunch at All'Antico Vinaio",
              photo: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80",
              ticketStatus: "Walk-in",
              notes: "Order 'La Favolosa' to refuel quickly between museum blocks.",
              transitToNext: "4 min walk east along Via del Proconsolo",
              coords: { x: 35, y: 34 },
              externalLink: "https://www.allanticovinaio.com"
            },
            {
              id: "b1-4",
              startTime: "14:00",
              endTime: "16:00",
              duration: "2h 00m",
              category: "Museum / Gallery",
              title: "Museo Nazionale del Bargello (Sculpture Wing)",
              photo: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=600&q=80",
              ticketStatus: "Museum Pass",
              notes: "Donatello's bronze David, Michelangelo's Bacchus, and Ghiberti's competition panels on the 1st floor.",
              transitToNext: "12 min walk north past the Duomo to San Marco",
              coords: { x: 40, y: 26 },
              externalLink: "https://bargellomusei.it"
            },
            {
              id: "b1-5",
              startTime: "16:15",
              endTime: "18:00",
              duration: "1h 45m",
              category: "Museum / Gallery",
              title: "Galleria dell'Accademia (Late Afternoon Slot)",
              photo: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80",
              ticketStatus: "Timed Ticket Booked",
              notes: "Michelangelo's David & unfinished Prisoners (Slaves). Late slot avoids tour bus crowds.",
              transitToNext: "15 min walk back toward Santa Maria Novella",
              coords: { x: 44, y: 20 },
              externalLink: "https://www.galleriaaccademiafirenze.it"
            },
            {
              id: "b1-6",
              startTime: "19:30",
              endTime: "21:30",
              duration: "2h 00m",
              category: "Dining",
              title: "Bistecca alla Fiorentina at Trattoria Sostanza",
              photo: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
              ticketStatus: "Timed Ticket Booked",
              notes: "19:30 first seating confirmed. Must also order the artichoke omelette (tortino di carciofi).",
              transitToNext: "",
              coords: { x: 28, y: 38 },
              externalLink: "https://www.trattoriasostanza.it"
            }
          ]
        },
        {
          id: "day-2",
          dayLabel: "Day 2 • Oct 13",
          city: "Florence",
          title: "Oltrarno Palaces, Medici Chapels & Fresco Cycles",
          coverPhoto: "https://images.unsplash.com/photo-1520175480921-4edfa2983e0f?auto=format&fit=crop&w=900&q=80",
          dailySummary: "4 Museums/Chapels • ~5.4 km walking • Early 08:15 Medici entry",
          blocks: [
            {
              id: "b2-1",
              startTime: "08:15",
              endTime: "10:00",
              duration: "1h 45m",
              category: "Timed Entry",
              title: "Medici Chapels & Michelangelo's New Sacristy",
              photo: "https://images.unsplash.com/photo-1520175480921-4edfa2983e0f?auto=format&fit=crop&w=600&q=80",
              ticketStatus: "Timed Ticket Booked",
              notes: "See Night & Day, Dawn & Dusk marble tombs in the Sagrestia Nuova plus the pietra dura Chapel of Princes.",
              transitToNext: "16 min walk south across Ponte Vecchio to Oltrarno",
              coords: { x: 48, y: 42 },
              externalLink: "https://bargellomusei.it"
            },
            {
              id: "b2-2",
              startTime: "10:30",
              endTime: "13:15",
              duration: "2h 45m",
              category: "Museum / Gallery",
              title: "Palazzo Pitti: Palatine Gallery & Royal Apartments",
              photo: "https://images.unsplash.com/photo-1513581166391-887a96ddeafd?auto=format&fit=crop&w=600&q=80",
              ticketStatus: "Museum Pass",
              notes: "Dense floor-to-ceiling Raphael, Titian, and Rubens collection. Audio guide recommended for room layouts.",
              transitToNext: "8 min walk west through Santo Spirito",
              coords: { x: 42, y: 55 },
              externalLink: "https://www.uffizi.it/en/pitti-palace"
            },
            {
              id: "b2-3",
              startTime: "14:30",
              endTime: "16:00",
              duration: "1h 30m",
              category: "Timed Entry",
              title: "Brancacci Chapel (Masaccio Frescoes)",
              photo: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=600&q=80",
              ticketStatus: "Booking Needed",
              notes: "Strict 30-minute timed viewing slots inside Santa Maria del Carmine. Reserve 2 weeks prior.",
              transitToNext: "18 min walk east via Ponte Santa Trinita",
              coords: { x: 34, y: 58 },
              externalLink: "https://musefirenze.it"
            },
            {
              id: "b2-4",
              startTime: "16:30",
              endTime: "18:30",
              duration: "2h 00m",
              category: "Museum / Gallery",
              title: "Museo di Palazzo Vecchio & Secret Passages",
              photo: "https://images.unsplash.com/photo-1565031491910-e57fac031c41?auto=format&fit=crop&w=600&q=80",
              ticketStatus: "Timed Ticket Booked",
              notes: "Salone dei Cinquecento, Hall of Geographical Maps, and Arnolfo Tower sunset view.",
              transitToNext: "",
              coords: { x: 31, y: 31 },
              externalLink: "https://musefirenze.it"
            }
          ]
        },
        {
          id: "day-3",
          dayLabel: "Day 3 • Oct 14",
          city: "Ravenna",
          title: "Byzantine Golden Mosaics Marathon",
          coverPhoto: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=900&q=80",
          dailySummary: "5 UNESCO Mosaic Sites • 2h 15m morning rail • Combo pass covers all",
          blocks: [
            {
              id: "b3-1",
              startTime: "07:45",
              endTime: "10:05",
              duration: "2h 20m",
              category: "Transit",
              title: "Frecciarossa & Regionale Rail: Florence → Bologna → Ravenna",
              photo: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=600&q=80",
              ticketStatus: "Timed Ticket Booked",
              notes: "Drop luggage at Palazzo Bezzi before starting the UNESCO mosaic circuit.",
              transitToNext: "10 min walk northwest to Via Argentario",
              coords: { x: 62, y: 60 },
              externalLink: "https://www.trenitalia.com"
            },
            {
              id: "b3-2",
              startTime: "10:45",
              endTime: "12:45",
              duration: "2h 00m",
              category: "Museum / Gallery",
              title: "Basilica di San Vitale & Mausoleum of Galla Placidia",
              photo: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=600&q=80",
              ticketStatus: "Timed Ticket Booked",
              notes: "Justinian & Theodora apse mosaics + cobalt blue starry ceiling in Galla Placidia (timed 5-min entry).",
              transitToNext: "12 min walk south via Piazza del Popolo",
              coords: { x: 66, y: 66 },
              externalLink: "https://www.ravennamosaici.it"
            },
            {
              id: "b3-3",
              startTime: "14:15",
              endTime: "16:30",
              duration: "2h 15m",
              category: "Museum / Gallery",
              title: "Neonian Baptistery, Archiepiscopal Museum & Sant'Apollinare Nuovo",
              photo: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=600&q=80",
              ticketStatus: "Museum Pass",
              notes: "Included in the Ravenna Diocese cumulative ticket. Don't miss the Ivory Throne of Maximian.",
              transitToNext: "",
              coords: { x: 72, y: 72 },
              externalLink: "https://www.ravennamosaici.it"
            }
          ]
        }
      ],
      packingChecklist: [
        { id: "p1", category: "Documents & Essentials", item: "Passports (valid > 6 months)", packed: true },
        { id: "p2", category: "Documents & Essentials", item: "Printed Insurance Certificate & Hotel Vouchers", packed: true },
        { id: "p3", category: "Documents & Essentials", item: "Multi-currency Travel Card + €250 Cash", packed: false },
        { id: "p4", category: "Clothing & Weather", item: "Lightweight Trench Coat / Rain Shell", packed: true },
        { id: "p5", category: "Clothing & Weather", item: "Comfortable Leather Walking Shoes (broken in)", packed: false },
        { id: "p6", category: "Clothing & Weather", item: "Smart-Casual Dinner Outfit", packed: false },
        { id: "p7", category: "Tech & Chargers", item: "Type C / L European Power Adapters (x2)", packed: true },
        { id: "p8", category: "Tech & Chargers", item: "10,000mAh MagSafe Power Bank", packed: false },
        { id: "p9", category: "Tech & Chargers", item: "Camera + Extra SD Card", packed: false },
        { id: "p10", category: "Toiletries & Health", item: "Blister Plasters & Motion Sickness Tablets", packed: false },
        { id: "p11", category: "Toiletries & Health", item: "Travel-size SPF & Lip Balm", packed: true }
      ]
    },
    {
      id: "trip-kyoto-2025",
      title: "Kyoto & Naoshima Autumn Art Trail",
      subtitle: "Kyoto • Uji • Naoshima Island",
      dates: "Nov 04 – Nov 13, 2025",
      status: "completed",
      coverImage: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
      tasks: [
        { id: "kt1", label: "Book Flights to Kansai (KIX)", completed: true, category: "Transport" },
        { id: "kt2", label: "Reserve Ryokan & Benesse House", completed: true, category: "Stay" },
        { id: "kt3", label: "Chichu Art Museum Timed Tickets", completed: true, category: "Activities" },
        { id: "kt4", label: "JR Kansai Wide Area Pass", completed: true, category: "Transport" }
      ],
      flights: {
        summary: "Japan Airlines • JL 026 / JL 025",
        outbound: {
          airline: "Japan Airlines",
          flightNo: "JL 026",
          route: "HKG → KIX (Osaka Kansai)",
          date: "Nov 04, 2025 • 10:15 – 14:55",
          bookingRef: "JPN442",
          seats: "7H, 7K",
          portalUrl: "https://www.jal.co.jp"
        },
        inbound: {
          airline: "Japan Airlines",
          flightNo: "JL 025",
          route: "KIX → HKG",
          date: "Nov 13, 2025 • 16:30 – 19:50",
          bookingRef: "JPN442",
          seats: "7H, 7K",
          portalUrl: "https://www.jal.co.jp"
        },
        notes: "Completed trip — Haruka Express straight from KIX to Kyoto Station."
      },
      hotels: [
        {
          id: "kh1",
          name: "The Hotel Higashiyama",
          city: "Kyoto",
          dates: "Nov 04 – Nov 10 (6 Nights)",
          address: "Higashiyama Ward, Kyoto",
          confirmation: "THH-8812",
          bookingUrl: "https://www.booking.com",
          notes: "Private tea ceremony bar downstairs."
        },
        {
          id: "kh2",
          name: "Benesse House Oval",
          city: "Naoshima",
          dates: "Nov 10 – Nov 13 (3 Nights)",
          address: "Gotanji, Naoshima, Kagawa",
          confirmation: "BNH-1092",
          bookingUrl: "https://benesse-artsite.jp",
          notes: "Unforgettable sunrise over the Seto Inland Sea."
        }
      ],
      insurance: {
        provider: "Zurich Travel Care",
        policyNumber: "ZUR-2025-11920",
        coverageDates: "Nov 04 – Nov 13, 2025",
        emergencyPhone: "+81 3-5555-0144",
        medicalLimit: "$400,000 USD",
        portalUrl: "https://www.zurich.com",
        notes: "Archived policy."
      },
      itinerary: [
        {
          id: "kday-1",
          dayLabel: "Day 1 • Nov 04",
          city: "Kyoto",
          title: "Philosopher's Path & Nanzen-ji Zen Temples",
          coverPhoto: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=900&q=80",
          dailySummary: "3 Temples & Museum • ~4.5 km walking",
          blocks: [
            {
              id: "kb1-1",
              startTime: "09:00",
              endTime: "11:30",
              duration: "2h 30m",
              category: "Landmark",
              title: "Nanzen-ji Sub-temples & Philosopher's Path",
              photo: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=600&q=80",
              ticketStatus: "Walk-in",
              notes: "Completed morning walk before tour crowds arrived.",
              transitToNext: "15 min taxi to Okazaki Museum District",
              coords: { x: 35, y: 40 },
              externalLink: "https://www.kyoto.travel"
            }
          ]
        },
        {
          id: "kday-2",
          dayLabel: "Day 7 • Nov 10",
          city: "Naoshima",
          title: "Chichu Art Museum & Benesse House",
          coverPhoto: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=900&q=80",
          dailySummary: "3 Contemporary Art Museums • E-bike coastal loop",
          blocks: [
            {
              id: "kb2-1",
              startTime: "10:30",
              endTime: "13:00",
              duration: "2h 30m",
              category: "Museum / Gallery",
              title: "Chichu Art Museum (Monet, Turrell, De Maria)",
              photo: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
              ticketStatus: "Timed Ticket Booked",
              notes: "Tadao Ando subterranean architecture; no photography inside.",
              transitToNext: "",
              coords: { x: 68, y: 62 },
              externalLink: "https://benesse-artsite.jp"
            }
          ]
        }
      ],
      packingChecklist: [
        { id: "kp1", category: "Documents & Essentials", item: "Passports & Visit Japan Web QR", packed: true },
        { id: "kp2", category: "Clothing & Weather", item: "Merino Wool Layers & Slip-on Loafers", packed: true }
      ]
    }
  ],
  worldLocations: [
    {
      id: "w1",
      country: "Japan",
      city: "Kyoto & Naoshima",
      status: "visited",
      date: "Nov 2025",
      coords: { x: 83, y: 38 },
      coverImage: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80",
      scrapbookImages: [
        "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=500&q=80"
      ],
      memory: "Watching the Seto Inland Sea turn gold from Benesse House Oval and morning matcha in Uji."
    },
    {
      id: "w2",
      country: "United Kingdom",
      city: "London & Cotswolds",
      status: "visited",
      date: "May 2024",
      coords: { x: 47, y: 27 },
      coverImage: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80",
      scrapbookImages: [
        "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=500&q=80"
      ],
      memory: "Sunday roast in Bourton-on-the-Water and rainy afternoon at Tate Modern."
    },
    {
      id: "w3",
      country: "Iceland",
      city: "Reykjavik & South Coast",
      status: "visited",
      date: "Sep 2023",
      coords: { x: 42, y: 18 },
      coverImage: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=900&q=80",
      scrapbookImages: [
        "https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&w=500&q=80"
      ],
      memory: "Northern lights above Jokulsarlon glacier lagoon on our anniversary."
    },
    {
      id: "w4",
      country: "Portugal",
      city: "Lisbon & Douro Valley",
      status: "visited",
      date: "Jun 2023",
      coords: { x: 45, y: 36 },
      coverImage: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=900&q=80",
      scrapbookImages: [
        "https://images.unsplash.com/photo-1513735492246-483525079686?auto=format&fit=crop&w=500&q=80"
      ],
      memory: "Tram 28 rides, pastel de nata in Belem, and vineyard terrace lunches."
    },
    {
      id: "w5",
      country: "Italy",
      city: "Milan, Ravenna & Venice",
      status: "bucket",
      date: "Planned Oct 2026",
      coords: { x: 51, y: 33 },
      coverImage: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=900&q=80",
      scrapbookImages: [],
      memory: "Upcoming autumn art & mosaic expedition!"
    },
    {
      id: "w6",
      country: "Peru",
      city: "Cusco & Sacred Valley",
      status: "bucket",
      date: "Dream Trip 2027",
      coords: { x: 28, y: 63 },
      coverImage: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=900&q=80",
      scrapbookImages: [],
      memory: "Hiram Bingham train to Machu Picchu and Andean textile markets."
    },
    {
      id: "w7",
      country: "New Zealand",
      city: "Queenstown & Milford Sound",
      status: "bucket",
      date: "Dream Trip 2027",
      coords: { x: 91, y: 78 },
      coverImage: "https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=900&q=80",
      scrapbookImages: [],
      memory: "Campervan road trip along Lake Pukaki and stargazing at Tekapo."
    }
  ],
  wishlist: [
    {
      id: "wish-1",
      title: "Osteria Francescana — Modena Day Trip",
      location: "Modena, Italy",
      category: "Food & Dining",
      notes: "Book 3 months ahead at 10:00 AM CET on the 1st of the month. Only 25 mins by train from Bologna!",
      link: "https://osteriafrancescana.it",
      addedBy: "Wife",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "wish-2",
      title: "Aman Kyoto Forest Pavilion",
      location: "Kyoto, Japan",
      category: "Boutique Stay",
      notes: "Save for our 5th anniversary trip. Secret moss garden trails in northern Kyoto.",
      link: "https://www.aman.com/resorts/aman-kyoto",
      addedBy: "Husband",
      image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "wish-3",
      title: "Fondazione Prada & Bar Luce",
      location: "Milan, Italy",
      category: "Museums & Art",
      notes: "Designed by Wes Anderson! Great spot for afternoon espresso and pastry in Milan.",
      link: "https://www.fondazioneprada.org",
      addedBy: "Wife",
      image: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "wish-4",
      title: "Belmond Andean Explorer Sleeper Train",
      location: "Cusco to Arequipa, Peru",
      category: "Bucket Experience",
      notes: "Luxury observation car across the Peruvian Altiplano.",
      link: "https://www.belmond.com",
      addedBy: "Husband",
      image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80"
    }
  ]
};

// --- MAIN APPLICATION COMPONENT ---
export default function App() {
  // Authentication & Workspace Sync State
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [roomCode, setRoomCode] = useState("OUR-TRAVEL-HUB-2026");
  const [joinCodeInput, setJoinCodeInput] = useState("");
  const [workspaceData, setWorkspaceData] = useState(DEFAULT_WORKSPACE_DATA);
  const [isLoading, setIsLoading] = useState(true);
  const [syncStatus, setSyncStatus] = useState("synced"); // 'synced' | 'saving' | 'offline'

  // Navigation & UI State
  const [activeTab, setActiveTab] = useState("dashboard"); // 'dashboard' | 'itinerary' | 'packing' | 'worldmap' | 'wishlist'
  const [detailSubView, setDetailSubView] = useState(null); // null | 'flights' | 'hotels' | 'insurance' | 'itinerary-detail'
  const [itineraryLayout, setItineraryLayout] = useState("timeline"); // 'timeline' | 'map'
  const [selectedDayFilter, setSelectedDayFilter] = useState("all"); // 'all' | day.id
  const [selectedMapStopId, setSelectedMapStopId] = useState(null);
  const [worldMapFilter, setWorldMapFilter] = useState("all"); // 'all' | 'visited' | 'bucket'
  const [selectedWorldPinId, setSelectedWorldPinId] = useState("w1");

  // Wish List Filters & Custom Categories State
  const [wishlistCountryFilter, setWishlistCountryFilter] = useState("All");
  const [wishlistCategoryFilter, setWishlistCategoryFilter] = useState("All");
  const [quickSaveUrl, setQuickSaveUrl] = useState("");
  const [quickSavePrefill, setQuickSavePrefill] = useState(null);
  const [showManageWishCatsModal, setShowManageWishCatsModal] = useState(false);
  const [showAddWishCountryModal, setShowAddWishCountryModal] = useState(false);

  // Edit & Confirm-Delete State (for Trips, Itinerary, Postcards, Wishlist)
  const [editingTrip, setEditingTrip] = useState(null);
  const [editingItineraryDay, setEditingItineraryDay] = useState(null);
  const [editingTimeBlock, setEditingTimeBlock] = useState(null); // { dayId, block }
  const [editingWish, setEditingWish] = useState(null);
  const [editingPostcard, setEditingPostcard] = useState(null);
  const [confirmDeleteTarget, setConfirmDeleteTarget] = useState(null); // { type, id, dayId?, label }

  // World Map Scaling & Flippable Postcard Layout State
  const [worldMapScale, setWorldMapScale] = useState(1);
  const [atlasLayout, setAtlasLayout] = useState("poster"); // 'map' | 'poster'
  const [flippedPostcardIds, setFlippedPostcardIds] = useState({});
  const [newScrapbookImgInputs, setNewScrapbookImgInputs] = useState({});

  // Modals & Interactive Forms State
  const [showShareModal, setShowShareModal] = useState(false);
  const [showNewTripModal, setShowNewTripModal] = useState(false);
  const [showExportPdfModal, setShowExportPdfModal] = useState(false);
  const [showAddStopModal, setShowAddStopModal] = useState(false);
  const [addBlockTargetDayId, setAddBlockTargetDayId] = useState(null);
  const [showAddWishModal, setShowAddWishModal] = useState(false);
  const [showAddWorldModal, setShowAddWorldModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Quick Input States
  const [newTaskLabel, setNewTaskLabel] = useState("");
  const [newTaskDueDate, setNewTaskDueDate] = useState("");
  const [showTaskDeadlineInput, setShowTaskDeadlineInput] = useState(false);
  const [newPackingItem, setNewPackingItem] = useState("");
  const [newPackingCategory, setNewPackingCategory] = useState("Documents & Essentials");

  // --- HELPER: TOAST NOTIFICATION ---
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // --- HELPER: CREATE SHARE LINK ---
  const createShare = async (trip) => {
    try {
      const code = crypto.randomUUID();
      await setDoc(doc(db, "shares", code), {
        trip,
        createdAt: Date.now(),
      });
      const link = `${window.location.origin}/?share=${code}`;
      await navigator.clipboard.writeText(link);
      triggerToast("Share link copied!");
    } catch (err) {
      console.error("Share failed:", err);
      triggerToast("Could not create share link");
    }
  };

  // --- HELPER: OPEN SHARE FROM CODE OR LINK ---
  const openShareCode = () => {
    const raw = shareInput.trim();
    if (!raw) return;
    let code = raw;
    try {
      code = new URL(raw).searchParams.get("share") || raw;
    } catch {
      // not a URL, treat it as a plain code
    }
    window.location.href = `${window.location.origin}/?share=${encodeURIComponent(code)}`;
  };

  // --- HELPER: COMPUTE TASK DEADLINE URGENCY ---
  const getTaskUrgencyMeta = (task) => {
    if (!task.dueDate) {
      return {
        tier: 3,
        badgeLabel: "No deadline",
        dateText: null
      };
    }

    const [y, m, d] = task.dueDate.split("-").map(Number);
    const dueMidnight = new Date(y, (m || 1) - 1, d || 1).getTime();
    const now = new Date();
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const diffDays = Math.ceil((dueMidnight - todayMidnight) / (1000 * 60 * 60 * 24));

    const formattedDate = new Date(dueMidnight).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });

    if (task.completed) {
      return {
        tier: 4,
        badgeLabel: "Done",
        dateText: formattedDate
      };
    }

    if (diffDays < 0) {
      return {
        tier: 0,
        badgeLabel: `Overdue (${Math.abs(diffDays)}d)`,
        dateText: formattedDate
      };
    }

    if (diffDays <= 7) {
      return {
        tier: 0,
        badgeLabel: diffDays === 0 ? "Due Today" : `Urgent • ${diffDays}d left`,
        dateText: formattedDate
      };
    }

    if (diffDays <= 21) {
      return {
        tier: 1,
        badgeLabel: `Due Soon • ${diffDays}d left`,
        dateText: formattedDate
      };
    }

    return {
      tier: 2,
      badgeLabel: `${diffDays}d left`,
      dateText: formattedDate
    };
  };

  // --- DERIVED ACTIVE TRIP ---
  const activeTrip = useMemo(() => {
    return (
      workspaceData.trips.find((t) => t.id === workspaceData.activeTripId) ||
      workspaceData.trips[0]
    );
  }, [workspaceData]);

  // Sort active milestones by urgency
  const orderedTasks = useMemo(() => {
    if (!activeTrip?.tasks) return [];
    return [...activeTrip.tasks].sort((a, b) => {
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }
      const metaA = getTaskUrgencyMeta(a);
      const metaB = getTaskUrgencyMeta(b);
      if (metaA.tier !== metaB.tier) {
        return metaA.tier - metaB.tier;
      }
      if (a.dueDate && b.dueDate) {
        return a.dueDate.localeCompare(b.dueDate);
      }
      if (a.dueDate) return -1;
      if (b.dueDate) return 1;
      return 0;
    });
  }, [activeTrip]);

  // Normalize itinerary days to time-blocked sub-boxes
  const normalizedItinerary = useMemo(() => {
    if (!activeTrip?.itinerary) return [];
    return activeTrip.itinerary.map((day, dIdx) => {
      if (Array.isArray(day.blocks)) {
        return day;
      }
      return {
        ...day,
        coverPhoto: day.photo || day.coverPhoto,
        dailySummary: day.routeFromPrev || "Planned sightseeing schedule",
        blocks: [
          {
            id: `${day.id}-b1`,
            startTime: "09:30",
            endTime: "12:30",
            duration: "3h 00m",
            category: "Museum / Gallery",
            title: day.title,
            photo: day.photo,
            ticketStatus: "Timed Ticket Booked",
            notes: day.notes,
            transitToNext: day.routeFromPrev || "",
            coords: day.coords || { x: 25 + dIdx * 15, y: 30 + (dIdx % 2) * 20 },
            externalLink: day.externalLink || ""
          }
        ]
      };
    });
  }, [activeTrip]);

  const EDITORS = ['lampo2010@gmail.com', 'wutyinw@gmail.com'];
  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (err: any) {
      console.error('Login failed:', err);
      alert(`Login failed: ${err.code}`);
    }
  };

  const handleLogout = () => signOut(auth);

  const canEdit = !!user?.email && EDITORS.includes(user.email.toLowerCase());

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (!currentUser) {
        setIsLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const shareCode = new URLSearchParams(window.location.search).get("share");
  const [sharedTrip, setSharedTrip] = useState<any>(null);
  const [shareStatus, setShareStatus] = useState<"idle" | "loading" | "missing">("idle");
  const [shareInput, setShareInput] = useState("");

  useEffect(() => {
    if (!shareCode) return;
    setShareStatus("loading");
    getDoc(doc(db, "shares", shareCode))
      .then((snap) => {
        if (snap.exists()) {
          setSharedTrip(snap.data().trip);
          setShareStatus("idle");
        } else {
          setShareStatus("missing");
        }
      })
      .catch(() => setShareStatus("missing"));
  }, [shareCode]);


  useEffect(() => {
    setSelectedDayFilter("all");
  }, [activeTrip?.id]);

  // Helper to extract country from wish location
  const extractWishCountry = (wish) => {
    if (wish.country && wish.country.trim()) return wish.country.trim();
    if (!wish.location) return "Other";
    const parts = wish.location.split(",").map((p) => p.trim()).filter(Boolean);
    return parts.length > 1 ? parts[parts.length - 1] : parts[0] || "Other";
  };

  const wishlistCategories = useMemo(() => {
    const base = workspaceData.wishlistCategories || [
      "Food & Dining",
      "Museums & Art",
      "Boutique Stay",
      "Architecture & Culture",
      "Bucket Experience"
    ];
    const fromItems = (workspaceData.wishlist || []).map((w) => w.category).filter(Boolean);
    return Array.from(new Set([...base, ...fromItems]));
  }, [workspaceData.wishlistCategories, workspaceData.wishlist]);

  const wishlistCountries = useMemo(() => {
    const baseCountries = workspaceData.wishlistCountries || [];
    const fromItems = (workspaceData.wishlist || [])
      .map((w) => extractWishCountry(w))
      .filter(Boolean);
    return Array.from(new Set([...baseCountries, ...fromItems])).sort();
  }, [workspaceData.wishlistCountries, workspaceData.wishlist]);

  const filteredWishes = useMemo(() => {
    return (workspaceData.wishlist || []).filter((w) => {
      const country = extractWishCountry(w);
      const matchesCountry =
        wishlistCountryFilter === "All" || country === wishlistCountryFilter;
      const matchesCat =
        wishlistCategoryFilter === "All" || w.category === wishlistCategoryFilter;
      return matchesCountry && matchesCat;
    });
  }, [workspaceData.wishlist, wishlistCountryFilter, wishlistCategoryFilter]);

  const handleQuickSaveUrlSubmit = (e) => {
    e.preventDefault();
    const url = quickSaveUrl.trim();
    if (!url) return;
    const isIg = /instagram\.com/i.test(url);
    setQuickSavePrefill({
      link: url,
      title: isIg ? "Instagram Travel Inspiration" : "",
      notes: isIg ? "Saved from Instagram post link." : ""
    });
    setQuickSaveUrl("");
    setShowAddWishModal(true);
  };

  // Support direct share link parameters (?saveUrl=... or ?url=...&text=...)
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const params = new URLSearchParams(window.location.search);
      const sharedUrl = params.get("saveUrl") || params.get("url");
      const sharedText = params.get("title") || params.get("text") || "";
      if (sharedUrl) {
        setActiveTab("wishlist");
        const isIg = /instagram\.com/i.test(sharedUrl);
        setQuickSavePrefill({
          link: sharedUrl,
          title: sharedText || (isIg ? "Instagram Travel Inspiration" : ""),
          notes: isIg ? "Saved directly from Instagram." : sharedText
        });
        setShowAddWishModal(true);
        window.history.replaceState({}, "", window.location.pathname);
      }
    } catch (err) {
      console.warn("URL parameter parse skipped:", err);
    }
  }, []);

  // --- 1. FIREBASE AUTHENTICATION ---
  useEffect(() => {
    if (!auth) {
      setSyncStatus("offline");
      setIsLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        setIsLoading(false);
      }
    });


    return () => unsubscribe();
  }, []);

  // --- 2. REALTIME FIRESTORE SYNC ---
  useEffect(() => {
    if (!user || !db) return;

    const cleanRoomId =
      roomCode.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '') || "DEFAULT-COUPLE-ROOM";
    const workspaceRef = doc(
      db,
      'artifacts',
      appId,
      'public',
      'data',
      'workspaces',
      cleanRoomId
    );

    let unsubscribeSnapshot = () => { };

    const setupAndSubscribe = async () => {
      try {
        const snap = await getDoc(workspaceRef);
        if (!snap.exists()) {
          await setDoc(workspaceRef, DEFAULT_WORKSPACE_DATA);
        }
      } catch (err) {
        console.warn("Initial Firestore check fallback:", err);
      }

      unsubscribeSnapshot = onSnapshot(
        workspaceRef,
        (docSnap) => {
          if (docSnap.exists()) {
            setWorkspaceData(docSnap.data());
            setSyncStatus("synced");
          }
          setIsLoading(false);
        },
        (error) => {
          console.error("Firestore subscription error:", error);
          setSyncStatus("offline");
          setIsLoading(false);
        }
      );
    };

    setupAndSubscribe();

    return () => {
      unsubscribeSnapshot();
    };
  }, [user, roomCode]);

  // --- PERSISTENT UPDATE HELPER ---
  const persistWorkspace = async (updatedData) => {
    setWorkspaceData(updatedData);
    if (!user || !db) return;
    setSyncStatus("saving");
    try {
      const cleanRoomId =
        roomCode.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '') || "DEFAULT-COUPLE-ROOM";
      const workspaceRef = doc(
        db,
        'artifacts',
        appId,
        'public',
        'data',
        'workspaces',
        cleanRoomId
      );
      await setDoc(workspaceRef, updatedData);
      setSyncStatus("synced");
    } catch (err) {
      console.error("Error saving to Firestore:", err);
      setSyncStatus("offline");
    }
  };

  const tripProgress = useMemo(() => {
    if (!activeTrip || !activeTrip.tasks || activeTrip.tasks.length === 0) return 0;
    const done = activeTrip.tasks.filter((t) => t.completed).length;
    return Math.round((done / activeTrip.tasks.length) * 100);
  }, [activeTrip]);

  const updateActiveTrip = (updaterFn) => {
    const updatedTrips = workspaceData.trips.map((trip) =>
      trip.id === activeTrip.id ? updaterFn(trip) : trip
    );
    persistWorkspace({ ...workspaceData, trips: updatedTrips });
  };

  // --- TASK HANDLERS ---
  const toggleTask = (taskId) => {
    updateActiveTrip((trip) => ({
      ...trip,
      tasks: trip.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      )
    }));
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskLabel.trim()) return;
    const newTask = {
      id: `task-${Date.now()}`,
      label: newTaskLabel.trim(),
      completed: false,
      category: "Custom",
      dueDate: newTaskDueDate || ""
    };
    updateActiveTrip((trip) => ({
      ...trip,
      tasks: [...trip.tasks, newTask]
    }));
    setNewTaskLabel("");
    setNewTaskDueDate("");
    setShowTaskDeadlineInput(false);
    triggerToast(
      newTask.dueDate
        ? `Task added with deadline ${newTask.dueDate}`
        : "Task added to trip roadmap"
    );
  };

  const updateTaskDeadline = (taskId, nextDueDate) => {
    updateActiveTrip((trip) => ({
      ...trip,
      tasks: trip.tasks.map((t) =>
        t.id === taskId ? { ...t, dueDate: nextDueDate } : t
      )
    }));
    triggerToast(nextDueDate ? `Deadline set to ${nextDueDate}` : "Deadline cleared");
  };

  const deleteTask = (taskId) => {
    updateActiveTrip((trip) => ({
      ...trip,
      tasks: trip.tasks.filter((t) => t.id !== taskId)
    }));
  };

  // --- PACKING CHECKLIST HANDLERS ---
  const togglePackingItem = (itemId) => {
    updateActiveTrip((trip) => ({
      ...trip,
      packingChecklist: trip.packingChecklist.map((item) =>
        item.id === itemId ? { ...item, packed: !item.packed } : item
      )
    }));
  };

  const addPackingItem = (e) => {
    e.preventDefault();
    if (!newPackingItem.trim()) return;
    const item = {
      id: `pack-${Date.now()}`,
      category: newPackingCategory,
      item: newPackingItem.trim(),
      packed: false
    };
    updateActiveTrip((trip) => ({
      ...trip,
      packingChecklist: [...trip.packingChecklist, item]
    }));
    setNewPackingItem("");
    triggerToast("Added to luggage checklist");
  };

  const resetPackingList = () => {
    updateActiveTrip((trip) => ({
      ...trip,
      packingChecklist: trip.packingChecklist.map((item) => ({ ...item, packed: false }))
    }));
    triggerToast("Packing checklist reset for next trip");
  };

  // --- DELETE HANDLERS (TRIP, ITINERARY, POSTCARD, WISHLIST) ---
  const executeConfirmedDelete = () => {
    if (!confirmDeleteTarget) return;
    const { type, id, dayId, label } = confirmDeleteTarget;

    if (type === "trip") {
      if (workspaceData.trips.length <= 1) {
        triggerToast("At least one trip project must remain in the archive.");
        setConfirmDeleteTarget(null);
        return;
      }
      const remainingTrips = workspaceData.trips.filter((t) => t.id !== id);
      const nextActiveId =
        workspaceData.activeTripId === id ? remainingTrips[0].id : workspaceData.activeTripId;
      persistWorkspace({
        ...workspaceData,
        activeTripId: nextActiveId,
        trips: remainingTrips
      });
      triggerToast(`Deleted trip "${label}"`);
    } else if (type === "itinerary-day") {
      updateActiveTrip((trip) => ({
        ...trip,
        itinerary: normalizedItinerary.filter((d) => d.id !== id)
      }));
      if (selectedDayFilter === id) {
        setSelectedDayFilter("all");
      }
      triggerToast(`Deleted "${label}" from itinerary`);
    } else if (type === "itinerary-block") {
      updateActiveTrip((trip) => ({
        ...trip,
        itinerary: normalizedItinerary.map((d) =>
          d.id === dayId
            ? { ...d, blocks: d.blocks.filter((b) => b.id !== id) }
            : d
        )
      }));
      triggerToast(`Deleted time slot "${label}"`);
    } else if (type === "postcard") {
      const remaining = workspaceData.worldLocations.filter((w) => w.id !== id);
      persistWorkspace({
        ...workspaceData,
        worldLocations: remaining
      });
      if (selectedWorldPinId === id && remaining.length > 0) {
        setSelectedWorldPinId(remaining[0].id);
      }
      triggerToast(`Deleted postcard "${label}"`);
    } else if (type === "wishlist") {
      persistWorkspace({
        ...workspaceData,
        wishlist: workspaceData.wishlist.filter((w) => w.id !== id)
      });
      triggerToast(`Deleted "${label}" from Wish List`);
    }

    setConfirmDeleteTarget(null);
  };

  // --- SHARE LINK COPY ---
  const handleCopyInviteLink = () => {
    const shareText = `Join our shared Trip Studio! Room Code: ${roomCode}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText).catch(() => { });
    }
    setCopiedLink(true);
    triggerToast("Partner invite code copied!");
    setTimeout(() => setCopiedLink(false), 2500);
  };

  // --- PROMOTE WISHLIST ITEM TO ITINERARY ---
  const promoteWishToItinerary = (wish) => {
    const newBlock = {
      id: `block-${Date.now()}`,
      startTime: "15:00",
      endTime: "17:00",
      duration: "2h 00m",
      category: wish.category === "Food & Dining" ? "Dining" : "Museum / Gallery",
      title: wish.title,
      photo:
        wish.image ||
        "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80",
      ticketStatus: "Booking Needed",
      notes: wish.notes || "Promoted from our shared Bucket List board.",
      transitToNext: "",
      coords: {
        x: Math.min(85, Math.max(15, 25 + Math.floor(Math.random() * 50))),
        y: Math.min(80, Math.max(20, 25 + Math.floor(Math.random() * 45)))
      },
      externalLink: wish.link || ""
    };

    if (normalizedItinerary.length > 0) {
      const targetDay = normalizedItinerary[0];
      updateActiveTrip((trip) => ({
        ...trip,
        itinerary: normalizedItinerary.map((d) =>
          d.id === targetDay.id
            ? { ...d, blocks: [...d.blocks, newBlock] }
            : d
        )
      }));
      triggerToast(`Added "${wish.title}" as a time block in ${targetDay.dayLabel}!`);
    } else {
      const newDay = {
        id: `day-${Date.now()}`,
        dayLabel: "Day 1 • Flexible",
        city: wish.location.split(",")[0] || wish.location,
        title: wish.title,
        coverPhoto: newBlock.photo,
        dailySummary: "1 Stop • Promoted from Wish List",
        blocks: [newBlock]
      };
      updateActiveTrip((trip) => ({
        ...trip,
        itinerary: [newDay]
      }));
      triggerToast(`Created Day 1 with "${wish.title}"!`);
    }

    setActiveTab("itinerary");
    setDetailSubView(null);
  };

  // --- SHARED READ-ONLY VIEW (no login required) ---
  if (shareCode) {
    if (shareStatus === "missing") {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 text-center">
          This link is no longer available.
          <a href="/" className="text-xs uppercase tracking-widest underline opacity-60">
  ← Back to login
</a>

        </div>
      );
    }
    if (!sharedTrip) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          Loading...
        </div>
      );
    }
    return (
      <div className="min-h-screen p-6 max-w-3xl mx-auto">
        <a href="/" className="text-xs uppercase tracking-widest underline opacity-60">
  ← Back to login
</a>

        <p className="text-xs uppercase tracking-widest opacity-60">
          Shared trip · view only
        </p>
        <h1 className="text-3xl font-bold mt-2">{sharedTrip.title}</h1>
        <p className="mt-1 opacity-80">{sharedTrip.subtitle}</p>
        <p className="mt-1 opacity-60">{sharedTrip.dates}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div
        style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
        className="min-h-screen bg-[#FAFAFA] flex flex-col items-center justify-center text-[#1B4D3E] p-6"
      >
        <div className="w-12 h-12 rounded-none border border-[#1B4D3E] bg-white flex items-center justify-center mb-4 animate-pulse">
          <Compass className="w-6 h-6 text-[#1B4D3E] stroke-[1.5]" />
        </div>
        <h2 className="text-xl font-medium tracking-tight uppercase">Curating Your Travel Archive...</h2>
        <p className="text-xs tracking-widest uppercase text-[#6B7280] mt-2">
          Syncing shared exhibitions & checklists
        </p>
      </div>
    );
  }


  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA] text-[#737373] text-sm">
        Loading...
      </div>
    );
  }

  if (!canEdit) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-[#FAFAFA]">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-[#1B4D3E] tracking-wide">
            VOYAGE // ARCHIVE
          </h1>
          <p className="text-[11px] font-mono uppercase text-[#737373] mt-1">
            Curated Travel Index
          </p>
        </div>

        <button
          onClick={handleLogin}
          className="px-5 py-2 rounded-md bg-[#1B4D3E] text-white text-sm"
        >
          Sign in with Google
        </button>
        {user && !canEdit && (
          <p className="text-xs text-[#737373]">
            This account is not authorized.
          </p>
        )}
        <div className="w-full max-w-xs mt-6">
          <div className="text-center text-xs uppercase tracking-widest text-[#6B7280] mb-3">
            or view a shared trip
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              openShareCode();
            }}
            className="flex gap-2"
          >
            <input
              value={shareInput}
              onChange={(e) => setShareInput(e.target.value)}
              placeholder="Paste share code or link"
              className="flex-1 border border-[#1B4D3E] bg-white px-3 py-2 text-sm outline-none"
            />
            <button
              type="submit"
              className="border border-[#1B4D3E] bg-[#1B4D3E] text-white px-4 py-2 text-xs uppercase tracking-widest"
            >
              View
            </button>
          </form>
        </div>



      </div>
    );
  }

  return (
    <div
      style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
      className="min-h-screen bg-[#FAFAFA] text-[#1B4D3E] pb-24 md:pb-14 selection:bg-[#1B4D3E] selection:text-white"
    >
      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 bg-[#1B4D3E] text-white border border-[#143A2F] px-4 py-3 rounded-lg shadow-2xl flex items-center gap-2.5 text-xs tracking-wide uppercase font-medium">
          <Sparkles className="w-3.5 h-3.5 text-[#D94E34]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* TOP CURATORIAL GALLERY HEADER */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E5E5E5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <div
            onClick={() => {
              setActiveTab("dashboard");
              setDetailSubView(null);
            }}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            <div className="w-8 h-8 rounded-none bg-[#1B4D3E] text-white flex items-center justify-center group-hover:bg-[#D94E34] transition-colors" shrink-0>
              <Compass className="w-4 h-4 stroke-[1.75]" />
            </div>
            <div>
              <span className="font-semibold text-base tracking-tight text-[#1B4D3E] block leading-none whitespace-nowrap">
                VOYAGE // ARCHIVE
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#737373] font-medium mt-0.5 block whitespace-nowrap">
                Curated Travel Index
              </span>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex min-w-0 overflow-x-auto items-center gap-1 bg-[#F4F4F5] p-1 rounded-lg border border-[#E5E5E5]">
            {[
              { id: "dashboard", label: "Overview", icon: MapPin },
              { id: "itinerary", label: "Schedule & Route", icon: Navigation },
              { id: "packing", label: "Checklist", icon: Luggage },
              { id: "worldmap", label: "Atlas Record", icon: Globe },
              { id: "wishlist", label: "Curated Wishes", icon: Bookmark }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setDetailSubView(null);
                  }}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs uppercase tracking-wider font-medium transition-all ${isActive
                      ? "bg-[#1B4D3E] text-white shadow-2xs"
                      : "text-[#525252] hover:text-[#1B4D3E] hover:bg-white"
                    }`}
                >
                  <Icon className="w-3.5 h-3.5 stroke-[1.75]" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Collaborator & Sync Pill */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowExportPdfModal(true)}
              className="flex items-center gap-1.5 bg-white hover:bg-[#F4F4F5] border border-[#E5E5E5] px-3 py-1.5 rounded-md text-xs font-medium tracking-wide text-[#1B4D3E] transition-colors"
              title="Export selected trip plans as individual PDFs"
            >
              <FileDown className="w-3.5 h-3.5 text-[#1B4D3E] stroke-[1.75]" />
              <span className="hidden sm:inline">Export PDF</span>
            </button>

            {canEdit && (
              <button
                onClick={() => setShowShareModal(true)}
                className="flex items-center gap-2 bg-white hover:bg-[#F4F4F5] border border-[#E5E5E5] px-3 py-1.5 rounded-md text-xs font-medium text-[#1B4D3E] transition-colors"
              >
                <div className="flex -space-x-1">
                  <span className="w-4 h-4 rounded-none bg-[#1B4D3E] text-white flex items-center justify-center text-[9px] font-bold">
                    H
                  </span>
                  <span className="w-4 h-4 rounded-none bg-[#737373] text-white flex items-center justify-center text-[9px] font-bold">
                    W
                  </span>
                </div>
                <span className="hidden sm:inline">Co-Curators</span>
                <span
                  className={`w-1.5 h-1.5 rounded-full ${syncStatus === "synced"
                      ? "bg-[#1B4D3E]"
                      : syncStatus === "saving"
                        ? "bg-[#D94E34] animate-ping"
                        : "bg-neutral-400"
                    }`}
                  title={`Sync status: ${syncStatus}`}
                />
              </button>
            )}
            {user ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 bg-white hover:bg-[#F4F4F5] border border-[#E5E5E5] px-3 py-1.5 text-xs text-[#1B4D3E]"
                title={user.email || "Signed in"}
              >
                <span className="hidden sm:inline">Sign Out</span>
                <span className="sm:hidden">Out</span>
              </button>
            ) : (
              <button
                onClick={handleLogin}
                className="flex items-center gap-1.5 bg-[#1B4D3E] hover:bg-[#163f33] text-white px-3 py-1.5 text-xs"
              >
                <span>Sign in with Google</span>
              </button>
            )}

          </div>
        </div>
      </header>

      {/* MAIN CONTENT CONTAINER */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8">
        {/* =================================================================== */}
        {/* VIEW 1: TRIP DASHBOARD (OR DRILL-DOWN DETAIL SUB-PAGES)            */}
        {/* =================================================================== */}
        {activeTab === "dashboard" && (
          <>
            {detailSubView ? (
              <BookingDetailSubView
                type={detailSubView}
                trip={activeTrip}
                onBack={() => setDetailSubView(null)}
                onUpdateTrip={updateActiveTrip}
                onOpenFullItinerary={() => {
                  setDetailSubView(null);
                  setActiveTab("itinerary");
                }}
                triggerToast={triggerToast}
                canEdit={canEdit}

              />
            ) : (
              <div className="space-y-8">
                {/* TRIP SWITCHER BAR */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5E5] pb-4">
                  <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
                    {workspaceData.trips.map((t, idx) => {
                      const isSelected = t.id === activeTrip.id;
                      return (
                        <div
                          key={t.id}
                          className={`inline-flex items-center rounded-md border transition-all ${isSelected
                              ? "bg-[#1B4D3E] text-white border-[#1B4D3E]"
                              : "bg-white text-[#525252] border-[#E5E5E5] hover:border-[#1B4D3E]"
                            }`}
                        >
                          <button
                            onClick={() =>
                              persistWorkspace({ ...workspaceData, activeTripId: t.id })
                            }
                            className="px-3.5 py-2 text-xs uppercase tracking-wider font-medium whitespace-nowrap flex items-center gap-2"
                          >
                            <span className="font-mono text-[10px] opacity-60">0{idx + 1}</span>
                            <span>{t.title}</span>
                            {t.status === "completed" && (
                              <span className="text-[9px] uppercase tracking-widest px-1.5 py-0.5 bg-neutral-200 text-[#1B4D3E] font-semibold">
                                Archived
                              </span>
                            )}
                          </button>
                          {canEdit && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingTrip(t);
                              }}
                              className={`px-2 py-2 border-l transition-colors ${isSelected
                                  ? "border-white/20 text-emerald-100 hover:text-white"
                                  : "border-[#E5E5E5] text-neutral-400 hover:text-[#1B4D3E]"
                                }`}
                              title="Edit trip details & cover photo"
                            >
                              <Edit3 className="w-3 h-3" />
                            </button>
                          )}
                          {workspaceData.trips.length > 1 && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setConfirmDeleteTarget({
                                  type: "trip",
                                  id: t.id,
                                  label: t.title
                                });
                              }}
                              className={`px-2 py-2 border-l transition-colors ${isSelected
                                  ? "border-white/20 text-emerald-100 hover:text-[#D94E34]"
                                  : "border-[#E5E5E5] text-neutral-400 hover:text-[#D94E34]"
                                }`}
                              title="Delete trip project"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}

                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2">
                    {canEdit && (
                      <>
                        <button
                          type="button"
                          onClick={() => setEditingTrip(activeTrip)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-white hover:bg-[#F4F4F5] border border-[#E5E5E5] text-[#1B4D3E] text-xs uppercase tracking-wider font-medium transition-colors"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit Trip</span>
                        </button>
                        {workspaceData.trips.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDeleteTarget({
                                type: "trip",
                                id: activeTrip.id,
                                label: activeTrip.title
                              })
                            }
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-white hover:bg-[#FFF8F6] border border-[#E5E5E5] hover:border-[#D94E34] text-[#D94E34] text-xs uppercase tracking-wider font-medium transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete Trip</span>
                          </button>
                        )}
                        <button
                          onClick={() => setShowNewTripModal(true)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-medium transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>New Exhibition</span>
                        </button>
                        <button
  type="button"
  onClick={() => createShare(JSON.parse(JSON.stringify(activeTrip)))}
  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#1B4D3E] text-[#1B4D3E] text-xs uppercase tracking-widest hover:bg-[#F4F4F0]"
>
  <span>Share</span>
</button>
                      </>
                    )}
                  </div>
                </div>

                {/* HERO GALLERY PLACARD CARD */}
                <div className="bg-white border border-[#E5E5E5] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-7 relative h-64 sm:h-80 lg:h-auto bg-[#F4F4F5] group">
                    <img
                      src={activeTrip.coverImage}
                      alt={activeTrip.title}
                      className="w-full h-full object-cover grayscale-[15%] contrast-[1.03]"
                      onError={(e) => {
                        e.target.src =
                          "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80";
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setEditingTrip(activeTrip)}
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/95 hover:bg-[#1B4D3E] text-[#1B4D3E] hover:text-white border border-[#E5E5E5] text-xs font-medium shadow-sm transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Cover Photo</span>
                    </button>
                  </div>

                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white border-t lg:border-t-0 lg:border-l border-[#E5E5E5]">
                    <div>
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#737373] font-medium mb-3">
                        <span>{activeTrip.dates}</span>
                        <span>CATALOG NO. {activeTrip.id.slice(-4).toUpperCase()}</span>
                      </div>
                      <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1B4D3E] leading-tight">
                        {activeTrip.title}
                      </h1>
                      <p className="text-[#525252] text-sm mt-2.5 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#D94E34] shrink-0" />
                        <span>{activeTrip.subtitle}</span>
                      </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-[#E5E5E5]">
                      <div className="flex items-baseline justify-between">
                        <span className="text-[11px] uppercase tracking-[0.16em] text-[#737373] font-semibold">
                          Preparation Index
                        </span>
                        <span className="font-mono text-2xl font-semibold text-[#1B4D3E]">
                          {tripProgress}%
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-[#F4F4F5] overflow-hidden mt-2.5">
                        <div
                          className="h-full bg-[#1B4D3E] transition-all duration-500"
                          style={{ width: `${tripProgress}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-[11px] text-[#737373] mt-2 font-mono">
                        <span>
                          {activeTrip.tasks.filter((t) => t.completed).length} OF{" "}
                          {activeTrip.tasks.length} MILESTONES COMPLETE
                        </span>
                        <span>READY</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* FOUR CLICKABLE CORE DETAIL CARDS */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#1B4D3E]">
                      01 / Essential Logistics Dossier
                    </h2>
                    <span className="text-[11px] text-[#737373]">
                      Select plate to inspect & edit external links
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E5E5] border border-[#E5E5E5] rounded-xl overflow-hidden">
                    {/* CARD 1: FLIGHTS */}
                    <button
                      onClick={() => setDetailSubView("flights")}
                      className="group text-left bg-white hover:bg-[#FAFAFA] p-6 transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-mono text-[11px] text-[#737373]">A.01</span>
                          <Plane className="w-4 h-4 text-[#1B4D3E] stroke-[1.5] group-hover:text-[#D94E34] transition-colors" />
                        </div>
                        <h3 className="font-semibold text-base tracking-tight text-[#1B4D3E]">
                          Flights
                        </h3>
                        <p className="text-xs font-medium text-[#525252] mt-1.5">
                          {activeTrip.flights?.summary || "No flights added yet"}
                        </p>
                        <p className="text-xs text-[#737373] mt-1">
                          {activeTrip.flights?.outbound?.route}
                        </p>
                      </div>
                      <div className="mt-6 pt-3 border-t border-[#F4F4F5] flex items-center justify-between text-[11px]">
                        <span className="uppercase tracking-wider text-[#737373]">PNR</span>
                        <span className="font-mono font-semibold text-[#1B4D3E]">
                          {activeTrip.flights?.outbound?.bookingRef || "TBD"}
                        </span>
                      </div>
                    </button>

                    {/* CARD 2: ACCOMMODATION */}
                    <button
                      onClick={() => setDetailSubView("hotels")}
                      className="group text-left bg-white hover:bg-[#FAFAFA] p-6 transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-mono text-[11px] text-[#737373]">A.02</span>
                          <Hotel className="w-4 h-4 text-[#1B4D3E] stroke-[1.5] group-hover:text-[#D94E34] transition-colors" />
                        </div>
                        <h3 className="font-semibold text-base tracking-tight text-[#1B4D3E]">
                          Accommodation
                        </h3>
                        <p className="text-xs font-medium text-[#525252] mt-1.5 line-clamp-1">
                          {activeTrip.hotels?.[0]?.name || "Add hotel booking"}
                        </p>
                        <p className="text-xs text-[#737373] mt-1">
                          {activeTrip.hotels?.length > 1
                            ? `+ ${activeTrip.hotels.length - 1} additional stays`
                            : activeTrip.hotels?.[0]?.dates || "Dates pending"}
                        </p>
                      </div>
                      <div className="mt-6 pt-3 border-t border-[#F4F4F5] flex items-center justify-between text-[11px]">
                        <span className="uppercase tracking-wider text-[#737373]">First Stay</span>
                        <span className="font-medium text-[#1B4D3E]">
                          {activeTrip.hotels?.[0]?.city || "—"}
                        </span>
                      </div>
                    </button>

                    {/* CARD 3: TRAVEL INSURANCE */}
                    <button
                      onClick={() => setDetailSubView("insurance")}
                      className="group text-left bg-white hover:bg-[#FAFAFA] p-6 transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-mono text-[11px] text-[#737373]">A.03</span>
                          <ShieldCheck className="w-4 h-4 text-[#1B4D3E] stroke-[1.5] group-hover:text-[#D94E34] transition-colors" />
                        </div>
                        <h3 className="font-semibold text-base tracking-tight text-[#1B4D3E]">
                          Travel Insurance
                        </h3>
                        <p className="text-xs font-medium text-[#525252] mt-1.5 line-clamp-1">
                          {activeTrip.insurance?.provider || "Not configured"}
                        </p>
                        <p className="text-xs text-[#737373] mt-1">
                          {activeTrip.insurance?.coverageDates}
                        </p>
                      </div>
                      <div className="mt-6 pt-3 border-t border-[#F4F4F5] flex items-center justify-between text-[11px]">
                        <span className="uppercase tracking-wider text-[#737373]">Policy</span>
                        <span className="font-mono font-semibold text-[#1B4D3E]">
                          {activeTrip.insurance?.policyNumber || "TBD"}
                        </span>
                      </div>
                    </button>

                    {/* CARD 4: BRIEF ITINERARY */}
                    <button
                      onClick={() => setDetailSubView("itinerary-detail")}
                      className="group text-left bg-white hover:bg-[#FAFAFA] p-6 transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-mono text-[11px] text-[#737373]">A.04</span>
                          <Calendar className="w-4 h-4 text-[#1B4D3E] stroke-[1.5] group-hover:text-[#D94E34] transition-colors" />
                        </div>
                        <h3 className="font-semibold text-base tracking-tight text-[#1B4D3E]">
                          Brief Itinerary
                        </h3>
                        <p className="text-xs font-medium text-[#525252] mt-1.5 line-clamp-1">
                          {normalizedItinerary[0]?.title || "Start planning days"}
                        </p>
                        <p className="text-xs text-[#737373] mt-1 line-clamp-1">
                          {normalizedItinerary.reduce((acc, d) => acc + d.blocks.length, 0)} timed slots across{" "}
                          {[...new Set(normalizedItinerary.map((d) => d.city))].join(", ")}
                        </p>
                      </div>
                      <div className="mt-6 pt-3 border-t border-[#F4F4F5] flex items-center justify-between text-[11px]">
                        <span className="uppercase tracking-wider text-[#737373]">Format</span>
                        <span className="font-semibold text-[#D94E34]">
                          Timed & Map →
                        </span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* PROJECT MILESTONES & TASK TRACKER SECTION */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left 2 Columns: Interactive Project Task List */}
                  <div className="lg:col-span-2 bg-white border border-[#E5E5E5] rounded-xl p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.2em] text-[#737373] font-semibold">
                          02 / Curatorial Action Items
                        </span>
                        <h2 className="text-lg font-semibold tracking-tight text-[#1B4D3E] mt-0.5">
                          Project Milestones & Deadlines
                        </h2>
                      </div>
                      <span className="font-mono text-xs font-semibold px-2.5 py-1 border border-[#E5E5E5] bg-[#FAFAFA] text-[#1B4D3E]">
                        {tripProgress}% COMPLETE
                      </span>
                    </div>

                    <div className="w-full h-1.5 bg-[#F4F4F5] overflow-hidden mb-5">
                      <div
                        className="h-full bg-[#1B4D3E] transition-all duration-500"
                        style={{ width: `${tripProgress}%` }}
                      />
                    </div>

                    <div className="divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
                      {orderedTasks.map((task) => {
                        const urgency = getTaskUrgencyMeta(task);
                        return (
                          <div
                            key={task.id}
                            className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 py-3.5 px-2 transition-colors ${task.completed
                                ? "bg-[#FAFAFA] text-[#737373]"
                                : urgency.tier === 0
                                  ? "bg-[#FFF8F6] text-[#1B4D3E]"
                                  : "bg-white hover:bg-[#FAFAFA] text-[#1B4D3E]"
                              }`}
                          >
                            <button
                              onClick={() => toggleTask(task.id)}
                              className="flex items-center gap-3 text-left flex-1 min-w-0"
                            >
                              {task.completed ? (
                                <CheckCircle2 className="w-4 h-4 text-[#1B4D3E] shrink-0" />
                              ) : (
                                <Circle className="w-4 h-4 text-[#A3A3A3] hover:text-[#1B4D3E] shrink-0" />
                              )}
                              <div className="min-w-0">
                                <span
                                  className={`text-sm font-medium block truncate ${task.completed ? "line-through" : ""
                                    }`}
                                >
                                  {task.label}
                                </span>
                                {urgency.dateText && (
                                  <span className="text-[11px] font-mono text-[#737373] flex items-center gap-1 mt-0.5">
                                    <Clock className="w-3 h-3 text-[#D94E34]" />
                                    <span>DUE {urgency.dateText.toUpperCase()}</span>
                                  </span>
                                )}
                              </div>
                            </button>

                            <div className="flex flex-wrap items-center justify-end gap-2">
                              <span
                                className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border ${task.completed
                                    ? "bg-[#F4F4F5] text-[#737373] border-[#E5E5E5]"
                                    : urgency.tier === 0
                                      ? "bg-[#D94E34]/10 text-[#D94E34] border-[#D94E34]/30 font-semibold"
                                      : "bg-[#F4F4F5] text-[#404040] border-[#E5E5E5]"
                                  }`}
                              >
                                {urgency.badgeLabel}
                              </span>

                              <input
                                type="date"
                                value={task.dueDate || ""}
                                onChange={(e) => updateTaskDeadline(task.id, e.target.value)}
                                aria-label={`Deadline for ${task.label}`}
                                title="Change milestone deadline"
                                className="text-[11px] font-mono bg-[#FAFAFA] border border-[#E5E5E5] rounded px-2 py-1 text-[#525252] focus:outline-none focus:border-[#1B4D3E]"
                              />

                              <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#F4F4F5] text-[#525252] font-medium">
                                {task.category}
                              </span>
                              <button
                                onClick={() => deleteTask(task.id)}
                                className="p-1 text-neutral-400 hover:text-[#D94E34] transition-colors"
                                title="Remove milestone"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Add New Task Form */}
                    <form onSubmit={addTask} className="mt-4 space-y-2.5">
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={newTaskLabel}
                          onChange={(e) => setNewTaskLabel(e.target.value)}
                          placeholder="Add milestone (e.g., Book Uffizi timed entry, Reserve rail)..."
                          className="flex-1 bg-[#FAFAFA] border border-[#E5E5E5] focus:border-[#1B4D3E] focus:bg-white focus:outline-none rounded-md px-3.5 py-2 text-sm"
                        />

                        <button
                          type="button"
                          onClick={() => setShowTaskDeadlineInput((prev) => !prev)}
                          className={`px-3.5 py-2 rounded-md border text-xs uppercase tracking-wider font-medium flex items-center justify-center gap-1.5 transition-colors shrink-0 ${newTaskDueDate || showTaskDeadlineInput
                              ? "bg-[#1B4D3E] border-[#1B4D3E] text-white"
                              : "bg-white border-[#E5E5E5] text-[#525252] hover:border-[#1B4D3E]"
                            }`}
                        >
                          <Clock className="w-3.5 h-3.5" />
                          <span>{newTaskDueDate ? newTaskDueDate : "Deadline"}</span>
                        </button>
                        {canEdit && (
                          <button
                            type="submit"
                            className="px-4 py-2 bg-[#1B4D3E] hover:bg-[#D94E34] text-white rounded-md text-xs uppercase tracking-wider font-medium flex items-center justify-center gap-1.5 transition-colors shrink-0"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add</span>
                          </button>
                        )}
                      </div>

                      {(showTaskDeadlineInput || newTaskDueDate) && (
                        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#525252]">
                              Target Date:
                            </span>
                            <input
                              type="date"
                              value={newTaskDueDate}
                              onChange={(e) => setNewTaskDueDate(e.target.value)}
                              className="bg-white border border-[#E5E5E5] rounded px-2.5 py-1 text-xs font-mono text-[#1B4D3E] focus:outline-none focus:border-[#1B4D3E]"
                            />
                          </div>
                          {newTaskDueDate && (
                            <button
                              type="button"
                              onClick={() => setNewTaskDueDate("")}
                              className="text-xs font-medium text-[#D94E34] hover:underline"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                      )}
                    </form>
                  </div>

                  {/* Right Column: Luggage Readiness & Opening Program */}
                  <div className="space-y-6">
                    <div className="bg-white border border-[#E5E5E5] rounded-xl p-6">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-xs uppercase tracking-[0.18em] font-semibold text-[#1B4D3E] flex items-center gap-2">
                          <Luggage className="w-4 h-4 text-[#1B4D3E] stroke-[1.5]" />
                          <span>Packing Index</span>
                        </h3>
                        <button
                          onClick={() => setActiveTab("packing")}
                          className="text-xs font-medium text-[#1B4D3E] underline underline-offset-4 hover:text-[#D94E34]"
                        >
                          Full List →
                        </button>
                      </div>
                      <p className="text-xs text-[#737373] mb-4">
                        Essential documents, adapters & travel attire.
                      </p>

                      {(() => {
                        const packedCount =
                          activeTrip.packingChecklist?.filter((p) => p.packed).length || 0;
                        const totalCount = activeTrip.packingChecklist?.length || 1;
                        const pct = Math.round((packedCount / totalCount) * 100);
                        return (
                          <div>
                            <div className="flex justify-between text-xs font-mono mb-1.5">
                              <span className="text-[#525252]">
                                {packedCount}/{totalCount} PACKED
                              </span>
                              <span className="font-semibold text-[#1B4D3E]">{pct}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-[#F4F4F5] overflow-hidden">
                              <div
                                className="h-full bg-[#1B4D3E] transition-all"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })()}

                      <div className="mt-4 divide-y divide-[#F4F4F5]">
                        {activeTrip.packingChecklist?.slice(0, 3).map((item) => (
                          <button
                            key={item.id}
                            onClick={() => togglePackingItem(item.id)}
                            className="w-full flex items-center gap-2.5 text-left text-xs py-2.5 hover:bg-[#FAFAFA] transition-colors"
                          >
                            {item.packed ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#1B4D3E] shrink-0" />
                            ) : (
                              <Circle className="w-3.5 h-3.5 text-neutral-300 shrink-0" />
                            )}
                            <span
                              className={
                                item.packed ? "line-through text-neutral-400" : "text-[#1B4D3E]"
                              }
                            >
                              {item.item}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="bg-[#1B4D3E] text-white rounded-xl p-6 border border-[#1B4D3E]">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-emerald-200/80 font-medium">
                        Opening Program
                      </span>
                      <h3 className="text-xl font-semibold tracking-tight mt-1">
                        {normalizedItinerary[0]?.city || "Destination"}
                      </h3>
                      <p className="text-xs text-emerald-100/90 mt-1.5 leading-relaxed">
                        {normalizedItinerary[0]?.blocks?.[0]
                          ? `${normalizedItinerary[0].blocks[0].startTime} — ${normalizedItinerary[0].blocks[0].title}`
                          : "Curate your time-blocked museum schedule"}
                      </p>
                      <button
                        onClick={() => setActiveTab("itinerary")}
                        className="mt-5 w-full py-2.5 px-4 bg-white text-[#1B4D3E] hover:bg-[#D94E34] hover:text-white rounded-md text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2 transition-colors"
                      >
                        <MapIcon className="w-3.5 h-3.5" />
                        <span>Inspect Timed Schedule</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* =================================================================== */}
        {/* VIEW 2: EVERYDAY ITINERARY (TIME-BLOCKED SUB-BOXES & ROUTE MAP)     */}
        {/* =================================================================== */}
        {activeTab === "itinerary" && (
          <div className="space-y-6">
            <div className="bg-white border border-[#E5E5E5] rounded-xl p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#D94E34]">
                    {activeTrip.dates}
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1B4D3E] mt-0.5">
                    Exhibition & Timed Entry Schedule
                  </h1>
                  <p className="text-xs text-[#737373] mt-1">
                    Chronological curatorial blocks for museum slots, transfers, and dining
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="bg-[#F4F4F5] p-1 rounded-md border border-[#E5E5E5] flex items-center">
                    <button
                      onClick={() => setItineraryLayout("timeline")}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs uppercase tracking-wider font-medium transition-all ${itineraryLayout === "timeline"
                          ? "bg-[#1B4D3E] text-white"
                          : "text-[#525252] hover:text-[#1B4D3E]"
                        }`}
                    >
                      <ListIcon className="w-3.5 h-3.5" />
                      <span>Timed Blocks</span>
                    </button>
                    <button
                      onClick={() => setItineraryLayout("map")}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs uppercase tracking-wider font-medium transition-all ${itineraryLayout === "map"
                          ? "bg-[#1B4D3E] text-white"
                          : "text-[#525252] hover:text-[#1B4D3E]"
                        }`}
                    >
                      <MapIcon className="w-3.5 h-3.5" />
                      <span>Route Map</span>
                    </button>
                  </div>

                  <button
                    onClick={() => setShowAddStopModal(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-medium transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Day</span>
                  </button>
                </div>
              </div>

              {/* Day Selector Filter Bar */}
              <div className="flex items-center gap-2 overflow-x-auto pt-3 border-t border-[#E5E5E5]">
                <button
                  onClick={() => setSelectedDayFilter("all")}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all border ${selectedDayFilter === "all"
                      ? "bg-[#1B4D3E] text-white border-[#1B4D3E]"
                      : "bg-white text-[#525252] border-[#E5E5E5] hover:border-[#1B4D3E]"
                    }`}
                >
                  All Days ({normalizedItinerary.length})
                </button>
                {normalizedItinerary.map((day) => {
                  const isSelected = selectedDayFilter === day.id;
                  const museumCount = day.blocks.filter(
                    (b) => b.category === "Museum / Gallery" || b.category === "Timed Entry"
                  ).length;
                  return (
                    <button
                      key={day.id}
                      onClick={() => setSelectedDayFilter(day.id)}
                      className={`px-3.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all flex items-center gap-2 border ${isSelected
                          ? "bg-[#1B4D3E] text-white border-[#1B4D3E]"
                          : "bg-white text-[#525252] border-[#E5E5E5] hover:border-[#1B4D3E]"
                        }`}
                    >
                      <span>{day.dayLabel}</span>
                      <span
                        className={`font-mono text-[10px] ${isSelected ? "text-emerald-200" : "text-[#737373]"
                          }`}
                      >
                        {day.city.toUpperCase()} • {museumCount}M
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* LAYOUT A: TIMELINE SUB-BOXES */}
            {itineraryLayout === "timeline" && (
              <div className="space-y-8">
                {normalizedItinerary
                  .filter((day) =>
                    selectedDayFilter === "all" ? true : day.id === selectedDayFilter
                  )
                  .map((day) => {
                    const museumCount = day.blocks.filter(
                      (b) =>
                        b.category === "Museum / Gallery" || b.category === "Timed Entry"
                    ).length;

                    return (
                      <section
                        key={day.id}
                        className="bg-white border border-[#E5E5E5] rounded-xl overflow-hidden"
                      >
                        <div className="bg-[#FAFAFA] border-b border-[#E5E5E5] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="px-2.5 py-0.5 bg-[#1B4D3E] text-white font-mono text-[11px] font-semibold uppercase">
                                {day.dayLabel}
                              </span>
                              <span className="text-xs font-mono uppercase tracking-widest text-[#525252]">
                                {day.city}
                              </span>
                              <span className="text-[11px] font-mono text-[#737373]">
                                // {museumCount} MUSEUMS • {day.blocks.length} SLOTS
                              </span>
                            </div>
                            <h2 className="text-xl font-semibold tracking-tight text-[#1B4D3E] pt-1">
                              {day.title}
                            </h2>
                            {day.dailySummary && (
                              <p className="text-xs text-[#737373]">{day.dailySummary}</p>
                            )}
                          </div>

                          <div className="flex items-center gap-2 self-start md:self-center">
                            {canEdit && (
                              <button
                                onClick={() => setAddBlockTargetDayId(day.id)}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-medium transition-colors"
                              >
                                <Plus className="w-3.5 h-3.5" />
                                <span>Add Slot</span>
                              </button>
                            )}
                            {canEdit && (
                              <button
                                type="button"
                                onClick={() => setEditingItineraryDay(day)}
                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#E5E5E5] hover:border-[#1B4D3E] text-[#1B4D3E] bg-white text-xs uppercase tracking-wider font-medium transition-colors"
                                title="Edit day details & cover photo"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                <span>Edit</span>
                              </button>
                            )}
                            {canEdit && (
                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmDeleteTarget({
                                    type: "itinerary-day",
                                    id: day.id,
                                    label: `${day.dayLabel}: ${day.title}`
                                  })
                                }
                                className="inline-flex items-center gap-1 px-3 py-2 rounded-md border border-[#E5E5E5] hover:border-[#D94E34] text-[#D94E34] bg-white text-xs uppercase tracking-wider font-medium transition-colors"
                                title="Delete entire day"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span className="hidden sm:inline">Delete</span>
                              </button>
                            )}

                          </div>
                        </div>

                        <div className="p-4 sm:p-6 space-y-3">
                          {day.blocks.length === 0 ? (
                            <div className="text-center py-10 bg-[#FAFAFA] border border-dashed border-[#D4D4D4]">
                              <p className="text-xs uppercase tracking-wider text-[#737373]">
                                No time slots curated for this date yet.
                              </p>
                              <button
                                onClick={() => setAddBlockTargetDayId(day.id)}
                                className="mt-2 text-xs font-semibold text-[#1B4D3E] underline underline-offset-4"
                              >
                                + Add first gallery or activity slot
                              </button>
                            </div>
                          ) : (
                            day.blocks.map((block, bIdx) => {
                              const ticketStyles = {
                                "Timed Ticket Booked": "bg-[#1B4D3E] text-white",
                                "Museum Pass":
                                  "bg-[#F4F4F5] text-[#1B4D3E] border border-[#D4D4D4]",
                                "Booking Needed":
                                  "bg-[#D94E34]/10 text-[#D94E34] border border-[#D94E34]/30",
                                "Walk-in":
                                  "bg-[#FAFAFA] text-[#737373] border border-[#E5E5E5]"
                              };

                              return (
                                <div key={block.id} className="space-y-2.5">
                                  <div className="group border border-[#E5E5E5] hover:border-[#1B4D3E] bg-white p-4 sm:p-5 rounded-lg transition-colors">
                                    <div className="flex flex-col md:flex-row gap-5">
                                      <div className="md:w-36 shrink-0 flex md:flex-col items-center md:items-start justify-between md:justify-start border-b md:border-b-0 md:border-r border-[#E5E5E5] pb-2.5 md:pb-0 md:pr-4">
                                        <div>
                                          <div className="text-sm font-mono font-semibold text-[#1B4D3E]">
                                            {block.startTime} – {block.endTime}
                                          </div>
                                          {block.duration && (
                                            <span className="inline-block mt-1 font-mono text-[10px] uppercase tracking-wider text-[#737373]">
                                              {block.duration}
                                            </span>
                                          )}
                                        </div>

                                        <span className="font-mono text-[10px] text-[#A3A3A3] md:mt-auto">
                                          NO. 0{bIdx + 1}
                                        </span>
                                      </div>

                                      <div className="flex-1 space-y-2">
                                        <div className="flex flex-wrap items-center gap-2">
                                          <span className="text-[10px] uppercase tracking-widest font-semibold px-2 py-0.5 bg-[#F4F4F5] text-[#404040]">
                                            {block.category}
                                          </span>

                                          {block.ticketStatus && (
                                            <span
                                              className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-xs ${ticketStyles[block.ticketStatus] ||
                                                "bg-[#F4F4F5] text-[#525252]"
                                                }`}
                                            >
                                              {block.ticketStatus}
                                            </span>
                                          )}
                                        </div>

                                        <h3 className="text-base sm:text-lg font-semibold tracking-tight text-[#1B4D3E]">
                                          {block.title}
                                        </h3>

                                        {block.notes && (
                                          <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
                                            {block.notes}
                                          </p>
                                        )}

                                        <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                                          {block.externalLink ? (
                                            <a
                                              href={block.externalLink}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4D3E] hover:text-[#D94E34] border border-[#E5E5E5] hover:border-[#1B4D3E] px-3 py-1 rounded transition-colors"
                                            >
                                              <span>Tickets & Exhibition Link</span>
                                              <ExternalLink className="w-3 h-3" />
                                            </a>
                                          ) : (
                                            <span />
                                          )}

                                          <div className="flex items-center gap-1">
                                            {canEdit && (
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  setEditingTimeBlock({
                                                    dayId: day.id,
                                                    block
                                                  })
                                                }
                                                className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono uppercase text-[#1B4D3E] hover:bg-[#1B4D3E] hover:text-white bg-[#FAFAFA] rounded border border-[#E5E5E5] transition-colors"
                                                title="Edit time slot & photo"
                                              >
                                                <Edit3 className="w-3 h-3" />
                                                <span>Edit</span>
                                              </button>
                                            )}
                                            {canEdit && (
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  setConfirmDeleteTarget({
                                                    type: "itinerary-block",
                                                    id: block.id,
                                                    dayId: day.id,
                                                    label: block.title
                                                  })
                                                }
                                                className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono uppercase text-[#D94E34] hover:bg-[#D94E34] hover:text-white bg-[#FAFAFA] rounded border border-[#E5E5E5] transition-colors"
                                                title="Delete time block"
                                              >
                                                <Trash2 className="w-3 h-3" />
                                                <span>Delete</span>
                                              </button>
                                            )}
                                          </div>
                                        </div>
                                      </div>

                                      {block.photo && (
                                        <div className="md:w-36 h-32 md:h-auto shrink-0 rounded overflow-hidden bg-[#F4F4F5] border border-[#E5E5E5] relative group/img">
                                          <img
                                            src={block.photo}
                                            alt={block.title}
                                            className="w-full h-full object-cover grayscale-[10%]"
                                            onError={(e) => {
                                              console.warn("Photo failed to load:", String(block.photo).slice(0, 100));
                                              e.currentTarget.onerror = null;
                                              e.currentTarget.src =
                                                "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=600&q=80";
                                            }}
                                            
                                          />
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setEditingTimeBlock({
                                                dayId: day.id,
                                                block
                                              })
                                            }
                                            className="absolute bottom-1.5 right-1.5 px-2 py-1 rounded bg-white/95 hover:bg-[#1B4D3E] text-[#1B4D3E] hover:text-white text-[10px] font-mono uppercase font-semibold border border-[#E5E5E5] shadow-xs transition-colors"
                                            title="Change slot photo"
                                          >
                                            Edit Photo
                                          </button>
                                        </div>
                                      )}
                                    </div>
                                  </div>

                                  {block.transitToNext && bIdx < day.blocks.length - 1 && (
                                    <div className="flex items-center justify-center md:justify-start md:pl-10">
                                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F4F4F5] border border-[#E5E5E5] text-[11px] font-mono text-[#525252]">
                                        <Train className="w-3 h-3 text-[#1B4D3E]" />
                                        <span>{block.transitToNext}</span>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              );
                            })
                          )}
                        </div>
                      </section>
                    );
                  })}
              </div>
            )}

            {/* LAYOUT B: ROUTE MAP */}
            {itineraryLayout === "map" && (() => {
              const filteredDays = normalizedItinerary.filter((d) =>
                selectedDayFilter === "all" ? true : d.id === selectedDayFilter
              );
              const flattenedStops = filteredDays.flatMap((day) =>
                day.blocks.map((b) => ({
                  ...b,
                  dayLabel: day.dayLabel,
                  city: day.city
                }))
              );

              return (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 bg-[#F4F4F5] border border-[#E5E5E5] rounded-xl p-4 sm:p-6 relative overflow-hidden min-h-[440px] flex flex-col justify-between">
                    <svg
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      className="absolute inset-0 w-full h-full pointer-events-none"
                    >
                      <rect width="100" height="100" fill="#F4F4F5" />
                      <path
                        d="M0,0 L65,0 Q75,30 92,45 L100,100 L0,100 Z"
                        fill="#FFFFFF"
                      />
                      <line x1="0" y1="25" x2="100" y2="25" stroke="#E5E5E5" strokeWidth="0.25" />
                      <line x1="0" y1="50" x2="100" y2="50" stroke="#E5E5E5" strokeWidth="0.25" />
                      <line x1="0" y1="75" x2="100" y2="75" stroke="#E5E5E5" strokeWidth="0.25" />
                      <line x1="25" y1="0" x2="25" y2="100" stroke="#E5E5E5" strokeWidth="0.25" />
                      <line x1="50" y1="0" x2="50" y2="100" stroke="#E5E5E5" strokeWidth="0.25" />
                      <line x1="75" y1="0" x2="75" y2="100" stroke="#E5E5E5" strokeWidth="0.25" />

                      {flattenedStops.length > 1 && (
                        <polyline
                          fill="none"
                          stroke="#1B4D3E"
                          strokeWidth="0.6"
                          strokeDasharray="1.5,1.5"
                          points={flattenedStops
                            .map((s, idx) => {
                              const x = s.coords?.x || 20 + ((idx * 13) % 65);
                              const y = s.coords?.y || 25 + ((idx * 17) % 55);
                              return `${x},${y}`;
                            })
                            .join(" ")}
                        />
                      )}
                    </svg>

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="bg-white border border-[#E5E5E5] px-3 py-1 font-mono text-[11px] uppercase font-semibold text-[#1B4D3E]">
                        ROUTE DIAGRAM // {flattenedStops.length} STOPS
                      </span>
                      <span className="text-[11px] text-[#737373] bg-white/90 px-2.5 py-1 border border-[#E5E5E5]">
                        Select numbered marker
                      </span>
                    </div>

                    <div className="relative z-10 flex-1 my-4">
                      {flattenedStops.map((stop, index) => {
                        const x = stop.coords?.x || 20 + ((index * 13) % 65);
                        const y = stop.coords?.y || 25 + ((index * 17) % 55);
                        const isSelected =
                          (selectedMapStopId || flattenedStops[0]?.id) === stop.id;

                        return (
                          <button
                            key={stop.id}
                            onClick={() => setSelectedMapStopId(stop.id)}
                            style={{ left: `${x}%`, top: `${y}%` }}
                            className={`absolute -translate-x-1/2 -translate-y-1/2 group transition-transform ${isSelected ? "scale-110 z-20" : "hover:scale-105 z-10"
                              }`}
                          >
                            <div
                              className={`flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-semibold border transition-colors ${isSelected
                                  ? "bg-[#D94E34] text-white border-[#D94E34]"
                                  : "bg-white text-[#1B4D3E] border-[#1B4D3E]"
                                }`}
                            >
                              <span>0{index + 1}</span>
                              <span className="max-w-[95px] truncate">{stop.title}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="relative z-10 flex items-center gap-4 text-[11px] font-mono text-[#525252] bg-white px-3.5 py-1.5 border border-[#E5E5E5] w-fit">
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-0 border-t border-dashed border-[#1B4D3E] inline-block" />
                        CURATED WALKING & TRANSIT SEQUENCE
                      </span>
                    </div>
                  </div>

                  <div className="bg-white border border-[#E5E5E5] rounded-xl overflow-hidden flex flex-col justify-between">
                    {(() => {
                      const currentStop =
                        flattenedStops.find((s) => s.id === selectedMapStopId) ||
                        flattenedStops[0];

                      if (!currentStop) {
                        return (
                          <div className="p-6 text-center text-xs uppercase tracking-wider text-[#737373]">
                            Add a time block to inspect on map.
                          </div>
                        );
                      }

                      return (
                        <>
                          <div>
                            <img
                              src={currentStop.photo}
                              alt={currentStop.title}
                              className="w-full h-48 object-cover grayscale-[10%]"
                              onError={(e) => {
                                e.target.src =
                                  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80";
                              }}
                            />
                            <div className="p-6">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-[11px] font-semibold uppercase text-[#D94E34]">
                                  {currentStop.dayLabel} • {currentStop.startTime}–{currentStop.endTime}
                                </span>
                                <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 bg-[#F4F4F5] text-[#404040]">
                                  {currentStop.category}
                                </span>
                              </div>
                              <h3 className="text-lg font-semibold tracking-tight text-[#1B4D3E] mt-2">
                                {currentStop.title}
                              </h3>
                              {currentStop.transitToNext && (
                                <div className="mt-3 p-2.5 bg-[#FAFAFA] border border-[#E5E5E5] text-xs font-mono text-[#525252] flex items-center gap-2">
                                  <Train className="w-3.5 h-3.5 text-[#1B4D3E] shrink-0" />
                                  <span>NEXT: {currentStop.transitToNext}</span>
                                </div>
                              )}
                              <p className="text-xs sm:text-sm text-[#525252] mt-3 leading-relaxed">
                                {currentStop.notes}
                              </p>
                            </div>
                          </div>

                          <div className="p-6 pt-0">
                            {currentStop.externalLink && (
                              <a
                                href={currentStop.externalLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-2.5 px-4 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-medium flex items-center justify-center gap-2 transition-colors"
                              >
                                <span>Open Exhibition / Ticket Link</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </>
                      );
                    })()}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* =================================================================== */}
        {/* VIEW 3: TRAVEL READINESS & PACKING CHECKLIST                        */}
        {/* =================================================================== */}
        {activeTab === "packing" && (
          <div className="space-y-6">
            <div className="bg-white border border-[#E5E5E5] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#737373]">
                  Pre-Departure Inventory
                </span>
                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1B4D3E] mt-0.5">
                  Luggage & Packing Checklist
                </h1>
                <p className="text-xs text-[#737373] mt-1">
                  Shared inventory to ensure all documents, adapters & attire are packed
                </p>
              </div>

              <button
                onClick={resetPackingList}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white hover:bg-[#F4F4F5] border border-[#E5E5E5] text-xs uppercase tracking-wider font-medium text-[#1B4D3E] transition-colors self-start sm:self-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Inventory</span>
              </button>
            </div>

            <form
              onSubmit={addPackingItem}
              className="bg-white border border-[#E5E5E5] rounded-xl p-4 flex flex-col sm:flex-row gap-3"
            >
              <select
                value={newPackingCategory}
                onChange={(e) => setNewPackingCategory(e.target.value)}
                className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-xs uppercase tracking-wider font-medium text-[#1B4D3E] focus:outline-none focus:border-[#1B4D3E]"
              >
                <option value="Documents & Essentials">Documents & Essentials</option>
                <option value="Clothing & Weather">Clothing & Weather</option>
                <option value="Tech & Chargers">Tech & Chargers</option>
                <option value="Toiletries & Health">Toiletries & Health</option>
                <option value="Custom Reminders">Custom Reminders</option>
              </select>

              <input
                type="text"
                value={newPackingItem}
                onChange={(e) => setNewPackingItem(e.target.value)}
                placeholder="Add item to inventory (e.g., Museum binoculars, Type C adapter)..."
                className="flex-1 bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm focus:outline-none focus:border-[#1B4D3E] focus:bg-white"
              />

              <button
                type="submit"
                className="px-5 py-2 bg-[#1B4D3E] hover:bg-[#D94E34] text-white rounded-md text-xs uppercase tracking-wider font-medium flex items-center justify-center gap-1.5 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Item</span>
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Documents & Essentials",
                "Clothing & Weather",
                "Tech & Chargers",
                "Toiletries & Health",
                "Custom Reminders"
              ].map((cat) => {
                const items =
                  activeTrip.packingChecklist?.filter((i) => i.category === cat) || [];
                if (items.length === 0 && cat === "Custom Reminders") return null;

                const packedCount = items.filter((i) => i.packed).length;

                return (
                  <div
                    key={cat}
                    className="bg-white border border-[#E5E5E5] rounded-xl p-6"
                  >
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E5E5E5]">
                      <h3 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#1B4D3E]">
                        {cat}
                      </h3>
                      <span className="font-mono text-[11px] px-2 py-0.5 bg-[#F4F4F5] text-[#1B4D3E]">
                        {packedCount}/{items.length}
                      </span>
                    </div>

                    {items.length === 0 ? (
                      <p className="text-xs text-[#737373]">No items logged in this section.</p>
                    ) : (
                      <div className="divide-y divide-[#F4F4F5]">
                        {items.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between gap-2 group py-2"
                          >
                            <button
                              onClick={() => togglePackingItem(item.id)}
                              className="flex items-center gap-3 text-left flex-1"
                            >
                              {item.packed ? (
                                <CheckCircle2 className="w-4 h-4 text-[#1B4D3E] shrink-0" />
                              ) : (
                                <Circle className="w-4 h-4 text-neutral-300 group-hover:text-[#1B4D3E] shrink-0" />
                              )}
                              <span
                                className={`text-sm ${item.packed
                                    ? "line-through text-neutral-400"
                                    : "text-[#1B4D3E]"
                                  }`}
                              >
                                {item.item}
                              </span>
                            </button>
                            <button
                              onClick={() => {
                                updateActiveTrip((trip) => ({
                                  ...trip,
                                  packingChecklist: trip.packingChecklist.filter(
                                    (p) => p.id !== item.id
                                  )
                                }));
                              }}
                              className="opacity-0 group-hover:opacity-100 text-neutral-400 hover:text-[#D94E34] p-1 transition-opacity"
                              title="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* VIEW 4: WORLD TRAVEL ATLAS (POSTCARD VIEW & MAP VIEW)               */}
        {/* =================================================================== */}
        {activeTab === "worldmap" && (
          <div className="space-y-6">
            <div className="bg-white border border-[#E5E5E5] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#737373]">
                  Geographic Archive
                </span>
                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1B4D3E] mt-0.5">
                  World Travel Atlas
                </h1>
                <p className="text-xs font-mono text-[#525252] mt-1">
                  {
                    workspaceData.worldLocations.filter((w) => w.status === "visited")
                      .length
                  }{" "}
                  VISITED •{" "}
                  {
                    workspaceData.worldLocations.filter((w) => w.status === "bucket")
                      .length
                  }{" "}
                  PINNED FOR FUTURE
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {/* Postcard View vs Map View Switcher */}
                <div className="bg-[#F4F4F5] p-1 rounded-md border border-[#E5E5E5] flex items-center">
                  <button
                    type="button"
                    onClick={() => setAtlasLayout("poster")}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs uppercase tracking-wider font-medium transition-all ${atlasLayout === "poster"
                        ? "bg-[#1B4D3E] text-white"
                        : "text-[#525252] hover:text-[#1B4D3E]"
                      }`}
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>Postcard View</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAtlasLayout("map")}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs uppercase tracking-wider font-medium transition-all ${atlasLayout === "map"
                        ? "bg-[#1B4D3E] text-white"
                        : "text-[#525252] hover:text-[#1B4D3E]"
                      }`}
                  >
                    <MapIcon className="w-3.5 h-3.5" />
                    <span>Map View</span>
                  </button>
                </div>

                {atlasLayout === "map" && (
                  <div className="bg-[#F4F4F5] p-1 rounded-md border border-[#E5E5E5] flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setWorldMapScale((s) => Math.max(1, +(s - 0.25).toFixed(2)))}
                      disabled={worldMapScale <= 1}
                      className="px-2.5 py-1 rounded text-xs font-mono font-bold bg-white text-[#1B4D3E] disabled:opacity-40 transition-all"
                      title="Zoom out world map"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      onClick={() => setWorldMapScale(1)}
                      className="px-2.5 py-1 rounded text-[11px] font-mono font-semibold text-[#525252] hover:bg-white transition-colors"
                      title="Reset map scale to 100%"
                    >
                      {Math.round(worldMapScale * 100)}%
                    </button>
                    <button
                      type="button"
                      onClick={() => setWorldMapScale((s) => Math.min(2.5, +(s + 0.25).toFixed(2)))}
                      disabled={worldMapScale >= 2.5}
                      className="px-2.5 py-1 rounded text-xs font-mono font-bold bg-white text-[#1B4D3E] disabled:opacity-40 transition-all"
                      title="Zoom in world map"
                    >
                      +
                    </button>
                  </div>
                )}

                <div className="bg-[#F4F4F5] p-1 rounded-md border border-[#E5E5E5] flex">
                  {[
                    { id: "all", label: "All" },
                    { id: "visited", label: "Visited" },
                    { id: "bucket", label: "Planned" }
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setWorldMapFilter(f.id)}
                      className={`px-3 py-1 rounded text-xs uppercase tracking-wider font-medium transition-all ${worldMapFilter === f.id
                          ? "bg-[#1B4D3E] text-white"
                          : "text-[#525252]"
                        }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setShowAddWorldModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-medium transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Log Entry</span>
                </button>
              </div>
            </div>

            {atlasLayout === "poster" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {workspaceData.worldLocations
                  .filter((loc) =>
                    worldMapFilter === "all" ? true : loc.status === worldMapFilter
                  )
                  .map((loc, idx) => {
                    const isFlipped = !!flippedPostcardIds[loc.id];
                    const frontImg =
                      loc.coverImage ||
                      (loc.scrapbookImages && loc.scrapbookImages[0]) ||
                      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80";
                    const collagePhotos = loc.scrapbookImages || [];
                    const tiltClasses = [
                      "-rotate-2",
                      "rotate-2",
                      "-rotate-1",
                      "rotate-1"
                    ];

                    const updateLocationField = (updater) => {
                      const updated = workspaceData.worldLocations.map((item) =>
                        item.id === loc.id ? updater(item) : item
                      );
                      persistWorkspace({
                        ...workspaceData,
                        worldLocations: updated
                      });
                    };

                    const handleAddPhotoToBoard = (e) => {
                      e.preventDefault();
                      const urlVal = (newScrapbookImgInputs[loc.id] || "").trim();
                      if (!urlVal) return;
                      updateLocationField((item) => ({
                        ...item,
                        coverImage: item.coverImage || urlVal,
                        scrapbookImages: [...(item.scrapbookImages || []), urlVal]
                      }));
                      setNewScrapbookImgInputs((prev) => ({ ...prev, [loc.id]: "" }));
                      triggerToast("Photo pinned to postcard board");
                    };

                    return (
                      <div
                        key={loc.id}
                        className="group bg-white border border-[#E5E5E5] hover:border-[#1B4D3E] rounded-xl overflow-hidden transition-all flex flex-col min-h-[470px]"
                      >
                        {!isFlipped ? (
                          <div className="flex-1 flex flex-col justify-between select-none">
                            <div className="p-4 pb-0">
                              <div className="relative h-64 bg-[#F4F4F5] border border-[#E5E5E5] overflow-hidden">
                                <img
                                  onClick={() =>
                                    setFlippedPostcardIds((prev) => ({
                                      ...prev,
                                      [loc.id]: true
                                    }))
                                  }
                                  src={frontImg}
                                  alt={`${loc.city}, ${loc.country}`}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                                  onError={(e) => {
                                    e.target.src =
                                      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80";
                                  }}
                                />
                                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                                  {canEdit && (
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setEditingPostcard(loc);
                                      }}
                                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/95 hover:bg-[#1B4D3E] text-[#1B4D3E] hover:text-white border border-[#E5E5E5] text-[10px] font-mono uppercase font-semibold shadow-xs transition-colors"
                                      title="Edit postcard & photo"
                                    >
                                      <Edit3 className="w-3 h-3" />
                                      <span>Edit</span>
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setConfirmDeleteTarget({
                                        type: "postcard",
                                        id: loc.id,
                                        label: `${loc.city}, ${loc.country}`
                                      });
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/95 hover:bg-[#D94E34] text-[#D94E34] hover:text-white border border-[#E5E5E5] text-[10px] font-mono uppercase font-semibold shadow-xs transition-colors"
                                    title="Delete postcard"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                    <span>Delete</span>
                                  </button>
                                </div>

                                <div className="absolute top-3 right-3 bg-white/95 border border-dashed border-[#1B4D3E] px-2.5 py-1.5 text-right shadow-xs">
                                  <span className="block font-mono text-[9px] uppercase tracking-widest text-[#737373]">
                                    POSTAGE // 0{idx + 1}
                                  </span>
                                  <span className="block font-mono text-[10px] font-bold text-[#1B4D3E]">
                                    {loc.date}
                                  </span>
                                </div>

                                <span
                                  className={`absolute bottom-3 left-3 text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1 ${loc.status === "visited"
                                      ? "bg-[#1B4D3E] text-white"
                                      : "bg-[#D94E34] text-white"
                                    }`}
                                >
                                  {loc.status === "visited" ? "Visited" : "Planned"}
                                </span>
                              </div>
                            </div>

                            <div
                              onClick={() =>
                                setFlippedPostcardIds((prev) => ({
                                  ...prev,
                                  [loc.id]: true
                                }))
                              }
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  setFlippedPostcardIds((prev) => ({
                                    ...prev,
                                    [loc.id]: true
                                  }));
                                }
                              }}
                              className="p-5 flex-1 flex flex-col justify-between cursor-pointer"
                            >
                              <div>
                                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[#737373]">
                                  <span>EDITION {loc.country.toUpperCase()}</span>
                                  <span>{collagePhotos.length} PHOTOS</span>
                                </div>
                                <h3 className="text-2xl font-semibold tracking-tight text-[#1B4D3E] uppercase mt-1">
                                  {loc.country}
                                </h3>
                                <p className="text-xs font-mono uppercase tracking-wider text-[#525252]">
                                  {loc.city}
                                </p>
                                <p className="text-xs text-[#525252] mt-3 line-clamp-2 italic border-l-2 border-[#E5E5E5] pl-3">
                                  "{loc.memory || "Tap postcard to write your core memory..."}"
                                </p>
                              </div>

                              <div className="mt-4 pt-3 border-t border-[#F4F4F5] flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#1B4D3E] group-hover:text-[#D94E34] transition-colors">
                                <span>Click to Flip & Pin Snapshots</span>
                                <RotateCcw className="w-3.5 h-3.5" />
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="flex-1 flex flex-col justify-between bg-[#FAFAFA] p-5 space-y-4">
                            <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#E5E5E5]">
                              <div>
                                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D94E34] font-semibold">
                                  POSTCARD VERSO // ARCHIVE
                                </span>
                                <h3 className="text-base font-semibold tracking-tight text-[#1B4D3E]">
                                  {loc.city}, {loc.country}
                                </h3>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                {canEdit && (
                                  <button
                                    type="button"
                                    onClick={() => setEditingPostcard(loc)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-white hover:bg-[#1B4D3E] text-[#1B4D3E] hover:text-white border border-[#E5E5E5] text-[10px] font-mono uppercase tracking-wider transition-colors"
                                    title="Edit postcard details & cover photo"
                                  >
                                    <Edit3 className="w-3 h-3" />
                                    <span>Edit</span>
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() =>
                                    setConfirmDeleteTarget({
                                      type: "postcard",
                                      id: loc.id,
                                      label: `${loc.city}, ${loc.country}`
                                    })
                                  }
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-white hover:bg-[#D94E34] text-[#D94E34] hover:text-white border border-[#E5E5E5] text-[10px] font-mono uppercase tracking-wider transition-colors"
                                  title="Delete postcard"
                                >
                                  <Trash2 className="w-3 h-3" />
                                  <span>Delete</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setFlippedPostcardIds((prev) => ({
                                      ...prev,
                                      [loc.id]: false
                                    }))
                                  }
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-[10px] font-mono uppercase tracking-wider transition-colors"
                                >
                                  <RotateCcw className="w-3 h-3" />
                                  <span>Front</span>
                                </button>
                              </div>
                            </div>

                            <div>
                              <label className="block font-mono text-[10px] uppercase tracking-widest text-[#525252] mb-1.5">
                                Core Memory & Notes
                              </label>
                              <textarea
                                rows={3}
                                value={loc.memory || ""}
                                onChange={(e) =>
                                  updateLocationField((item) => ({
                                    ...item,
                                    memory: e.target.value
                                  }))
                                }
                                placeholder="Write what made this place unforgettable..."
                                className="w-full bg-white border border-[#E5E5E5] focus:border-[#1B4D3E] focus:outline-none rounded-md p-2.5 text-xs text-[#1B4D3E] leading-relaxed"
                              />
                            </div>

                            <div className="flex-1 flex flex-col">
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-mono text-[10px] uppercase tracking-widest text-[#525252]">
                                  Clutter Pinboard ({collagePhotos.length})
                                </span>
                                <span className="font-mono text-[10px] text-[#737373]">
                                  Click photo to set cover
                                </span>
                              </div>

                              <div className="bg-white border border-dashed border-[#D4D4D4] rounded-lg p-3 min-h-[125px] flex flex-wrap items-center justify-center gap-2.5">
                                {collagePhotos.length === 0 ? (
                                  <p className="text-[11px] text-[#737373] text-center py-4">
                                    Paste an image link below to pin snapshots onto this postcard
                                  </p>
                                ) : (
                                  collagePhotos.map((imgUrl, pIdx) => {
                                    const isCover = loc.coverImage === imgUrl;
                                    return (
                                      <div
                                        key={`${loc.id}-img-${pIdx}`}
                                        className={`relative group/pin bg-white p-1 pb-3 border shadow-sm transition-transform hover:scale-105 hover:z-10 ${tiltClasses[pIdx % tiltClasses.length]
                                          } ${isCover
                                            ? "border-[#1B4D3E] ring-1 ring-[#1B4D3E]"
                                            : "border-[#E5E5E5]"
                                          }`}
                                      >
                                        <img
                                          src={imgUrl}
                                          alt={`Memory snapshot ${pIdx + 1}`}
                                          onClick={() => {
                                            updateLocationField((item) => ({
                                              ...item,
                                              coverImage: imgUrl
                                            }));
                                            triggerToast("Set as postcard front cover");
                                          }}
                                          className="w-16 h-14 object-cover cursor-pointer"
                                          onError={(e) => {
                                            e.target.src =
                                              "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80";
                                          }}
                                        />
                                        <button
                                          type="button"
                                          onClick={() =>
                                            updateLocationField((item) => ({
                                              ...item,
                                              scrapbookImages: (
                                                item.scrapbookImages || []
                                              ).filter((_, i) => i !== pIdx)
                                            }))
                                          }
                                          className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#D94E34] text-white flex items-center justify-center opacity-0 group-hover/pin:opacity-100 transition-opacity"
                                          title="Remove snapshot"
                                        >
                                          <X className="w-2.5 h-2.5" />
                                        </button>
                                      </div>
                                    );
                                  })
                                )}
                              </div>

                              <form
                                onSubmit={handleAddPhotoToBoard}
                                className="mt-2.5 flex items-center gap-1.5"
                              >
                                <input
                                  type="url"
                                  value={newScrapbookImgInputs[loc.id] || ""}
                                  onChange={(e) =>
                                    setNewScrapbookImgInputs((prev) => ({
                                      ...prev,
                                      [loc.id]: e.target.value
                                    }))
                                  }
                                  placeholder="Paste image URL (https://...)"
                                  className="flex-1 bg-white border border-[#E5E5E5] focus:border-[#1B4D3E] focus:outline-none rounded px-2.5 py-1.5 text-xs"
                                />
                                <button
                                  type="submit"
                                  className="px-3 py-1.5 rounded bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-[10px] font-mono uppercase tracking-wider font-semibold transition-colors shrink-0"
                                >
                                  + Pin
                                </button>
                              </form>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-[#143A2F] border border-[#1B4D3E] rounded-xl p-4 sm:p-6 relative overflow-hidden min-h-[380px] flex flex-col justify-between">
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="bg-white/95 border border-[#E5E5E5] px-3 py-1 font-mono text-[11px] uppercase font-semibold text-[#1B4D3E]">
                      GLOBAL INDEX // SCALE {Math.round(worldMapScale * 100)}%
                    </span>
                    <span className="text-[11px] text-emerald-100/90 font-mono">
                      CLICK PIN TO INSPECT
                    </span>
                  </div>

                  <div className="relative z-10 flex-1 my-4 overflow-auto flex items-center justify-center">
                    <div
                      style={{
                        transform: `scale(${worldMapScale})`,
                        transformOrigin: "center center"
                      }}
                      className="relative w-full h-64 sm:h-72 transition-transform duration-200"
                    >
                      <svg
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        className="w-full h-full"
                      >
                        <rect width="100" height="100" fill="#143A2F" />
                        <line x1="0" y1="25" x2="100" y2="25" stroke="#235C4B" strokeWidth="0.3" />
                        <line x1="0" y1="50" x2="100" y2="50" stroke="#235C4B" strokeWidth="0.4" />
                        <line x1="0" y1="75" x2="100" y2="75" stroke="#235C4B" strokeWidth="0.3" />
                        <line x1="25" y1="0" x2="25" y2="100" stroke="#235C4B" strokeWidth="0.3" />
                        <line x1="50" y1="0" x2="50" y2="100" stroke="#235C4B" strokeWidth="0.3" />
                        <line x1="75" y1="0" x2="75" y2="100" stroke="#235C4B" strokeWidth="0.3" />
                        <path d="M12,18 L30,18 L32,38 L22,45 L14,34 Z" fill="#235C4B" />
                        <path d="M25,52 L35,52 L33,82 L26,85 L23,66 Z" fill="#235C4B" />
                        <path d="M43,18 L57,18 L58,36 L44,37 Z" fill="#235C4B" />
                        <path d="M44,40 L58,40 L60,72 L48,74 L43,55 Z" fill="#235C4B" />
                        <path d="M59,17 L88,20 L90,48 L64,48 L59,34 Z" fill="#235C4B" />
                        <path d="M82,66 L94,66 L95,82 L83,82 Z" fill="#235C4B" />
                      </svg>

                      {workspaceData.worldLocations
                        .filter((loc) =>
                          worldMapFilter === "all" ? true : loc.status === worldMapFilter
                        )
                        .map((loc) => {
                          const isSelected = selectedWorldPinId === loc.id;
                          return (
                            <button
                              key={loc.id}
                              type="button"
                              onClick={() => setSelectedWorldPinId(loc.id)}
                              style={{
                                left: `${loc.coords?.x || 50}%`,
                                top: `${loc.coords?.y || 40}%`
                              }}
                              className={`absolute -translate-x-1/2 -translate-y-1/2 transition-transform ${isSelected ? "scale-125 z-20" : "hover:scale-110 z-10"
                                }`}
                            >
                              <div
                                className={`px-2 py-0.5 font-mono text-[10px] font-semibold border whitespace-nowrap ${isSelected
                                    ? "bg-white text-[#1B4D3E] border-white shadow-md"
                                    : loc.status === "visited"
                                      ? "bg-[#1B4D3E] text-white border-emerald-300/70"
                                      : "bg-[#D94E34] text-white border-white/80"
                                  }`}
                              >
                                {loc.country}
                              </div>
                            </button>
                          );
                        })}
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center gap-4 text-[11px] font-mono text-emerald-100">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 bg-[#1B4D3E] border border-emerald-300 inline-block" />
                      VISITED
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 bg-[#D94E34] inline-block" />
                      PLANNED / BUCKET LIST
                    </span>
                  </div>
                </div>

                <div className="bg-white border border-[#E5E5E5] rounded-xl p-6 flex flex-col justify-between">
                  {(() => {
                    const activeLoc =
                      workspaceData.worldLocations.find(
                        (w) => w.id === selectedWorldPinId
                      ) || workspaceData.worldLocations[0];

                    if (!activeLoc) {
                      return (
                        <p className="text-xs text-[#737373]">
                          Log a destination to inspect details.
                        </p>
                      );
                    }

                    return (
                      <>
                        <div className="space-y-3">
                          {activeLoc.coverImage && (
                            <img
                              src={activeLoc.coverImage}
                              alt={activeLoc.country}
                              className="w-full h-40 object-cover rounded-lg border border-[#E5E5E5]"
                            />
                          )}
                          <div className="flex items-center justify-between">
                            <span
                              className={`text-[10px] uppercase tracking-widest font-semibold px-2 py-0.5 ${activeLoc.status === "visited"
                                  ? "bg-[#1B4D3E] text-white"
                                  : "bg-[#D94E34] text-white"
                                }`}
                            >
                              {activeLoc.status === "visited" ? "Visited" : "Planned"}
                            </span>
                            <span className="font-mono text-xs text-[#737373]">
                              {activeLoc.date}
                            </span>
                          </div>
                          <h3 className="text-xl font-semibold text-[#1B4D3E]">
                            {activeLoc.country}
                          </h3>
                          <p className="text-xs font-mono uppercase text-[#525252]">
                            {activeLoc.city}
                          </p>
                          <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
                            {activeLoc.memory}
                          </p>
                        </div>

                        <div className="pt-4 mt-4 border-t border-[#F4F4F5] flex items-center justify-between gap-2">
                          {canEdit && (
                            <button
                              type="button"
                              onClick={() => setEditingPostcard(activeLoc)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#E5E5E5] hover:border-[#1B4D3E] text-xs font-semibold text-[#1B4D3E] transition-colors"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Edit Postcard & Photo</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDeleteTarget({
                                type: "postcard",
                                id: activeLoc.id,
                                label: `${activeLoc.city}, ${activeLoc.country}`
                              })
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#E5E5E5] hover:border-[#D94E34] text-xs font-semibold text-[#D94E34] transition-colors"
                            title="Delete postcard"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
            )}
          </div>
        )}

        {/* =================================================================== */}
        {/* VIEW 5: SHARED WISH LIST & BUCKET LIST BOARD                        */}
        {/* =================================================================== */}
        {activeTab === "wishlist" && (
          <div className="space-y-6">
            <div className="bg-white border border-[#E5E5E5] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#737373]">
                  Curated References & Inspiration
                </span>
                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1B4D3E] mt-0.5">
                  Shared Wish List Board
                </h1>
                <p className="text-xs text-[#737373] mt-1">
                  Save Instagram discoveries, restaurants, museums & bucket-list stays together
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setQuickSavePrefill(null);
                  setShowAddWishModal(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-medium transition-colors self-start sm:self-auto"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Wish Item</span>
              </button>
            </div>

            <form
              onSubmit={handleQuickSaveUrlSubmit}
              className="bg-white border border-[#E5E5E5] rounded-xl p-4 flex flex-col sm:flex-row gap-3"
            >
              <input
                type="text"
                value={quickSaveUrl}
                onChange={(e) => setQuickSaveUrl(e.target.value)}
                placeholder="Paste https://www.instagram.com/p/... or reference URL"
                className="flex-1 bg-[#FAFAFA] border border-[#E5E5E5] focus:border-[#1B4D3E] focus:bg-white focus:outline-none rounded-md px-3.5 py-2 text-sm"
              />

              <button
                type="submit"
                className="px-4 py-2 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-medium flex items-center justify-center gap-1.5 shrink-0 transition-colors"
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>Catalog Link</span>
              </button>
            </form>

            <div className="bg-white border border-[#E5E5E5] rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#737373] shrink-0 mr-1">
                  COUNTRY:
                </span>
                {["All", ...wishlistCountries].map((country) => {
                  const active = wishlistCountryFilter === country;
                  return (
                    <button
                      key={country}
                      onClick={() => setWishlistCountryFilter(country)}
                      className={`px-3 py-1 rounded text-xs font-medium whitespace-nowrap transition-all border ${active
                          ? "bg-[#1B4D3E] text-white border-[#1B4D3E]"
                          : "bg-white text-[#525252] border-[#E5E5E5] hover:border-[#1B4D3E]"
                        }`}
                    >
                      {country}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setShowAddWishCountryModal(true)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-medium text-[#1B4D3E] bg-[#F4F4F5] hover:bg-[#E5E5E5] whitespace-nowrap transition-colors"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Country</span>
                </button>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pt-2.5 border-t border-[#F4F4F5]">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#737373] shrink-0 mr-1">
                  DISCIPLINE:
                </span>
                {["All", ...wishlistCategories].map((cat) => {
                  const active = wishlistCategoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setWishlistCategoryFilter(cat)}
                      className={`px-3 py-1 rounded text-xs font-medium whitespace-nowrap transition-all border ${active
                          ? "bg-[#D94E34] text-white border-[#D94E34]"
                          : "bg-white text-[#525252] border-[#E5E5E5] hover:border-[#1B4D3E]"
                        }`}
                    >
                      {cat}
                    </button>
                  );
                })}
                <button
                  onClick={() => setShowManageWishCatsModal(true)}
                  className="px-2.5 py-1 rounded text-[11px] font-medium text-[#737373] hover:text-[#1B4D3E] whitespace-nowrap transition-colors"
                >
                  + Edit Tags
                </button>
              </div>
            </div>

            {filteredWishes.length === 0 ? (
              <div className="bg-white border border-dashed border-[#D4D4D4] rounded-xl p-12 text-center space-y-2">
                <p className="text-base font-medium text-[#1B4D3E]">
                  No catalog entries match this filter
                </p>
                <p className="text-xs text-[#737373]">
                  Reset the country or discipline filter to view all archived inspirations.
                </p>
                <button
                  onClick={() => {
                    setWishlistCountryFilter("All");
                    setWishlistCategoryFilter("All");
                  }}
                  className="mt-3 px-4 py-1.5 rounded bg-[#1B4D3E] text-white text-xs uppercase tracking-wider font-medium"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredWishes.map((wish, idx) => {
                  const wishCountry = extractWishCountry(wish);
                  const isInstagram = /instagram\.com/i.test(wish.link || "");
                  return (
                    <div
                      key={wish.id}
                      className="bg-white border border-[#E5E5E5] hover:border-[#1B4D3E] rounded-xl overflow-hidden transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative h-48 bg-[#F4F4F5] border-b border-[#E5E5E5]">
                          <img
                            src={wish.image}
                            alt={wish.title}
                            className="w-full h-full object-cover grayscale-[10%]"
                            onError={(e) => {
                              e.target.src =
                                "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80";
                            }}
                          />
                          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                            <span className="px-2 py-0.5 bg-white text-[10px] uppercase tracking-wider font-semibold text-[#1B4D3E] border border-[#E5E5E5]">
                              {wish.category}
                            </span>
                            <span className="px-2 py-0.5 bg-[#1B4D3E] text-white text-[10px] uppercase tracking-wider font-medium">
                              {wishCountry}
                            </span>
                          </div>
                          <span className="absolute top-3 right-3 px-2 py-0.5 bg-white/95 text-[#1B4D3E] font-mono text-[10px] uppercase border border-[#E5E5E5]">
                            {wish.addedBy}
                          </span>
                          {canEdit && (
                            <button
                              type="button"
                              onClick={() => setEditingWish(wish)}
                              className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/95 hover:bg-[#1B4D3E] text-[#1B4D3E] hover:text-white border border-[#E5E5E5] text-[10px] font-mono uppercase font-semibold shadow-xs transition-colors"
                              title="Edit photo & wish details"
                            >
                              <Edit3 className="w-3 h-3" />
                              <span>Edit Photo</span>
                            </button>
                          )}
                        </div>

                        <div className="p-5 space-y-2">
                          <div className="flex items-center justify-between text-[11px] font-mono text-[#737373]">
                            <span>NO. 0{idx + 1}</span>
                            <span className="truncate max-w-[180px]">{wish.location}</span>
                          </div>
                          <h3 className="text-lg font-semibold tracking-tight text-[#1B4D3E]">
                            {wish.title}
                          </h3>
                          {wish.notes && (
                            <p className="text-xs text-[#525252] leading-relaxed line-clamp-3">
                              {wish.notes}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="p-5 pt-0 space-y-2.5">
                        {wish.link && (
                          <a
                            href={wish.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-1.5 px-3 rounded border border-[#E5E5E5] hover:border-[#1B4D3E] text-xs font-medium text-[#1B4D3E] flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <LinkIcon className="w-3.5 h-3.5 text-[#D94E34]" />
                            <span>{isInstagram ? "Open Instagram Post" : "Open Reference Link"}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => promoteWishToItinerary(wish)}
                            className="flex-1 py-2 px-3 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-medium flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add to Trip</span>
                          </button>
                          {canEdit && (
                            <button
                              type="button"
                              onClick={() => setEditingWish(wish)}
                              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-md border border-[#E5E5E5] hover:border-[#1B4D3E] text-xs font-medium text-[#1B4D3E] transition-colors"
                              title="Edit wish item & photo"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDeleteTarget({
                                type: "wishlist",
                                id: wish.id,
                                label: wish.title
                              })
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-md border border-[#E5E5E5] hover:border-[#D94E34] text-xs font-medium text-[#D94E34] transition-colors"
                            title="Delete wish item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      {/* MOBILE BOTTOM NAVIGATION */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E5E5E5] px-2 py-1.5 flex items-center justify-around">
        {[
          { id: "dashboard", label: "Overview", icon: MapPin },
          { id: "itinerary", label: "Schedule", icon: Navigation },
          { id: "packing", label: "Checklist", icon: Luggage },
          { id: "worldmap", label: "Atlas", icon: Globe },
          { id: "wishlist", label: "Wishes", icon: Bookmark }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setDetailSubView(null);
              }}
              className={`flex flex-col items-center justify-center py-1.5 px-3 text-[10px] uppercase tracking-wider font-medium transition-colors ${isActive ? "text-[#1B4D3E] font-semibold" : "text-[#737373]"
                }`}
            >
              <Icon
                className={`w-4 h-4 mb-0.5 ${isActive ? "text-[#D94E34] stroke-[2]" : "stroke-[1.5]"
                  }`}
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* ===================================================================== */}
      {/* MODALS                                                                */}
      {/* ===================================================================== */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#E5E5E5] rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#1B4D3E] text-white flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#1B4D3E]">
                    Co-Curator Sync
                  </h3>
                  <p className="text-xs text-[#737373]">
                    Share this private room code with your partner
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowShareModal(false)}
                className="p-1.5 rounded-full hover:bg-[#F4F4F5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#737373] block">
                ACTIVE WORKSPACE ROOM CODE
              </span>
              <div className="flex items-center justify-between gap-2">
                <code className="font-mono text-base font-bold text-[#1B4D3E]">
                  {roomCode}
                </code>
                <button
                  type="button"
                  onClick={handleCopyInviteLink}
                  className="px-3 py-1.5 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!joinCodeInput.trim()) return;
                setRoomCode(joinCodeInput.trim().toUpperCase());
                setJoinCodeInput("");
                setShowShareModal(false);
                triggerToast("Connected to shared workspace room!");
              }}
              className="space-y-2.5 pt-2 border-t border-[#F4F4F5]"
            >
              <label className="block text-xs font-semibold text-[#1B4D3E]">
                Switch or Join Partner's Room Code
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={joinCodeInput}
                  onChange={(e) => setJoinCodeInput(e.target.value)}
                  placeholder="Enter shared code (e.g., OUR-TRIPS-2026)"
                  className="flex-1 bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm font-mono uppercase"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-medium transition-colors"
                >
                  Join
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showNewTripModal && (
        <NewTripModal
          onClose={() => setShowNewTripModal(false)}
          onCreate={(newTrip) => {
            persistWorkspace({
              ...workspaceData,
              activeTripId: newTrip.id,
              trips: [newTrip, ...workspaceData.trips]
            });
            setShowNewTripModal(false);
            triggerToast(`Created "${newTrip.title}"!`);
          }}
        />
      )}

      {showExportPdfModal && (
        <ExportPdfModal
          trips={workspaceData.trips}
          defaultSelectedId={activeTrip?.id}
          onClose={() => setShowExportPdfModal(false)}
          triggerToast={triggerToast}
        />
      )}

      {showAddStopModal && (
        <AddDayModal
          onClose={() => setShowAddStopModal(false)}
          nextDayNumber={normalizedItinerary.length + 1}
          onAdd={(newDay) => {
            updateActiveTrip((trip) => ({
              ...trip,
              itinerary: [...normalizedItinerary, newDay]
            }));
            setSelectedDayFilter(newDay.id);
            setShowAddStopModal(false);
            triggerToast(`Added ${newDay.dayLabel} to itinerary!`);
          }}
        />
      )}

      {addBlockTargetDayId && (
        <AddTimeBlockModal
          onClose={() => setAddBlockTargetDayId(null)}
          dayTitle={
            normalizedItinerary.find((d) => d.id === addBlockTargetDayId)?.dayLabel ||
            "Selected Day"
          }
          onAdd={(newBlock) => {
            updateActiveTrip((trip) => ({
              ...trip,
              itinerary: normalizedItinerary.map((d) =>
                d.id === addBlockTargetDayId
                  ? { ...d, blocks: [...d.blocks, newBlock] }
                  : d
              )
            }));
            setAddBlockTargetDayId(null);
            triggerToast("New time block added to day schedule!");
          }}
        />
      )}

      {showAddWishModal && (
        <AddWishModal
          categories={wishlistCategories}
          prefill={quickSavePrefill}
          onClose={() => {
            setShowAddWishModal(false);
            setQuickSavePrefill(null);
          }}
          onAdd={(newWish, updatedCategories) => {
            persistWorkspace({
              ...workspaceData,
              wishlistCategories: updatedCategories || wishlistCategories,
              wishlist: [newWish, ...workspaceData.wishlist]
            });
            setShowAddWishModal(false);
            setQuickSavePrefill(null);
            triggerToast("Pinned to your shared Wish List!");
          }}
        />
      )}

      {showManageWishCatsModal && (
        <ManageWishCategoriesModal
          categories={wishlistCategories}
          onClose={() => setShowManageWishCatsModal(false)}
          onSave={(nextCategories, renameMap) => {
            const updatedWishes = workspaceData.wishlist.map((w) =>
              renameMap[w.category] ? { ...w, category: renameMap[w.category] } : w
            );
            persistWorkspace({
              ...workspaceData,
              wishlistCategories: nextCategories,
              wishlist: updatedWishes
            });
            if (renameMap[wishlistCategoryFilter]) {
              setWishlistCategoryFilter(renameMap[wishlistCategoryFilter]);
            }
            setShowManageWishCatsModal(false);
            triggerToast("Updated wish list categories!");
          }}
        />
      )}

      {showAddWishCountryModal && (
        <AddWishCountryModal
          existingCountries={wishlistCountries}
          onClose={() => setShowAddWishCountryModal(false)}
          onAddCountry={(countryName) => {
            const nextCountries = Array.from(
              new Set([...wishlistCountries, countryName])
            ).sort();
            persistWorkspace({
              ...workspaceData,
              wishlistCountries: nextCountries
            });
            setWishlistCountryFilter(countryName);
            setShowAddWishCountryModal(false);
            triggerToast(`Added "${countryName}" to Wish List countries!`);
          }}
        />
      )}

      {showAddWorldModal && (
        <AddWorldLocationModal
          onClose={() => setShowAddWorldModal(false)}
          onAdd={(newLoc) => {
            persistWorkspace({
              ...workspaceData,
              worldLocations: [newLoc, ...workspaceData.worldLocations]
            });
            setSelectedWorldPinId(newLoc.id);
            setShowAddWorldModal(false);
            triggerToast(`Added ${newLoc.country} to your World Map!`);
          }}
        />
      )}

      {editingTrip && (
        <EditTripModal
          trip={editingTrip}
          onClose={() => setEditingTrip(null)}
          onSave={(updatedTrip) => {
            const updatedTrips = workspaceData.trips.map((t) =>
              t.id === updatedTrip.id ? updatedTrip : t
            );
            persistWorkspace({ ...workspaceData, trips: updatedTrips });
            setEditingTrip(null);
            triggerToast("Trip details updated!");
          }}
        />
      )}

      {editingItineraryDay && (
        <EditItineraryDayModal
          day={editingItineraryDay}
          onClose={() => setEditingItineraryDay(null)}
          onSave={(updatedDay) => {
            updateActiveTrip((trip) => ({
              ...trip,
              itinerary: normalizedItinerary.map((d) =>
                d.id === updatedDay.id ? updatedDay : d
              )
            }));
            setEditingItineraryDay(null);
            triggerToast("Itinerary day updated!");
          }}
        />
      )}

      {editingTimeBlock && (
        <EditTimeBlockModal
          block={editingTimeBlock.block}
          onClose={() => setEditingTimeBlock(null)}
          onSave={(updatedBlock) => {
            updateActiveTrip((trip) => ({
              ...trip,
              itinerary: normalizedItinerary.map((d) =>
                d.id === editingTimeBlock.dayId
                  ? {
                    ...d,
                    blocks: d.blocks.map((b) =>
                      b.id === updatedBlock.id ? updatedBlock : b
                    )
                  }
                  : d
              )
            }));
            setEditingTimeBlock(null);
            triggerToast("Time block & photo updated!");
          }}
        />
      )}

      {editingWish && (
        <EditWishModal
          wish={editingWish}
          categories={wishlistCategories}
          onClose={() => setEditingWish(null)}
          onSave={(updatedWish, updatedCategories) => {
            persistWorkspace({
              ...workspaceData,
              wishlistCategories: updatedCategories || wishlistCategories,
              wishlist: workspaceData.wishlist.map((w) =>
                w.id === updatedWish.id ? updatedWish : w
              )
            });
            setEditingWish(null);
            triggerToast("Wish item & photo updated!");
          }}
        />
      )}

      {editingPostcard && (
        <EditPostcardModal
          location={editingPostcard}
          onClose={() => setEditingPostcard(null)}
          onSave={(updatedLoc) => {
            persistWorkspace({
              ...workspaceData,
              worldLocations: workspaceData.worldLocations.map((loc) =>
                loc.id === updatedLoc.id ? updatedLoc : loc
              )
            });
            setEditingPostcard(null);
            triggerToast("Postcard & photo updated!");
          }}
        />
      )}

      {confirmDeleteTarget && (
        <ConfirmDeleteModal
          target={confirmDeleteTarget}
          onCancel={() => setConfirmDeleteTarget(null)}
          onConfirm={executeConfirmedDelete}
        />
      )}
    </div>
  );
}

// =============================================================================
// SUB-COMPONENT: BOOKING DETAIL SUB-VIEWS (FLIGHTS, HOTELS, INSURANCE, BRIEF)
// =============================================================================
function BookingDetailSubView({
  type,
  trip,
  onBack,
  onUpdateTrip,
  onOpenFullItinerary,
  triggerToast,
  canEdit
}) {

  const [newHotelName, setNewHotelName] = useState("");
  const [newHotelCity, setNewHotelCity] = useState("");
  const [newHotelDates, setNewHotelDates] = useState("");
  const [newHotelConf, setNewHotelConf] = useState("");
  const [newHotelUrl, setNewHotelUrl] = useState("");
  const [newHotelAddress, setNewHotelAddress] = useState("");
  const [newHotelNotes, setNewHotelNotes] = useState("");
  const [showAddHotel, setShowAddHotel] = useState(false);

  const [editingFlights, setEditingFlights] = useState(false);
  const [flightForm, setFlightForm] = useState(trip.flights || {});

  const [editingInsurance, setEditingInsurance] = useState(false);
  const [insForm, setInsForm] = useState(trip.insurance || {});

  useEffect(() => {
    setFlightForm(trip.flights || {});
    setInsForm(trip.insurance || {});
  }, [trip]);

  const handleSaveFlights = (e) => {
    e.preventDefault();
    onUpdateTrip((t) => ({ ...t, flights: flightForm }));
    setEditingFlights(false);
    triggerToast("Flight details updated!");
  };

  const handleAddHotel = (e) => {
    e.preventDefault();
    if (!newHotelName.trim()) return;
    const hotel = {
      id: `hotel-${Date.now()}`,
      name: newHotelName.trim(),
      city: newHotelCity.trim() || "City",
      dates: newHotelDates.trim() || "Dates TBD",
      address: newHotelAddress.trim(),
      confirmation: newHotelConf.trim() || "PENDING",
      bookingUrl: newHotelUrl.trim(),
      notes: newHotelNotes.trim()
    };
    onUpdateTrip((t) => ({ ...t, hotels: [...(t.hotels || []), hotel] }));
    setNewHotelName("");
    setNewHotelCity("");
    setNewHotelDates("");
    setNewHotelConf("");
    setNewHotelUrl("");
    setNewHotelAddress("");
    setNewHotelNotes("");
    setShowAddHotel(false);
    triggerToast("Accommodation added!");
  };

  const handleDeleteHotel = (hotelId) => {
    onUpdateTrip((t) => ({
      ...t,
      hotels: (t.hotels || []).filter((h) => h.id !== hotelId)
    }));
    triggerToast("Hotel removed");
  };

  const handleSaveInsurance = (e) => {
    e.preventDefault();
    onUpdateTrip((t) => ({ ...t, insurance: insForm }));
    setEditingInsurance(false);
    triggerToast("Travel insurance updated!");
  };

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#1B4D3E] hover:text-[#D94E34] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Exhibition Overview</span>
      </button>

      {type === "flights" && (
        <div className="bg-white border border-[#E5E5E5] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5E5E5]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#1B4D3E] text-white flex items-center justify-center">
                <Plane className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-[#1B4D3E]">
                  Flight Dossier
                </h1>
                <p className="text-xs text-[#737373]">
                  Carrier references, seat assignments & airline portals
                </p>
              </div>
            </div>
            {canEdit && (
              <button
                type="button"
                onClick={() => setEditingFlights((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#E5E5E5] hover:border-[#1B4D3E] text-xs uppercase tracking-wider font-medium text-[#1B4D3E]"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{editingFlights ? "Cancel Edit" : "Edit Flights"}</span>
              </button>
            )}
          </div>

          {editingFlights ? (
            <form onSubmit={handleSaveFlights} className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                  Summary Headline
                </label>
                <input
                  type="text"
                  value={flightForm.summary || ""}
                  onChange={(e) =>
                    setFlightForm({ ...flightForm, summary: e.target.value })
                  }
                  className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2.5">
                  <h4 className="text-xs font-mono uppercase font-semibold text-[#1B4D3E]">
                    Outbound Segment
                  </h4>
                  <input
                    type="text"
                    placeholder="Airline & Flight No."
                    value={flightForm.outbound?.flightNo || ""}
                    onChange={(e) =>
                      setFlightForm({
                        ...flightForm,
                        outbound: {
                          ...flightForm.outbound,
                          flightNo: e.target.value
                        }
                      })
                    }
                    className="w-full bg-white border border-[#E5E5E5] rounded px-3 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Route (e.g., HKG → MXP)"
                    value={flightForm.outbound?.route || ""}
                    onChange={(e) =>
                      setFlightForm({
                        ...flightForm,
                        outbound: {
                          ...flightForm.outbound,
                          route: e.target.value
                        }
                      })
                    }
                    className="w-full bg-white border border-[#E5E5E5] rounded px-3 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Date & Time"
                    value={flightForm.outbound?.date || ""}
                    onChange={(e) =>
                      setFlightForm({
                        ...flightForm,
                        outbound: {
                          ...flightForm.outbound,
                          date: e.target.value
                        }
                      })
                    }
                    className="w-full bg-white border border-[#E5E5E5] rounded px-3 py-1.5 text-xs"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="PNR / Ref"
                      value={flightForm.outbound?.bookingRef || ""}
                      onChange={(e) =>
                        setFlightForm({
                          ...flightForm,
                          outbound: {
                            ...flightForm.outbound,
                            bookingRef: e.target.value
                          }
                        })
                      }
                      className="w-full bg-white border border-[#E5E5E5] rounded px-3 py-1.5 text-xs font-mono"
                    />
                    <input
                      type="text"
                      placeholder="Seats"
                      value={flightForm.outbound?.seats || ""}
                      onChange={(e) =>
                        setFlightForm({
                          ...flightForm,
                          outbound: {
                            ...flightForm.outbound,
                            seats: e.target.value
                          }
                        })
                      }
                      className="w-full bg-white border border-[#E5E5E5] rounded px-3 py-1.5 text-xs"
                    />
                  </div>
                  <input
                    type="url"
                    placeholder="Airline Manage Booking URL"
                    value={flightForm.outbound?.portalUrl || ""}
                    onChange={(e) =>
                      setFlightForm({
                        ...flightForm,
                        outbound: {
                          ...flightForm.outbound,
                          portalUrl: e.target.value
                        }
                      })
                    }
                    className="w-full bg-white border border-[#E5E5E5] rounded px-3 py-1.5 text-xs"
                  />
                </div>

                <div className="p-4 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2.5">
                  <h4 className="text-xs font-mono uppercase font-semibold text-[#1B4D3E]">
                    Inbound Segment
                  </h4>
                  <input
                    type="text"
                    placeholder="Airline & Flight No."
                    value={flightForm.inbound?.flightNo || ""}
                    onChange={(e) =>
                      setFlightForm({
                        ...flightForm,
                        inbound: {
                          ...flightForm.inbound,
                          flightNo: e.target.value
                        }
                      })
                    }
                    className="w-full bg-white border border-[#E5E5E5] rounded px-3 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Route (e.g., MXP → HKG)"
                    value={flightForm.inbound?.route || ""}
                    onChange={(e) =>
                      setFlightForm({
                        ...flightForm,
                        inbound: {
                          ...flightForm.inbound,
                          route: e.target.value
                        }
                      })
                    }
                    className="w-full bg-white border border-[#E5E5E5] rounded px-3 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Date & Time"
                    value={flightForm.inbound?.date || ""}
                    onChange={(e) =>
                      setFlightForm({
                        ...flightForm,
                        inbound: {
                          ...flightForm.inbound,
                          date: e.target.value
                        }
                      })
                    }
                    className="w-full bg-white border border-[#E5E5E5] rounded px-3 py-1.5 text-xs"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="PNR / Ref"
                      value={flightForm.inbound?.bookingRef || ""}
                      onChange={(e) =>
                        setFlightForm({
                          ...flightForm,
                          inbound: {
                            ...flightForm.inbound,
                            bookingRef: e.target.value
                          }
                        })
                      }
                      className="w-full bg-white border border-[#E5E5E5] rounded px-3 py-1.5 text-xs font-mono"
                    />
                    <input
                      type="text"
                      placeholder="Seats"
                      value={flightForm.inbound?.seats || ""}
                      onChange={(e) =>
                        setFlightForm({
                          ...flightForm,
                          inbound: {
                            ...flightForm.inbound,
                            seats: e.target.value
                          }
                        })
                      }
                      className="w-full bg-white border border-[#E5E5E5] rounded px-3 py-1.5 text-xs"
                    />
                  </div>
                  <input
                    type="url"
                    placeholder="Airline Manage Booking URL"
                    value={flightForm.inbound?.portalUrl || ""}
                    onChange={(e) =>
                      setFlightForm({
                        ...flightForm,
                        inbound: {
                          ...flightForm.inbound,
                          portalUrl: e.target.value
                        }
                      })
                    }
                    className="w-full bg-white border border-[#E5E5E5] rounded px-3 py-1.5 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                  Baggage & Check-in Notes
                </label>
                <textarea
                  rows={2}
                  value={flightForm.notes || ""}
                  onChange={(e) =>
                    setFlightForm({ ...flightForm, notes: e.target.value })
                  }
                  className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-semibold transition-colors"
              >
                Save Flight Details
              </button>
            </form>
          ) : (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  { label: "Outbound Flight", data: trip.flights?.outbound },
                  { label: "Return Flight", data: trip.flights?.inbound }
                ].map((seg, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E34] font-semibold">
                        {seg.label}
                      </span>
                      <span className="font-mono text-xs font-bold px-2 py-0.5 bg-white border border-[#E5E5E5] text-[#1B4D3E]">
                        PNR: {seg.data?.bookingRef || "TBD"}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#1B4D3E]">
                      {seg.data?.route || "Route TBD"}
                    </h3>
                    <p className="text-xs text-[#525252]">
                      {seg.data?.airline} • {seg.data?.flightNo} • Seats:{" "}
                      <strong>{seg.data?.seats || "TBD"}</strong>
                    </p>
                    <p className="text-xs font-mono text-[#737373]">
                      {seg.data?.date}
                    </p>
                    {seg.data?.portalUrl && (
                      <a
                        href={seg.data.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4D3E] hover:text-[#D94E34] pt-1"
                      >
                        <span>Manage Booking Portal</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
              {trip.flights?.notes && (
                <p className="text-xs text-[#525252] bg-[#FAFAFA] p-4 rounded-xl border border-[#E5E5E5]">
                  {trip.flights.notes}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {type === "hotels" && (
        <div className="bg-white border border-[#E5E5E5] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5E5E5]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#1B4D3E] text-white flex items-center justify-center">
                <Hotel className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-[#1B4D3E]">
                  Accommodation Index
                </h1>
                <p className="text-xs text-[#737373]">
                  Confirmed stays, addresses & reservation links
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowAddHotel((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-medium transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Stay</span>
            </button>
          </div>

          {showAddHotel && (
            <form
              onSubmit={handleAddHotel}
              className="p-5 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  required
                  type="text"
                  placeholder="Hotel / Property Name"
                  value={newHotelName}
                  onChange={(e) => setNewHotelName(e.target.value)}
                  className="bg-white border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
                />
                <input
                  required
                  type="text"
                  placeholder="City"
                  value={newHotelCity}
                  onChange={(e) => setNewHotelCity(e.target.value)}
                  className="bg-white border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Check-in / Check-out Dates"
                  value={newHotelDates}
                  onChange={(e) => setNewHotelDates(e.target.value)}
                  className="bg-white border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Confirmation Code"
                  value={newHotelConf}
                  onChange={(e) => setNewHotelConf(e.target.value)}
                  className="bg-white border border-[#E5E5E5] rounded-md px-3 py-2 text-sm font-mono"
                />
              </div>
              <input
                type="text"
                placeholder="Street Address"
                value={newHotelAddress}
                onChange={(e) => setNewHotelAddress(e.target.value)}
                className="w-full bg-white border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              />
              <input
                type="url"
                placeholder="Booking Portal URL (https://...)"
                value={newHotelUrl}
                onChange={(e) => setNewHotelUrl(e.target.value)}
                className="w-full bg-white border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Check-in notes or room requests"
                value={newHotelNotes}
                onChange={(e) => setNewHotelNotes(e.target.value)}
                className="w-full bg-white border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-semibold transition-colors"
              >
                Save Accommodation
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(trip.hotels || []).map((hotel) => (
              <div
                key={hotel.id}
                className="p-5 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 bg-[#1B4D3E] text-white font-mono text-[10px] uppercase font-semibold">
                      {hotel.city}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[#1B4D3E]">
                        {hotel.confirmation}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteHotel(hotel.id)}
                        className="text-neutral-400 hover:text-[#D94E34] transition-colors"
                        title="Delete hotel"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-[#1B4D3E] mt-2">
                    {hotel.name}
                  </h3>
                  <p className="text-xs font-mono text-[#737373] mt-0.5">
                    {hotel.dates}
                  </p>
                  {hotel.address && (
                    <p className="text-xs text-[#525252] mt-2">{hotel.address}</p>
                  )}
                  {hotel.notes && (
                    <p className="text-xs text-[#737373] mt-1.5 italic">
                      {hotel.notes}
                    </p>
                  )}
                </div>

                {hotel.bookingUrl && (
                  <a
                    href={hotel.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4D3E] hover:text-[#D94E34] pt-2 border-t border-[#E5E5E5]"
                  >
                    <span>Open Reservation</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {type === "insurance" && (
        <div className="bg-white border border-[#E5E5E5] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5E5E5]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#1B4D3E] text-white flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-[#1B4D3E]">
                  Travel Insurance Policy
                </h1>
                <p className="text-xs text-[#737373]">
                  Emergency assistance numbers & policy coverage summary
                </p>
              </div>
            </div>
            {canEdit && (
              <button
                type="button"
                onClick={() => setEditingInsurance((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#E5E5E5] hover:border-[#1B4D3E] text-xs uppercase tracking-wider font-medium text-[#1B4D3E]"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{editingInsurance ? "Cancel Edit" : "Edit Policy"}</span>
              </button>
            )}
          </div>

          {editingInsurance ? (
            <form onSubmit={handleSaveInsurance} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Insurance Provider"
                  value={insForm.provider || ""}
                  onChange={(e) =>
                    setInsForm({ ...insForm, provider: e.target.value })
                  }
                  className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Policy Number"
                  value={insForm.policyNumber || ""}
                  onChange={(e) =>
                    setInsForm({ ...insForm, policyNumber: e.target.value })
                  }
                  className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm font-mono"
                />
                <input
                  type="text"
                  placeholder="Coverage Dates"
                  value={insForm.coverageDates || ""}
                  onChange={(e) =>
                    setInsForm({ ...insForm, coverageDates: e.target.value })
                  }
                  className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="24/7 Emergency Phone"
                  value={insForm.emergencyPhone || ""}
                  onChange={(e) =>
                    setInsForm({ ...insForm, emergencyPhone: e.target.value })
                  }
                  className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm font-mono"
                />
              </div>
              <input
                type="url"
                placeholder="Claims / Policy Portal URL"
                value={insForm.portalUrl || ""}
                onChange={(e) =>
                  setInsForm({ ...insForm, portalUrl: e.target.value })
                }
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
              />
              <textarea
                rows={2}
                placeholder="Coverage notes"
                value={insForm.notes || ""}
                onChange={(e) =>
                  setInsForm({ ...insForm, notes: e.target.value })
                }
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-semibold transition-colors"
              >
                Save Policy Details
              </button>
            </form>
          ) : (
            <div className="p-5 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-[#1B4D3E]">
                  {trip.insurance?.provider || "Not configured"}
                </h3>
                <span className="font-mono text-xs font-bold px-2.5 py-1 bg-white border border-[#E5E5E5] text-[#1B4D3E]">
                  POLICY: {trip.insurance?.policyNumber || "TBD"}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-2">
                <div>
                  <span className="text-[#737373] block uppercase font-mono text-[10px]">
                    Coverage Period
                  </span>
                  <span className="font-medium text-[#1B4D3E]">
                    {trip.insurance?.coverageDates || "—"}
                  </span>
                </div>
                <div>
                  <span className="text-[#737373] block uppercase font-mono text-[10px]">
                    24/7 Emergency Line
                  </span>
                  <span className="font-mono font-semibold text-[#D94E34]">
                    {trip.insurance?.emergencyPhone || "—"}
                  </span>
                </div>
                <div>
                  <span className="text-[#737373] block uppercase font-mono text-[10px]">
                    Medical Limit
                  </span>
                  <span className="font-medium text-[#1B4D3E]">
                    {trip.insurance?.medicalLimit || "—"}
                  </span>
                </div>
              </div>
              {trip.insurance?.notes && (
                <p className="text-xs text-[#525252] pt-2 border-t border-[#E5E5E5]">
                  {trip.insurance.notes}
                </p>
              )}
              {trip.insurance?.portalUrl && (
                <a
                  href={trip.insurance.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4D3E] hover:text-[#D94E34] pt-1"
                >
                  <span>Open Policy & Claims Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          )}
        </div>
      )}

      {type === "itinerary-detail" && (
        <div className="bg-white border border-[#E5E5E5] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5E5E5]">
            <div>
              <h1 className="text-2xl font-semibold text-[#1B4D3E]">
                Brief Itinerary Overview
              </h1>
              <p className="text-xs text-[#737373]">
                Day-by-day summary with timed museum slots and direct ticket links
              </p>
            </div>

            <button
              onClick={onOpenFullItinerary}
              className="px-4 py-2 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-medium flex items-center gap-1.5 transition-colors"
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>Open Full Time-Blocked Schedule</span>
            </button>
          </div>

          <div className="space-y-5">
            {trip.itinerary?.map((day, i) => {
              const blocks = day.blocks || [
                {
                  id: `${day.id}-fallback`,
                  startTime: "09:30",
                  endTime: "12:30",
                  title: day.title,
                  notes: day.notes,
                  externalLink: day.externalLink
                }
              ];

              return (
                <div
                  key={day.id || i}
                  className="p-5 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 bg-[#1B4D3E] text-white font-mono text-[10px] font-semibold uppercase">
                        {day.dayLabel}
                      </span>
                      <span className="text-xs font-mono uppercase text-[#525252]">
                        {day.city}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#737373]">
                      {blocks.length} timed slots
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-[#1B4D3E]">{day.title}</h3>

                  <div className="divide-y divide-[#E5E5E5] border-t border-[#E5E5E5] pt-2">
                    {blocks.map((b) => (
                      <div
                        key={b.id}
                        className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono font-semibold text-[#D94E34]">
                            {b.startTime}–{b.endTime}
                          </span>
                          <span className="font-medium text-[#1B4D3E]">{b.title}</span>
                        </div>
                        {b.externalLink && (
                          <a
                            href={b.externalLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#1B4D3E] hover:text-[#D94E34] font-medium"
                          >
                            <span>Link</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// SUB-COMPONENT: EXPORT TRIP PLAN PDF MODAL
// =============================================================================
function ExportPdfModal({ trips, defaultSelectedId, onClose, triggerToast }) {
  const [selectedTripIds, setSelectedTripIds] = useState(
    defaultSelectedId ? [defaultSelectedId] : trips[0] ? [trips[0].id] : []
  );
  const [includeMilestones, setIncludeMilestones] = useState(true);
  const [includePacking, setIncludePacking] = useState(true);

  const toggleTripSelection = (id) => {
    setSelectedTripIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleExportSelected = () => {
    const selectedTrips = trips.filter((t) => selectedTripIds.includes(t.id));
    if (selectedTrips.length === 0) return;

    selectedTrips.forEach((trip) => {
      const printWin = window.open("", "_blank", "width=900,height=750");
      if (!printWin) return;

      const itineraryHtml = (trip.itinerary || [])
        .map(
          (day) => `
          <div style="margin-bottom:18px;border:1px solid #ddd;padding:12px;border-radius:8px;">
            <div style="font-size:11px;text-transform:uppercase;color:#1B4D3E;font-weight:700;">
              ${day.dayLabel} — ${day.city}
            </div>
            <h3 style="margin:4px 0 8px;font-size:15px;color:#111;">${day.title}</h3>
            ${(day.blocks || [])
              .map(
                (b) => `
                <div style="padding:6px 0;border-top:1px solid #eee;font-size:12px;">
                  <strong>${b.startTime}–${b.endTime}</strong> • ${b.title}
                  ${b.notes ? `<div style="color:#555;margin-top:2px;">${b.notes}</div>` : ""}
                </div>`
              )
              .join("")}
          </div>`
        )
        .join("");

      const milestonesHtml = includeMilestones
        ? `<h2 style="font-size:14px;text-transform:uppercase;color:#1B4D3E;margin-top:20px;">Milestones</h2>
           <ul style="font-size:12px;padding-left:18px;">
             ${(trip.tasks || [])
          .map(
            (t) =>
              `<li>${t.completed ? "[x]" : "[ ]"} ${t.label}${t.dueDate ? ` (Due: ${t.dueDate})` : ""
              }</li>`
          )
          .join("")}
           </ul>`
        : "";

      const packingHtml = includePacking
        ? `<h2 style="font-size:14px;text-transform:uppercase;color:#1B4D3E;margin-top:20px;">Packing Checklist</h2>
           <ul style="font-size:12px;padding-left:18px;">
             ${(trip.packingChecklist || [])
          .map((p) => `<li>${p.packed ? "[x]" : "[ ]"} ${p.item} (${p.category})</li>`)
          .join("")}
           </ul>`
        : "";

      printWin.document.write(`
        <html>
          <head><title>${trip.title} — Trip Dossier</title></head>
          <body style="font-family:Helvetica,Arial,sans-serif;padding:28px;color:#1B4D3E;max-width:800px;margin:auto;">
            <div style="font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#737373;">VOYAGE // ARCHIVE DOSSIER</div>
            <h1 style="margin:4px 0;font-size:24px;">${trip.title}</h1>
            <p style="margin:0 0 16px;font-size:13px;color:#555;">${trip.dates} • ${trip.subtitle}</p>
            <h2 style="font-size:14px;text-transform:uppercase;color:#1B4D3E;margin-top:20px;">Itinerary</h2>
            ${itineraryHtml}
            ${milestonesHtml}
            ${packingHtml}
            <script>window.onload = function() { window.print(); };</script>
          </body>
        </html>
      `);
      printWin.document.close();
    });

    triggerToast(`Prepared ${selectedTrips.length} printable Trip PDF(s)!`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[#E5E5E5] rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-[#1B4D3E]">
              Export Trip Plans to PDF
            </h3>
            <p className="text-xs text-[#737373]">
              Select one or more exhibitions to generate formatted print dossiers
            </p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[#F4F4F5]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
          {trips.map((trip) => {
            const isChecked = selectedTripIds.includes(trip.id);
            return (
              <button
                key={trip.id}
                type="button"
                onClick={() => toggleTripSelection(trip.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${isChecked
                    ? "bg-[#F4F8F6] border-[#1B4D3E]"
                    : "bg-white border-[#E5E5E5] hover:border-[#1B4D3E]/50"
                  }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {isChecked ? (
                    <CheckCircle2 className="w-4 h-4 text-[#1B4D3E] shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-neutral-300 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#1B4D3E] truncate">
                      {trip.title}
                    </div>
                    <div className="text-xs text-[#737373] truncate">
                      {trip.dates} • {trip.subtitle}
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded bg-[#F4F4F5] text-[#1B4D3E] shrink-0">
                  1 PDF
                </span>
              </button>
            );
          })}
        </div>

        <div className="p-3.5 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] flex flex-wrap items-center gap-4 text-xs">
          <label className="flex items-center gap-2 cursor-pointer font-medium text-[#1B4D3E]">
            <input
              type="checkbox"
              checked={includeMilestones}
              onChange={(e) => setIncludeMilestones(e.target.checked)}
              className="accent-[#1B4D3E] rounded"
            />
            <span>Include Milestones & Deadlines</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer font-medium text-[#1B4D3E]">
            <input
              type="checkbox"
              checked={includePacking}
              onChange={(e) => setIncludePacking(e.target.checked)}
              className="accent-[#1B4D3E] rounded"
            />
            <span>Include Packing Checklist</span>
          </label>
        </div>

        <button
          type="button"
          disabled={selectedTripIds.length === 0}
          onClick={handleExportSelected}
          className="w-full py-2.5 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] disabled:bg-neutral-300 text-white text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2 transition-colors"
        >
          <Printer className="w-4 h-4" />
          <span>
            Export {selectedTripIds.length}{" "}
            {selectedTripIds.length === 1 ? "Trip Plan PDF" : "Separate Trip PDFs"}
          </span>
        </button>
      </div>
    </div>
  );
}

// =============================================================================
// SUB-COMPONENT: CREATE NEW TRIP PROJECT MODAL
// =============================================================================
function NewTripModal({ onClose, onCreate }) {
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [dates, setDates] = useState("");
  const [coverImage, setCoverImage] = useState(
    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80"
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onCreate({
      id: `trip-${Date.now()}`,
      title: title.trim(),
      subtitle: subtitle.trim() || "Destination Cities",
      dates: dates.trim() || "Dates TBD",
      status: "upcoming",
      coverImage: coverImage.trim(),
      tasks: [
        { id: `t-${Date.now()}-1`, label: "Book Round-Trip Flights", completed: false, category: "Transport" },
        { id: `t-${Date.now()}-2`, label: "Reserve Hotels & Stays", completed: false, category: "Stay" },
        { id: `t-${Date.now()}-3`, label: "Purchase Travel Insurance", completed: false, category: "Admin" }
      ],
      flights: {
        summary: "Airline & Flight Numbers TBD",
        outbound: {
          airline: "TBD",
          flightNo: "TBD",
          route: "Origin → Destination",
          date: "Departure Date TBD",
          bookingRef: "PENDING",
          seats: "TBD",
          portalUrl: ""
        },
        inbound: {
          airline: "TBD",
          flightNo: "TBD",
          route: "Destination → Origin",
          date: "Return Date TBD",
          bookingRef: "PENDING",
          seats: "TBD",
          portalUrl: ""
        },
        notes: ""
      },
      hotels: [],
      insurance: {
        provider: "Provider TBD",
        policyNumber: "PENDING",
        coverageDates: dates.trim() || "TBD",
        emergencyPhone: "",
        medicalLimit: "$500,000 USD",
        portalUrl: "",
        notes: ""
      },
      itinerary: [],
      packingChecklist: [
        { id: `p-${Date.now()}-1`, category: "Documents & Essentials", item: "Passports & Travel Documents", packed: false },
        { id: `p-${Date.now()}-2`, category: "Tech & Chargers", item: "Universal Power Adapter", packed: false }
      ]
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[#E5E5E5] rounded-2xl max-w-md w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-[#1B4D3E]">
            Create New Exhibition / Trip
          </h3>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[#F4F4F5]">
            <X className="w-5 h-5" />
          </button>


        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
              Trip Title
            </label>
            <input
              required
              type="text"
              placeholder="e.g., Andalusia Architecture & Tapas Tour"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
              Cities / Route
            </label>
            <input
              type="text"
              placeholder="e.g., Seville • Córdoba • Granada"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
              Travel Dates
            </label>
            <input
              type="text"
              placeholder="e.g., Apr 04 – Apr 14, 2027"
              value={dates}
              onChange={(e) => setDates(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
            />
          </div>

          <PhotoInputField
            label="Trip Cover Photo"
            value={coverImage}
            onChange={setCoverImage}
          />

          <button
            type="submit"
            className="w-full py-2.5 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-semibold transition-colors"
          >
            Create Trip Project
          </button>
        </form>
      </div>
    </div>
  );
}

// =============================================================================
// SUB-COMPONENT: ADD ITINERARY DAY MODAL
// =============================================================================
function AddDayModal({ onClose, nextDayNumber, onAdd }) {
  const [dayLabel, setDayLabel] = useState(`Day ${nextDayNumber}`);
  const [city, setCity] = useState("");
  const [title, setTitle] = useState("");
  const [dailySummary, setDailySummary] = useState("");
  const [coverPhoto, setCoverPhoto] = useState(
    "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=900&q=80"
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!city.trim() || !title.trim()) return;
    onAdd({
      id: `day-${Date.now()}`,
      dayLabel: dayLabel.trim() || `Day ${nextDayNumber}`,
      city: city.trim(),
      title: title.trim(),
      dailySummary: dailySummary.trim(),
      coverPhoto: coverPhoto.trim(),
      blocks: []
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[#E5E5E5] rounded-2xl max-w-md w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-[#1B4D3E]">
            Add Itinerary Day
          </h3>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[#F4F4F5]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Day & Date Label
              </label>
              <input
                required
                type="text"
                placeholder="e.g., Day 4 • Oct 15"
                value={dayLabel}
                onChange={(e) => setDayLabel(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                City
              </label>
              <input
                required
                type="text"
                placeholder="e.g., Venice"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
              Day Theme / Title
            </label>
            <input
              required
              type="text"
              placeholder="e.g., Peggy Guggenheim & Dorsoduro Galleries"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
              Daily Summary (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g., 2 Museums • Vaporetto Line 1 pass"
              value={dailySummary}
              onChange={(e) => setDailySummary(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
            />
          </div>

          <PhotoInputField
            label="Day Cover Photo"
            value={coverPhoto}
            onChange={setCoverPhoto}
          />

          <button
            type="submit"
            className="w-full py-2.5 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-semibold transition-colors"
          >
            Add Day to Schedule
          </button>
        </form>
      </div>
    </div>
  );
}

// =============================================================================
// SUB-COMPONENT: ADD TIME BLOCK TO ITINERARY DAY MODAL
// =============================================================================
function AddTimeBlockModal({ onClose, dayTitle, onAdd }) {
  const [startTime, setStartTime] = useState("10:00");
  const [endTime, setEndTime] = useState("12:00");
  const [duration, setDuration] = useState("2h 00m");
  const [category, setCategory] = useState("Museum / Gallery");
  const [title, setTitle] = useState("");
  const [ticketStatus, setTicketStatus] = useState("Timed Ticket Booked");
  const [notes, setNotes] = useState("");
  const [transitToNext, setTransitToNext] = useState("");
  const [externalLink, setExternalLink] = useState("");
  const [photo, setPhoto] = useState(
    "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=600&q=80"
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({
      id: `block-${Date.now()}`,
      startTime,
      endTime,
      duration: duration.trim(),
      category,
      title: title.trim(),
      ticketStatus,
      notes: notes.trim(),
      transitToNext: transitToNext.trim(),
      externalLink: externalLink.trim(),
      photo: photo.trim(),
      coords: {
        x: Math.min(85, Math.max(15, 25 + Math.floor(Math.random() * 50))),
        y: Math.min(80, Math.max(20, 25 + Math.floor(Math.random() * 45)))
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[#E5E5E5] rounded-2xl max-w-lg w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-[#1B4D3E]">
              Add Time Slot
            </h3>
            <p className="text-xs text-[#737373]">Schedule entry for {dayTitle}</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[#F4F4F5]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Start
              </label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-2.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                End
              </label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-2.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Duration
              </label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-2.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              >
                <option value="Museum / Gallery">Museum / Gallery</option>
                <option value="Timed Entry">Timed Entry</option>
                <option value="Dining">Dining</option>
                <option value="Transit">Transit</option>
                <option value="Landmark">Landmark</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Ticket Status
              </label>
              <select
                value={ticketStatus}
                onChange={(e) => setTicketStatus(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              >
                <option value="Timed Ticket Booked">Timed Ticket Booked</option>
                <option value="Museum Pass">Museum Pass</option>
                <option value="Booking Needed">Booking Needed</option>
                <option value="Walk-in">Walk-in</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
              Activity / Exhibition Title
            </label>
            <input
              required
              type="text"
              placeholder="e.g., Peggy Guggenheim Collection"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
              Notes & Highlights
            </label>
            <textarea
              rows={2}
              placeholder="Key galleries, reservation numbers, or tips..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Transit to Next Stop
              </label>
              <input
                type="text"
                placeholder="e.g., 10 min walk across Accademia Bridge"
                value={transitToNext}
                onChange={(e) => setTransitToNext(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Ticket / Reference URL
              </label>
              <input
                type="url"
                placeholder="https://..."
                value={externalLink}
                onChange={(e) => setExternalLink(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              />
            </div>
          </div>

          <PhotoInputField
            label="Time Slot Photo"
            value={photo}
            onChange={setPhoto}
          />

          <button
            type="submit"
            className="w-full py-2.5 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-semibold transition-colors"
          >
            Add Time Slot
          </button>
        </form>
      </div>
    </div>
  );
}

// =============================================================================
// SUB-COMPONENT: ADD WISH LIST ITEM MODAL
// =============================================================================
function AddWishModal({ categories, prefill, onClose, onAdd }) {
  const [title, setTitle] = useState(prefill?.title || "");
  const [location, setLocation] = useState("");
  const [country, setCountry] = useState("");
  const [category, setCategory] = useState(categories[0] || "Museums & Art");
  const [customCategory, setCustomCategory] = useState("");
  const [link, setLink] = useState(prefill?.link || "");
  const [notes, setNotes] = useState(prefill?.notes || "");
  const [addedBy, setAddedBy] = useState("Wife");
  const [image, setImage] = useState(
    "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=800&q=80"
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !location.trim()) return;
    const finalCategory = customCategory.trim() || category;
    const updatedCategories = customCategory.trim()
      ? Array.from(new Set([...categories, customCategory.trim()]))
      : categories;

    onAdd(
      {
        id: `wish-${Date.now()}`,
        title: title.trim(),
        location: location.trim(),
        country: country.trim(),
        category: finalCategory,
        link: link.trim(),
        notes: notes.trim(),
        addedBy,
        image:
          image.trim() ||
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
      },
      updatedCategories
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[#E5E5E5] rounded-2xl max-w-lg w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-[#1B4D3E]">
            Pin New Wish List Item
          </h3>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[#F4F4F5]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
              Place / Experience Title
            </label>
            <input
              required
              type="text"
              placeholder="e.g., Bar Luce at Fondazione Prada"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                City, Country
              </label>
              <input
                required
                type="text"
                placeholder="e.g., Milan, Italy"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Country Tag (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g., Italy"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Discipline / Tag
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Or Custom Tag
              </label>
              <input
                type="text"
                placeholder="e.g., Coffee & Pastry"
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Instagram / Website Link
              </label>
              <input
                type="url"
                placeholder="https://..."
                value={link}
                onChange={(e) => setLink(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Curated By
              </label>
              <select
                value={addedBy}
                onChange={(e) => setAddedBy(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              >
                <option value="Wife">Wife</option>
                <option value="Husband">Husband</option>
                <option value="Both">Both</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
              Notes & Booking Reminders
            </label>
            <textarea
              rows={2}
              placeholder="Why we want to visit..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
            />
          </div>

          <PhotoInputField
            label="Wish Card Photo"
            value={image}
            onChange={setImage}
          />

          <button
            type="submit"
            className="w-full py-2.5 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-semibold transition-colors"
          >
            Save to Wish List
          </button>
        </form>
      </div>
    </div>
  );
}

// =============================================================================
// SUB-COMPONENT: MANAGE WISH LIST CATEGORIES MODAL
// =============================================================================
function ManageWishCategoriesModal({ categories, onClose, onSave }) {
  const [items, setItems] = useState(
    categories.map((c) => ({ original: c, current: c }))
  );
  const [newTag, setNewTag] = useState("");

  const handleAddTag = (e) => {
    e.preventDefault();
    const trimmed = newTag.trim();
    if (!trimmed || items.some((i) => i.current === trimmed)) return;
    setItems([...items, { original: null, current: trimmed }]);
    setNewTag("");
  };

  const handleSave = () => {
    const renameMap = {};
    const nextList = [];
    items.forEach((item) => {
      const clean = item.current.trim();
      if (!clean) return;
      nextList.push(clean);
      if (item.original && item.original !== clean) {
        renameMap[item.original] = clean;
      }
    });
    onSave(Array.from(new Set(nextList)), renameMap);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[#E5E5E5] rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-[#1B4D3E]">
            Manage Discipline Tags
          </h3>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[#F4F4F5]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2 max-h-60 overflow-y-auto">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                type="text"
                value={item.current}
                onChange={(e) => {
                  const copy = [...items];
                  copy[idx] = { ...copy[idx], current: e.target.value };
                  setItems(copy);
                }}
                className="flex-1 bg-[#FAFAFA] border border-[#E5E5E5] rounded px-3 py-1.5 text-sm"
              />
              {items.length > 1 && (
                <button
                  type="button"
                  onClick={() => setItems(items.filter((_, i) => i !== idx))}
                  className="p-1.5 text-neutral-400 hover:text-[#D94E34]"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleAddTag} className="flex gap-2">
          <input
            type="text"
            placeholder="New discipline tag..."
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            className="flex-1 bg-[#FAFAFA] border border-[#E5E5E5] rounded px-3 py-1.5 text-sm"
          />
          <button
            type="submit"
            className="px-3 py-1.5 rounded bg-[#F4F4F5] hover:bg-[#E5E5E5] text-xs font-semibold text-[#1B4D3E]"
          >
            + Add
          </button>
        </form>

        <button
          type="button"
          onClick={handleSave}
          className="w-full py-2.5 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-semibold transition-colors"
        >
          Save Tags
        </button>
      </div>
    </div>
  );
}

// =============================================================================
// SUB-COMPONENT: ADD POSTCARD / WORLD LOCATION MODAL
// =============================================================================
function AddWorldLocationModal({ onClose, onAdd }) {
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [status, setStatus] = useState("visited");
  const [date, setDate] = useState("");
  const [memory, setMemory] = useState("");
  const [coverImage, setCoverImage] = useState(
    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80"
  );
  const [coordX, setCoordX] = useState(50);
  const [coordY, setCoordY] = useState(35);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!country.trim() || !city.trim()) return;
    const trimmedCover = coverImage.trim();
    onAdd({
      id: `world-${Date.now()}`,
      country: country.trim(),
      city: city.trim(),
      status,
      date: date.trim() || (status === "visited" ? "2026" : "Future Trip"),
      memory: memory.trim(),
      coverImage: trimmedCover,
      scrapbookImages: trimmedCover ? [trimmedCover] : [],
      coords: { x: Number(coordX), y: Number(coordY) }
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[#E5E5E5] rounded-2xl max-w-md w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-[#1B4D3E]">
            Log New Atlas Postcard
          </h3>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[#F4F4F5]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Country
              </label>
              <input
                required
                type="text"
                placeholder="e.g., Spain"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Cities / Region
              </label>
              <input
                required
                type="text"
                placeholder="e.g., Barcelona & Madrid"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              >
                <option value="visited">Visited (Core Memory)</option>
                <option value="bucket">Planned / Bucket List</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Date / Year
              </label>
              <input
                type="text"
                placeholder="e.g., Sep 2026"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
              Core Memory / Notes
            </label>
            <textarea
              rows={2}
              placeholder="Favorite museum, meal, or memory..."
              value={memory}
              onChange={(e) => setMemory(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
            />
          </div>

          <PhotoInputField
            label="Postcard Front Cover Photo"
            value={coverImage}
            onChange={setCoverImage}
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Map Pin X (10–95)
              </label>
              <input
                type="number"
                min="5"
                max="95"
                value={coordX}
                onChange={(e) => setCoordX(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-1.5 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Map Pin Y (10–90)
              </label>
              <input
                type="number"
                min="10"
                max="90"
                value={coordY}
                onChange={(e) => setCoordY(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-1.5 text-sm font-mono"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-semibold transition-colors"
          >
            Save Postcard to Atlas
          </button>
        </form>
      </div>
    </div>
  );
}

// =============================================================================
// HELPER: PHOTO UPLOAD OR URL FIELD (SUPPORTS BOTH FILE PICKER & IMAGE LINK)
// =============================================================================
function PhotoInputField({ label, value, onChange }) {
  coconst handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
  
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
  
      const img = new Image();
      img.onload = () => {
        const maxSize = 800;
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
  
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
  
        // PNG 的透明背景轉成 JPEG 會變黑,先填白色
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  
        onChange(canvas.toDataURL("image/jpeg", 0.7));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-[10px] font-mono uppercase text-[#737373]">
          {label}
        </label>
        <label className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#F4F4F5] hover:bg-[#1B4D3E] text-[#1B4D3E] hover:text-white text-[10px] font-mono uppercase font-semibold transition-colors">
          <Camera className="w-3 h-3" />
          <span>Upload Photo</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
        </label>
      </div>

      {value && (
        <div className="relative h-28 rounded-lg overflow-hidden border border-[#E5E5E5] bg-[#FAFAFA]">
          <img
            src={value}
            alt="Preview"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        </div>
      )}

      <input
        type="text"
        placeholder="Or paste image URL (https://...)"
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-xs"
      />
    </div>
  );
}

// =============================================================================
// SUB-COMPONENT: EDIT TRIP PROJECT MODAL
// =============================================================================
function EditTripModal({ trip, onClose, onSave }) {
  const [title, setTitle] = useState(trip.title || "");
  const [subtitle, setSubtitle] = useState(trip.subtitle || "");
  const [dates, setDates] = useState(trip.dates || "");
  const [status, setStatus] = useState(trip.status || "upcoming");
  const [coverImage, setCoverImage] = useState(trip.coverImage || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({
      ...trip,
      title: title.trim(),
      subtitle: subtitle.trim(),
      dates: dates.trim(),
      status,
      coverImage: coverImage.trim()
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[#E5E5E5] rounded-2xl max-w-md w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-[#1B4D3E]">
            Edit Trip Project & Photo
          </h3>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[#F4F4F5]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
              Trip Name
            </label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
              Cities / Route Summary
            </label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Travel Dates
              </label>
              <input
                type="text"
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              >
                <option value="upcoming">Upcoming</option>
                <option value="completed">Archived / Completed</option>
              </select>
            </div>
          </div>

          <PhotoInputField
            label="Trip Cover Photo"
            value={coverImage}
            onChange={setCoverImage}
          />

          <button
            type="submit"
            className="w-full py-2.5 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-semibold transition-colors"
          >
            Save Trip Changes
          </button>
        </form>
      </div>
    </div>
  );
}

// =============================================================================
// SUB-COMPONENT: EDIT ITINERARY DAY MODAL
// =============================================================================
function EditItineraryDayModal({ day, onClose, onSave }) {
  const [dayLabel, setDayLabel] = useState(day.dayLabel || "");
  const [city, setCity] = useState(day.city || "");
  const [title, setTitle] = useState(day.title || "");
  const [dailySummary, setDailySummary] = useState(day.dailySummary || "");
  const [coverPhoto, setCoverPhoto] = useState(day.coverPhoto || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !city.trim()) return;
    onSave({
      ...day,
      dayLabel: dayLabel.trim(),
      city: city.trim(),
      title: title.trim(),
      dailySummary: dailySummary.trim(),
      coverPhoto: coverPhoto.trim()
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[#E5E5E5] rounded-2xl max-w-md w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-[#1B4D3E]">
            Edit Itinerary Day
          </h3>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[#F4F4F5]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Day & Date
              </label>
              <input
                required
                type="text"
                value={dayLabel}
                onChange={(e) => setDayLabel(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                City
              </label>
              <input
                required
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
              Day Theme / Title
            </label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
              Daily Summary
            </label>
            <input
              type="text"
              value={dailySummary}
              onChange={(e) => setDailySummary(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
            />
          </div>

          <PhotoInputField
            label="Day Cover Photo"
            value={coverPhoto}
            onChange={setCoverPhoto}
          />

          <button
            type="submit"
            className="w-full py-2.5 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-semibold transition-colors"
          >
            Save Day Changes
          </button>
        </form>
      </div>
    </div>
  );
}

// =============================================================================
// SUB-COMPONENT: EDIT ITINERARY TIME BLOCK & PHOTO MODAL
// =============================================================================
function EditTimeBlockModal({ block, onClose, onSave }) {
  const [startTime, setStartTime] = useState(block.startTime || "10:00");
  const [endTime, setEndTime] = useState(block.endTime || "12:00");
  const [duration, setDuration] = useState(block.duration || "");
  const [category, setCategory] = useState(block.category || "Museum / Gallery");
  const [title, setTitle] = useState(block.title || "");
  const [ticketStatus, setTicketStatus] = useState(
    block.ticketStatus || "Timed Ticket Booked"
  );
  const [notes, setNotes] = useState(block.notes || "");
  const [transitToNext, setTransitToNext] = useState(block.transitToNext || "");
  const [externalLink, setExternalLink] = useState(block.externalLink || "");
  const [photo, setPhoto] = useState(block.photo || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({
      ...block,
      startTime,
      endTime,
      duration: duration.trim(),
      category,
      title: title.trim(),
      ticketStatus,
      notes: notes.trim(),
      transitToNext: transitToNext.trim(),
      externalLink: externalLink.trim(),
      photo: photo.trim()
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[#E5E5E5] rounded-2xl max-w-lg w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-[#1B4D3E]">
              Edit Time Slot & Photo
            </h3>
            <p className="text-xs text-[#737373]">
              Update schedule times, highlights, or replace the slot image
            </p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[#F4F4F5]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Start
              </label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-2.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                End
              </label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-2.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Duration
              </label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-2.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              >
                <option value="Museum / Gallery">Museum / Gallery</option>
                <option value="Timed Entry">Timed Entry</option>
                <option value="Dining">Dining</option>
                <option value="Transit">Transit</option>
                <option value="Landmark">Landmark</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Ticket Status
              </label>
              <select
                value={ticketStatus}
                onChange={(e) => setTicketStatus(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              >
                <option value="Timed Ticket Booked">Timed Ticket Booked</option>
                <option value="Museum Pass">Museum Pass</option>
                <option value="Booking Needed">Booking Needed</option>
                <option value="Walk-in">Walk-in</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
              Museum / Activity Title
            </label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
              Curatorial Highlights & Entry Notes
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Transit to Next Stop
              </label>
              <input
                type="text"
                value={transitToNext}
                onChange={(e) => setTransitToNext(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Ticket / Site URL
              </label>
              <input
                type="url"
                value={externalLink}
                onChange={(e) => setExternalLink(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              />
            </div>
          </div>

          <PhotoInputField
            label="Time Slot Photo"
            value={photo}
            onChange={setPhoto}
          />

          <button
            type="submit"
            className="w-full py-2.5 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-semibold transition-colors"
          >
            Save Time Slot Changes
          </button>
        </form>
      </div>
    </div>
  );
}

// =============================================================================
// SUB-COMPONENT: EDIT WISH LIST ITEM & PHOTO MODAL
// =============================================================================
function EditWishModal({ wish, categories, onClose, onSave }) {
  const [title, setTitle] = useState(wish.title || "");
  const [location, setLocation] = useState(wish.location || "");
  const [country, setCountry] = useState(wish.country || "");
  const [category, setCategory] = useState(
    wish.category || categories[0] || "Museums & Art"
  );
  const [customCategory, setCustomCategory] = useState("");
  const [link, setLink] = useState(wish.link || "");
  const [notes, setNotes] = useState(wish.notes || "");
  const [addedBy, setAddedBy] = useState(wish.addedBy || "Wife");
  const [image, setImage] = useState(wish.image || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !location.trim()) return;
    const finalCategory = customCategory.trim() || category;
    const updatedCategories = customCategory.trim()
      ? Array.from(new Set([...categories, customCategory.trim()]))
      : categories;

    onSave(
      {
        ...wish,
        title: title.trim(),
        location: location.trim(),
        country: country.trim(),
        category: finalCategory,
        link: link.trim(),
        notes: notes.trim(),
        addedBy,
        image:
          image.trim() ||
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
      },
      updatedCategories
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[#E5E5E5] rounded-2xl max-w-lg w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-[#1B4D3E]">
            Edit Wish Item & Photo
          </h3>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[#F4F4F5]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
              Place / Experience Title
            </label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                City, Country
              </label>
              <input
                required
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Country Filter Tag
              </label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Discipline / Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Or New Custom Tag
              </label>
              <input
                type="text"
                placeholder="e.g., Architecture"
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Reference / Instagram URL
              </label>
              <input
                type="url"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Added By
              </label>
              <select
                value={addedBy}
                onChange={(e) => setAddedBy(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              >
                <option value="Wife">Wife</option>
                <option value="Husband">Husband</option>
                <option value="Both">Both</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
              Notes & Booking Tips
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
            />
          </div>

          <PhotoInputField
            label="Wish Card Photo"
            value={image}
            onChange={setImage}
          />

          <button
            type="submit"
            className="w-full py-2.5 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-semibold transition-colors"
          >
            Save Wish Changes
          </button>
        </form>
      </div>
    </div>
  );
}

// =============================================================================
// SUB-COMPONENT: EDIT POSTCARD / WORLD ATLAS ENTRY MODAL
// =============================================================================
function EditPostcardModal({ location, onClose, onSave }) {
  const [country, setCountry] = useState(location.country || "");
  const [city, setCity] = useState(location.city || "");
  const [status, setStatus] = useState(location.status || "visited");
  const [date, setDate] = useState(location.date || "");
  const [memory, setMemory] = useState(location.memory || "");
  const [coverImage, setCoverImage] = useState(location.coverImage || "");
  const [coordX, setCoordX] = useState(location.coords?.x ?? 50);
  const [coordY, setCoordY] = useState(location.coords?.y ?? 35);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!country.trim() || !city.trim()) return;
    const trimmedCover = coverImage.trim();
    const existingGallery = location.scrapbookImages || [];
    const nextGallery =
      trimmedCover && !existingGallery.includes(trimmedCover)
        ? [trimmedCover, ...existingGallery]
        : existingGallery;

    onSave({
      ...location,
      country: country.trim(),
      city: city.trim(),
      status,
      date: date.trim(),
      memory: memory.trim(),
      coverImage: trimmedCover,
      scrapbookImages: nextGallery,
      coords: { x: Number(coordX), y: Number(coordY) }
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[#E5E5E5] rounded-2xl max-w-md w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-[#1B4D3E]">
            Edit Postcard & Cover Photo
          </h3>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[#F4F4F5]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Country
              </label>
              <input
                required
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Cities / Region
              </label>
              <input
                required
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Record Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-2 text-sm"
              >
                <option value="visited">Visited (Core Memory)</option>
                <option value="bucket">Planned / Bucket List</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Date / Year
              </label>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
              Core Memory / Postcard Note
            </label>
            <textarea
              rows={2}
              value={memory}
              onChange={(e) => setMemory(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
            />
          </div>

          <PhotoInputField
            label="Postcard Front Cover Photo"
            value={coverImage}
            onChange={setCoverImage}
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Map Pin X (10–95)
              </label>
              <input
                type="number"
                min="5"
                max="95"
                value={coordX}
                onChange={(e) => setCoordX(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-1.5 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#737373] mb-1">
                Map Pin Y (10–90)
              </label>
              <input
                type="number"
                min="10"
                max="90"
                value={coordY}
                onChange={(e) => setCoordY(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3 py-1.5 text-sm font-mono"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-semibold transition-colors"
          >
            Save Postcard Changes
          </button>
        </form>
      </div>
    </div>
  );
}

// =============================================================================
// SUB-COMPONENT: IN-APP CONFIRM DELETE DIALOG
// =============================================================================
function ConfirmDeleteModal({ target, onCancel, onConfirm }) {
  const typeLabelMap = {
    trip: "Trip Project",
    "itinerary-day": "Itinerary Day",
    "itinerary-block": "Itinerary Time Slot",
    postcard: "Atlas Postcard",
    wishlist: "Wish List Item"
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[#E5E5E5] rounded-2xl max-w-sm w-full p-6 shadow-2xl space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FFF8F6] border border-[#D94E34]/30 text-[#D94E34] flex items-center justify-center shrink-0">
            <Trash2 className="w-5 h-5" />
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#D94E34] font-semibold">
              Confirm Deletion
            </span>
            <h3 className="text-base font-semibold text-[#1B4D3E] mt-0.5">
              Delete {typeLabelMap[target.type] || "Item"}?
            </h3>
            <p className="text-xs text-[#525252] mt-1.5 leading-relaxed">
              Are you sure you want to remove{" "}
              <strong className="text-[#1B4D3E]">"{target.label}"</strong>? This will sync immediately for both co-curators.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#F4F4F5]">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-md border border-[#E5E5E5] hover:bg-[#FAFAFA] text-xs uppercase tracking-wider font-medium text-[#525252] transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded-md bg-[#D94E34] hover:bg-[#b83d26] text-white text-xs uppercase tracking-wider font-semibold transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// SUB-COMPONENT: ADD WISH LIST COUNTRY MODAL
// =============================================================================
function AddWishCountryModal({ existingCountries, onClose, onAddCountry }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    if (existingCountries.some((c) => c.toLowerCase() === trimmed.toLowerCase())) {
      setError("That country is already in your list.");
      return;
    }
    onAddCountry(trimmed);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[#E5E5E5] rounded-2xl max-w-sm w-full p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-[#1B4D3E]">Add Country</h3>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[#F4F4F5]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            autoFocus
            required
            type="text"
            placeholder="e.g., Spain"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md px-3.5 py-2 text-sm"
          />
          {error && <p className="text-xs text-[#D94E34]">{error}</p>}
          <button
            type="submit"
            className="w-full py-2.5 rounded-md bg-[#1B4D3E] hover:bg-[#D94E34] text-white text-xs uppercase tracking-wider font-semibold transition-colors"
          >
            Add Country
          </button>
        </form>
      </div>
    </div>
  );
}

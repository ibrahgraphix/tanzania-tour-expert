import { useState, useEffect, FormEvent } from 'react';
import {
  Menu, X, Phone, MapPin, Mail, Clock,
  ChevronRight, ChevronDown, Globe, Compass,
  Users, Thermometer, Syringe, DollarSign, Plane,
  Facebook, Instagram, Youtube, MessageCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import logoImg from './assets/images/logo.jpeg';
import princeGodfreyImg from './assets/images/princegodfrey.jpeg';
import rhinoImg from './assets/images/rhino.jpg';

import big5Img from './assets/images/big5.jpg';
import temboImg from './assets/images/tembo.jpg';
import dumaImg from './assets/images/duma.jpg';
import kifaruImg from './assets/images/kifaru.jpg';
import bahariImg from './assets/images/bahari.jpg';

import arushaImg from './assets/images/arusha.jpg';
import chemkaImg from './assets/images/chemka.jpg';
import tarangireImg from './assets/images/tarangire.jpg';
import ngorongoroImg from './assets/images/ngorongoro.jpeg';
import kilimanjaroImg from './assets/images/kilimanjaro.jpg';
import zanzibarImg from './assets/images/zanzibar.jpg';

// --- Types ---
type Page = 'home' | 'tours' | 'discoveries' | 'discovery-detail' | 'faqs' | 'about' | 'contact';

interface Accommodation {
  location: string;
  name: string;
  url: string;
}

interface Tour {
  id: string;
  name: string;
  subtitle: string;
  country: string;
  duration: string;
  route: string;
  price: string;
  tagline: string;
  inDetail: string[];
  included: string[];
  notIncluded: string[];
  accommodations: Accommodation[];
  image: string;
}

interface Discovery {
  id: string;
  title: string;
  desc: string;
  fullDesc: string;
  gradient: string;
  image: string;
}

// --- Data ---
const TOURS: Tour[] = [
  {
    id: 'big-five',
    name: 'Big Five Memory',
    subtitle: 'The most legendary of circuits',
    country: 'Tanzania',
    duration: '8 days / 7 nights',
    route: 'Arusha (2 nights) – Tarangire (2 nights) – Serengeti (2 nights) – Ngorongoro Crater (1 night)',
    price: '$5400 / DUO Package',
    tagline: 'Big Five Memory Safari Tour - Tanzania Safari offered by Memory Safaris',
    inDetail: ['Private Safari', '4x4 with sunroof', 'multilingual guide (English, French, Spanish)'],
    included: ['Airport transfers', 'unlimited water', 'park entrance fees', 'accommodation with meals', '1 walking safari'],
    notIncluded: ['International flight', 'VISA & insurance', 'drinks', 'tips and personal expenses'],
    accommodations: [
      { location: 'Arusha', name: 'Pazuri Inn Hotel', url: 'www.pazuriinn.com' },
      { location: 'Tarangire', name: 'Osupuko Tarangire Lodge', url: 'www.osupukolodges.com' },
      { location: 'Serengeti', name: 'Harmony Safari Camps', url: 'www.harmonysafaricamps.com' },
      { location: 'Karatu', name: 'Eileen\'s Trees Inn', url: 'www.eileenstrees.co' }
    ],
    image: big5Img
  },
  {
    id: 'tembo',
    name: 'Tembo Memory',
    subtitle: 'The elephant lovers journey',
    country: 'Tanzania',
    duration: '6 days / 5 nights',
    route: 'Arusha (1 night) – Tarangire (2 nights) – Lake Manyara (1 night) – Ngorongoro (1 night)',
    price: '$3800 / DUO Package',
    tagline: 'Tembo Memory Safari Tour - Experience the giants of Tanzania',
    inDetail: ['Private Safari', '4x4 with sunroof', 'multilingual guide'],
    included: ['Airport transfers', 'unlimited water', 'park entrance fees', 'accommodation with meals'],
    notIncluded: ['International flight', 'VISA & insurance', 'drinks', 'tips'],
    accommodations: [
      { location: 'Arusha', name: 'Pazuri Inn Hotel', url: 'www.pazuriinn.com' },
      { location: 'Tarangire', name: 'Osupuko Tarangire Lodge', url: 'www.osupukolodges.com' },
      { location: 'Manyara', name: 'Manyara Wildlife Safari Camp', url: 'www.manyarasafaricamp.com' }
    ],
    image: temboImg
  },
  {
    id: 'duma',
    name: 'Duma Memory',
    subtitle: 'Speed and predators',
    country: 'Tanzania',
    duration: '7 days / 6 nights',
    route: 'Arusha (1 night) – Serengeti (3 nights) – Ngorongoro (1 night) – Tarangire (1 night)',
    price: '$4600 / DUO Package',
    tagline: 'Duma Memory Safari Tour - Tracking the fastest predators',
    inDetail: ['Private Safari', '4x4 with sunroof', 'multilingual guide'],
    included: ['Airport transfers', 'unlimited water', 'park entrance fees', 'accommodation with meals'],
    notIncluded: ['International flight', 'VISA & insurance', 'drinks', 'tips'],
    accommodations: [
      { location: 'Arusha', name: 'Pazuri Inn Hotel', url: 'www.pazuriinn.com' },
      { location: 'Serengeti', name: 'Harmony Safari Camps', url: 'www.harmonysafaricamps.com' },
      { location: 'Karatu', name: 'Eileen\'s Trees Inn', url: 'www.eileenstrees.co' }
    ],
    image: dumaImg
  },
  {
    id: 'kifaru',
    name: 'Kifaru Memory',
    subtitle: 'The wild southern circuit',
    country: 'Tanzania',
    duration: '9 days / 8 nights',
    route: 'Arusha (1 night) – Selous (3 nights) – Ruaha (2 nights) – Mikumi (2 nights)',
    price: '$6100 / DUO Package',
    tagline: 'Kifaru Memory Safari Tour - Remote and wild southern Tanzania',
    inDetail: ['Private Safari', '4x4 with sunroof', 'multilingual guide'],
    included: ['Airport transfers', 'unlimited water', 'park entrance fees', 'accommodation with meals'],
    notIncluded: ['International flight', 'VISA & insurance', 'drinks', 'tips'],
    accommodations: [
      { location: 'Selous', name: 'Selous River Camp', url: 'www.selousrivercamp.com' },
      { location: 'Ruaha', name: 'Ruaha River Lodge', url: 'www.ruahariverlodge.com' },
      { location: 'Mikumi', name: 'Vuma Hills Tented Camp', url: 'www.vumahills.com' }
    ],
    image: kifaruImg
  },
  {
    id: 'bahari',
    name: 'Bahari Memory',
    subtitle: 'Bush and beach perfection',
    country: 'Tanzania',
    duration: '10 days / 9 nights',
    route: 'Arusha (1 night) – Serengeti (2 nights) – Ngorongoro (1 night) – Zanzibar (5 nights)',
    price: '$6800 / DUO Package',
    tagline: 'Bahari Memory Safari Tour - The ultimate safari and beach combo',
    inDetail: ['Private Safari', '4x4 with sunroof', 'multilingual guide'],
    included: ['Airport transfers', 'unlimited water', 'park entrance fees', 'accommodation with meals'],
    notIncluded: ['International flight', 'VISA & insurance', 'drinks', 'tips'],
    accommodations: [
      { location: 'Serengeti', name: 'Harmony Safari Camps', url: 'www.harmonysafaricamps.com' },
      { location: 'Zanzibar', name: 'Zanzibar Pearl Boutique Hotel', url: 'www.zanzibarpearl.com' }
    ],
    image: bahariImg
  }
];

const DISCOVERIES: Discovery[] = [
  {
    id: 'arusha',
    title: 'The City of Arusha',
    desc: 'Gateway to the northern parks. Explore local markets, the cultural heritage centre, and colonial architecture.',
    fullDesc: 'Arusha is a city in northern Tanzania and the capital of the Arusha Region. It is located below Mount Meru on the eastern edge of the eastern branch of the Great Rift Valley. Arusha has a temperate climate. The city is close to the Serengeti National Park, the Ngorongoro Conservation Area, Lake Manyara National Park, Olduvai Gorge, Tarangire National Park, Mount Kilimanjaro, and Arusha National Park on Mount Meru.',
    gradient: 'safari-card-gradient-1',
    image: arushaImg
  },
  {
    id: 'chemkaa',
    title: 'Chemkaa & Its Hot Springs',
    desc: 'A hidden gem near Arusha. Natural hot springs surrounded by lush vegetation, perfect for relaxation.',
    fullDesc: 'Chemka Hot Springs (Kikuletwa Hot Springs) is an oasis in the middle of a semi-arid landscape. The water is turquoise blue and crystal clear. It is not actually "hot" but rather a pleasant lukewarm temperature. Surrounded by lush trees and roots that look like they belong in a jungle, it is the perfect place for a refreshing swim after a dusty safari.',
    gradient: 'safari-card-gradient-2',
    image: chemkaImg
  },
  {
    id: 'tarangire',
    title: 'Tarangire National Park',
    desc: 'Famous for its ancient baobab trees and massive elephant herds. A photographer\'s dream.',
    fullDesc: 'Tarangire National Park is the sixth largest national park in Tanzania. The name of the park originates from the Tarangire River that crosses the park. The Tarangire River is the primary source of fresh water for wild animals in the Tarangire Ecosystem during the annual dry season. The park is famous for its high density of elephants and baobab trees.',
    gradient: 'safari-card-gradient-3',
    image: tarangireImg
  },
  {
    id: 'ngorongoro',
    title: 'Ngorongoro Crater',
    desc: 'A UNESCO World Heritage Site. The world\'s largest inactive volcanic caldera, home to the densest wildlife in Africa.',
    fullDesc: 'The Ngorongoro Crater is a large, unbroken, un-flooded volcanic caldera. The crater, which formed when a large volcano exploded and collapsed on itself two to three million years ago, is 610 metres deep and its floor covers 260 square kilometres. It is one of the seven natural wonders of Africa.',
    gradient: 'safari-card-gradient-4',
    image: ngorongoroImg
  },
  {
    id: 'kilimanjaro',
    title: 'Mount Kilimanjaro',
    desc: 'Africa\'s highest peak. Trek through 5 climate zones to the Roof of Africa at 5,895m.',
    fullDesc: 'Mount Kilimanjaro is a dormant volcano in Tanzania. It has three volcanic cones: Kibo, Mawenzi, and Shira. It is the highest mountain in Africa and the highest single free-standing mountain in the world: 5,895 metres above sea level and about 4,900 metres above its plateau base.',
    gradient: 'safari-card-gradient-1',
    image: kilimanjaroImg
  },
  {
    id: 'zanzibar',
    title: 'Zanzibar Island',
    desc: 'The spice island. White sand beaches, turquoise waters, Stone Town history, and incredible seafood.',
    fullDesc: 'Zanzibar is an archipelago off the coast of East Africa. On its main island, Unguja, familiarly called Zanzibar, is Stone Town, a historic trade center with Swahili and Islamic influences. Its winding lanes present minarets, carved doorways and 19th-century landmarks such as the House of Wonders, a former sultan\'s palace.',
    gradient: 'safari-card-gradient-2',
    image: zanzibarImg
  }
];

const FAQS = [
  { q: "What is the best time to visit Tanzania for a safari?", a: "The best time is during the dry season from June to October, when wildlife gathers around water sources and vegetation is low, making animals easier to spot. The Great Migration in the Serengeti typically peaks between July and September." },
  { q: "What is included in your safari packages?", a: "Our packages typically include accommodation, all meals during the safari, park entrance fees, a professional English-speaking guide, and a 4x4 safari vehicle. International flights are not included unless specified." },
  { q: "Do I need a visa to visit Tanzania?", a: "Most nationalities require a visa to enter Tanzania. You can obtain an e-visa online before travel at the official Tanzania immigration portal. We recommend applying at least 2 weeks before your departure." },
  { q: "Is Tanzania safe for tourists?", a: "Tanzania is generally a very safe and welcoming destination for tourists. Our guides are experienced professionals and will ensure your safety throughout the trip. We recommend purchasing comprehensive travel insurance." },
  { q: "Can you create a fully customized itinerary?", a: "Absolutely! Tailor-made trips are our specialty. Contact us via WhatsApp or email and we will design your perfect Tanzania adventure from scratch." },
  { q: "What vaccinations do I need?", a: "A yellow fever vaccination certificate is required if arriving from a yellow fever-endemic country. We also recommend vaccinations for Hepatitis A, Typhoid, and malaria prophylaxis. Consult your doctor before travel." },
  { q: "What currency is used in Tanzania?", a: "The official currency is the Tanzanian Shilling (TZS). However, US Dollars are widely accepted at lodges, parks, and for tips. We recommend bringing clean, new USD bills." },
  { q: "How do I book a tour?", a: "Simply click the \"Book via WhatsApp\" button on any tour page and our team will respond within 24 hours to confirm your booking and answer any questions." }
];

// --- Components ---

const Navbar = ({ currentPage, setPage }: { currentPage: Page, setPage: (p: Page) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { name: string, id: Page }[] = [
    { name: 'Home', id: 'home' },
    { name: 'Our Tours', id: 'tours' },
    { name: 'Discoveries', id: 'discoveries' },
    { name: 'FAQs', id: 'faqs' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'solid-nav py-3' : 'glass-nav py-5'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => { setPage('home'); window.scrollTo(0, 0); }}
        >
          <img src={logoImg} alt="Tanzania Tour Expert" className="h-10 w-auto object-contain" />
          <span className="text-xl md:text-2xl font-serif font-bold text-white tracking-tight">
            Tanzania Tour Expert
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => { setPage(link.id); window.scrollTo(0, 0); }}
              className={`text-sm font-medium uppercase tracking-widest transition-colors hover:text-accent ${currentPage === link.id ? 'text-accent' : 'text-white'}`}
            >
              {link.name}
            </button>
          ))}
          <a
            href="https://wa.me/255748530366"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary hover:bg-accent text-white px-6 py-2 rounded-full font-bold transition-all transform hover:scale-105"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-secondary border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map(link => (
                <button
                  key={link.id}
                  onClick={() => { setPage(link.id); setIsMenuOpen(false); window.scrollTo(0, 0); }}
                  className={`text-left text-lg font-medium py-2 ${currentPage === link.id ? 'text-accent' : 'text-white'}`}
                >
                  {link.name}
                </button>
              ))}
              <a
                href="https://wa.me/255748530366"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-white text-center py-3 rounded-lg font-bold"
              >
                Book via WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = ({ setPage }: { setPage: (p: Page) => void }) => {
  return (
    <footer className="bg-dark text-white pt-20 pb-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <img src={logoImg} alt="Tanzania Tour Expert" className="h-10 w-auto object-contain" />
            <span className="text-xl font-serif font-bold text-primary">Tanzania Tour Expert</span>
          </div>
          <p className="text-gray-400 leading-relaxed mb-6">
            Where Every Journey Becomes a Memory. Experience the heart of Africa with the experts.
          </p>
          <div className="flex gap-4">
            {/* <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"><Facebook size={20} /></a> */}
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"><Instagram size={20} /></a>
            {/* <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"><Youtube size={20} /></a> */}
          </div>
        </div>

        <div>
          <h4 className="text-lg font-serif font-bold mb-6 text-accent">Quick Links</h4>
          <ul className="space-y-4 text-gray-400">
            {['Home', 'Tours', 'Discoveries', 'FAQs', 'About', 'Contact'].map(item => (
              <li key={item}>
                <button
                  onClick={() => { setPage(item.toLowerCase() as Page); window.scrollTo(0, 0); }}
                  className="hover:text-primary transition-colors"
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-serif font-bold mb-6 text-accent">Our Tours</h4>
          <ul className="space-y-4 text-gray-400">
            {TOURS.map(tour => (
              <li key={tour.id}>
                <button
                  onClick={() => { setPage('tours'); window.scrollTo(0, 0); }}
                  className="hover:text-primary transition-colors text-left"
                >
                  {tour.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-serif font-bold mb-6 text-accent">Contact Info</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="flex gap-3">
              <MapPin className="text-primary shrink-0" size={20} />
              <span>Arusha, Tanzania</span>
            </li>
            <li className="flex gap-3">
              <Phone className="text-primary shrink-0" size={20} />
              <span>+255 748 530 366</span>
            </li>
            <li className="flex gap-3">
              <Mail className="text-primary shrink-0" size={20} />
              <span className="break-all">tanzaniatourexpert@gmail.com</span>
            </li>
            <li className="flex gap-3">
              <MessageCircle className="text-primary shrink-0" size={20} />
              <a href="https://wa.me/255748530366" className="hover:text-primary transition-colors">Chat on WhatsApp</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-20 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
        <p>© 2025 Tanzania Tour Expert. All rights reserved.</p>
      </div>
    </footer>
  );
};

// --- Page Sections ---

const HomePage = ({ setPage }: { setPage: (p: Page) => void }) => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 hero-gradient z-0"></div>
        <div className="absolute inset-0 bg-black/30 z-1"></div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 tracking-tight leading-tight"
          >
            Safaris & Tailor-Made <br /> Trips in Tanzania
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-10 text-accent font-light max-w-2xl mx-auto"
          >
            Unforgettable experiences. Memories that last a lifetime.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              onClick={() => setPage('tours')}
              className="bg-primary hover:bg-accent text-white px-10 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-xl"
            >
              Explore Our Tours
            </button>
            <button
              onClick={() => setPage('contact')}
              className="bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/20 text-white px-10 py-4 rounded-full font-bold text-lg transition-all"
            >
              Let's Go! →
            </button>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Why Choose Tanzania Tour Expert?</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: <Globe className="text-primary" size={40} />, title: "Wide Choice of Destinations", desc: "From Kilimanjaro to Zanzibar, we cover all of Tanzania for maximum thrills." },
              { icon: <Compass className="text-primary" size={40} />, title: "Expert Advice & Planning", desc: "Years of experience crafting personalized, tailor-made safaris just for you." },
              { icon: <Users className="text-primary" size={40} />, title: "Trusted by Travelers", desc: "Our satisfied clients return year after year and recommend us to friends and family." }
            ].map((card, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="p-10 rounded-2xl bg-light border border-gray-100 shadow-sm text-center"
              >
                <div className="mb-6 flex justify-center">{card.icon}</div>
                <h3 className="text-2xl font-serif font-bold mb-4">{card.title}</h3>
                <p className="text-gray-600 leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bestseller */}
      <section className="py-24 bg-secondary text-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <span className="text-accent font-bold tracking-widest uppercase mb-4 block">Our Bestseller</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">The most legendary safari circuit in Tanzania</h2>
              <p className="text-xl text-gray-300 mb-10 leading-relaxed">
                Experience the magic of the Serengeti and the wonder of the Ngorongoro Crater in one epic journey.
              </p>
              <button
                onClick={() => setPage('tours')}
                className="bg-primary hover:bg-accent text-white px-10 py-4 rounded-full font-bold text-lg transition-all"
              >
                Explore Tour Details
              </button>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="bg-white text-dark rounded-3xl overflow-hidden shadow-2xl transform lg:rotate-3">
                <div className="h-64 bg-gray-200 relative">
                  <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${big5Img})` }}></div>
                  <div className="absolute top-4 right-4 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold">Featured</div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-3xl font-serif font-bold">BIG FIVE MEMORY</h3>
                    <span className="text-primary font-bold text-xl">$5,290</span>
                  </div>
                  <p className="text-gray-500 mb-6">8 days / 7 nights • Arusha – Tarangire – Serengeti – Ngorongoro</p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {['Lion', 'Leopard', 'Elephant', 'Buffalo', 'Rhino'].map(tag => (
                      <span key={tag} className="bg-light px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider">{tag}</span>
                    ))}
                  </div>
                  <button
                    onClick={() => setPage('tours')}
                    className="w-full border-2 border-secondary text-secondary hover:bg-secondary hover:text-white py-3 rounded-xl font-bold transition-all"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 bg-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Philosophy</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { num: "01", title: "MEMORIES", desc: "Excursions and safaris to discover all of Tanzania: Kilimanjaro, the Northern and Southern parks, and the island of Zanzibar. Maximum thrills and memories to last a lifetime." },
              { num: "02", title: "CUSTOM-MADE", desc: "We have extensive experience in tourism. Our growing network of partners allows us to offer personalized trips tailored to your desires. Our satisfied clients return year after year." },
              { num: "03", title: "RESPECT", desc: "We respect your choices and nature. By offering private safaris, we fulfill your expectations while observing animals without disturbing their habitat." }
            ].map((item, i) => (
              <div key={i} className="space-y-6">
                <span className="text-6xl font-serif font-bold text-primary/20">{item.num}</span>
                <h3 className="text-2xl font-serif font-bold">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* In Harmony with Nature */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">In Harmony with Nature</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Southern Parks", class: "safari-card-gradient-1", image: kifaruImg },
              { title: "Northern Parks", class: "safari-card-gradient-2", image: big5Img },
              { title: "Kilimanjaro", class: "safari-card-gradient-3", image: kilimanjaroImg },
              { title: "Zanzibar", class: "safari-card-gradient-4", image: zanzibarImg }
            ].map((item, i) => (
              <div key={i} className={`h-80 rounded-2xl ${item.class} p-8 flex flex-col justify-end text-white group cursor-pointer overflow-hidden relative`}>
                <div className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${item.image})` }}></div>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-serif font-bold mb-4">{item.title}</h3>
                  <button
                    onClick={() => setPage('discoveries')}
                    className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all bg-white text-dark px-6 py-2 rounded-full text-sm font-bold"
                  >
                    Explore
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Team</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>

          <div className="flex justify-center">
            <div className="bg-white p-10 rounded-3xl shadow-xl max-w-md text-center border border-gray-100">
              <img src={princeGodfreyImg} alt="Prince Godfrey Mkaro" className="w-32 h-32 rounded-full mx-auto mb-6 object-cover shadow-inner" />
              <h3 className="text-2xl font-serif font-bold mb-2">Prince Godfrey Mkaro</h3>
              <p className="text-primary font-bold mb-6 uppercase tracking-widest text-sm">CEO and Founder</p>
              <div className="flex items-center justify-center gap-2 text-gray-500 mb-6">
                <Mail size={18} />
                <span>tanzaniatourexpert@gmail.com</span>
              </div>
              <div className="flex justify-center gap-4">
                {/* <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Facebook size={20} /></a> */}
                <a href="https://www.instagram.com/tanzania_tour_expert/" className="text-gray-400 hover:text-primary transition-colors"><Instagram size={20} /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Things to Know */}
      <section className="py-24 bg-secondary text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Things to Know Before You Go</h2>
            <div className="w-24 h-1 bg-accent mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Thermometer className="text-accent" size={32} />, title: "Best Time to Visit", desc: "June to October (dry season)" },
              { icon: <Syringe className="text-accent" size={32} />, title: "Health & Vaccines", desc: "Yellow fever certificate required" },
              { icon: <DollarSign className="text-accent" size={32} />, title: "Currency", desc: "Tanzanian Shilling (TZS) | USD accepted" },
              { icon: <Plane className="text-accent" size={32} />, title: "Getting There", desc: "Kilimanjaro Int. Airport (JRO)" }
            ].map((item, i) => (
              <div key={i} className="bg-white/5 p-8 rounded-2xl border border-white/10 text-center">
                <div className="mb-4 flex justify-center">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const ToursPage = () => {
  return (
    <div className="pt-32 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">All Our Tours</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Choose your adventure. We handle the rest.</p>
          <div className="w-24 h-1 bg-primary mx-auto mt-6"></div>
        </div>

        <div className="space-y-20">
          {TOURS.map(tour => (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[2rem] overflow-hidden shadow-2xl border border-gray-100"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="h-80 lg:h-auto relative">
                  <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${tour.image})` }}></div>
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute bottom-8 left-8 text-white">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-2">{tour.name}</h2>
                    <p className="text-accent text-xl font-medium">{tour.subtitle}</p>
                  </div>
                </div>

                <div className="p-8 md:p-12 lg:p-16 space-y-8">
                  <div className="flex flex-wrap items-center gap-4 text-sm font-bold tracking-widest uppercase text-gray-400">
                    <span className="text-primary">{tour.country}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                    <span>{tour.name}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                    <span>{tour.duration}</span>
                  </div>

                  <div className="space-y-4">
                    <p className="text-lg font-medium text-secondary leading-relaxed">
                      {tour.route}
                    </p>
                    <div className="flex items-center justify-between pt-4">
                      <span className="text-3xl font-serif font-bold text-primary">{tour.price}</span>
                      <a
                        href={`https://wa.me/255748530366?text=Hello!%20I%20am%20interested%20in%20booking%20${encodeURIComponent(tour.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary hover:bg-accent text-white px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105"
                      >
                        Book now
                      </a>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-gray-100 space-y-8">
                    <p className="text-sm italic text-gray-500">{tour.tagline}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="space-y-4">
                        <h4 className="font-bold text-secondary uppercase tracking-wider text-sm">In detail</h4>
                        <ul className="space-y-2 text-gray-600 text-sm">
                          {tour.inDetail.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-bold text-secondary uppercase tracking-wider text-sm">Included</h4>
                        <ul className="space-y-2 text-gray-600 text-sm">
                          {tour.included.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="space-y-4">
                        <h4 className="font-bold text-secondary uppercase tracking-wider text-sm">Not included</h4>
                        <ul className="space-y-2 text-gray-600 text-sm">
                          {tour.notIncluded.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-bold text-secondary uppercase tracking-wider text-sm">Accommodation</h4>
                        <div className="space-y-4">
                          {tour.accommodations.map((acc, i) => (
                            <div key={i} className="text-sm">
                              <p className="font-bold text-gray-800">{acc.location}</p>
                              <p className="text-gray-600">{acc.name}</p>
                              <a href={`https://${acc.url}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{acc.url}</a>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const DiscoveriesPage = ({ setPage, setSelectedDiscoveryId }: { setPage: (p: Page) => void, setSelectedDiscoveryId: (id: string) => void }) => {
  return (
    <div className="pt-32 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">Discovery Days</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Explore beyond the safari. Tanzania has more to offer.</p>
          <div className="w-24 h-1 bg-primary mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DISCOVERIES.map((item) => (
            <div key={item.id} className="group bg-white rounded-3xl overflow-hidden shadow-md border border-gray-100 hover:shadow-xl transition-all">
              <div className={`h-48 ${item.gradient} flex items-center justify-center text-white p-6 relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-40 bg-cover bg-center group-hover:scale-110 transition-transform duration-700" style={{ backgroundImage: `url(${item.image})` }}></div>
                <h3 className="text-2xl font-serif font-bold text-center relative z-10">{item.title}</h3>
              </div>
              <div className="p-8">
                <p className="text-gray-600 leading-relaxed mb-6">{item.desc}</p>
                <button
                  onClick={() => {
                    setSelectedDiscoveryId(item.id);
                    setPage('discovery-detail');
                    window.scrollTo(0, 0);
                  }}
                  className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all"
                >
                  Learn More <ChevronRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const DiscoveryDetailPage = ({ discoveryId, setPage }: { discoveryId: string, setPage: (p: Page) => void }) => {
  const discovery = DISCOVERIES.find(d => d.id === discoveryId);

  if (!discovery) return null;

  return (
    <div className="pt-32 pb-24 animate-in fade-in duration-700">
      <div className="container mx-auto px-4 max-w-4xl">
        <button
          onClick={() => setPage('discoveries')}
          className="flex items-center gap-2 text-primary font-bold mb-8 hover:gap-4 transition-all"
        >
          ← Back to Discoveries
        </button>

        <div className={`rounded-[2rem] overflow-hidden shadow-2xl mb-12 h-96 ${discovery.gradient} relative flex items-center justify-center text-white`}>
          <div className="absolute inset-0 opacity-40 bg-cover bg-center" style={{ backgroundImage: `url(${discovery.image})` }}></div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold relative z-10 text-center px-4">{discovery.title}</h1>
        </div>

        <div className="space-y-8">
          <p className="text-2xl font-serif text-secondary leading-relaxed italic">
            {discovery.desc}
          </p>
          <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
            {discovery.fullDesc}
          </div>

          <div className="pt-12 border-t border-gray-100">
            <h3 className="text-2xl font-serif font-bold mb-6">Want to visit {discovery.title}?</h3>
            <p className="text-gray-600 mb-8">
              We can include this destination in your custom-made safari itinerary. Contact our experts to start planning.
            </p>
            <a
              href="https://wa.me/255748530366"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-primary hover:bg-accent text-white px-10 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105"
            >
              <MessageCircle size={24} />
              Chat with Us on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

const FAQsPage = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="pt-32 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">Frequently Asked Questions</h1>
          <div className="w-24 h-1 bg-primary mx-auto mt-6"></div>
        </div>

        <div className="space-y-4">
          {FAQS.map((item, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-6 text-left flex justify-between items-center hover:bg-light transition-colors"
              >
                <span className="text-lg font-bold text-secondary pr-8">{item.q}</span>
                <div className={`shrink-0 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}>
                  <ChevronDown size={24} className="text-primary" />
                </div>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-gray-600 leading-relaxed border-t border-gray-50">
                      {item.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AboutPage = ({ setPage }: { setPage: (p: Page) => void }) => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero */}
      <section className="pt-48 pb-32 bg-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-cover bg-center" style={{ backgroundImage: `url(${rhinoImg})` }}></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">About Us</h1>
          <p className="text-xl md:text-2xl text-accent font-light max-w-3xl mx-auto">
            A passionate team dedicated to making your Tanzania dreams come true.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Our Philosophy</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="space-y-8 text-lg text-gray-600 leading-relaxed text-center">
            <p>
              Founded with a deep love for Tanzania's wilderness, Tanzania Tour Expert has grown steadily thanks to the trust of our clients who return year after year, and who recommend us to their loved ones. We are eternally grateful to each and every one of them.
            </p>
            <p>
              Tanzania Tour Expert is more than a company – it is a story of passion, friendship, and a shared love for the African wild. Since our founding, our entire team has been passionately dedicated to the success and growth of our vision: to give you the most authentic Tanzania experience possible.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-light">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-3xl p-12 md:p-20 shadow-xl flex flex-col md:flex-row items-center gap-12 border border-gray-100">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Globe className="text-primary" size={48} />
            </div>
            <div>
              <h2 className="text-3xl font-serif font-bold mb-6">Our Mission</h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                We will amaze you by offering excursions and safaris to discover the wonders of Tanzania: Mount Kilimanjaro, the Northern and Southern parks, and the island of Zanzibar. A choice of destinations, maximum thrills, and memories etched forever.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team (Reused) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Our Team</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="flex justify-center">
            <div className="bg-light p-10 rounded-3xl shadow-lg max-w-md text-center border border-gray-100">
              <img src={princeGodfreyImg} alt="Prince Godfrey Mkaro" className="w-32 h-32 rounded-full mx-auto mb-6 object-cover shadow-inner" />
              <h3 className="text-2xl font-serif font-bold mb-2">Prince Godfrey Mkaro</h3>
              <p className="text-primary font-bold mb-6 uppercase tracking-widest text-sm">CEO and Founder</p>
              <div className="flex items-center justify-center gap-2 text-gray-500 mb-6">
                <Mail size={18} />
                <span>tanzaniatourexpert@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-dark text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8 text-accent">Need a tailor-made safari?</h2>
          <a
            href="https://wa.me/255748530366"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-primary hover:bg-accent text-white px-10 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105"
          >
            <MessageCircle size={24} />
            Chat with Us on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
};

const ContactPage = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const fullName = formData.get('fullName');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const tour = formData.get('tour');
    const dates = formData.get('dates');
    const travelers = formData.get('travelers');
    const message = formData.get('message');

    const text = `Hello! I'm interested in a safari.\n\nName: ${fullName}\nEmail: ${email}\nPhone: ${phone}\nTour: ${tour}\nTravel Dates: ${dates}\nTravelers: ${travelers}\n\nMessage: ${message}`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/255748530366?text=${encodedText}`, '_blank');

    setFormStatus('success');
    e.currentTarget.reset();
    setTimeout(() => setFormStatus('idle'), 5000);
  };

  return (
    <div className="pt-32 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">Get in Touch</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">We'd love to hear from you. Reach us anytime.</p>
          <div className="w-24 h-1 bg-primary mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Contact Info */}
          <div className="space-y-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <MapPin className="text-primary mb-4" size={32} />
                <h3 className="font-bold text-lg mb-2">Address</h3>
                <p className="text-gray-600">Arusha, Tanzania</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <Phone className="text-primary mb-4" size={32} />
                <h3 className="font-bold text-lg mb-2">Phone</h3>
                <p className="text-gray-600">+255 748 530 366</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <Mail className="text-primary mb-4" size={32} />
                <h3 className="font-bold text-lg mb-2">Email</h3>
                <p className="text-gray-600 break-all">tanzaniatourexpert@gmail.com</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <Clock className="text-primary mb-4" size={32} />
                <h3 className="font-bold text-lg mb-2">Hours</h3>
                <p className="text-gray-600">Open 24 hours</p>
              </div>
            </div>

            <div className="bg-secondary p-10 rounded-3xl text-white">
              <h3 className="text-2xl font-serif font-bold mb-6">Quick Contact</h3>
              <a
                href="https://wa.me/255748530366"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-primary hover:bg-accent text-white py-4 rounded-xl font-bold transition-all"
              >
                <MessageCircle size={24} />
                Chat on WhatsApp
              </a>
              <div className="flex justify-center gap-6 mt-8">
                <a href="#" className="text-white/60 hover:text-accent transition-colors"><Facebook size={24} /></a>
                <a href="#" className="text-white/60 hover:text-accent transition-colors"><Instagram size={24} /></a>
                <a href="#" className="text-white/60 hover:text-accent transition-colors"><Youtube size={24} /></a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
            {formStatus === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-4"
              >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <ChevronRight size={40} className="rotate-[-45deg]" />
                </div>
                <h3 className="text-2xl font-serif font-bold">Message Sent!</h3>
                <p className="text-gray-600">Thank you! We'll be in touch within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Full Name</label>
                    <input required name="fullName" type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Email Address</label>
                    <input required name="email" type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Phone Number</label>
                    <input required name="phone" type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="+1 234 567 890" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Tour of Interest</label>
                    <select name="tour" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white">
                      <option>Custom Trip</option>
                      {TOURS.map(t => <option key={t.id}>{t.name}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Travel Dates</label>
                    <input name="dates" type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="e.g. Oct 2025" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Number of Travelers</label>
                    <input name="travelers" type="number" min="1" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="2" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Your Message</label>
                  <textarea name="message" required rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none" placeholder="Tell us about your dream safari..."></textarea>
                </div>
                <button type="submit" className="w-full bg-primary hover:bg-accent text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Map */}
        <div className="space-y-6">
          <h2 className="text-3xl font-serif font-bold text-center">Find Us Here</h2>
          <div className="rounded-3xl overflow-hidden shadow-xl h-[400px] border-4 border-white">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63715.15852504625!2d36.64547926953125!3d-3.372558499999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18371c88f2387393%3A0xbc45396318048f0!2sArusha%2C%20Tanzania!5e0!3m2!1sen!2sus!4v1712850000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [selectedDiscoveryId, setSelectedDiscoveryId] = useState<string>('');

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in', 'fade-in', 'slide-in-from-bottom-4', 'duration-1000');
          entry.target.classList.remove('opacity-0');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('section').forEach(section => {
      section.classList.add('opacity-0');
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [page]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPage={page} setPage={setPage} />

      <main className="flex-grow">
        {page === 'home' && <HomePage setPage={setPage} />}
        {page === 'tours' && <ToursPage />}
        {page === 'discoveries' && <DiscoveriesPage setPage={setPage} setSelectedDiscoveryId={setSelectedDiscoveryId} />}
        {page === 'discovery-detail' && <DiscoveryDetailPage discoveryId={selectedDiscoveryId} setPage={setPage} />}
        {page === 'faqs' && <FAQsPage />}
        {page === 'about' && <AboutPage setPage={setPage} />}
        {page === 'contact' && <ContactPage />}
      </main>

      <Footer setPage={setPage} />
    </div>
  );
}

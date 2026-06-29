export interface Project {
  id: string;
  name: string;
  industry: string;
  img: string;
  color: string;
  title?: string;
  category?: string;
  result?: string;
  deliverables?: string;
  achievement?: string;
  tags?: string[];
  details?: string;
  website?: string;
  isWip?: boolean;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export const CLIENT_DATA: Project[] = [
  { 
    id: 'madiny-tattoo', 
    name: 'Madiny Tattoo Studio', 
    industry: 'Artistic Ink Studio', 
    img: 'https://i.imgur.com/YILrP0F.jpeg', 
    color: 'bg-neutral-900',
    title: 'Brand Resonance Shift',
    category: 'Brand Strategy',
    result: '10M+ Reach',
    achievement: 'Digital Presence',
    deliverables: 'Website development',
    tags: ['Strategy', 'Creative', 'Live'],
    details: 'Am transformat un studio de tatuaj într-o experiență artistică. Printr-un design web minimalist cu accente de neon, am creat o atmosferă cozy și primitoare care reflectă stilul unic al artistului.',
    website: 'https://madiny.tattoo/'
  },
  { 
    id: 'jabdone-gorilla', 
    name: 'Gorilla Fight Club', 
    industry: 'Sports Tech & Branding', 
    img: 'https://i.imgur.com/jHJffJj.png', 
    color: 'bg-red-50',
    title: 'Combat Sports Ecosystem',
    category: 'Digital Product',
    result: 'Community App',
    achievement: 'Brand Authority',
    deliverables: 'Mobile App & Brand Identity',
    tags: ['App', 'Branding', 'WIP'],
    details: 'Un ecosistem digital complet pentru lumea boxului. De la branding vizual la construirea unei întregi comunități de luptători.',
    website: 'https://gorillafightclub.netlify.app/',
    isWip: true
  },
  { 
    id: 'ukiyo', 
    name: 'Ukiyo Beauty Salon București', 
    industry: 'Aesthetic Wellness', 
    img: 'https://i.imgur.com/8f7jh2q.jpeg', 
    color: 'bg-rose-50',
    title: 'Booking Growth Protocol',
    category: 'Performance Marketing',
    result: '+300% Bookings',
    achievement: 'Conversion Opt.',
    deliverables: 'Website + Booking System Integration',
    tags: ['Beauty', 'Ads', 'WIP'],
    details: 'Am creat un spațiu digital unde designul elegant se întâlnește cu funcționalitatea. Platforma reflectă perfect experiența premium din salon, transformând vizitatorii în clienți fideli.',
    website: 'https://ukiyobeautysalon.netlify.app/',
    isWip: true
  },
  { 
    id: 'regal-capital', 
    name: 'Regal Capital', 
    industry: 'Imobiliare Premium', 
    img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200', 
    color: 'bg-slate-50',
    title: 'Real Estate Showcase',
    category: 'Web Platform',
    result: 'Luxury Catalog',
    achievement: 'Digital Property Experience',
    deliverables: 'Website & Brand Strategy',
    tags: ['Real Estate', 'Branding', 'WIP'],
    details: 'Am creat o identitate digitală premium pentru o agenție imobiliară de prestigiu. Un catalog digital de proprietăți de lux, conceput cu un design minimalist, navigare ultra-rapidă și o prezentare vizuală exclusivistă care pune în valoare portofoliul.',
    isWip: true
  }
];
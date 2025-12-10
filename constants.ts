import { ServiceItem, TestimonialItem, GalleryItem, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Before & After', href: '#gallery' },
  { label: 'Pediatric Care', href: '#pediatric' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '/contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'General Dentistry',
    description: 'Preventive care to maintain healthy gums and teeth.',
    items: ['Scaling', 'Polishing', 'Fluoride Varnish'],
  },
  {
    title: 'Dental Decay',
    description: 'Restorations and treatments for damaged teeth.',
    items: ['Temporary Fillings', 'Permanent Fillings', 'Inlay / Onlay', 'Root Canal', 'Crowns', 'Post and Core', 'Tooth Extraction'],
  },
  {
    title: 'Missing Tooth Solutions',
    description: 'Restoring function and aesthetics.',
    items: ['Bridges', 'Removable Partial Denture', 'Flexible Denture', 'Complete Denture'],
  },
  {
    title: 'Cosmetic Dentistry',
    description: 'Enhance your smile with our range of options.',
    items: ['Tooth Jewellery', 'Closing Midline Diastema', 'Veneers (Smile Design)', 'Tooth Whitening', 'Gold Crowns', 'Snap-on Smile'],
  },
  {
    title: 'Retention & Protection',
    description: 'Appliances to protect and align your teeth.',
    items: ['Sports Guard', 'Night Guard', 'Orthodontic Retainers (Fixed & Removable)'],
  },
  {
    title: 'Pediatric Dentistry',
    description: 'Specialized care for our younger patients.',
    items: ['Pit and Fissure Sealant', 'Restoration', 'Pediatric Root Canal', 'Stainless Steel Crowns', 'Space Maintainers'],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Vanessa D',
    quote: 'Excellent services, outstanding work and very friendly staff. Doctor Nilofer and her staff did an amazing job. Made me feel so comfortable during the whole procedure. Probably one of the most friendliest doctor I have ever come across.',
  },
  {
    name: 'Nisar J',
    quote: 'Amazing service, the job was done with perfection. I have been to many clinics, but so far, this is the best experience I have had, all thanks to Dr. Fulayilath. Wishing immense success for this clinic.',
  },
  {
    name: 'Joelene K',
    quote: 'Amazing doctor! Hygienic clinic! Friendly staff! Dr Lovelin kept me relaxed, calm and always made time whenever I needed an appointment! I haven\'t smiled in 27 years due to my teeth and in a matter of 4 weeks I got my smile back!',
  },
  {
    name: 'Madan K',
    quote: 'I would like to thank Dr. Lovelin Paul and her assistant for their outstanding professionalism during my visits to the clinic. At all times I was made to feel at ease and always told what to expect during the procedures.',
  },
  {
    name: 'Mike A',
    quote: 'The Doctor and staff gave their all just to treat me well because my case was terrible. The surgery took almost 2 hours, but I want to thank Dr. Nilofer and her assistant for giving all her efforts to treat me well.',
  },
  {
    name: 'Jeberson J',
    quote: 'Dr. Lovelin Paul is the best dentist in Dubai. Our family & friends have always been satisfied with her services. She always treats patients with a smile and gives good medical advice for teeth problems. The price is also reasonable.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    title: 'Smile Transformation',
    description: 'Full restoration using ceramic veneers.',
    beforeImg: '/images/befor-after/Smile-transform-befor.png',
    afterImg: '/images/befor-after/Smile-transform-after.png',
  },
  {
    title: 'Bridge Work',
    description: 'Restoring missing teeth with a custom bridge.',
    beforeImg: '/images/befor-after/Bridge-Work-befor.png',
    afterImg: '/images/befor-after/Bridge-Work-after.png',
  },
  {
    title: 'Teeth Whitening',
    description: 'Professional whitening for a brighter smile.',
    beforeImg: '/images/befor-after/Teeth-Whitening-befor.png',
    afterImg: '/images/befor-after/TeethWhitening-after.png',
  },
];

export const BEFORE_AFTER_SHOWCASE = [
  {
    title: 'Dental Implants',
    description: 'Implant-supported restoration results.',
    image: '/images/befor-after/dental-implants.webp',
  },
  {
    title: 'Tooth Extraction',
    description: 'Post-extraction healing and aesthetics.',
    image: '/images/befor-after/tooth-extraction.webp',
  },
  {
    title: 'Dental Whitening',
    description: 'Shade improvement with whitening.',
    image: '/images/befor-after/dental-whitening.webp',
  },
  {
    title: 'Dental Care',
    description: 'Routine care and oral hygiene outcomes.',
    image: '/images/befor-after/dental-care.webp',
  },
  {
    title: 'Dental Checkup',
    description: 'Preventive checkup and cleaning.',
    image: '/images/befor-after/dental-checkup.webp',
  },
  {
    title: 'Cleaning & Polishing',
    description: 'Plaque removal and surface polish.',
    image: '/images/befor-after/dental-cleaning-and-polishing.webp',
  },
  {
    title: 'Emergency Services',
    description: 'Urgent dental care outcomes.',
    image: '/images/befor-after/dental-emergency-services.webp',
  },
  {
    title: 'Health Checkup',
    description: 'Comprehensive dental health review.',
    image: '/images/befor-after/dental-health-checkup.webp',
  },
  {
    title: 'Smile Transformation',
    description: 'Veneer-based smile makeover.',
    image: '/images/befor-after/Smile-transform-after.png',
  },
  {
    title: 'Bridge Work',
    description: 'Custom bridge replacement.',
    image: '/images/befor-after/Bridge-Work-after.png',
  },
  {
    title: 'Teeth Whitening',
    description: 'Brightened smile outcome.',
    image: '/images/befor-after/TeethWhitening-after.png',
  },
];

export const CONTACT_INFO = {
  address: 'Office 103, Tower 1, Al Saheel Tower, Ettihad Street, Al Nahda 1, Dubai, United Arab Emirates',
  phone1: '+971 50 937 4577',
  phone2: '+971 4 878 6959',
  email: 'elegantdentalclinic2019@gmail.com',
  mapUrl:
    'https://maps.google.com/maps?q=Office+103,+Tower+1,+Al+Saheel+Tower,+Etihad+Street,+Al+Nahda+1,+Dubai,+United+Arab+Emirates&output=embed',
};

// Brochure (place the PDF in the project-level /public folder)
export const BROCHURE_URL = '/Elegant-Dental-Clinic-Brochure.pdf';
import type { GalleryItem } from '@/types/hospital';

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    title: 'Waiting Lounge',
    subtitle: 'Child-friendly seating & welcome area',
    tag: 'Lobby',
    image: '/assets/gallery/image01.jpg',
    alt: 'Waiting Lounge at City Children & Neonatal Hospital',
    category: 'lobby',
    variant: 'hero',
  },
  {
    title: 'Reception Desk',
    tag: 'Front Desk',
    image: '/assets/gallery/image02.jpg',
    alt: 'Reception Desk at City Children & Neonatal Hospital',
    category: 'lobby',
  },
  {
    title: 'Special Room',
    tag: 'Indoor Ward',
    image: '/assets/gallery/image05.jpg',
    alt: 'Special Room at City Children & Neonatal Hospital',
    category: 'rooms',
  },
  {
    title: 'PICU Unit',
    tag: 'Critical Care',
    image: '/assets/gallery/image06.jpg',
    alt: 'PICU Pediatric Intensive Care Unit',
    category: 'icu',
  },
  {
    title: 'NICU / PICU Entrance',
    tag: 'Newborn ICU',
    image: '/assets/gallery/image07.jpg',
    alt: 'NICU and PICU Entrance Door',
    category: 'icu',
  },
  {
    title: 'Hospital Lobby',
    tag: 'Reception',
    image: '/assets/gallery/image09.jpg',
    alt: 'Hospital Lobby and Cartoon Murals',
    category: 'lobby',
  },
  {
    title: 'Level III NICU Room',
    subtitle: 'Phototherapy, incubators & continuous neonatal monitoring',
    tag: '24/7 Care',
    image: '/assets/gallery/image10.jpg',
    alt: 'NICU Room with Phototherapy and Warmers',
    category: 'icu',
    variant: 'wide',
  },
  {
    title: 'Toy Gallery',
    tag: 'Kids Zone',
    image: '/assets/gallery/image11.jpg',
    alt: 'Toy Gallery Play Shelf for Children',
    category: 'rooms',
  },
];

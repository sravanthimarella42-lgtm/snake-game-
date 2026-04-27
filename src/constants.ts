import { Track } from './types';

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Horizon',
    artist: 'Cyber Synth',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverUrl: 'https://picsum.photos/seed/cyberpunk/400/400'
  },
  {
    id: '2',
    title: 'Digital Pulse',
    artist: 'The Algorithm',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    coverUrl: 'https://picsum.photos/seed/neon/400/400'
  },
  {
    id: '3',
    title: 'Grid Runner',
    artist: 'Vector Flux',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    coverUrl: 'https://picsum.photos/seed/synthwave/400/400'
  }
];

export const GRID_SIZE = 20;
export const INITIAL_SPEED = 150;

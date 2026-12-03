export const plans = [
  { id: 'free', label: 'Free', cents: 0, features: ['Community and private profiles', 'Photo sharing and favorites', 'Free music and previews'] },
  { id: 'plus', label: 'Plus', cents: 900, features: ['Everything in Free', 'Full music catalog', 'Listening history'] },
  { id: 'studio', label: 'Studio', cents: 1900, features: ['Everything in Plus', 'High-resolution photo uploads', 'Up to 1,800 pixels per photo'] }
];

export const creditPacks = [
  { id: 'credits25', credits: 25, cents: 300 },
  { id: 'credits100', credits: 100, cents: 900 },
  { id: 'credits250', credits: 250, cents: 1900 }
];

export const features = [
  { id: 'listeningHistory', name: 'Listening history', description: 'Keep a private list of your recently played tracks.', plan: 'plus' },
  { id: 'highResolution', name: 'High-resolution uploads', description: 'Publish photos up to 1,800 pixels on the longest edge.', plan: 'studio' }
];

export const tracks = [
  { id: 'afterglow', title: 'Afterglow', artist: 'Circuit Atlas', album: 'An Open Window', length: 28, credits: 0, artwork: 'dawn' },
  { id: 'night-transit', title: 'Night Transit', artist: 'Circuit Atlas', album: 'Soft Signals', length: 36, credits: 10, artwork: 'night' },
  { id: 'glass-horizon', title: 'Glass Horizon', artist: 'Sable Current', album: 'Soft Signals', length: 34, credits: 10, artwork: 'ridge' },
  { id: 'paper-moons', title: 'Paper Moons', artist: 'Juniper Vale', album: 'Rooms in Bloom', genre: 'Indie folk', length: 20, credits: 0, artwork: 'lake', audioFile: 'paper-moons.wav' },
  { id: 'soft-focus', title: 'Soft Focus', artist: 'Morrow Field', album: 'Rooms in Bloom', genre: 'Ambient', length: 20, credits: 0, artwork: 'shore', audioFile: 'soft-focus.wav' },
  { id: 'slow-motion', title: 'Slow Motion', artist: 'Velvet Arcade', album: 'Night Windows', genre: 'Dream pop', length: 20, credits: 0, artwork: 'night', audioFile: 'slow-motion.wav' },
  { id: 'blue-hour', title: 'Blue Hour', artist: 'Niko Sol', album: 'Night Windows', genre: 'Downtempo', length: 20, credits: 0, artwork: 'dawn', audioFile: 'blue-hour.wav' },
  { id: 'small-worlds', title: 'Small Worlds', artist: 'Golden Current', album: 'Open Water', genre: 'Electronic', length: 20, credits: 0, artwork: 'ridge', audioFile: 'small-worlds.wav' },
  { id: 'windows-open', title: 'Windows Open', artist: 'Mira North', album: 'Open Water', genre: 'Indie pop', length: 20, credits: 0, artwork: 'lake', audioFile: 'windows-open.wav' },
  { id: 'after-the-rain', title: 'After the Rain', artist: 'Common Weather', album: 'Soft Edges', genre: 'Lo-fi', length: 20, credits: 0, artwork: 'shore', audioFile: 'after-the-rain.wav' },
  { id: 'night-market', title: 'Night Market', artist: 'Kestrel Bloom', album: 'Soft Edges', genre: 'Jazz', length: 20, credits: 0, artwork: 'night', audioFile: 'night-market.wav' },
  { id: 'first-light', title: 'First Light', artist: 'Arden & Elsewhere', album: 'Daybreak Studies', genre: 'Acoustic', length: 20, credits: 0, artwork: 'dawn', audioFile: 'first-light.wav' },
  { id: 'tideline', title: 'Tideline', artist: 'Sora Avenue', album: 'Daybreak Studies', genre: 'Chill electronic', length: 20, credits: 0, artwork: 'shore', audioFile: 'tideline.wav' },
  { id: 'greenhouse', title: 'Greenhouse', artist: 'The Sunday People', album: 'Common Ground', genre: 'Indie rock', length: 20, credits: 0, artwork: 'ridge', audioFile: 'greenhouse.wav' },
  { id: 'parallel-play', title: 'Parallel Play', artist: 'Aster Plaza', album: 'Common Ground', genre: 'Synth pop', length: 20, credits: 0, artwork: 'night', audioFile: 'parallel-play.wav' },
  { id: 'quiet-company', title: 'Quiet Company', artist: 'Lumen Park', album: 'Good Company', genre: 'Neo-soul', length: 20, credits: 0, artwork: 'lake', audioFile: 'quiet-company.wav' },
  { id: 'golden-thread', title: 'Golden Thread', artist: 'Orchard Street', album: 'Good Company', genre: 'Instrumental', length: 20, credits: 0, artwork: 'dawn', audioFile: 'golden-thread.wav' },
  { id: 'small-hours', title: 'Small Hours', artist: 'Blue Postcard', album: 'Postcards Home', genre: 'Ambient pop', length: 20, credits: 0, artwork: 'shore', audioFile: 'small-hours.wav' },
  { id: 'home-again', title: 'Home Again', artist: 'Rin Sato', album: 'Postcards Home', genre: 'Downtempo', length: 20, credits: 0, artwork: 'ridge', audioFile: 'home-again.wav' },
  { id: 'city-gardens', title: 'City Gardens', artist: 'Harborlight', album: 'Night Gardens', genre: 'Electronic', length: 20, credits: 0, artwork: 'night', audioFile: 'city-gardens.wav' },
  { id: 'cloud-dancer', title: 'Cloud Dancer', artist: 'Kevin MacLeod', album: 'Transitions', genre: 'Electronica', length: 220, credits: 0, artwork: 'dawn', audioFile: 'cloud-dancer.mp3', license: 'CC BY 4.0', sourceUrl: 'https://incompetech.com/music/royalty-free/index.html?isrc=USUAN2300007&Search=Search' },
  { id: 'mesmerizing-galaxy', title: 'Mesmerizing Galaxy', artist: 'Kevin MacLeod', album: 'Wonders of Other Worlds', genre: 'Electronica', length: 93, credits: 0, artwork: 'night', audioFile: 'mesmerizing-galaxy.mp3', license: 'CC BY 4.0', sourceUrl: 'https://incompetech.com/music/royalty-free/index.html?isrc=USUAN2300011&Search=Search' },
  { id: 'southern-gothic', title: 'Southern Gothic', artist: 'Kevin MacLeod', album: 'Rock Classic', genre: 'Contemporary', length: 147, credits: 0, artwork: 'ridge', audioFile: 'southern-gothic.mp3', license: 'CC BY 4.0', sourceUrl: 'https://incompetech.com/music/royalty-free/index.html?isrc=USUAN2300004&Search=Search' },
  { id: 'morning', title: 'Morning', artist: 'Kevin MacLeod', album: 'Bright Piano', genre: 'Contemporary', length: 153, credits: 0, artwork: 'lake', audioFile: 'morning.mp3', license: 'CC BY 4.0', sourceUrl: 'https://incompetech.com/music/royalty-free/index.html?isrc=USUAN2300003&Search=Search' }
];

export const popularArtists = [
  { name: 'Taylor Swift', url: 'https://open.spotify.com/artist/06HL4z0CvFAxyc27GXpf02' },
  { name: 'Beyoncé', url: 'https://open.spotify.com/artist/6vWDO969PvNqNYHIOW5v0m' },
  { name: 'Kendrick Lamar', url: 'https://open.spotify.com/artist/2YZyLoL8N0Wb9xBt1NhZWg' },
  { name: 'Billie Eilish', url: 'https://open.spotify.com/artist/6qqNVTkY8uBg9cP3Jd7DAH' },
  { name: 'Ariana Grande', url: 'https://open.spotify.com/artist/66CXWjxzNUsdJxJ2JdwvnR' },
  { name: 'Sabrina Carpenter', url: 'https://open.spotify.com/artist/74KM79TiuVKeVCqs8QtB0B' }
];

export const popularSongs = {
  source: 'Billboard Hot 100',
  week: 'December 5, 2026',
  url: 'https://www.billboard.com/charts/hot-100/',
  songs: [
    { rank: 1, title: "Choosin' Texas", artist: 'Ella Langley' },
    { rank: 2, title: 'All I Want For Christmas Is You', artist: 'Mariah Carey' },
    { rank: 3, title: 'Last Christmas', artist: 'Wham!' }
  ]
};

export const collection = [
  { id: 'lake', title: 'Still water', place: 'From the Field Notes collection', alt: 'A cabin and mountains reflected in a still lake' },
  { id: 'shore', title: 'The long way home', place: 'From the Field Notes collection', alt: 'Boats on a calm lake surrounded by mountains' },
  { id: 'ridge', title: 'Above the tree line', place: 'From the Field Notes collection', alt: 'Rocky mountains rising above a green valley' }
];

export function eligible(plan, minimum) {
  const rank = plans.findIndex(item => item.id === plan);
  const required = plans.findIndex(item => item.id === minimum);
  return rank !== -1 && required !== -1 && rank >= required;
}

export function canPlay(account, track) {
  return track.credits === 0 || eligible(account?.plan, 'plus') || Boolean(account?.unlocked?.includes(track.id));
}

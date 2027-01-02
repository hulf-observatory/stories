// Addresses of the other Observatory sites. Each has a build-time override so a local
// checkout can point at a dev server (e.g. VITE_MAPS_URL=http://127.0.0.1:8124).
const trim = (u) => u.replace(/\/$/, '');

// The main site (home, About, Disclaimer)
export const SITE_URL = trim(import.meta.env.VITE_SITE_URL || 'https://hyderabad.urbanobservatory.in');

// Tools (this site's sibling / this site)
export const TOOLS_URL = trim(import.meta.env.VITE_TOOLS_URL || 'https://hyderabad.urbanobservatory.in/tools') + '/';

// Stories & datasets
export const STORIES_URL = trim(import.meta.env.VITE_STORIES_URL || 'https://hyderabad.urbanobservatory.in/stories') + '/';

// Spatial Data Repository (map viewer)
export const MAPS_URL = trim(import.meta.env.VITE_MAPS_URL || 'https://hyderabad.urbanobservatory.in/maps');

// City Timeline (archive maps side by side); keeps its trailing slash: it is linked as-is
export const TIMELINE_URL = trim(import.meta.env.VITE_TIMELINE_URL || 'https://hyderabad.urbanobservatory.in/timeline') + '/';

// The open-data site (catalogue, downloads)
export const DATA_URL = trim(import.meta.env.VITE_DATA_URL || 'https://hyderabad.urbanobservatory.in/data') + '/';

// Header / mobile nav shared by the tools and stories sites. `current` marks this site's entry,
// which is rendered as an in-app link to "/".
export const SITE_NAV = [
  { key: 'live', label: 'Live', href: SITE_URL + '/live/' },
  { key: 'layers', label: 'Layers', href: MAPS_URL + '/' },
  { key: 'tools', label: 'Tools', href: TOOLS_URL },
  { key: 'stories', label: 'Stories', href: STORIES_URL },
  { key: 'contribute', label: 'Contribute', href: SITE_URL + '/contribute/' },
  { key: 'data', label: 'Data access', href: DATA_URL },
  { key: 'about', label: 'About', href: SITE_URL + '/about' },
];

// Listed under "Tools" in the header: the atlases and the timeline, which have no menu item of their own
export const TOOLS_SUB = [
  { label: 'Lake Atlas', href: SITE_URL + '/lakes/' },
  { label: 'Accessibility Atlas', href: SITE_URL + '/access/' },
  { label: 'City Timeline', href: TIMELINE_URL },
];

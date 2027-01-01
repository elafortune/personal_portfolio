import { useEffect, useState } from 'react';

// Detail pages use hash routes (#/projets/<id>, #/parcours/<id>): each page has a
// shareable address and the browser Back button works, on any static host.
const parse = () => {
  const match = window.location.hash.match(/^#\/(projets|parcours)\/([\w-]+)$/);
  return match ? { page: match[1], id: match[2] } : { page: 'home', id: null };
};

export const projectHref = (id) => `#/projets/${id}`;
export const experienceHref = (id) => `#/parcours/${id}`;

let homeScroll = 0;

export function useHashRoute() {
  const [route, setRoute] = useState(parse);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    const onChange = () => {
      const next = parse();
      setRoute((current) => {
        if (current.page === 'home' && next.page !== 'home') homeScroll = window.scrollY;
        return current.page === next.page && current.id === next.id ? current : next;
      });
    };
    // A click on a section link goes to that section; only Back restores the old position.
    const onClick = (e) => {
      const href = e.target.closest?.('a')?.getAttribute('href');
      if (href?.startsWith('#') && !href.startsWith('#/')) homeScroll = 0;
    };
    window.addEventListener('hashchange', onChange);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('hashchange', onChange);
      document.removeEventListener('click', onClick);
    };
  }, []);

  useEffect(() => {
    if (route.page !== 'home') {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const target = window.location.hash.length > 1 && document.getElementById(window.location.hash.slice(1));
    if (homeScroll) window.scrollTo({ top: homeScroll, behavior: 'instant' });
    else if (target) target.scrollIntoView({ behavior: 'instant' });
    homeScroll = 0;
  }, [route]);

  return route;
}

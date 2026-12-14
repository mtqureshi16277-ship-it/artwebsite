import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';

export function ScrollManager() {
  const {pathname, hash} = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const frame = window.requestAnimationFrame(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({behavior: 'smooth', block: 'start'});
        }
      });
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo({top: 0, behavior: 'smooth'});
  }, [pathname, hash]);

  return null;
}

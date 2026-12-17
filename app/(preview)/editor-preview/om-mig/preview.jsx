'use client';
import { useEffect } from 'react';
import { useLivePreview } from '@payloadcms/live-preview-react';
import AboutPage from '../../../AboutPage';
import SiteHeader from '../../../SiteHeader';
import SiteFooter from '../../../SiteFooter';
import routeStyles from '../../../route-styles.json';

export default function Preview({ initialData, navigation, html, cvDefaults }) {
  const { data } = useLivePreview({ initialData, depth: 1, apiRoute: '/api/payload', serverURL: typeof window === 'undefined' ? '' : window.location.origin });
  useEffect(() => {
    const labels = { aboutIntroduction: 'Rediger teksten ved siden af portrættet', aboutPortrait: 'Skift portrættet', aboutProfessionalHeading: 'Rediger overskriften til uddannelse og erfaring', aboutProfessional: 'Rediger teksten om uddannelse og erfaring', heroTitle: 'Rediger overskriften', heroImage: 'Skift topbilledet', aboutCvImage: 'Skift baggrundsbilledet bag CV' };
    const fields = [...document.querySelectorAll('[data-visual-field]')];
    for (const field of fields) {
      field.tabIndex = 0;
      field.setAttribute('role', 'button');
      field.setAttribute('aria-label', labels[field.dataset.visualField] || 'Rediger CV-indhold');
    }
    const select = (event) => {
      const field = event.target.closest('[data-visual-field]');
      if (!field || (!labels[field.dataset.visualField] && !/^widget[a-z0-9]+Text$/.test(field.dataset.visualField))) return;
      if (event.type === 'keydown' && !['Enter', ' '].includes(event.key)) return;
      event.preventDefault();
      window.parent.postMessage({ type: 'lene-visual-select', field: field.dataset.visualField }, window.location.origin);
    };
    document.addEventListener('click', select); document.addEventListener('keydown', select);
    return () => { document.removeEventListener('click', select); document.removeEventListener('keydown', select); };
  }, [data]);
  return <><link rel="stylesheet" href={routeStyles.interior} /><SiteHeader path="/om-mig/" navigation={navigation} /><div id="Wrapper"><AboutPage html={html} content={data} visualPreview cvDefaults={cvDefaults} /></div><SiteFooter /></>;
}

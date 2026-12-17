'use client';
import { useEffect } from 'react';
import { useLivePreview } from '@payloadcms/live-preview-react';
import TreatmentPage from '../../../../TreatmentPage';
import SiteHeader from '../../../../SiteHeader';
import SiteFooter from '../../../../SiteFooter';
import routeStyles from '../../../../route-styles.json';
export default function Preview({ initialData, navigation, html, defaults, path, page, extraDefaults }) {
  const { data } = useLivePreview({ initialData, depth: 1, apiRoute: '/api/payload', serverURL: typeof window === 'undefined' ? '' : window.location.origin });
  useEffect(() => {
    for (const field of document.querySelectorAll('[data-visual-field]')) { field.tabIndex = 0; field.setAttribute('role', 'button'); const match = field.dataset.visualField.match(/^row(\d+)(Text|Image)$/); const labels = { heroImage: 'topbillede', heroTitle: 'overskrift øverst', ctaTitle: 'bookingoverskrift', ctaBody: 'bookingtekst', ctaButton: 'bookingknap' }; field.setAttribute('aria-label', match ? `Rediger ${match[2] === 'Image' ? 'billede' : 'tekst'} i afsnit ${match[1]}` : `Rediger ${labels[field.dataset.visualField] || 'indhold'}`); }
    const select = (event) => { const field = event.target.closest?.('[data-visual-field]'); if (!field || (event.type === 'keydown' && !['Enter', ' '].includes(event.key))) return; event.preventDefault(); event.stopPropagation(); window.parent.postMessage({ type: 'lene-visual-select', field: field.dataset.visualField }, window.location.origin); };
    document.addEventListener('click', select); document.addEventListener('keydown', select);
    return () => { document.removeEventListener('click', select); document.removeEventListener('keydown', select); };
  }, [data]);
  return <><link rel="stylesheet" href={routeStyles.interior} /><SiteHeader path={`/${path}/`} navigation={navigation} /><TreatmentPage html={html} content={data} defaults={defaults} page={page} extraDefaults={extraDefaults} visualPreview /><SiteFooter /></>;
}

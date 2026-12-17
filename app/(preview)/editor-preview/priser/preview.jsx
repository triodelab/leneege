'use client';
import { useEffect } from 'react';
import { useLivePreview } from '@payloadcms/live-preview-react';
import PricingPage from '../../../PricingPage';
import SiteHeader from '../../../SiteHeader';
import SiteFooter from '../../../SiteFooter';
import routeStyles from '../../../route-styles.json';
export default function Preview({ initialData, consultation, navigation, html }) {
  const { data } = useLivePreview({ initialData, depth: 1, apiRoute: '/api/payload', serverURL: typeof window === 'undefined' ? '' : window.location.origin });
  useEffect(() => {
    const labels = { firstTitle: 'Første konsultation – overskrift', priceSentence: 'Første konsultation – prislinje', firstBody: 'Første konsultation – beskrivelse', nextTitle: 'Opfølgende konsultation – overskrift', nextPriceSentence: 'Opfølgende konsultation – prislinje', nextBody: 'Opfølgende konsultation – beskrivelse', bookingLabel: 'Bookingknappernes tekst', note: 'Tekst under priskortene', heroImage: 'topbillede', heroTitle: 'overskrift på topbilledet' };
    for (const field of document.querySelectorAll('[data-visual-field]')) { field.tabIndex = 0; field.setAttribute('role', 'button'); field.setAttribute('aria-label', `Rediger ${labels[field.dataset.visualField]}`); }
    const select = (event) => { const field = event.target.closest?.('[data-visual-field]'); if (!field || !labels[field.dataset.visualField] || (event.type === 'keydown' && !['Enter', ' '].includes(event.key))) return; event.preventDefault(); event.stopPropagation(); window.parent.postMessage({ type: 'lene-visual-select', field: field.dataset.visualField }, window.location.origin); };
    document.addEventListener('click', select); document.addEventListener('keydown', select);
    return () => { document.removeEventListener('click', select); document.removeEventListener('keydown', select); };
  }, [data]);
  return <><link rel="stylesheet" href={routeStyles.interior} /><SiteHeader path="/priser/" navigation={navigation} /><PricingPage html={html} content={data} consultation={consultation} visualPreview /><SiteFooter /></>;
}

'use client';
import { useEffect } from 'react';
import { useLivePreview } from '@payloadcms/live-preview-react';
import WidgetPage from '../../../../WidgetPage';
import ContactPage from '../../../../ContactPage';
import SiteHeader from '../../../../SiteHeader';
import SiteFooter from '../../../../SiteFooter';
import routeStyles from '../../../../route-styles.json';
export default function Preview({ initialData, navigation, html, defaults, page }) {
  const { data } = useLivePreview({ initialData, depth: 1, apiRoute: '/api/payload', serverURL: typeof window === 'undefined' ? '' : window.location.origin });
  useEffect(() => {
    for (const field of document.querySelectorAll('[data-visual-field]')) { field.tabIndex = 0; field.setAttribute('role', 'button'); field.setAttribute('aria-label', 'Rediger indhold'); }
    const select = (event) => { const field = event.target.closest?.('[data-visual-field]'); if (!field || (event.type === 'keydown' && !['Enter', ' '].includes(event.key))) return; event.preventDefault(); event.stopPropagation(); window.parent.postMessage({ type: 'lene-visual-select', field: field.dataset.visualField }, window.location.origin); };
    document.addEventListener('click', select); document.addEventListener('keydown', select);
    return () => { document.removeEventListener('click', select); document.removeEventListener('keydown', select); };
  }, [data]);
  return <><link rel="stylesheet" href={routeStyles.interior} /><SiteHeader path={`/${page.path}/`} navigation={navigation} />{page.path === 'kontakt' ? <ContactPage html={html} content={data} visualPreview /> : <WidgetPage html={html} page={page} content={data} defaults={defaults} visualPreview />}<SiteFooter /></>;
}

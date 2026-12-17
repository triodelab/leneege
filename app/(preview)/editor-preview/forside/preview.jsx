'use client';
import { useEffect } from 'react';
import { useLivePreview } from '@payloadcms/live-preview-react';
import Homepage from '../../../Homepage';
import SiteHeader from '../../../SiteHeader';
import SiteFooter from '../../../SiteFooter';
import PreviewNotes from './PreviewNotes';
import { homepageSections } from '../../../../cms/homepage-fields';

const visualLabels = Object.fromEntries(homepageSections.flatMap((section) => [...(section.rich || []), ...(section.images || []), ...(section.text || []), ...(section.imageBlocks ? [[section.imageBlocks, 'ekstra billeder']] : [])].map(([key, label]) => [key, `${section.label}: ${label}`])));

export default function Preview({ initialData, navigation }) {
  const { data } = useLivePreview({ initialData, depth: 1, apiRoute: '/api/payload', serverURL: typeof window === 'undefined' ? '' : window.location.origin });
  useEffect(() => {
    const elements = [...document.querySelectorAll('[data-visual-field]')];
    for (const element of elements) { element.setAttribute('role', 'button'); element.tabIndex = 0; const field = element.dataset.visualField; element.setAttribute('aria-label', `Rediger ${visualLabels[field] || (field === 'heading' || field === 'richHeading' ? 'overskrift' : field === 'richBody' ? 'introduktionstekst' : field === 'imageBlocks' || field === 'credentialLogos' ? 'billeder' : 'afsnit ' + field.slice(-1))}`); }
    const select = (event) => {
      const field = event.target.closest?.('[data-visual-field]');
      if (document.body.dataset.noteMode === 'true' || event.target.closest?.('[data-note-control]') || !field || (event.type === 'keydown' && !['Enter', ' '].includes(event.key))) return;
      event.preventDefault(); event.stopPropagation();
      window.parent.postMessage({ type: 'lene-visual-select', field: field.dataset.visualField }, window.location.origin);
    };
    document.addEventListener('click', select); document.addEventListener('keydown', select);
    return () => { document.removeEventListener('click', select); document.removeEventListener('keydown', select); };
  }, [data]);
  return <><SiteHeader path="/" navigation={navigation} /><div id="Wrapper"><div className="hero-offset" aria-hidden="true"/><Homepage intro={data} visualPreview /></div><SiteFooter /><PreviewNotes /></>;
}

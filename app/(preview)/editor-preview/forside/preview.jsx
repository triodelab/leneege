'use client';
import { useEffect } from 'react';
import { useLivePreview } from '@payloadcms/live-preview-react';
import Homepage from '../../../Homepage';
import SiteHeader from '../../../SiteHeader';
import SiteFooter from '../../../SiteFooter';
import PreviewNotes from './PreviewNotes';

export default function Preview({ initialData }) {
  const { data } = useLivePreview({ initialData, depth: 0, apiRoute: '/api/payload', serverURL: typeof window === 'undefined' ? '' : window.location.origin });
  useEffect(() => {
    const elements = [...document.querySelectorAll('[data-visual-field]')];
    for (const element of elements) { element.setAttribute('role', 'button'); element.tabIndex = 0; element.setAttribute('aria-label', `Rediger ${element.dataset.visualField === 'heading' ? 'overskrift' : 'afsnit ' + element.dataset.visualField.slice(-1)}`); }
    const select = (event) => {
      const field = event.target.closest?.('[data-visual-field]');
      if (document.body.dataset.noteMode === 'true' || event.target.closest?.('[data-note-control]') || !field || (event.type === 'keydown' && !['Enter', ' '].includes(event.key))) return;
      event.preventDefault(); event.stopPropagation();
      window.parent.postMessage({ type: 'lene-visual-select', field: field.dataset.visualField }, window.location.origin);
    };
    document.addEventListener('click', select); document.addEventListener('keydown', select);
    return () => { document.removeEventListener('click', select); document.removeEventListener('keydown', select); };
  }, []);
  return <><SiteHeader path="/" /><div id="Wrapper"><div className="hero-offset" aria-hidden="true"/><Homepage intro={data} visualPreview /></div><SiteFooter /><PreviewNotes /></>;
}

'use client';
import { useEffect } from 'react';
import { useLivePreviewContext } from '@payloadcms/ui';
import { homepageVisualKeys } from './homepage-fields';

const fields = new Set(['heading', 'paragraph1', 'paragraph2', 'paragraph3', 'paragraph4', 'richHeading', 'richBody', 'imageBlocks', 'aboutIntroduction', 'aboutPortrait', 'aboutProfessionalHeading', 'aboutProfessional', 'aboutCvImage', 'firstTitle', 'priceSentence', 'firstBody', 'nextTitle', 'nextBody', 'bookingLabel', 'note', 'heroTitle', 'heroImage', 'ctaTitle', 'ctaBody', 'ctaButton', 'articleTitle', 'articleBody', 'featuredImage', 'contactDetails', 'title', 'body', 'image', ...homepageVisualKeys]);
export function VisualPreviewBridge() {
  const { iframeRef, url, isLivePreviewEnabled, setIsLivePreviewing } = useLivePreviewContext();
  useEffect(() => {
    const mode = new URL(window.location.href).searchParams.get('visualEdit');
    if (isLivePreviewEnabled && url && (mode === '1' || mode === '0')) setIsLivePreviewing(mode === '1');
  }, [url, isLivePreviewEnabled, setIsLivePreviewing]);
  useEffect(() => {
    function receive(event) {
      if (event.origin !== window.location.origin || event.source !== iframeRef.current?.contentWindow) return;
      const { type, field } = event.data || {};
      if (type !== 'lene-visual-select' || (!fields.has(field) && !['nextPriceSentence', 'ctaImage'].includes(field) && !/^row[1-9][0-9]?(Text|Image)$/.test(field) && !/^widget[a-z0-9]+(Text|Title|Image|Label|Url)$/.test(field))) return;
      const actualField = field === 'heading' ? 'richHeading' : field.startsWith('paragraph') ? 'richBody' : field;
      const wrapper = document.getElementById(`field-${actualField}`) || document.querySelector(`[data-field-path="${actualField}"]`);
      const collapsed = wrapper?.closest('.collapsible--collapsed');
      collapsed?.querySelector('.collapsible__toggle')?.click();
      const focusField = () => {
        const input = wrapper?.matches('input, textarea') ? wrapper : wrapper?.querySelector('input, textarea, [contenteditable="true"]');
        (input || wrapper)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
        input?.focus({ preventScroll: true });
      };
      if (collapsed) window.setTimeout(focusField, 320); else focusField();
    }
    window.addEventListener('message', receive);
    return () => window.removeEventListener('message', receive);
  }, [iframeRef]);
  return null;
}

'use client';
import { useEffect } from 'react';
import { useLivePreviewContext } from '@payloadcms/ui';

const fields = new Set(['heading', 'paragraph1', 'paragraph2', 'paragraph3', 'paragraph4']);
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
      if (type !== 'lene-visual-select' || !fields.has(field)) return;
      const wrapper = document.getElementById(`field-${field}`);
      const input = wrapper?.matches('input, textarea') ? wrapper : wrapper?.querySelector('input, textarea');
      (input || wrapper)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      input?.focus({ preventScroll: true });
    }
    window.addEventListener('message', receive);
    return () => window.removeEventListener('message', receive);
  }, [iframeRef]);
  return null;
}

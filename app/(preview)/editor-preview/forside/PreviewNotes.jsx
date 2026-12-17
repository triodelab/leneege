'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const api = '/api/payload/design-notes';
export default function PreviewNotes() {
  const [notes, setNotes] = useState([]);
  const [placing, setPlacing] = useState(false);
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  async function refresh() {
    const r = await fetch(`${api}?where[page][equals]=forside&limit=100`, { credentials: 'same-origin', cache: 'no-store' });
    if (!r.ok) throw new Error('Could not load notes');
    setNotes((await r.json()).docs);
  }
  useEffect(() => { refresh().catch(() => setError('Noterne kunne ikke indlæses.')); }, []);
  useEffect(() => {
    document.body.dataset.noteMode = placing ? 'true' : 'false';
    function place(event) {
      if (!placing || (event.type === 'keydown' && !['Enter', ' '].includes(event.key))) return;
      const field = event.target.closest?.('[data-visual-field]');
      if (!field || event.target.closest('[data-note-control]')) return;
      if (!['heading', 'paragraph1', 'paragraph2', 'paragraph3', 'paragraph4', 'richHeading', 'richBody'].includes(field.dataset.visualField)) { setError('Noter kan tilføjes til introduktionens tekst og overskrift.'); return; }
      event.preventDefault(); event.stopImmediatePropagation();
      const paragraph = field.dataset.visualField === 'richBody' ? event.target.closest?.('p') : null;
      const paragraphs = paragraph ? [...field.querySelectorAll('p')] : [];
      const noteField = field.dataset.visualField === 'richHeading' ? 'heading' : field.dataset.visualField === 'richBody' ? `paragraph${Math.min(4, Math.max(1, paragraphs.indexOf(paragraph) + 1))}` : field.dataset.visualField;
      const rect = (paragraph || field).getBoundingClientRect();
      const clamp = (n) => Math.max(0, Math.min(1, n));
      setDraft({ field: noteField, x: event.type === 'click' ? clamp((event.clientX - rect.left) / rect.width) : .5, y: event.type === 'click' ? clamp((event.clientY - rect.top) / rect.height) : .5, note: '', status: 'open' });
      setPlacing(false);
    }
    document.addEventListener('click', place, true); document.addEventListener('keydown', place, true);
    return () => { delete document.body.dataset.noteMode; document.removeEventListener('click', place, true); document.removeEventListener('keydown', place, true); };
  }, [placing]);
  useEffect(() => {
    if (!draft) return;
    const previous = document.activeElement;
    function onKey(event) {
      if (event.key === 'Escape') { setDraft(null); setError(''); }
      if (event.key !== 'Tab') return;
      const controls = [...document.querySelectorAll('.lene-note-dialog textarea, .lene-note-dialog button')];
      const first = controls[0], last = controls.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); previous?.focus?.(); };
  }, [Boolean(draft)]);
  async function save() {
    if (saving) return;
    if (!draft.note.trim()) { setError('Skriv en note før du gemmer.'); return; }
    setError('');
    setSaving(true);
    try {
      const { id, field, x, y, note, status } = draft;
      const r = await fetch(id ? `${api}/${id}` : api, { method: id ? 'PATCH' : 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ page: 'forside', field, x, y, note, status }) });
      if (!r.ok) throw new Error();
      const { doc } = await r.json();
      if (!doc) throw new Error();
      setNotes((current) => id ? current.map((item) => item.id === id ? doc : item) : [doc, ...current]);
      setDraft(null);
    } catch { setError('Kunne ikke bekræfte, at noten blev gemt. Kontrollér notelisten før du prøver igen.'); }
    finally { setSaving(false); }
  }
  return <>
    <div className="lene-note-tools" data-note-control><button type="button" onClick={() => { setPlacing(!placing); setError(''); }}>{placing ? 'Annuller note' : 'Tilføj note'}</button><details><summary>Noter ({notes.length})</summary><ul>{notes.map((note, index) => <li key={note.id}><button type="button" onClick={() => { setError(''); setDraft(note); }}>{index + 1}. {note.note.slice(0, 60)}{note.status === 'resolved' ? ' (løst)' : ''}</button></li>)}</ul></details>{placing && <span>Vælg en overskrift eller et afsnit.</span>}{error && !draft && <span role="alert">{error}</span>}</div>
    {notes.map((note, index) => {
      const paragraphs = document.querySelectorAll('[data-visual-field="richBody"] p');
      const anchor = document.querySelector(`[data-note-anchor="${note.field}"]`) || (note.field === 'heading' ? document.querySelector('[data-visual-field="richHeading"]') : paragraphs[Math.min(paragraphs.length - 1, Number(note.field.slice(-1)) - 1)]);
      return anchor ? createPortal(<button data-note-control type="button" className={`lene-note-pin ${note.status === 'resolved' ? 'lene-note-pin--resolved' : ''}`} style={{ left: `${note.x * 100}%`, top: `${note.y * 100}%` }} onClick={(event) => { event.stopPropagation(); setError(''); setDraft(note); }} aria-label={`Åbn note ${index + 1}`}>{index + 1}</button>, anchor, String(note.id)) : null;
    })}
    {draft && <div className="lene-note-overlay" data-note-control><div className="lene-note-dialog" role="dialog" aria-modal="true" aria-labelledby="lene-note-title"><h2 id="lene-note-title">{draft.id ? 'Designnote' : 'Ny designnote'}</h2><p>Noten er kun synlig for indloggede redaktører.</p><label htmlFor="lene-note-text">Note</label><textarea autoFocus id="lene-note-text" maxLength={2000} value={draft.note} onChange={(e) => setDraft({ ...draft, note: e.target.value })}/>{error && <p role="alert">{error}</p>}<div className="lene-note-actions"><button type="button" onClick={save} disabled={saving}>{saving ? 'Gemmer…' : 'Gem note'}</button>{draft.id && <button type="button" onClick={() => setDraft({ ...draft, status: draft.status === 'open' ? 'resolved' : 'open' })}>{draft.status === 'open' ? 'Markér som løst' : 'Genåbn'}</button>}<button type="button" onClick={() => { setDraft(null); setError(''); }}>Luk</button></div><small>Status: {draft.status === 'open' ? 'Åben' : 'Løst'}{draft.id ? ' – gem for at opdatere.' : ''}</small></div></div>}
  </>;
}

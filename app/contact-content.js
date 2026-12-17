function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

export function contactValues(html, contact) {
  if (!contact) return html;
  const phone = contact.phone || '+45 27 50 92 62';
  const email = contact.email || 'lene@vanloesekropsterapi.dk';
  const address = contact.address || 'Vanløse Kropsterapi\nJernbane Allé 34, st.\n2720 Vanløse';
  return html.replace('<a href="tel:+4527509262">+45 27 50 92 62</a>', `<a href="tel:${escapeHtml(phone.replace(/[^+0-9]/g, ''))}">${escapeHtml(phone)}</a>`)
    .replace('Vanløse Kropsterapi<br/>Jernbane Allé 34, st.<br/>2720 Vanløse', escapeHtml(address).replace(/\r?\n/g, '<br/>'))
    .replace('href="mailto:lene@vanloesekropsterapi.dk" rel="noopener noreferrer" target="_blank">lene@vanloesekropsterapi.dk', `href="mailto:${escapeHtml(email)}" rel="noopener noreferrer" target="_blank">${escapeHtml(email)}`);
}

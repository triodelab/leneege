import EditableRichText, { hasRichText } from './EditableRichText';
import { contactDetailsDefault } from '../cms/contact-defaults';
import WidgetPage from './WidgetPage';

export default function ContactPage({ html, content = {}, visualPreview = false }) {
  const start = html.indexOf('<section class="elementor-section elementor-top-section elementor-element elementor-element-a8f1451');
  if (start < 0) throw new Error('Contact page markup has changed.');
  const top = html.slice(0, start).replace(/<main\b[^>]*>/, '<div class="elementor elementor-75">') + '</div>';
  return <div id="Wrapper" tabIndex={-1}>
    <WidgetPage html={top} page={{ path: 'kontakt' }} content={content} visualPreview={visualPreview} fragment enableHero />
    <main id="main" className="contact-details"><div className="contact-details-inner" data-visual-field={visualPreview ? 'contactDetails' : undefined}>
      <div className="contact-icons" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M6.6 2h3l1.4 4.5-2 1.7a15.4 15.4 0 0 0 6.8 6.8l1.7-2L22 14.4v3A3.6 3.6 0 0 1 18.2 21C9.9 20.5 3.5 14.1 3 5.8A3.6 3.6 0 0 1 6.6 2Z" /></svg>
        <svg viewBox="0 0 24 24"><path d="M21.8 2.2a1.4 1.4 0 0 0-1.5-.3L2.9 9.6a1.4 1.4 0 0 0 .2 2.7l7.1 1.5 1.5 7.1a1.4 1.4 0 0 0 2.7.2l7.7-17.4a1.4 1.4 0 0 0-.3-1.5Z" /></svg>
        <svg viewBox="0 0 24 24"><path d="M3 4h18a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm9 9L3 6v2l9 7 9-7V6l-9 7Z" /></svg>
      </div>
      <EditableRichText data={hasRichText(content.contactDetails) ? content.contactDetails : contactDetailsDefault} /></div></main>
  </div>;
}

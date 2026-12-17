import EditableRichText, { hasRichText } from './EditableRichText';
import { contactDetailsDefault } from '../cms/contact-defaults';
import WidgetPage from './WidgetPage';

export default function ContactPage({ html, content = {}, visualPreview = false }) {
  const start = html.indexOf('<section class="elementor-section elementor-top-section elementor-element elementor-element-a8f1451');
  if (start < 0) throw new Error('Contact page markup has changed.');
  const top = html.slice(0, start).replace(/<main\b[^>]*>/, '<div class="elementor elementor-75">') + '</div>';
  return <div id="Wrapper" tabIndex={-1}>
    <WidgetPage html={top} page={{ path: 'kontakt' }} content={content} visualPreview={visualPreview} fragment enableHero />
    <main id="main" className="contact-details"><div className="contact-details-inner" data-visual-field={visualPreview ? 'contactDetails' : undefined}><EditableRichText data={hasRichText(content.contactDetails) ? content.contactDetails : contactDetailsDefault} /></div></main>
  </div>;
}

import { bookingHref, buttonLabel } from "./booking";
import EditableRichText, { hasRichText } from './EditableRichText';
import { pricingDefaults as defaults, pricingNoteDefault } from '../cms/pricing-defaults';
import { withFirstVisitValues } from './consultation';
import WidgetPage from './WidgetPage';

export default function PricingPage({ html, content = {}, consultation = {}, visualPreview = false }) {
  const start = html.indexOf('<section class="elementor-section elementor-top-section elementor-element elementor-element-789dcf1');
  const end = html.lastIndexOf('</main>');
  if (start < 0 || end < start) throw new Error('Pricing page markup has changed.');
  const cards = [
    { key: 'first', id: '8ca4f8b', heading: '3767578', divider: '94f6da5', body: 'f6ecb8a', button: '828cf9c' },
    { key: 'next', id: '719df40', heading: 'e706f82', divider: 'ca4bceb', body: 'b9979d2', button: 'e0e6f92' },
  ];
  return <div id="Wrapper" tabIndex={-1}>
    <WidgetPage html={html.slice(0, start).replace('<main class="elementor elementor-99" data-elementor-id="99" data-elementor-type="wp-page" id="main">', '<div class="elementor elementor-99">') + '</div>'} page={{ path: 'priser' }} content={content} visualPreview={visualPreview} fragment enableHero />
    <main className="elementor elementor-99 pricing-editable" data-layout={content.layout || 'columns'}>
      <section className="elementor-section elementor-top-section elementor-element elementor-element-789dcf1 elementor-section-boxed"><div className="elementor-container elementor-column-gap-no">
        {cards.map((card) => <div key={card.key} className={`elementor-column elementor-col-50 elementor-top-column elementor-element elementor-element-${card.id}`}><div className="elementor-widget-wrap elementor-element-populated">
          <div className={`elementor-element elementor-element-${card.heading} elementor-widget elementor-widget-heading`}><div className="elementor-widget-container"><h2 id={`price-${card.key}`} className="article-heading elementor-heading-title elementor-size-default" data-visual-field={visualPreview ? `${card.key}Title` : undefined}>{content[`${card.key}Title`] || defaults[`${card.key}Title`]}</h2></div></div>
          <div className={`elementor-element elementor-element-${card.divider} elementor-widget-divider--view-line elementor-widget elementor-widget-divider`}><div className="elementor-widget-container"><div className="elementor-divider"><span className="elementor-divider-separator" /></div></div></div>
          <div className={`elementor-element elementor-element-${card.body} elementor-widget elementor-widget-text-editor`}><div className="elementor-widget-container">
            {card.key === 'first' ? <p data-visual-field={visualPreview ? 'priceSentence' : undefined}>{withFirstVisitValues(content.priceSentence || defaults.firstPrice, consultation)}</p> : <p data-visual-field={visualPreview ? 'nextPriceSentence' : undefined}>{content.nextPriceSentence || defaults.nextPrice}</p>}
            <div data-visual-field={visualPreview ? `${card.key}Body` : undefined}>{hasRichText(content[`${card.key}Body`]) ? <EditableRichText data={content[`${card.key}Body`]} /> : defaults[`${card.key}Body`].map((p) => <p key={p}>{p}</p>)}</div>
          </div></div>
          <div className={`elementor-element elementor-element-${card.button} elementor-align-center elementor-widget elementor-widget-button`}><div className="elementor-widget-container"><div className="elementor-button-wrapper"><a className="elementor-button elementor-button-link elementor-size-sm" aria-describedby={`price-${card.key}`} href={bookingHref(content.bookingUrl || 'https://vanloese-kropsterapi.planway.com/')}><span className="elementor-button-content-wrapper"><span className="elementor-button-text" data-visual-field={visualPreview ? 'bookingLabel' : undefined}>{buttonLabel(content.bookingLabel || 'Book en tid')}</span></span></a></div></div></div>
        </div></div>)}
      </div></section>
      <section className="elementor-section elementor-top-section elementor-element elementor-element-7a3525a elementor-section-boxed"><div className="elementor-container elementor-column-gap-default"><div className="elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-f049a38"><div className="elementor-widget-wrap elementor-element-populated"><div className="elementor-element elementor-element-a7f3e85 elementor-widget elementor-widget-text-editor"><div className="elementor-widget-container" data-visual-field={visualPreview ? 'note' : undefined}><EditableRichText data={hasRichText(content.note) ? content.note : pricingNoteDefault} /></div></div></div></div></div></section>
    </main>
  </div>;
}

import EditableRichText, { hasRichText } from './EditableRichText';
import defaults from '../cms/about-defaults.json';
import WidgetPage from './WidgetPage';

// Preserve the imported page's other sections while making its introduction editable.
export default function AboutPage({ html, content, visualPreview = false, cvDefaults = [] }) {
  const mainStart = html.indexOf('<main ');
  const mainOpenEnd = html.indexOf('>', mainStart) + 1;
  const introStart = html.indexOf('<section class="elementor-section elementor-top-section elementor-element elementor-element-13d4783', mainOpenEnd);
  const nextSection = html.indexOf('<section class="elementor-section elementor-top-section elementor-element elementor-element-4d47757', introStart);
  const mainEnd = html.lastIndexOf('</main>');
  const imageStart = html.indexOf('<img ', introStart);
  const imageEnd = html.indexOf('/>', imageStart) + 2;
  if (mainStart < 0 || introStart < 0 || nextSection < 0 || mainEnd < 0 || imageStart < 0) throw new Error('About page markup has changed; update its editable section.');
  return <>
    <div dangerouslySetInnerHTML={{ __html: html.slice(0, mainStart) }} />
    <main className="elementor elementor-73" data-elementor-id="73" data-elementor-type="wp-page" id="main">
      <WidgetPage html={html.slice(mainOpenEnd, introStart)} page={{ path: 'om-mig' }} content={content} visualPreview={visualPreview} fragment enableHero />
      <section id="min-tilgang" className="elementor-section elementor-top-section elementor-element elementor-element-13d4783 elementor-section-stretched elementor-section-boxed elementor-section-height-default" data-id="13d4783">
        <div className="elementor-container elementor-column-gap-wider"><div className="elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-c64687f"><div className="elementor-widget-wrap elementor-element-populated">
          <section className="elementor-section elementor-inner-section elementor-element elementor-element-7d5c495 elementor-section-content-middle elementor-section-boxed elementor-section-height-default">
            <div className="elementor-container elementor-column-gap-wider">
              <div className="elementor-column elementor-col-50 elementor-inner-column elementor-element elementor-element-3e825b0"><div className="elementor-widget-wrap elementor-element-populated"><div className="elementor-element elementor-element-8aa571f elementor-widget elementor-widget-text-editor"><div className="elementor-widget-container" data-visual-field={visualPreview ? 'aboutIntroduction' : undefined}>
                <h2 className="about-introduction-heading">Min vej til kropsterapi</h2>
                {hasRichText(content?.aboutIntroduction) ? <EditableRichText data={content.aboutIntroduction} /> : defaults.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div></div></div></div>
              <div className="elementor-column elementor-col-50 elementor-inner-column elementor-element elementor-element-44cac20"><div className="elementor-widget-wrap elementor-element-populated"><div className="elementor-element elementor-element-7f0c316 elementor-widget elementor-widget-image"><div className="elementor-widget-container" data-visual-field={visualPreview ? 'aboutPortrait' : undefined}>{content?.aboutPortrait?.url ? <img src={content.aboutPortrait.url} alt={content.aboutPortrait.alt || ''} width={content.aboutPortrait.width || undefined} height={content.aboutPortrait.height || undefined} loading="lazy" decoding="async" /> : <span dangerouslySetInnerHTML={{ __html: html.slice(imageStart, imageEnd) }} />}</div></div></div></div>
            </div>
          </section>
        </div></div></div>
      </section>
      {(hasRichText(content?.aboutProfessional) || visualPreview) && <section className="about-professional" aria-labelledby="about-professional-heading">
        <div className="about-professional-inner">
          <h2 id="about-professional-heading" data-visual-field={visualPreview ? 'aboutProfessionalHeading' : undefined}>{content?.aboutProfessionalHeading || 'Uddannelse og erfaring'}</h2>
          <div data-visual-field={visualPreview ? 'aboutProfessional' : undefined}>
            {hasRichText(content?.aboutProfessional) ? <EditableRichText data={content.aboutProfessional} /> : <p>Tilføj teksten om uddannelse og erfaring her.</p>}
          </div>
        </div>
      </section>}
      <WidgetPage html={html.slice(nextSection, mainEnd)} page={{ path: 'om-mig' }} content={content} defaults={cvDefaults} visualPreview={visualPreview} fragment enableHero heroImageField="aboutCvImage" />
    </main>
  </>;
}

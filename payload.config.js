import { buildConfig } from 'payload';
import { sqliteAdapter } from '@payloadcms/db-sqlite';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { revalidatePath } from 'next/cache';
import { lexicalEditor, FixedToolbarFeature, LinkFeature, TextStateFeature } from '@payloadcms/richtext-lexical';
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob';
import introDefaults from './app/content/home-intro.json' with { type: 'json' };
import { textStyles } from './cms/text-styles.js';
import { defaultNavigation } from './cms/navigation.js';
import { legacyRichText } from './cms/legacy-rich-text.js';
import { homepageSections, homepageRichKeys, defaultRichText, defaultLogos } from './cms/homepage-fields.js';
import aboutDefaults from './cms/about-defaults.json' with { type: 'json' };
import { splitAboutSections } from './cms/about-content.js';
import consultationDefaults from './app/content/consultation.json' with { type: 'json' };
import { pricingDefaults, pricingNoteDefault } from './cms/pricing-defaults.js';
import { treatmentPages, treatmentDefaults } from './cms/treatment-pages.js';
import { articlePages, articleDefaults } from './cms/article-pages.js';
import { widgetPages, widgetDefaults, aboutWidgets } from './cms/widget-pages.js';
import { contactDetailsDefault } from './cms/contact-defaults.js';

const authenticated = ({ req }) => Boolean(req.user);
// Keep previous homepage contact fields in storage without presenting dead controls.
const oldFeatureFields = new Set(['featureTitle', 'featureSubtitle', 'featureBody', 'contactTitle', 'contactHours', 'featureImageUrl', 'featureLinkLabel', 'featureLinkUrl', 'homeContactEmail', 'homeContactPhone', 'introLinkLabel', 'introLinkUrl', 'approachLinkLabel', 'approachLinkUrl']);
const postgresUrl = process.env.LENEEGE_CMS_DATABASE_URL;
const editor = lexicalEditor({ features: ({ defaultFeatures }) => [
  ...defaultFeatures.filter((feature) => feature.key !== 'link'), LinkFeature({ enabledCollections: [] }), FixedToolbarFeature(), TextStateFeature({ state: textStyles }),
] });
const revalidateSite = ({ doc }) => { revalidatePath('/', 'layout'); return doc; };
const imageBlocksField = (name, label) => ({ name, label, type: 'array', admin: { description: 'Vises lige efter dette afsnit. Træk rækkerne for at ændre rækkefølgen.' }, fields: [
  { name: 'image', label: 'Billede', type: 'upload', relationTo: 'media', required: true },
  { name: 'caption', label: 'Billedtekst', type: 'text' },
  { name: 'width', label: 'Størrelse', type: 'select', defaultValue: 'medium', options: [{ label: 'Lille', value: 'small' }, { label: 'Mellem', value: 'medium' }, { label: 'Stor', value: 'large' }] },
  { name: 'align', label: 'Placering', type: 'select', defaultValue: 'center', options: [{ label: 'Venstre', value: 'left' }, { label: 'Midten', value: 'center' }, { label: 'Højre', value: 'right' }] },
] });
const linkFields = [
  { name: 'label', label: 'Menutekst', type: 'text', required: true },
  { name: 'href', label: 'Link', type: 'text', required: true, validate: (value) => /^(\/(?!\/)|https:\/\/)/i.test(value || '') || 'Brug en intern sti eller en https://-adresse.' },
  { name: 'newWindow', label: 'Åbn i et nyt vindue', type: 'checkbox', defaultValue: false },
];

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || 'local-placeholder-configure-before-use',
  admin: {
    user: 'editors', importMap: { baseDir: process.cwd() },
    components: { views: { dashboard: { Component: '/cms/Dashboard#Dashboard' } } },
  },
  routes: { api: '/api/payload' },
  editor,
  plugins: [vercelBlobStorage({ enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN), collections: { media: true }, token: process.env.BLOB_READ_WRITE_TOKEN || '', clientUploads: true })],
  // Schema changes are applied deliberately after a backup; automatic SQLite push
  // on every restart can fail on existing relationship indexes.
  db: postgresUrl
    ? postgresAdapter({ pool: { connectionString: postgresUrl, max: 3 }, push: false, migrationDir: './cms/migrations' })
    : sqliteAdapter({ client: { url: process.env.PAYLOAD_DATABASE_URL || 'file:.data/payload.sqlite' }, push: process.env.PAYLOAD_SCHEMA_PUSH === 'true' }),
  typescript: { autoGenerate: false },
  collections: [{
    slug: 'editors', auth: true,
    admin: { useAsTitle: 'email' },
    access: { read: authenticated, create: authenticated, update: authenticated, delete: authenticated },
    fields: [],
  }, {
    slug: 'blog-posts', labels: { singular: 'Blogindlæg', plural: 'Blogindlæg' },
    admin: { useAsTitle: 'title', group: 'Indhold', defaultColumns: ['title', 'slug', '_status', 'updatedAt'], livePreview: { url: ({ data }) => data?.id ? `/editor-preview/nyt-indlaeg/${data.id}/` : '/blog/' } },
    access: { read: ({ req }) => req.user ? true : { _status: { equals: 'published' } }, create: authenticated, update: authenticated, delete: authenticated },
    versions: { drafts: true },
    hooks: { afterChange: [revalidateSite], afterDelete: [revalidateSite] },
    fields: [
      { name: 'visualPreviewBridge', type: 'ui', admin: { components: { Field: '/cms/VisualPreviewBridge#VisualPreviewBridge' } } },
      { name: 'title', label: 'Overskrift', type: 'text', required: true },
      { name: 'slug', label: 'Adresse', type: 'text', required: true, unique: true, index: true, admin: { description: 'Brug små bogstaver, tal og bindestreger. Eksempel: at-finde-ro' }, validate: (value) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value || '') || 'Brug små bogstaver, tal og bindestreger.' },
      { name: 'excerpt', label: 'Kort tekst på blogoversigten', type: 'textarea', required: true },
      { name: 'image', label: 'Billede', type: 'upload', relationTo: 'media' },
      { name: 'body', label: 'Artiklens tekst', type: 'richText', required: true },
      { name: 'publishedAt', label: 'Dato på indlægget', type: 'date', admin: { date: { pickerAppearance: 'dayOnly' }, description: 'Valgfri. Hvis datoen er tom, vises oprettelsesdatoen.' } },
    ],
  }, {
    slug: 'media', labels: { singular: 'Billede', plural: 'Billeder' },
    admin: { useAsTitle: 'alt', group: 'Indhold' },
    access: { read: () => true, create: ({ req }) => authenticated({ req }) && (process.env.NODE_ENV !== 'production' || Boolean(process.env.BLOB_READ_WRITE_TOKEN)), update: authenticated, delete: authenticated },
    upload: { staticDir: '.data/cms-media', mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'], filesRequiredOnCreate: true },
    fields: [{ name: 'alt', label: 'Alternativ tekst', type: 'text', required: true, admin: { description: 'Beskriv billedet for besøgende, der ikke kan se det.' } }],
  }, {
    slug: 'design-notes', labels: { singular: 'Designnote', plural: 'Designnoter' },
    admin: { useAsTitle: 'note', group: 'Administration' },
    access: { read: authenticated, create: authenticated, update: authenticated, delete: authenticated },
    fields: [
      { name: 'page', type: 'select', options: ['forside'], required: true },
      { name: 'field', type: 'select', options: ['heading', 'paragraph1', 'paragraph2', 'paragraph3', 'paragraph4'], required: true },
      { name: 'note', label: 'Note', type: 'textarea', required: true, maxLength: 2000 },
      { name: 'x', type: 'number', min: 0, max: 1, required: true },
      { name: 'y', type: 'number', min: 0, max: 1, required: true },
      { name: 'status', type: 'select', options: ['open', 'resolved'], defaultValue: 'open', required: true },
    ],
  }],
  globals: [...widgetPages.map((page) => {
    const widgets = widgetDefaults(page);
    return {
      slug: page.slug, label: `${page.title} – sideindhold`,
      admin: { livePreview: { url: `/editor-preview/indhold/${page.slug}/`, openByDefault: false } },
      access: { read: authenticated, update: authenticated },
      hooks: { afterChange: [revalidateSite], afterRead: [({ doc, req }) => {
        if (!req.user) return doc;
        const result = { ...doc };
        for (const widget of widgets) if (widget.type === 'text') result[`widget${widget.id}Text`] ??= widget.text;
        if (page.path === 'kontakt') result.contactDetails ??= contactDetailsDefault;
        return result;
      }] },
      fields: [
        { name: 'visualPreviewBridge', type: 'ui', admin: { components: { Field: '/cms/VisualPreviewBridge#VisualPreviewBridge' } } },
        { type: 'collapsible', label: 'Øverst på siden', fields: [
          ...(page.path !== 'privatlivspolitik' ? [{ name: 'heroTitle', type: 'text', label: 'Overskrift på topbilledet' }] : []),
          { name: 'heroImage', type: 'upload', relationTo: 'media', label: 'Baggrundsbillede', admin: { description: 'Uden valg beholdes det nuværende billede.' } },
        ] },
        ...(page.path === 'kontakt' ? [{ name: 'contactDetails', type: 'richText', label: 'Kontaktoplysninger og booking', admin: { description: 'Teksten vises under topbilledet på kontaktsiden.' } }] : []),
        ...widgets.map((widget, i) => ({ type: 'collapsible', label: `${i + 1}. ${widget.label}`, admin: { initCollapsed: true, hidden: page.path === 'kontakt' }, fields: [
          ...(widget.type === 'text' ? [{ name: `widget${widget.id}Text`, type: 'richText', label: 'Tekst og overskrifter' }] : []),
          ...(widget.type === 'card' ? [{ name: `widget${widget.id}Title`, type: 'text', label: 'Billedets overskrift' }] : []),
          ...(['card', 'image'].includes(widget.type) ? [{ name: `widget${widget.id}Image`, type: 'upload', relationTo: 'media', label: 'Billede', admin: { description: 'Uden valg beholdes det nuværende billede.' } }] : []),
          ...(widget.type === 'button' ? [{ name: `widget${widget.id}Label`, type: 'text', label: 'Knappens tekst' }] : []),
          ...(['button', 'card'].includes(widget.type) ? [{ name: `widget${widget.id}Url`, type: 'text', label: 'Link', validate: (value) => !value || /^(\/(?!\/)|https:\/\/)/i.test(value) || 'Brug en intern sti eller en HTTPS-adresse.' }] : []),
        ] })),
      ],
    };
  }), ...articlePages.map((page) => ({
    slug: page.slug, label: page.path === 'klinikker' ? 'Klinikker – indhold' : `Artikel – ${page.title}`,
    admin: { livePreview: { url: `/editor-preview/artikel/${page.slug}/`, openByDefault: false } },
    access: { read: authenticated, update: authenticated },
    hooks: { afterChange: [revalidateSite], afterRead: [({ doc, req }) => req.user ? { ...doc, articleBody: doc.articleBody ?? articleDefaults(page) } : doc] },
    fields: [
      { name: 'visualPreviewBridge', type: 'ui', admin: { components: { Field: '/cms/VisualPreviewBridge#VisualPreviewBridge' } } },
      { name: 'articleTitle', type: 'text', label: 'Sidens overskrift', admin: { description: 'Lad feltet være tomt for at beholde den eksisterende overskrift.' } },
      { name: 'articleBody', type: 'richText', label: page.path === 'klinikker' ? 'Klinikkernes tekst' : 'Artiklens tekst', admin: { description: 'Overskrifter, afsnit og links i sidens hovedindhold.' } },
      ...(page.path !== 'klinikker' ? [{ name: 'articleExcerpt', type: 'textarea', label: 'Kort tekst på blogoversigten', admin: { description: 'Lad feltet være tomt for at beholde den eksisterende introduktion på blogkortet.' } }] : []),
      ...(page.path !== 'klinikker' ? [{ name: 'featuredImage', type: 'upload', relationTo: 'media', label: 'Artiklens billede', admin: { description: 'Uden valg beholdes det eksisterende billede.' } }] : []),
    ],
  })), ...treatmentPages.map((page) => {
    const rows = treatmentDefaults(page);
    return {
      slug: page.slug, label: `Behandling – ${page.title}`,
      admin: { livePreview: { url: `/editor-preview/behandling/${page.slug}/`, openByDefault: false } },
      access: { read: authenticated, update: authenticated }, hooks: { afterChange: [revalidateSite], afterRead: [({ doc, req }) => {
        if (!req.user) return doc;
        const result = { ...doc };
        for (const row of rows) result[`row${row.index + 1}Text`] ??= row.text;
        for (const widget of widgetDefaults(page)) if (widget.type === 'text') result[`widget${widget.id}Text`] ??= widget.text;
        return result;
      }] },
      fields: [
        { name: 'visualPreviewBridge', type: 'ui', admin: { components: { Field: '/cms/VisualPreviewBridge#VisualPreviewBridge' } } },
        { type: 'collapsible', label: 'Topbillede og overskrift', fields: [
          { name: 'heroTitle', type: 'text', label: 'Overskrift øverst på siden', admin: { description: 'Lad feltet være tomt for at beholde den nuværende overskrift.' } },
          ...(page.path !== 'ydelser/egenterapi' ? [{ name: 'heroImage', type: 'upload', relationTo: 'media', label: 'Baggrundsbillede øverst på siden', admin: { description: 'Uden valg beholdes det nuværende billede.' } }] : []),
        ] },
        ...rows.map((row) => ({ type: 'collapsible', label: `${row.index + 1}. ${row.label}`, fields: [
          { name: `row${row.index + 1}Text`, type: 'richText', label: 'Overskrift og tekst', admin: { description: `Vises i afsnit ${row.index + 1} på ${page.title}. Tomt felt viser den tidligere tekst.` } },
          ...(row.image ? [{ name: `row${row.index + 1}Image`, type: 'upload', relationTo: 'media', label: 'Billede', admin: { description: `Vises ved afsnit ${row.index + 1}. Uden valg beholdes det eksisterende billede.` } }] : []),
        ] })),
        { type: 'collapsible', label: 'Booking nederst på siden', fields: [
          ...(page.path !== 'ydelser/egenterapi' ? [{ name: 'ctaImage', type: 'upload', relationTo: 'media', label: 'Baggrundsbillede', admin: { description: 'Uden valg beholdes det nuværende baggrundsbillede.' } }] : []),
          { name: 'ctaTitle', type: 'text', label: 'Overskrift', admin: { description: 'Tomt felt beholder den eksisterende overskrift.' } },
          { name: 'ctaBody', type: 'textarea', label: 'Beskrivelse', admin: { description: 'Tomt felt beholder den eksisterende beskrivelse.' } },
          { name: 'ctaButton', type: 'text', label: 'Knappens tekst', admin: { description: 'Tomt felt beholder den eksisterende knaptekst.' } },
          { name: 'ctaUrl', type: 'text', label: 'Knappens link', validate: (value) => !value || /^\/(?!\/)|^https:\/\//i.test(value) || 'Brug et internt link eller en HTTPS-adresse.' },
        ] },
        ...widgetDefaults(page).filter((widget) => widget.type === 'text').map((widget) => ({ name: `widget${widget.id}Text`, type: 'richText', label: `Praktisk information – ${widget.label}`, admin: { description: 'Vises under bookingsektionen.' } })),
      ],
    };
  }), {
    slug: 'forside-introduktion',
    label: 'Forside – hele siden',
    admin: { livePreview: { url: '/editor-preview/forside/', openByDefault: false } },
    access: { read: authenticated, update: authenticated },
    hooks: {
      afterChange: [revalidateSite],
      afterRead: [({ doc, req }) => {
        const updated = { ...doc, faqContactLabel: doc.faqContactLabel === 'Kontakt mig i dag' ? 'Book en tid' : doc.faqContactLabel, faqContactUrl: doc.faqContactUrl === '/kontakt/' ? 'https://vanloese-kropsterapi.planway.com/' : doc.faqContactUrl };
        if (!req.user) return updated;
        const result = { ...updated, richHeading: doc.richHeading ?? legacyRichText([doc.heading]), richBody: doc.richBody ?? legacyRichText([doc.paragraph1, doc.paragraph2, doc.paragraph3, doc.paragraph4]) };
        for (const key of homepageRichKeys) result[key] ??= defaultRichText(key);
        if (!result.credentialLogos?.length) result.credentialLogos = defaultLogos.map((logo) => ({ ...logo }));
        return result;
      }],
    },
    fields: [
      { name: 'visualPreviewBridge', type: 'ui', admin: { components: { Field: '/cms/VisualPreviewBridge#VisualPreviewBridge' } } },
      { name: 'heading', label: 'Tidligere overskrift (bevares)', type: 'text', required: true, defaultValue: introDefaults.heading, admin: { hidden: true } },
      ...introDefaults.paragraphs.map((defaultValue, i) => ({ name: `paragraph${i + 1}`, label: `Tidligere afsnit ${i + 1} (bevares)`, type: 'textarea', required: true, defaultValue, admin: { hidden: true } })),
      { name: 'richHeading', label: 'Forside – introduktionens overskrift', type: 'richText', admin: { description: 'Vises øverst i introduktionen på forsiden. Eksisterende tekst er udfyldt automatisk. Hvis feltet tømmes, vises den tidligere overskrift igen.' } },
      { name: 'richBody', label: 'Forside – introduktionens tekst', type: 'richText', admin: { description: 'Vises under introduktionens overskrift. Eksisterende tekst er udfyldt automatisk. Hvis feltet tømmes, vises de tidligere afsnit igen.' } },
      imageBlocksField('imageBlocks', 'Forside – billeder efter introduktionen'),
      ...homepageSections.map((section) => ({ type: 'collapsible', label: section.label, admin: { initCollapsed: true }, fields: [
        ...(section.rich || []).map(([name, label]) => ({ name, label, type: 'richText', admin: { hidden: oldFeatureFields.has(name), description: `Vises i ${section.label.toLowerCase()}. Den nuværende tekst er udfyldt automatisk; et tomt felt viser den igen.` } })),
        ...(section.images || []).map(([name, label]) => ({ name, label, type: 'upload', relationTo: 'media', admin: { description: 'Vælg et billede for at erstatte det nuværende. Uden valg beholdes det eksisterende billede.' } })),
        ...(section.text || []).map(([name, label, value]) => ({ name, label, type: name === 'homeContactEmail' ? 'email' : 'text', defaultValue: value, ...(name.endsWith('Url') ? { validate: (v) => !v || /^(\/(?!\/)|https:\/\/)/i.test(v) || 'Brug en intern sti eller en https://-adresse.' } : {}), admin: { hidden: oldFeatureFields.has(name), description: `Gælder ${section.label.toLowerCase()}.` } })),
        ...(section.imageBlocks ? [imageBlocksField(section.imageBlocks, 'Ekstra billeder efter afsnittet')] : []),
      ] })),
      { type: 'collapsible', label: 'Forside – logoer ved Manuvision', admin: { initCollapsed: true }, fields: [{ name: 'credentialLogos', label: 'Logoer på forsiden', type: 'array', defaultValue: defaultLogos, minRows: 1, admin: { description: 'Vises ved Manuvision-teksten. Træk for at ændre rækkefølgen. Vælg et billede for at erstatte et eksisterende logo.' }, fields: [
        { name: 'legacySrc', type: 'text', admin: { hidden: true } },
        { name: 'image', label: 'Nyt logo', type: 'upload', relationTo: 'media', validate: (value, { siblingData }) => Boolean(value || siblingData?.legacySrc) || 'Vælg et logo.' },
        { name: 'alt', label: 'Alternativ tekst', type: 'text', required: true },
      ] }] },
    ],
  }, {
    slug: 'om-mig', label: 'Om mig – introduktion',
    admin: { livePreview: { url: '/editor-preview/om-mig/', openByDefault: false } },
    access: { read: authenticated, update: authenticated },
    hooks: { afterChange: [revalidateSite], afterRead: [({ doc, req }) => {
      const sections = splitAboutSections(doc);
      if (!req.user) return sections;
      const result = { ...sections, aboutIntroduction: sections.aboutIntroduction ?? legacyRichText(aboutDefaults.introduction) };
      for (const widget of widgetDefaults(aboutWidgets)) if (widget.type === 'text') result[`widget${widget.id}Text`] ??= widget.text;
      return result;
    }] },
    fields: [
      { name: 'visualPreviewBridge', type: 'ui', admin: { components: { Field: '/cms/VisualPreviewBridge#VisualPreviewBridge' } } },
      { name: 'aboutIntroduction', label: 'Om mig – teksten ved siden af billedet', type: 'richText', admin: { description: 'Vises ved siden af portrættet øverst på siden Om mig. Hvis feltet tømmes, vises den tidligere tekst.' } },
      { name: 'aboutPortrait', label: 'Om mig – portræt', type: 'upload', relationTo: 'media', admin: { description: 'Vises ved siden af introduktionen på siden Om mig. Uden valg beholdes det eksisterende portræt.' } },
      { name: 'heroTitle', type: 'text', label: 'Overskrift på topbilledet' },
      { name: 'heroImage', type: 'upload', relationTo: 'media', label: 'Topbillede' },
      { name: 'aboutCvImage', type: 'upload', relationTo: 'media', label: 'Baggrundsbillede bag CV' },
      { name: 'aboutProfessionalHeading', label: 'Uddannelse og erfaring – overskrift', type: 'text', defaultValue: 'Uddannelse og erfaring', admin: { description: 'Vises i den separate sektion under portrættet.' } },
      { name: 'aboutProfessional', label: 'Uddannelse og erfaring – tekst', type: 'richText', admin: { description: 'Vises i den separate sektion under portrættet. De eksisterende afsnit flyttes hertil uden at ændre teksten.' } },
      ...widgetDefaults(aboutWidgets).filter((widget) => widget.type === 'text').map((widget) => ({ name: `widget${widget.id}Text`, label: `CV – ${widget.label}`, type: 'richText', admin: { description: 'Vises i CV-afsnittet nederst på siden.' } })),
    ],
  }, {
    slug: 'priser', label: 'Priser – kort og layout',
    admin: { livePreview: { url: '/editor-preview/priser/', openByDefault: false } },
    access: { read: authenticated, update: authenticated },
    hooks: { afterChange: [revalidateSite], afterRead: [({ doc, req }) => req.user ? { ...doc, firstBody: doc.firstBody ?? legacyRichText(pricingDefaults.firstBody), nextBody: doc.nextBody ?? legacyRichText(pricingDefaults.nextBody), note: doc.note ?? pricingNoteDefault } : doc] },
    fields: [
      { name: 'visualPreviewBridge', type: 'ui', admin: { components: { Field: '/cms/VisualPreviewBridge#VisualPreviewBridge' } } },
      { name: 'layout', type: 'select', label: 'Kortenes placering', defaultValue: 'columns', options: [{ label: 'Ved siden af hinanden', value: 'columns' }, { label: 'Under hinanden', value: 'stacked' }], admin: { description: 'På små skærme vises kortene altid under hinanden.' } },
      { name: 'heroTitle', type: 'text', label: 'Overskrift på topbilledet' },
      { name: 'heroImage', type: 'upload', relationTo: 'media', label: 'Topbillede' },
      { name: 'firstTitle', type: 'text', label: 'Første konsultation – overskrift', defaultValue: pricingDefaults.firstTitle },
      { name: 'priceSentence', type: 'text', label: 'Første konsultation – prislinje', defaultValue: pricingDefaults.firstPrice, admin: { description: 'Behold {{FIRST_VISIT_MINUTES}} og {{FIRST_VISIT_PRICE}} for at vise den fælles varighed og pris.' } },
      { name: 'firstBody', type: 'richText', label: 'Første konsultation – beskrivelse', admin: { description: 'Pris og varighed redigeres i Første konsultation – pris og varighed.' } },
      { name: 'nextTitle', type: 'text', label: 'Opfølgende konsultation – overskrift', defaultValue: pricingDefaults.nextTitle },
      { name: 'nextPriceSentence', type: 'text', label: 'Opfølgende konsultation – varighed og pris', defaultValue: pricingDefaults.nextPrice },
      { name: 'nextBody', type: 'richText', label: 'Opfølgende konsultation – beskrivelse' },
      { name: 'bookingLabel', type: 'text', label: 'Tekst på bookingknapperne', defaultValue: 'Book en tid →' },
      { name: 'bookingUrl', type: 'text', label: 'Bookingknappernes link', defaultValue: 'https://vanloese-kropsterapi.planway.com/', validate: (v) => !v || /^(\/(?!\/)|https:\/\/)/i.test(v) || 'Brug en intern sti eller en https://-adresse.' },
      { name: 'note', type: 'richText', label: 'Teksten under priskortene' },
    ],
  }, {
    slug: 'kontaktoplysninger', label: 'Tidligere kontaktoplysninger (bevaret)', admin: { hidden: true },
    access: { read: authenticated, update: authenticated }, hooks: { afterChange: [revalidateSite] },
    fields: [
      { name: 'phone', type: 'text', label: 'Telefon', required: true, defaultValue: '+45 27 50 92 62', validate: (v) => /^[+\d\s()-]+$/.test(v || '') || 'Angiv et gyldigt telefonnummer.', admin: { description: 'Vises øverst på kontaktsiden.' } },
      { name: 'address', type: 'textarea', label: 'Adresse', required: true, defaultValue: 'Vanløse Kropsterapi\nJernbane Allé 34, st.\n2720 Vanløse', admin: { description: 'Vises øverst på kontaktsiden. Brug linjeskift mellem adressens linjer.' } },
      { name: 'email', type: 'email', label: 'E-mail', required: true, defaultValue: 'lene@vanloesekropsterapi.dk', admin: { description: 'Vises øverst på kontaktsiden.' } },
    ],
  }, {
    slug: 'konsultation', label: 'Første konsultation – pris og varighed',
    access: { read: authenticated, update: authenticated }, hooks: { afterChange: [revalidateSite] },
    fields: [
      { name: 'firstVisitMinutes', label: 'Varighed i minutter', type: 'number', required: true, min: 1, max: 1440, defaultValue: consultationDefaults.firstVisitMinutes, validate: (v) => Number.isSafeInteger(v) && v > 0 && v <= 1440 || 'Angiv et helt antal minutter.', admin: { description: 'Bruges på prissiden og i sidernes beskrivelser i søgemaskiner.' } },
      { name: 'firstVisitPriceDkk', label: 'Pris i danske kroner', type: 'number', required: true, min: 1, defaultValue: consultationDefaults.firstVisitPriceDkk, validate: (v) => Number.isSafeInteger(v) && v > 0 || 'Angiv et helt antal kroner.', admin: { description: 'Bruges på prissiden og i sidens beskrivelse i søgemaskiner.' } },
    ],
  }, {
    slug: 'navigation', label: 'Navigation – alle sider',
    access: { read: authenticated, update: authenticated }, hooks: { afterChange: [revalidateSite] },
    fields: [
      { name: 'fontSize', label: 'Menutekstens størrelse', type: 'number', min: 10, max: 22, defaultValue: 13, admin: { description: 'Angives i pixels og gælder hovedmenuen på både mobil og desktop.' } },
      { name: 'items', label: 'Menupunkter', type: 'array', defaultValue: defaultNavigation, required: true, minRows: 1, admin: { description: 'Træk punkterne for at ændre rækkefølgen. Ændringen gælder hele hjemmesiden.' }, fields: [ ...linkFields, { name: 'children', label: 'Undermenu', type: 'array', fields: linkFields } ] },
    ],
  }],
});

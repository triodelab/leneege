import Testimonials from "./Testimonials";
import { bookingHref, buttonLabel } from "./booking";
import CredentialMarquee from "./CredentialMarquee";
import IntroScrollAnimation from "./IntroScrollAnimation";
import EditableRichText, { hasRichText } from './EditableRichText';
import EditableImages from './EditableImages';
import { HomeHeading, HomeBody, homeImage, homeText } from './HomeEditable';

export default function Homepage({ intro, visualPreview = false }) {
  return (
    <main data-elementor-type={"wp-page"} data-elementor-id={"71"} className={"elementor elementor-71"} id={"main"}>
      <IntroScrollAnimation />
      <section className={"elementor-section elementor-top-section elementor-element elementor-element-56432a5 elementor-section-height-min-height elementor-section-boxed elementor-section-height-default elementor-section-items-middle"} data-id={"56432a5"} data-e-type={"section"} data-visual-field={visualPreview ? "heroImage" : undefined} style={intro.heroImage?.url ? { backgroundImage: `url(${JSON.stringify(intro.heroImage.url)})` } : undefined}>
        <div className={"elementor-background-overlay"} />
        <div className={"elementor-container elementor-column-gap-default"}>
          <div className={"elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-8490ba3"} data-id={"8490ba3"} data-e-type={"column"}>
            <div className={"elementor-widget-wrap elementor-element-populated"}>
              <div className={"elementor-element elementor-element-ec90922 elementor-widget elementor-widget-heading"} data-id={"ec90922"} data-e-type={"widget"}>
                <div className={"elementor-widget-container"}>
                  <HomeHeading as="h1" field="heroTitle" value={intro.heroTitle} visualPreview={visualPreview} className="elementor-heading-title elementor-size-default">{"Kropsterapi i Vanløse – "}<br />{"Få professionel hjælp hos\nLene\u00a0Ege"}</HomeHeading>
                  {" "}
                </div>
              </div>
              <section className={"elementor-section elementor-inner-section elementor-element elementor-element-96e331c elementor-section-boxed elementor-section-height-default elementor-section-height-default"} data-id={"96e331c"} data-e-type={"section"}>
                <div className={"elementor-container elementor-column-gap-default"}>
                  <div className={"elementor-column elementor-col-50 elementor-inner-column elementor-element elementor-element-4010cc1"} data-id={"4010cc1"} data-e-type={"column"}>
                    <div className={"elementor-widget-wrap elementor-element-populated"}>
                      <div className={"elementor-element elementor-element-de1add8 elementor-align-right elementor-mobile-align-center elementor-widget elementor-widget-button"} data-id={"de1add8"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <div className={"elementor-button-wrapper"}>
                            <a className={"elementor-button elementor-button-link elementor-size-sm"} href={bookingHref(homeText(intro.heroBookUrl, "https://vanloese-kropsterapi.planway.com/"))}>
                              <span className={"elementor-button-content-wrapper"}>
                                <span className={"elementor-button-text"} data-visual-field={visualPreview ? "heroBookLabel" : undefined}>{buttonLabel(homeText(intro.heroBookLabel, "Book en tid"))}</span>
                              </span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={"elementor-column elementor-col-50 elementor-inner-column elementor-element elementor-element-d4f39c1"} data-id={"d4f39c1"} data-e-type={"column"}>
                    <div className={"elementor-widget-wrap elementor-element-populated"}>
                      <div className={"elementor-element elementor-element-03e4ddd elementor-align-left elementor-mobile-align-center elementor-widget elementor-widget-button"} data-id={"03e4ddd"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <div className={"elementor-button-wrapper"}>
                            <a className={"elementor-button elementor-button-link elementor-size-sm"} href={homeText(intro.heroContactUrl, "/kontakt/")}>
                              <span className={"elementor-button-content-wrapper"}>
                                <span className={"elementor-button-text"} data-visual-field={visualPreview ? "heroContactLabel" : undefined}>{homeText(intro.heroContactLabel, "Kontakt mig")}</span>
                              </span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>
      <EditableImages blocks={intro.heroImageBlocks} field="heroImageBlocks" visualPreview={visualPreview} />
      <section className={"elementor-section elementor-top-section elementor-element elementor-element-b230428 elementor-section-boxed elementor-section-height-default elementor-section-height-default"} data-id={"b230428"} data-e-type={"section"}>
        <div className={"elementor-container elementor-column-gap-default"}>
          <div className={"elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-48b5fe0"} data-id={"48b5fe0"} data-e-type={"column"}>
            <div className={"elementor-widget-wrap elementor-element-populated"}>
              <div className={"elementor-element elementor-element-137f9bd elementor-widget elementor-widget-text-editor"} data-id={"137f9bd"} data-e-type={"widget"}>
                <div className={"elementor-widget-container"}>
                  {hasRichText(intro.richHeading) ? <div role="heading" aria-level="2" data-visual-field={visualPreview ? 'richHeading' : undefined}><EditableRichText data={intro.richHeading} className="home-intro-rich-heading" /></div> : <h2 data-visual-field={visualPreview ? 'heading' : undefined}>{intro.heading}{visualPreview && <span className="lene-note-anchor" data-note-anchor="heading" />}</h2>}
                  {" "}
                </div>
              </div>
              <div className={"elementor-element elementor-element-941a239 elementor-widget elementor-widget-text-editor"} data-id={"941a239"} data-e-type={"widget"}>
                <div className={"elementor-widget-container"}>
                  {hasRichText(intro.richBody) ? <div data-visual-field={visualPreview ? 'richBody' : undefined}><EditableRichText data={intro.richBody} /></div> : <>
                  <p data-visual-field={visualPreview ? 'paragraph1' : undefined}>{intro.paragraph1}{visualPreview && <span className="lene-note-anchor" data-note-anchor="paragraph1" />}</p>
                  <p data-visual-field={visualPreview ? 'paragraph2' : undefined}>{intro.paragraph2}{visualPreview && <span className="lene-note-anchor" data-note-anchor="paragraph2" />}</p>
                  <p data-visual-field={visualPreview ? 'paragraph3' : undefined}>{intro.paragraph3}{visualPreview && <span className="lene-note-anchor" data-note-anchor="paragraph3" />}</p>
                  <p data-visual-field={visualPreview ? 'paragraph4' : undefined}>{intro.paragraph4}{visualPreview && <span className="lene-note-anchor" data-note-anchor="paragraph4" />}</p>
                  </>}
                  {" "}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <EditableImages blocks={intro.imageBlocks} visualPreview={visualPreview} />
      <section className={"elementor-section elementor-top-section elementor-element elementor-element-5f517ab elementor-section-stretched elementor-section-boxed elementor-section-height-default elementor-section-height-default"} data-id={"5f517ab"} data-e-type={"section"}>
        <div className={"elementor-container elementor-column-gap-wider"}>
          <div className={"elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-7951489"} data-id={"7951489"} data-e-type={"column"}>
            <div className={"elementor-widget-wrap elementor-element-populated"}>
              <section className={"elementor-section elementor-inner-section elementor-element elementor-element-5bfeaef elementor-section-boxed elementor-section-height-default elementor-section-height-default"} data-id={"5bfeaef"} data-e-type={"section"}>
                <div className={"elementor-container elementor-column-gap-no"}>
                  <div className={"elementor-column elementor-col-33 elementor-inner-column elementor-element elementor-element-f596e22"} data-id={"f596e22"} data-e-type={"column"}>
                    <div className={"elementor-widget-wrap elementor-element-populated"}>
                      <div className={"elementor-element elementor-element-febe8c7 elementor-widget elementor-widget-heading"}><div className={"elementor-widget-container"}>
                        <HomeHeading as="h2" field="manuvisionTitle" value={intro.manuvisionTitle} visualPreview={visualPreview} className="elementor-heading-title elementor-size-default">Manuvision kropsterapi</HomeHeading>
                      </div></div>
                      <div className={"elementor-element elementor-element-4040335 elementor-widget elementor-widget-text-editor"}><div className={"elementor-widget-container"}>
                        <HomeBody field="manuvisionBody" value={intro.manuvisionBody} visualPreview={visualPreview}><p>Jeg er uddannet Manuvision kropsterapeut med efteruddannelse i chok og traumer, og i dag underviser jeg på Manuvision-uddannelsen. Manuvision er en kropsterapeutisk metode med fokus på sammenhængen mellem krop og psyke, blandt andet gennem dybe tryk, massage og mobilisering af leddene. Metoden er blevet undersøgt i et dansk forskningsprojekt med krigsveteraner med PTSD i samarbejde med Statens Institut for Folkesundhed.</p></HomeBody>
                      </div></div>
                      <div className={"elementor-element elementor-element-77c4658 elementor-widget elementor-widget-button"}><div className={"elementor-widget-container"}><div className={"elementor-button-wrapper"}>
                        <a className={"elementor-button elementor-button-link elementor-size-sm"} href={homeText(intro.manuvisionLinkUrl, "/ydelser/ptsd-behandling/")}><span className={"elementor-button-text"} data-visual-field={visualPreview ? "manuvisionLinkLabel" : undefined}>{buttonLabel(homeText(intro.manuvisionLinkLabel, "Læs mere om forskningen"))}</span></a>
                      </div></div></div>
                    </div>
                  </div>
                  <div className={"elementor-column elementor-col-33 elementor-inner-column elementor-element elementor-element-91d9476"} data-id={"91d9476"} data-e-type={"column"}>
                    <div className={"elementor-widget-wrap elementor-element-populated"}>
                      <div className={"elementor-element elementor-element-6a557b0 elementor-widget elementor-widget-image"} data-id={"6a557b0"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <a href={homeText(intro.manuvisionLinkUrl, "/ydelser/ptsd-behandling/")} aria-label="Læs mere om forskningen">
                            <img loading={"lazy"} decoding={"async"} width={"1024"} height={"1024"} src={homeImage(intro.featureImage, {src: "/media/leneege.com/wp-content/uploads/2022/10/Traumebehandling-2-2-e1666706998529-1024x1024.jpg", alt: ""}).src} className={"attachment-large size-large wp-image-749"} alt={homeImage(intro.featureImage, {src: "/media/leneege.com/wp-content/uploads/2022/10/Traumebehandling-2-2-e1666706998529-1024x1024.jpg", alt: ""}).alt} srcSet={intro.featureImage?.url ? undefined : "/media/leneege.com/wp-content/uploads/2022/10/Traumebehandling-2-2-e1666706998529-1024x1024.jpg 1024w, /media/leneege.com/wp-content/uploads/2022/10/Traumebehandling-2-2-e1666706998529-300x300.jpg 300w, /media/leneege.com/wp-content/uploads/2022/10/Traumebehandling-2-2-e1666706998529-150x150.jpg 150w, /media/leneege.com/wp-content/uploads/2022/10/Traumebehandling-2-2-e1666706998529-768x769.jpg 768w, /media/leneege.com/wp-content/uploads/2022/10/Traumebehandling-2-2-e1666706998529-146x146.jpg 146w, /media/leneege.com/wp-content/uploads/2022/10/Traumebehandling-2-2-e1666706998529-50x50.jpg 50w, /media/leneege.com/wp-content/uploads/2022/10/Traumebehandling-2-2-e1666706998529-75x75.jpg 75w, /media/leneege.com/wp-content/uploads/2022/10/Traumebehandling-2-2-e1666706998529-85x85.jpg 85w, /media/leneege.com/wp-content/uploads/2022/10/Traumebehandling-2-2-e1666706998529-80x80.jpg 80w, /media/leneege.com/wp-content/uploads/2022/10/Traumebehandling-2-2-e1666706998529.jpg 1200w"} sizes={"(max-width: 767px) 100vw, (max-width: 1199px) 33vw, 367px"}  data-visual-field={visualPreview ? "featureImage" : undefined} />
                            {" "}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={"elementor-column elementor-col-33 elementor-inner-column elementor-element elementor-element-78f2b16"} data-id={"78f2b16"} data-e-type={"column"}>
                    <div className={"elementor-widget-wrap elementor-element-populated"}>
                      <CredentialMarquee logos={intro.credentialLogos} visualPreview={visualPreview} staticGrid />
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>
      <EditableImages blocks={intro.featureImageBlocks} field="featureImageBlocks" visualPreview={visualPreview} />
      <section className={"elementor-section elementor-top-section elementor-element elementor-element-c7feff8 elementor-section-boxed elementor-section-height-default elementor-section-height-default"} data-id={"c7feff8"} data-e-type={"section"} data-visual-field={visualPreview ? "approachImage" : undefined} style={intro.approachImage?.url ? { backgroundImage: `linear-gradient(90deg, rgba(244, 234, 219, .99) 0%, rgba(244, 234, 219, .96) 40%, rgba(244, 234, 219, .72) 58%, rgba(244, 234, 219, .18) 100%), url(${JSON.stringify(intro.approachImage.url)})` } : undefined}>
        <div className={"elementor-container elementor-column-gap-default"}>
          <div className={"elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-f02825a"} data-id={"f02825a"} data-e-type={"column"}>
            <div className={"elementor-widget-wrap elementor-element-populated"}>
              <div className={"elementor-element elementor-element-3b0ca50 elementor-widget elementor-widget-text-editor"} data-id={"3b0ca50"} data-e-type={"widget"}>
                <div className={"elementor-widget-container"}>
                  <HomeHeading as="h3" field="approachTitle" value={intro.approachTitle} visualPreview={visualPreview}>{"Min tilgang"}</HomeHeading>
                  {" "}
                </div>
              </div>
              <div className={"elementor-element elementor-element-bc19452 elementor-widget elementor-widget-text-editor"} data-id={"bc19452"} data-e-type={"widget"}>
                <div className={"elementor-widget-container"}>
                  <HomeBody field="approachBody" value={intro.approachBody} visualPreview={visualPreview}>
                  <p>{"Relationen er en central del af mit arbejde. At føle sig mødt, lyttet til og taget alvorligt er for mig en forudsætning for, at vi sammen kan undersøge det, der bringer dig i behandling, og finde en form, der giver mening for dig."}</p>
                  <p>{"Jeg arbejder ud fra en grundlæggende respekt for, at mennesker reagerer forskelligt, og at behandlingen derfor må tilpasses den enkelte og det, der er muligt og relevant her og nu."}</p>
                  <p>{"Jeg ser ikke behandlingen som noget, jeg gør ved dig. Du er aktiv deltager i processen, og vi undersøger sammen det, der sker. Nogle gange handler det om at forstå kroppens reaktioner og sammenhængene bag dem, andre gange om at erfare noget nyt gennem kroppen."}</p>
                  <p>{"Når det er relevant, får du også konkrete øvelser eller redskaber, som du kan tage med dig videre. Målet er ikke, at du skal blive god til at håndtere dig selv, men at du over tid kan få en større frihed til at mærke, forstå og respondere på det, der sker i dig."}</p>
                  </HomeBody>
                  {" "}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <EditableImages blocks={intro.approachImageBlocks} field="approachImageBlocks" visualPreview={visualPreview} />
      <section className={"elementor-section elementor-top-section elementor-element elementor-element-d786789 elementor-section-stretched elementor-section-boxed elementor-section-height-default elementor-section-height-default"} data-id={"d786789"} data-e-type={"section"}>
        <div className={"elementor-container elementor-column-gap-wider"}>
          <div className={"elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-92251d6"} data-id={"92251d6"} data-e-type={"column"}>
            <div className={"elementor-widget-wrap elementor-element-populated"}>
              <section className={"elementor-section elementor-inner-section elementor-element elementor-element-bfe2b3f elementor-section-boxed elementor-section-height-default elementor-section-height-default"} data-id={"bfe2b3f"} data-e-type={"section"}>
                <div className={"elementor-container elementor-column-gap-default"}>
                  <div className={"elementor-column elementor-col-100 elementor-inner-column elementor-element elementor-element-0a6ba14"} data-id={"0a6ba14"} data-e-type={"column"}>
                    <div className={"elementor-widget-wrap elementor-element-populated"}>
                      <div className={"elementor-element elementor-element-aadc4f6 elementor-widget elementor-widget-text-editor"} data-id={"aadc4f6"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <HomeHeading as="span" className="service-eyebrow" field="servicesEyebrow" value={intro.servicesEyebrow} visualPreview={visualPreview} style={{color: "#66515B"}}>{"Ydelser"}</HomeHeading>
                          {" "}
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-3381872 elementor-widget elementor-widget-text-editor"} data-id={"3381872"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <HomeHeading as="h2" field="servicesTitle" value={intro.servicesTitle} visualPreview={visualPreview} style={{color: "#3f5d6e"}}>Hvad kan jeg hjælpe med?</HomeHeading>
                          {" "}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              <section className={"elementor-section elementor-inner-section elementor-element elementor-element-f928e54 elementor-section-boxed elementor-section-height-default elementor-section-height-default"} data-id={"f928e54"} data-e-type={"section"}>
                <div className={"elementor-container elementor-column-gap-default"}>
                  <div className={"elementor-column elementor-col-50 elementor-inner-column elementor-element elementor-element-92a83f2"} data-id={"92a83f2"} data-e-type={"column"}>
                    <div className={"elementor-widget-wrap elementor-element-populated"}>
                      <div className={"elementor-element elementor-element-a9dc6bb elementor-widget elementor-widget-mfn_trailer_box"} data-id={"a9dc6bb"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <div className={"trailer_box"}>
                            <a href={homeText(intro.serviceStressLinkUrl, "/ydelser/stress-angst-og-uro/")}>
                              <img loading={"lazy"} decoding={"async"} className={"scale-with-grid"} src={homeImage(intro.serviceStressImage, {src: "/media/leneege.com/wp-content/uploads/2022/10/kropsterapi-2-e1666707186181.jpg", alt: "kropsterapi"}).src} alt={homeImage(intro.serviceStressImage, {src: "/media/leneege.com/wp-content/uploads/2022/10/kropsterapi-2-e1666707186181.jpg", alt: "kropsterapi"}).alt} width={"1200"} height={"1201"}  data-visual-field={visualPreview ? "serviceStressImage" : undefined} />
                              <div className={"desc"}>
                                <HomeHeading insideLink id="serviceStressTitle" field="serviceStressTitle" value={intro.serviceStressTitle} visualPreview={visualPreview}>Stress, angst og uro</HomeHeading>
                                <div className={"line"} />
                              </div>
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-d8f13fc elementor-widget elementor-widget-text-editor"} data-id={"d8f13fc"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <HomeBody field="serviceStressBody" value={intro.serviceStressBody} visualPreview={visualPreview}><p>{"Når kroppen gennem længere tid er belastet, kan det påvirke søvn, energi, koncentration og evnen til at finde ro. Kropsterapi kan være en måde at undersøge de kropslige reaktioner og det, der ligger bag dem."}</p></HomeBody>
                          {" "}
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-cc07ab7 elementor-align-center elementor-widget elementor-widget-button"} data-id={"cc07ab7"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <div className={"elementor-button-wrapper"}>
                            <a className={"elementor-button elementor-button-link elementor-size-sm"} aria-labelledby="serviceStressLabel serviceStressTitle" href={homeText(intro.serviceStressLinkUrl, "/ydelser/stress-angst-og-uro/")}>
                              <span className={"elementor-button-content-wrapper"}>
                                <span className={"elementor-button-text"} id="serviceStressLabel" data-visual-field={visualPreview ? "serviceStressLinkLabel" : undefined}>{homeText(intro.serviceStressLinkLabel, "LÆS MERE")}</span>
                              </span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={"elementor-column elementor-col-50 elementor-inner-column elementor-element elementor-element-1ea52f7"} data-id={"1ea52f7"} data-e-type={"column"}>
                    <div className={"elementor-widget-wrap elementor-element-populated"}>
                      <div className={"elementor-element elementor-element-bc140ae elementor-widget elementor-widget-mfn_trailer_box"} data-id={"bc140ae"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <div className={"trailer_box"}>
                            <a href={homeText(intro.servicePainLinkUrl, "/ydelser/smertebehandling/")}>
                              <img loading={"lazy"} decoding={"async"} className={"scale-with-grid"} src={homeImage(intro.servicePainImage, {src: "/media/leneege.com/wp-content/uploads/2022/10/smerteterapi-2-e1666707380285.jpg", alt: "smerteterapi"}).src} alt={homeImage(intro.servicePainImage, {src: "/media/leneege.com/wp-content/uploads/2022/10/smerteterapi-2-e1666707380285.jpg", alt: "smerteterapi"}).alt} width={"1200"} height={"1201"}  data-visual-field={visualPreview ? "servicePainImage" : undefined} />
                              <div className={"desc"}>
                                <HomeHeading insideLink id="servicePainTitle" field="servicePainTitle" value={intro.servicePainTitle} visualPreview={visualPreview}>Smerter</HomeHeading>
                                <div className={"line"} />
                              </div>
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-9e7c527 elementor-widget elementor-widget-text-editor"} data-id={"9e7c527"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <HomeBody field="servicePainBody" value={intro.servicePainBody} visualPreview={visualPreview}><p>{"Smerter kan være komplekse og påvirke langt mere end selve kroppen. Ved både længerevarende smerter, sygdom og kroniske tilstande arbejder jeg med den konkrete smerteoplevelse og med den måde, smerterne påvirker kroppen og hverdagen på."}</p></HomeBody>
                          {" "}
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-39a9063 elementor-align-center elementor-widget elementor-widget-button"} data-id={"39a9063"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <div className={"elementor-button-wrapper"}>
                            <a className={"elementor-button elementor-button-link elementor-size-sm"} aria-labelledby="servicePainLabel servicePainTitle" href={homeText(intro.servicePainLinkUrl, "/ydelser/smertebehandling/")}>
                              <span className={"elementor-button-content-wrapper"}>
                                <span className={"elementor-button-text"} id="servicePainLabel" data-visual-field={visualPreview ? "servicePainLinkLabel" : undefined}>{homeText(intro.servicePainLinkLabel, "LÆS MERE")}</span>
                              </span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              <section className={"elementor-section elementor-inner-section elementor-element elementor-element-973c0af elementor-section-boxed elementor-section-height-default elementor-section-height-default"} data-id={"973c0af"} data-e-type={"section"}>
                <div className={"elementor-container elementor-column-gap-default"}>
                  <div className={"elementor-column elementor-col-50 elementor-inner-column elementor-element elementor-element-18cfbc3"} data-id={"18cfbc3"} data-e-type={"column"}>
                    <div className={"elementor-widget-wrap elementor-element-populated"}>
                      <div className={"elementor-element elementor-element-1ace5b9 elementor-widget elementor-widget-mfn_trailer_box"} data-id={"1ace5b9"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <div className={"trailer_box"}>
                            <a href={homeText(intro.serviceTraumaLinkUrl, "/ydelser/traumeterapi/")}>
                              <img loading={"lazy"} decoding={"async"} className={"scale-with-grid"} src={homeImage(intro.serviceTraumaImage, {src: "/media/leneege.com/wp-content/uploads/2022/10/traumeterapi-1-e1666707319702.jpg", alt: "Lene Ege under en kropsbehandling"}).src} alt={homeImage(intro.serviceTraumaImage, {src: "/media/leneege.com/wp-content/uploads/2022/10/traumeterapi-1-e1666707319702.jpg", alt: "Lene Ege under en kropsbehandling"}).alt} width={"1200"} height={"1201"}  data-visual-field={visualPreview ? "serviceTraumaImage" : undefined} />
                              <div className={"desc"}>
                                <HomeHeading insideLink id="serviceTraumaTitle" field="serviceTraumaTitle" value={intro.serviceTraumaTitle} visualPreview={visualPreview}>Traumeterapi</HomeHeading>
                                <div className={"line"} />
                              </div>
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-ce9bdd9 elementor-widget elementor-widget-text-editor"} data-id={"ce9bdd9"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <HomeBody field="serviceTraumaBody" value={intro.serviceTraumaBody} visualPreview={visualPreview}><p>{"Traumatiske oplevelser og chok kan fortsætte med at påvirke kroppen, selv efter at det, der skete, er overstået. I traumeterapien arbejder vi med de reaktioner, der stadig fylder, og med at skabe mulighed for at være i kontakt med kroppen uden at blive overvældet."}</p></HomeBody>
                          {" "}
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-28a741f elementor-align-center elementor-widget elementor-widget-button"} data-id={"28a741f"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <div className={"elementor-button-wrapper"}>
                            <a className={"elementor-button elementor-button-link elementor-size-sm"} aria-labelledby="serviceTraumaLabel serviceTraumaTitle" href={homeText(intro.serviceTraumaLinkUrl, "/ydelser/traumeterapi/")}>
                              <span className={"elementor-button-content-wrapper"}>
                                <span className={"elementor-button-text"} id="serviceTraumaLabel" data-visual-field={visualPreview ? "serviceTraumaLinkLabel" : undefined}>{homeText(intro.serviceTraumaLinkLabel, "LÆS MERE")}</span>
                              </span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={"elementor-column elementor-col-50 elementor-inner-column elementor-element elementor-element-4670fbc"} data-id={"4670fbc"} data-e-type={"column"}>
                    <div className={"elementor-widget-wrap elementor-element-populated"}>
                      <div className={"elementor-element elementor-element-1c0dc84 elementor-widget elementor-widget-mfn_trailer_box"} data-id={"1c0dc84"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <div className={"trailer_box"}>
                            <a href={homeText(intro.servicePtsdLinkUrl, "/ydelser/ptsd-behandling/")}>
                              <img loading={"lazy"} decoding={"async"} className={"scale-with-grid"} src={homeImage(intro.servicePtsdImage, {src: "/media/leneege.com/wp-content/uploads/2022/10/PTSD-behandling-1-e1665740033509.jpg", alt: "PTSD behandling"}).src} alt={homeImage(intro.servicePtsdImage, {src: "/media/leneege.com/wp-content/uploads/2022/10/PTSD-behandling-1-e1665740033509.jpg", alt: "PTSD behandling"}).alt} width={"1200"} height={"1201"}  data-visual-field={visualPreview ? "servicePtsdImage" : undefined} />
                              <div className={"desc"}>
                                <HomeHeading insideLink id="servicePtsdTitle" field="servicePtsdTitle" value={intro.servicePtsdTitle} visualPreview={visualPreview}>PTSD og kompleks PTSD</HomeHeading>
                                <div className={"line"} />
                              </div>
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-74d5a85 elementor-widget elementor-widget-text-editor"} data-id={"74d5a85"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <HomeBody field="servicePtsdBody" value={intro.servicePtsdBody} visualPreview={visualPreview}><p>{"PTSD kan påvirke søvn, relationer, koncentration, følelser og kroppens måde at reagere på. Ved kompleks PTSD og udviklingstraumer kan belastningen være mere omfattende og også påvirke forholdet til en selv og andre."}</p></HomeBody>
                          {" "}
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-75b6aa3 elementor-align-center elementor-widget elementor-widget-button"} data-id={"75b6aa3"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <div className={"elementor-button-wrapper"}>
                            <a className={"elementor-button elementor-button-link elementor-size-sm"} aria-labelledby="servicePtsdLabel servicePtsdTitle" href={homeText(intro.servicePtsdLinkUrl, "/ydelser/ptsd-behandling/")}>
                              <span className={"elementor-button-content-wrapper"}>
                                <span className={"elementor-button-text"} id="servicePtsdLabel" data-visual-field={visualPreview ? "servicePtsdLinkLabel" : undefined}>{homeText(intro.servicePtsdLinkLabel, "LÆS MERE")}</span>
                              </span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              <section className={"elementor-section elementor-inner-section elementor-element elementor-element-bddbd57 elementor-section-boxed elementor-section-height-default elementor-section-height-default"} data-id={"bddbd57"} data-e-type={"section"}>
                <div className={"elementor-container elementor-column-gap-default"}>
                  <div className={"elementor-column elementor-col-50 elementor-inner-column elementor-element elementor-element-5da90ac"} data-id={"5da90ac"} data-e-type={"column"}>
                    <div className={"elementor-widget-wrap elementor-element-populated"}>
                      <div className={"elementor-element elementor-element-28d50cc elementor-widget elementor-widget-mfn_trailer_box"} data-id={"28d50cc"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <div className={"trailer_box"}>
                            <a href={homeText(intro.serviceSeLinkUrl, "/ydelser/se-terapi/")}>
                              <img loading={"lazy"} decoding={"async"} className={"scale-with-grid"} src={homeImage(intro.serviceSeImage, {src: "/media/leneege.com/wp-content/uploads/2022/10/Traumebehandling-2-2-e1666706998529.jpg", alt: "Traumebehandling 2"}).src} alt={homeImage(intro.serviceSeImage, {src: "/media/leneege.com/wp-content/uploads/2022/10/Traumebehandling-2-2-e1666706998529.jpg", alt: "Traumebehandling 2"}).alt} width={"1200"} height={"1201"}  data-visual-field={visualPreview ? "serviceSeImage" : undefined} />
                              <div className={"desc"}>
                                <HomeHeading insideLink id="serviceSeTitle" field="serviceSeTitle" value={intro.serviceSeTitle} visualPreview={visualPreview}>SE-terapi</HomeHeading>
                                <div className={"line"} />
                              </div>
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-ce37b57 elementor-widget elementor-widget-text-editor"} data-id={"ce37b57"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <HomeBody field="serviceSeBody" value={intro.serviceSeBody} visualPreview={visualPreview}><p>{"Somatic Experiencing® er en kropsorienteret tilgang til arbejdet med chok og traumebelastninger. Fokus er på kroppens reaktioner her og nu og på at undersøge dem i et tempo og en dosering, der passer til den enkelte."}</p></HomeBody>
                          {" "}
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-79ed293 elementor-align-center elementor-widget elementor-widget-button"} data-id={"79ed293"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <div className={"elementor-button-wrapper"}>
                            <a className={"elementor-button elementor-button-link elementor-size-sm"} aria-labelledby="serviceSeLabel serviceSeTitle" href={homeText(intro.serviceSeLinkUrl, "/ydelser/se-terapi/")}>
                              <span className={"elementor-button-content-wrapper"}>
                                <span className={"elementor-button-text"} id="serviceSeLabel" data-visual-field={visualPreview ? "serviceSeLinkLabel" : undefined}>{homeText(intro.serviceSeLinkLabel, "LÆS MERE")}</span>
                              </span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={"elementor-column elementor-col-50 elementor-inner-column elementor-element elementor-element-744899e"} data-id={"744899e"} data-e-type={"column"}>
                    <div className={"elementor-widget-wrap elementor-element-populated"}>
                      <div className={"elementor-element elementor-element-2a8ba75 elementor-widget elementor-widget-mfn_trailer_box"} data-id={"2a8ba75"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <div className={"trailer_box"}>
                            <a href={homeText(intro.serviceTherapistsLinkUrl, "/ydelser/kropsterapi-ved-kraeft/")}>
                              <img loading={"lazy"} decoding={"async"} className={"scale-with-grid"} src={homeImage(intro.serviceTherapistsImage, {src: "/media/leneege.com/wp-content/uploads/2022/10/traumeterapi-1-e1666707319702.jpg", alt: "Lene Ege under en kropsbehandling"}).src} alt={homeImage(intro.serviceTherapistsImage, {src: "/media/leneege.com/wp-content/uploads/2022/10/traumeterapi-1-e1666707319702.jpg", alt: "Lene Ege under en kropsbehandling"}).alt} width={"1200"} height={"1201"}  data-visual-field={visualPreview ? "serviceTherapistsImage" : undefined} />
                              <div className={"desc"}>
                                <HomeHeading insideLink id="serviceTherapistsTitle" field="serviceTherapistsTitle" value={intro.serviceTherapistsTitle} visualPreview={visualPreview}>Kropsterapi ved kræft</HomeHeading>
                                <div className={"line"} />
                              </div>
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-b0e5ddd elementor-widget elementor-widget-text-editor"} data-id={"b0e5ddd"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <HomeBody field="serviceTherapistsBody" value={intro.serviceTherapistsBody} visualPreview={visualPreview}><p className={"font_7"}>{"Under et kræftforløb kommer meget til at handle om sygdommen og behandlingen. Kropsterapi kan give plads til dig og din krop, uanset om du er midt i forløbet eller færdig med behandlingen."}</p></HomeBody>
                          {" "}
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-618ab7f elementor-align-center elementor-widget elementor-widget-button"} data-id={"618ab7f"} data-e-type={"widget"}>
                        <div className={"elementor-widget-container"}>
                          <div className={"elementor-button-wrapper"}>
                            <a className={"elementor-button elementor-button-link elementor-size-sm"} aria-labelledby="serviceTherapistsLabel serviceTherapistsTitle" href={homeText(intro.serviceTherapistsLinkUrl, "/ydelser/kropsterapi-ved-kraeft/")}>
                              <span className={"elementor-button-content-wrapper"}>
                                <span className={"elementor-button-text"} id="serviceTherapistsLabel" data-visual-field={visualPreview ? "serviceTherapistsLinkLabel" : undefined}>{homeText(intro.serviceTherapistsLinkLabel, "LÆS MERE")}</span>
                              </span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>
      <EditableImages blocks={intro.servicesImageBlocks} field="servicesImageBlocks" visualPreview={visualPreview} />
      <Testimonials />
      <section className="elementor-section elementor-top-section elementor-element elementor-element-d4f7f4d home-faq" aria-labelledby="home-faq-title">
        <div className="home-faq-inner">
          <HomeHeading field="faqTitle" value={intro.faqTitle} visualPreview={visualPreview} id="home-faq-title">Ofte stillede spørgsmål</HomeHeading>
          <div className="home-faq-list">
            <details open>
              <summary><HomeHeading as="span" field="faq1Question" value={intro.faq1Question} visualPreview={visualPreview}>Kan jeg få hjælp som pårørende?</HomeHeading><span aria-hidden="true" /></summary>
              <div className="home-faq-answer"><HomeBody field="faq1Answer" value={intro.faq1Answer} visualPreview={visualPreview}>
                <p>At være pårørende kan være en langvarig belastning. Man kan komme til at bruge meget af sin energi på den anden og samtidig tilsidesætte egne behov, søvn, grænser og kropslige signaler. Over tid kan det sætte sig som uro, spændinger, smerter, søvnproblemer eller udmattelse.</p>
                <p>Jeg arbejder også med pårørende, som har brug for et sted, hvor der er plads til deres egen krop og reaktioner – uden at de behøver at være den, der skal holde sammen på det hele.</p>
              </HomeBody></div>
            </details>
            <details>
              <summary><HomeHeading as="span" field="faq2Question" value={intro.faq2Question} visualPreview={visualPreview}>Hvad er kropsterapi?</HomeHeading><span aria-hidden="true" /></summary>
              <div className="home-faq-answer"><HomeBody field="faq2Answer" value={intro.faq2Answer} visualPreview={visualPreview}><p>Kropsterapi er en behandlingsmetode med fokus på, hvordan krop og psyke påvirker hinanden. <a href="/ydelser/kropsterapi/">Læs mere om kropsterapi</a>.</p></HomeBody></div>
            </details>
            <details>
              <summary><HomeHeading as="span" field="faq3Question" value={intro.faq3Question} visualPreview={visualPreview}>Hvordan foregår den første konsultation?</HomeHeading><span aria-hidden="true" /></summary>
              <div className="home-faq-answer"><HomeBody field="faq3Answer" value={intro.faq3Answer} visualPreview={visualPreview}><p>Vi begynder med en samtale om det, du kommer med, og hvad du oplever i din krop og hverdag. Herefter får du en kropsterapeutisk behandling, hvor vi tager udgangspunkt i det, der er relevant for dig. <a href="/priser/">Se priser og varighed</a>.</p></HomeBody></div>
            </details>
            <details>
              <summary><HomeHeading as="span" field="faq4Question" value={intro.faq4Question} visualPreview={visualPreview}>Hvordan booker jeg en tid?</HomeHeading><span aria-hidden="true" /></summary>
              <div className="home-faq-answer"><HomeBody field="faq4Answer" value={intro.faq4Answer} visualPreview={visualPreview}><p>Du kan <a href="/book/">booke en tid online</a> eller kontakte mig, hvis du har spørgsmål.</p></HomeBody></div>
            </details>
          </div>
          <div className="elementor-button-wrapper">
            <a className="elementor-button elementor-button-link elementor-size-sm" href={bookingHref(homeText(intro.faqContactUrl === "/kontakt/" ? null : intro.faqContactUrl, "https://vanloese-kropsterapi.planway.com/"))} data-visual-field={visualPreview ? "faqContactLabel" : undefined}>{buttonLabel(homeText(intro.faqContactLabel === "Kontakt mig i dag" ? null : intro.faqContactLabel, "Book en tid"))}</a>
          </div>
        </div>
      </section>
      <EditableImages blocks={intro.faqImageBlocks} field="faqImageBlocks" visualPreview={visualPreview} />
    </main>
  );
}

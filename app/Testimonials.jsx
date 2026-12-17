"use client";

import { useRef } from "react";

const reviews = [
  {
    text: 'Hun skaber et trygt rum og en atmosfære, hvor man kan give helt slip.',
    author: 'Mette Pedersen', rating: 5, source: 'Google',
    url: 'https://www.google.com/maps/place/Kropsterapeut+Lene+Ege,+v%2FVanl%C3%B8se+Kropsterapi/@55.6861444,12.4917314,17z/data=!3m1!4b1!4m6!3m5!1s0x4652532cdff2fc53:0xc286b1eb2f5cb2d3!8m2!3d55.6861444!4d12.4917314!16s%2Fg%2F11tch0vk1d',
  },
  {
    text: 'Med Lene Eges behandlinger oplever jeg en øget grounding og ro.',
    author: 'Marianne Birgitte Lind', rating: 5, source: 'Google',
    url: 'https://www.google.com/maps/place/Vanl%C3%B8se+Kropsterapi/data=!4m2!3m1!1s0x4652535a9bb43225:0xfba39caae311d773',
  },
  { text: 'Tak for kropsterapi Lene Ege.', author: 'Anonym', rating: 5, source: 'Vanløse Kropsterapi', url: 'https://vanloesekropsterapi.dk/' },
  {
    text: 'Jeg kom til Lene med stress i kroppen efter 11 år med kroniske smerter og traumer efter flere operationer. Det var et godt møde i en tryg atmosfære, og allerede efter første behandling faldt kroppen til ro. Lene er utrolig dygtig til at fornemme kroppens grænser og forløse gamle spændinger på en nænsom måde, og hun er med hele vejen, også når der skal bygges en ny fortælling op, som giver mod og håb. Hun har en stor viden, et godt håndelag og masser af indlevelse, og hun arbejder dybt professionelt.',
    excerpt: 'Jeg er totalt fan af Lene og behandlingerne og kommer tilbage igen',
    author: 'Annette', rating: 5, source: 'Tidligere omtale: Vanløse Kropsterapi', url: 'https://vanloesekropsterapi.dk/',
  },
];
export default function Testimonials() {
  const track = useRef(null);
  const move = (direction) => {
    const container = track.current;
    const card = container?.querySelector('.home-testimonial');
    if (container && card) container.scrollBy({ left: direction * (card.getBoundingClientRect().width + 20), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  return <section className="home-testimonials" aria-labelledby="testimonials-heading">
    <div className="home-testimonials-inner">
      <p className="home-testimonials-eyebrow">KLIENTUDTALELSER</p>
      <h2 id="testimonials-heading">Ord fra mine klienter</h2>
      <div className="home-testimonials-carousel">
        <button className="home-testimonials-control home-testimonials-prev" type="button" aria-label="Forrige udtalelser" aria-controls="home-testimonials-list" onClick={() => move(-1)}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M15 5 8 12l7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
        <div className="home-testimonials-grid" id="home-testimonials-list" ref={track} tabIndex={0} aria-label="Klientudtalelser, rul for at se flere">
          {reviews.map((review) => <figure className="home-testimonial" key={review.text}>
            <figcaption className="home-testimonial-person">
              <span className="home-testimonial-avatar" aria-hidden="true">{review.author === 'Anonym' ? 'A' : review.author.split(' ').slice(0, 2).map((part) => part[0]).join('')}</span>
              <span><strong>{review.author}</strong>{review.url && <a className="home-testimonial-source" href={review.url}>{review.source}</a>}</span>
            </figcaption>
            {review.rating && <span className="home-testimonial-stars" aria-label={`${review.rating} ud af 5 stjerner`}>★★★★★</span>}
            <blockquote>{review.author === 'Annette' ? <><p>“{review.excerpt}”</p><details><summary>Læs hele udtalelsen</summary><p>“{review.text}”</p></details></> : <p>“{review.text}”</p>}</blockquote>
          </figure>)}
        </div>
        <button className="home-testimonials-control home-testimonials-next" type="button" aria-label="Næste udtalelser" aria-controls="home-testimonials-list" onClick={() => move(1)}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
      </div>
    </div>
  </section>;
}

import { Link } from 'react-router-dom';
import { siteUrls } from '../config/site.js';

// Public hub tiles. Audiobookshelf / the family library is intentionally NOT listed here.
// Swap the placeholder SVGs in /public/hub for real stills when ready.
const tiles = [
  {
    id: 'gyokan',
    name: 'Gyōkan',
    blurb: 'Parallel reader for bilingual and side-by-side text.',
    image: '/hub/gyokan.svg',
    href: siteUrls.gyokanApp,
  },
  {
    id: 'ebookavplayer',
    name: 'Ebook AV Player',
    blurb: 'Read along with generated audio and visual moments.',
    image: '/hub/ebookavplayer.svg',
    href: siteUrls.ebookAvPlayerApp,
  },
  {
    id: 'media-factory',
    name: 'BYOM Media Factory',
    blurb: 'Bring your own model: a media pipeline you point at any engine.',
    image: '/hub/media-factory.svg',
    href: null, // no public page yet
  },
  {
    id: 'studio',
    name: 'The Studio',
    blurb: 'The engine room. A self-hosted AI studio that reads a whole book, picks its best moments and paints them, on one home GPU.',
    image: '/hub/studio.svg',
    href: null, // gallery page not built yet
  },
  {
    id: 'manga-sync',
    name: 'Manga Sync',
    blurb: "Read the light novel, see the manga. Every panel lined up with the book's text and its audiobook.",
    image: '/hub/manga-sync.svg',
    href: null, // demo clip not recorded yet
  },
  // CloudPilot is left out until Hunter decides: keep it, swap it for Co-Pilot Sonar, or drop it.
];

function Tile({ tile }) {
  const body = (
    <>
      <img className="hub-tile-img" src={tile.image} alt="" loading="lazy" />
      <div className="hub-tile-body">
        <h2>{tile.name}</h2>
        <p>{tile.blurb}</p>
        {tile.href ? null : <span className="hub-soon">Coming soon</span>}
      </div>
    </>
  );
  return tile.href ? (
    <a className="hub-tile" href={tile.href}>
      {body}
    </a>
  ) : (
    <div className="hub-tile hub-tile-static">{body}</div>
  );
}

export default function HubPage() {
  return (
    <div className="hub-page">
      <header className="page-header">
        <h1 className="page-title">Hunter the Milkman</h1>
        <p className="page-lead">
          Things I’m building. <Link to="/about">About me</Link> · <Link to="/work">All work</Link>
        </p>
      </header>
      <div className="hub-grid">
        {tiles.map((t) => (
          <Tile key={t.id} tile={t} />
        ))}
      </div>
      <Link className="hub-services-strip" to="/services">
        <strong>Small business? Get a site you actually own.</strong>
        <span>No monthly fees. Pay a flat price or trade. See how it works</span>
      </Link>
    </div>
  );
}

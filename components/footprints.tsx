'use client';

/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Inline SVG is needed for country paths; the image role exposes the map's accessible name. */
import { useState } from 'react';
import countries from '@/content/world-map.json';
import places from '@/content/footprints.json';

const visitedCodes = new Set(places.flatMap((place) => place.codes));

const codeToPlace = new Map<string, string>();
for (const place of places) {
  for (const code of place.codes) {
    codeToPlace.set(code, place.name);
  }
}

export function Footprints() {
  const [highlightedPlace, setHighlightedPlace] = useState<string | null>(null);

  return (
    <div className="footprints-content">
      <div className="footprints-status">
        <span className="map-legend">
          <i aria-hidden="true" /> Visited ({places.length})
        </span>
        <span className="footprints-active-readout" aria-live="polite">
          {highlightedPlace
            ? `${highlightedPlace} · Visited`
            : 'Hover a highlighted country or name below'}
        </span>
      </div>
      <figure className="footprints-map">
        <svg
          viewBox="0 0 1000 430"
          role="img"
          aria-labelledby="map-title map-description"
        >
          <title id="map-title">Places I’ve visited</title>
          <desc id="map-description">
            {`Highlighted places: ${places.map((place) => place.name).join(', ')}.`}
          </desc>
          {countries.map((country) => {
            const isVisited = visitedCodes.has(country.code);
            const placeName = codeToPlace.get(country.code) ?? null;
            const isHighlighted =
              placeName !== null && highlightedPlace === placeName;
            return (
              <path
                key={country.code}
                d={country.path}
                data-country={country.code}
                data-visited={isVisited || undefined}
                data-highlighted={isHighlighted ? 'true' : undefined}
                onMouseEnter={
                  placeName ? () => setHighlightedPlace(placeName) : undefined
                }
                onMouseLeave={
                  placeName ? () => setHighlightedPlace(null) : undefined
                }
              >
                <title>
                  {`${country.name}${isVisited ? ' · visited' : ''}`}
                </title>
              </path>
            );
          })}
        </svg>
      </figure>
      <ul className="visited-places" aria-label="Visited places">
        {places.map((place) => (
          <li key={place.name}>
            <button
              type="button"
              data-highlighted={
                highlightedPlace === place.name ? 'true' : undefined
              }
              onMouseEnter={() => setHighlightedPlace(place.name)}
              onMouseLeave={() => setHighlightedPlace(null)}
              onFocus={() => setHighlightedPlace(place.name)}
              onBlur={() => setHighlightedPlace(null)}
            >
              {place.name}
            </button>
          </li>
        ))}
      </ul>
      <p className="map-credit">
        Map data: <a href="https://www.naturalearthdata.com/">Natural Earth</a>
      </p>
    </div>
  );
}

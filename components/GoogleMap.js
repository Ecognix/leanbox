import { googleMapsEmbedUrl, googleMapsSearchUrl, leanboxAddress } from "../lib/location";

export default function GoogleMap({ className = "" }) {
  return (
    <div className={`zone-visual ${className}`}>
      {googleMapsEmbedUrl ? (
        <iframe
          className="google-map-frame"
          title={`Google Map showing LeanBox at ${leanboxAddress}`}
          src={googleMapsEmbedUrl}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <div className="map-placeholder">
          <span>GOOGLE MAPS LOCATION</span>
          <strong>Uzanbazar, Guwahati</strong>
          <p>Add a restricted Maps Embed API key to show the live map here.</p>
        </div>
      )}
      <div className="map-card"><span>LEANBOX · GUWAHATI</span><strong>Uzanbazar</strong><small>19, Satya Bora Road</small></div>
      <a className="map-google-link" href={googleMapsSearchUrl} target="_blank" rel="noreferrer">
        Open in Google Maps <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}

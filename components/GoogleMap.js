import { googleMapsEmbedUrl, googleMapsSearchUrl, leanboxAddress } from "../lib/location";
import { Arrow } from "./Icons";

export default function GoogleMap({ className = "" }) {
  return (
    <div className={`zone-visual ${className}`}>
      <iframe
        className="google-map-frame"
        title={`Google Map showing LeanBox at ${leanboxAddress}`}
        src={googleMapsEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="map-card">
        <span>LEANBOX · GUWAHATI</span>
        <strong>Uzanbazar</strong>
        <small>19, Satya Bora Road</small>
      </div>
      <a className="map-google-link" href={googleMapsSearchUrl} target="_blank" rel="noreferrer">
        Open in Google Maps <Arrow diagonal />
      </a>
    </div>
  );
}

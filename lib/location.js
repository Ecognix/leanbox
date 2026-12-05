export const leanboxAddress = "19, Satya Bora Road, Uzanbazar, Guwahati-781001";
const mapsEmbedApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY;
export const googleMapsEmbedUrl = mapsEmbedApiKey
  ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(mapsEmbedApiKey)}&q=${encodeURIComponent(leanboxAddress)}&zoom=15`
  : null;
export const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(leanboxAddress)}`;

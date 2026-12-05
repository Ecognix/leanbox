export const leanboxAddress = "19, Satya Bora Road, Uzanbazar, Guwahati-781001";
export const leanboxPhone = "+91 88128 62976";
export const leanboxPhoneRaw = "918812862976";
export const leanboxInstagram = "https://instagram.com/leanbox.meal";

const mapsEmbedApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY;
export const googleMapsEmbedUrl = mapsEmbedApiKey
  ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(mapsEmbedApiKey)}&q=${encodeURIComponent(leanboxAddress)}&zoom=15`
  : `https://maps.google.com/maps?q=${encodeURIComponent(leanboxAddress)}&output=embed`;

export const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(leanboxAddress)}`;

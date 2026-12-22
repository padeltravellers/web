// Valoraciones públicas de Padel Travellers. Comprobadas el 22-dic-2026.
// Si cambian en Google o Tripadvisor, se actualizan aquí y salen en la web, en los datos para Google y en /llms.txt.
export const GOOGLE_URL = "https://maps.app.goo.gl/VKFUsVDmY8sWB2DU7";
export const GOOGLE_RATING = "5.0";
export const GOOGLE_COUNT = 12;
export const TRIPADVISOR_URL =
  "https://www.tripadvisor.com/Attraction_Review-g311298-d33410159-Reviews-Padel_Travellers-Canggu_North_Kuta_Bali.html";
export const TRIPADVISOR_COUNT = 22;

export const googleRatingLd = {
  "@type": "AggregateRating",
  ratingValue: GOOGLE_RATING,
  reviewCount: String(GOOGLE_COUNT),
  bestRating: "5",
};

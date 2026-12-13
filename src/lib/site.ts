export const QUOTE_URL = "https://moving.jeltech.net/unitywasteremovals/quote";
export const PHONE_DISPLAY = "07940 771690";
export const PHONE_TEL = "tel:07940771690";
export const EMAIL = "darren@unitywasteremovals.co.uk";
export const SITE_NAME = "Unity Waste Removals";

export const services = [
  { to: "/waste-removal", name: "Waste Removal", short: "Licensed clearances, bulky items and a skip-free alternative." },
  { to: "/cleaning", name: "Cleaning Services", short: "Deep, hazardous, HMO, end-of-tenancy and regular cleans." },
  { to: "/removals", name: "Removals", short: "House, office and emergency moves with 2–4 person crews." },
  { to: "/hoarding-support", name: "Hoarding Support", short: "Patient, supported clearances alongside care networks." },
  { to: "/safe-place", name: "Safe Place Services", short: "Help at home, hospital discharge prep, key safes and gardens." },
] as const;

export const reviews = [
  {
    name: "Lisa Dean",
    text: "Fantastic company! Darren was responsive from the first enquiry and provided a very reasonable quote to collect and dispose of asbestos floor tiling. He was more than happy to answer all my questions. The lads that came to collect were punctual, friendly and totally professional, a total credit to the company. I would highly recommend the company and wouldn't hesitate to contact them again. Thank you Unity Waste!!",
  },
  {
    name: "Samantha Mcnicholls",
    text: "Darren and Co have just cleared out our 3 floor offices, normarily a job that would take 2 days but they did it all in a day, smiling throughout, they are extremely professional, extremely friendly and very reasonably priced, I would highly recommend them to anyone wanting waste removal big or small.....What a team",
  },
  {
    name: "Robyn Clarke",
    text: "Had a great experience today with this company. Communication was fantastic, polite, prompt, got the job done and was far cheaper than other quotes. Overall brilliant and highly recommended. Thanks Daz and team",
  },
  {
    name: "Sue Bona",
    text: "Excellent job clearing mums house and garages, wouldn't use anyone else and recommend Unity Waste to anyone looking for a house clearance team. Thank you so much, really pleased with the results.",
  },
  {
    name: "Kelsie Pleavin",
    text: "Can't speak highly enough of Darren and his team. Communication was exceptional. The lads are hard working, easy going and no job is too much hassle. They were so accomodating of all my needs driving to numerous properties to ensure i was moved in and settled properly in my new home! Thanks again to all the team! Wouldn't use anyone else for removals now, you guys are the best",
  },
  {
    name: "Jennifer Davies",
    text: "Could not recommend anymore if i tried. Absolutely amazing customer service skills and for the situation in which they helped me with was second to none. amazing team and definitely will use again. Thank you so much",
  },
] as const;

export function pageHead(title: string, description: string) {
  const full = `${title} | ${SITE_NAME}`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

import consultation from "./content/consultation.json";

const { firstVisitMinutes, firstVisitPriceDkk } = consultation;
if (![firstVisitMinutes, firstVisitPriceDkk].every((value) => Number.isSafeInteger(value) && value > 0)) {
  throw new Error("First-visit duration and price must be positive whole numbers.");
}

export { firstVisitMinutes };
export const firstVisitPrice = new Intl.NumberFormat("da-DK").format(firstVisitPriceDkk);

export function withFirstVisitValues(text) {
  return text
    .replaceAll("{{FIRST_VISIT_MINUTES}}", String(firstVisitMinutes))
    .replaceAll("{{FIRST_VISIT_PRICE}}", firstVisitPrice);
}

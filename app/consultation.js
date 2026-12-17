import consultation from "./content/consultation.json" with { type: 'json' };

const { firstVisitMinutes, firstVisitPriceDkk } = consultation;
if (![firstVisitMinutes, firstVisitPriceDkk].every((value) => Number.isSafeInteger(value) && value > 0)) {
  throw new Error("First-visit duration and price must be positive whole numbers.");
}

export { firstVisitMinutes };
export const firstVisitPrice = new Intl.NumberFormat("da-DK").format(firstVisitPriceDkk);

export function withFirstVisitValues(text, values = {}) {
  const minutes = Number.isSafeInteger(values.firstVisitMinutes) && values.firstVisitMinutes > 0 ? values.firstVisitMinutes : firstVisitMinutes;
  const price = Number.isSafeInteger(values.firstVisitPriceDkk) && values.firstVisitPriceDkk > 0 ? new Intl.NumberFormat('da-DK').format(values.firstVisitPriceDkk) : firstVisitPrice;
  return text
    .replaceAll("{{FIRST_VISIT_MINUTES}}", String(minutes))
    .replaceAll("{{FIRST_VISIT_PRICE}}", price);
}

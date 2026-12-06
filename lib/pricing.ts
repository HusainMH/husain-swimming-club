// Family discount: 2 children save 10%, 3 or more save 15%.
export const discountRate = (children: number) => (children >= 3 ? 0.15 : children === 2 ? 0.1 : 0);

export function priceFor(pricePerChild: number, children: number) {
  const subtotal = pricePerChild * children;
  const rate = discountRate(children);
  const discount = round3(subtotal * rate);
  return { subtotal, rate, discount, total: round3(subtotal - discount) };
}

const round3 = (n: number) => Math.round(n * 1000) / 1000;

/** Money as the brand writes it: "50 KD", up to three decimals when needed. */
export const kd = (n: number) => `${round3(n).toLocaleString("en-US", { maximumFractionDigits: 3 })} KD`;

export const percent = (rate: number) => `${Math.round(rate * 100)}%`;

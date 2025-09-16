export const currencyPk = new Intl.NumberFormat("en-PK", {
  style: "currency",
  currency: "PKR",
  maximumFractionDigits: 0,
});
export const pk = (n: number) => currencyPk.format(n);
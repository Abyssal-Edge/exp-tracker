export const formatCurrency = (value: number, currency: string = "INR") =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency }).format(value);

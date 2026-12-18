const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 2 });

export function formatPaise(paise: number): string {
  return rupees.format(paise / 100);
}

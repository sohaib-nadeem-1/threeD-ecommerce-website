import type { CustomerDetails, PaymentMethodId } from "@/types";

export interface CardDetails {
  number: string;
  name: string;
  expiry: string;
  cvv: string;
}

export type FieldErrors = Partial<Record<keyof CustomerDetails | `card-${keyof CardDetails}`, string>>;

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

const digits = (value: string) => value.replace(/\D/g, "");

export const formatCardNumber = (value: string) =>
  digits(value).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");

export const formatExpiry = (value: string) => {
  const raw = digits(value).slice(0, 4);
  return raw.length > 2 ? `${raw.slice(0, 2)}/${raw.slice(2)}` : raw;
};

export const formatCvv = (value: string) => digits(value).slice(0, 4);

function expiryError(expiry: string, now = new Date()) {
  const match = /^(\d{2})\/(\d{2})$/.exec(expiry);
  if (!match) return "Use the MM/YY format.";
  const month = Number(match[1]);
  if (month < 1 || month > 12) return "Month must be 01 to 12.";
  const endOfMonth = new Date(2000 + Number(match[2]), month, 1);
  return endOfMonth <= now ? "That date has passed." : null;
}

export function validateCheckout(
  customer: CustomerDetails,
  method: PaymentMethodId,
  card: CardDetails,
): FieldErrors {
  const errors: FieldErrors = {};
  if (customer.fullName.trim().length < 2) errors.fullName = "Enter your full name.";
  if (!isEmail(customer.email)) errors.email = "Enter an email like name@example.com.";
  if (digits(customer.phone).length < 7) errors.phone = "Enter a phone number with at least 7 digits.";
  if (!customer.country) errors.country = "Choose a country.";
  if (!customer.city.trim()) errors.city = "Enter a city.";
  if (customer.address.trim().length < 5) errors.address = "Enter a street address.";
  if (customer.postalCode.trim().length < 3) errors.postalCode = "Enter a postal code.";

  if (method === "card") {
    if (digits(card.number).length !== 16) errors["card-number"] = "Card numbers here have 16 digits.";
    if (!card.name.trim()) errors["card-name"] = "Enter the name on the card.";
    const expiry = expiryError(card.expiry);
    if (expiry) errors["card-expiry"] = expiry;
    if (card.cvv.length < 3) errors["card-cvv"] = "Enter 3 or 4 digits.";
  }
  return errors;
}

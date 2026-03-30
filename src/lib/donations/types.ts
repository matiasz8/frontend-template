export type DonorType = "anonymous" | "authenticated";

export interface DonationRequest {
  amount: number;
  currency?: string;
  donorType: DonorType;
  userId?: string;
  note?: string;
}

export interface DonationRecord {
  amount: number;
  currency: string;
  donorType: DonorType;
  stripePaymentIntentId: string;
  stripeEventId: string;
  status: string;
  userId?: string;
  note?: string;
  createdAt: string;
  updatedAt: string;
}

export enum PlanType {
  ESSENTIALS = 'ESSENTIALS',
  GROWTH = 'GROWTH',
  PREMIER = 'PREMIER',
}

export enum BillingCycle {
  MONTHLY = 'MONTHLY',
  ANNUAL = 'ANNUAL',
}

export enum SubscriptionStatus {
  ACTIVE = 'ACTIVE',
  CANCELED = 'CANCELED',
  PAST_DUE = 'PAST_DUE',
  UNPAID = 'UNPAID',
  TRIAL = 'TRIAL',
}

export interface SubscriptionDto {
  _id: string;
  clinicalId: string;
  stripeCustomerId: string;
  stripeSubscriptionId: string;
  planType: PlanType;
  amount: number;
  billingCycle: BillingCycle;
  additionalClientAccounts: number;
  additionalPractitionerAccounts: number;
  status: SubscriptionStatus;
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  canceledAt?: Date;
  cancelReason?: string;
  cancelAtPeriodEnd: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateSubscriptionDto {
  planType: PlanType;
  billingCycle: BillingCycle;
  paymentMethodId: string;
  additionalClientAccounts?: number;
  additionalPractitionerAccounts?: number;
  clinicalId?: string;
}

export interface UpdateSubscriptionDto {
  planType?: PlanType;
  billingCycle?: BillingCycle;
  additionalClientAccounts?: number;
  additionalPractitionerAccounts?: number;
}

export interface CancelSubscriptionDto {
  cancelReason?: string;
}

export interface SubscriptionResponse {
  success: boolean;
  message: string;
  data: any;
}

export interface PaymentMethodDto {
  id: string;
  brand: string;
  last4: string;
  expiryMonth: number;
  expiryYear: number;
  isDefault: boolean;
}

export interface InvoiceDto {
  id: string;
  number: string;
  plan: string;
  price: string;
  addOns: string;
  addOnsPrice: string;
  addOnsQuantity: number;
  total: string;
  billingDate: string;
  status: string;
  pdfUrl?: string;
  isNewest?: boolean;
  isPlanChange?: boolean;
}
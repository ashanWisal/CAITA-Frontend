// import { PlanType, BillingCycle } from "../types/subscription.types";

import { BillingCycle, PlanType } from "@pages/Subscription/types/index.types";

/**
 * Calculate the base price of a plan based on plan type and billing cycle
 */
export const calculatePlanPrice = (planType: PlanType, billingCycle: BillingCycle): number => {
  const monthlyPrices = {
    [PlanType.ESSENTIALS]: 59,
    [PlanType.GROWTH]: 109,
    [PlanType.PREMIER]: 490
  };
  
  const price = monthlyPrices[planType] || 0;
  
  // Apply yearly discount (11 months instead of 12)
  if (billingCycle === BillingCycle.ANNUAL) {
    return price * 11;
  }
  
  return price;
};

/**
 * Calculate the price for add-ons
 */
export const calculateAddOnsPrice = (
  additionalClientAccounts: number, 
  additionalPractitionerAccounts: number
): number => {
  const clientPrice = additionalClientAccounts * 5;
  const practitionerPrice = additionalPractitionerAccounts * 60;
  
  return clientPrice + practitionerPrice;
};

/**
 * Calculate the total subscription price
 */
export const calculateTotalPrice = (
  planType: PlanType, 
  billingCycle: BillingCycle,
  additionalClientAccounts: number,
  additionalPractitionerAccounts: number
): number => {
  const planPrice = calculatePlanPrice(planType, billingCycle);
  const addOnsPrice = calculateAddOnsPrice(additionalClientAccounts, additionalPractitionerAccounts);
  
  return planPrice + addOnsPrice;
};

/**
 * Format a plan name for display
 */
export const formatPlanName = (planType: PlanType): string => {
  switch (planType) {
    case PlanType.ESSENTIALS:
      return "Essentials Plan";
    case PlanType.GROWTH:
      return "Growth Plan";
    case PlanType.PREMIER:
      return "Premier Plan";
    default:
      return "Unknown Plan";
  }
};

/**
 * Format billing cycle for display
 */
export const formatBillingCycle = (cycle: BillingCycle): string => {
  return cycle === BillingCycle.MONTHLY ? "Monthly" : "Annual";
};

/**
 * Format add-ons text for display
 */
export const formatAddOnsText = (
  additionalClientAccounts: number, 
  additionalPractitionerAccounts: number
): string => {
  const addOns = [];
  
  if (additionalClientAccounts > 0) {
    addOns.push(`${additionalClientAccounts} Additional Client Accounts`);
  }
  
  if (additionalPractitionerAccounts > 0) {
    addOns.push(`${additionalPractitionerAccounts} Additional Practitioner Accounts`);
  }
  
  return addOns.join(', ') || 'None';
};
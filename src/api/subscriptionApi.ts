import {
    CancelSubscriptionDto,
    CreateSubscriptionDto,
    SubscriptionResponse,
    UpdateSubscriptionDto,
} from "@pages/Subscription/types/index.types";
import BaseApi from "./baseApi";

export default class SubscriptionApi extends BaseApi {
  private baseUrl: string = "subscription";

  /**
   * Create a new subscription
   */
  async createSubscription(
    dto: CreateSubscriptionDto
  ): Promise<SubscriptionResponse> {
    try {
      const { data } = await this.post(`${this.baseUrl}`, dto);
      return data;
    } catch (error: any) {
      console.error("Error creating subscription:", error);
      return {
        success: false,
        message: error.message || "Failed to create subscription",
        data: null,
      };
    }
  }

  /**
   * Create a subscription during signup (no authentication required)
   */
  async createSubscriptionOnSignup(
    clinicalId: string,
    dto: CreateSubscriptionDto
  ): Promise<SubscriptionResponse> {
    try {
      const subscriptionData = {
        ...dto,
        clinicalId,
      };
      const { data } = await this.post(
        `${this.baseUrl}/signup`,
        subscriptionData
      );
      return data;
    } catch (error: any) {
      console.error("Error creating subscription during signup:", error);
      return {
        success: false,
        message: error.message || "Failed to create subscription",
        data: null,
      };
    }
  }

  /**
   * Get the current subscription details
   */
  async getSubscription(): Promise<SubscriptionResponse> {
    try {
      const { data } = await this.get(`${this.baseUrl}`);
      return data;
    } catch (error: any) {
      console.error("Error fetching subscription:", error);
      return {
        success: false,
        message: error.message || "Failed to fetch subscription details",
        data: null,
      };
    }
  }

  /**
   * Update an existing subscription
   */
  async updateSubscription(
    dto: UpdateSubscriptionDto
  ): Promise<SubscriptionResponse> {
    try {
      const { data } = await this.put(`${this.baseUrl}`, dto);
      return data;
    } catch (error: any) {
      console.error("Error updating subscription:", error);
      return {
        success: false,
        message: error.message || "Failed to update subscription",
        data: null,
      };
    }
  }

  /**
   * Cancel the current subscription
   */
  async cancelSubscription(
    dto: CancelSubscriptionDto
  ): Promise<SubscriptionResponse> {
    try {
      const { data } = await this.put(`${this.baseUrl}/cancel`, dto);
      return data;
    } catch (error: any) {
      console.error("Error canceling subscription:", error);
      return {
        success: false,
        message: error.message || "Failed to cancel subscription",
        data: null,
      };
    }
  }

  /**
   * Get all payment methods for the current user
   */
  async getPaymentMethods(): Promise<any> {
    try {
      const { data } = await this.get(`${this.baseUrl}/payment-methods`);
      return data;
    } catch (error: any) {
      console.error("Error fetching payment methods:", error);
      return {
        success: false,
        message: error.message || "Failed to fetch payment methods",
        data: [],
      };
    }
  }

  /**
   * Update the default payment method
   */
  async updatePaymentMethod(paymentMethodId: string): Promise<any> {
    try {
      const { data } = await this.put(`${this.baseUrl}/payment-method`, {
        paymentMethodId,
      });
      return data;
    } catch (error: any) {
      console.error("Error updating payment method:", error);
      return {
        success: false,
        message: error.message || "Failed to update payment method",
        data: null,
      };
    }
  }

  /**
   * Get all invoices for the current user
   */
  async getInvoices(): Promise<any> {
    try {
      const { data } = await this.get(`${this.baseUrl}/invoices`);
      return data;
    } catch (error: any) {
      console.error("Error fetching invoices:", error);
      return {
        success: false,
        message: error.message || "Failed to fetch invoices",
        data: [],
      };
    }
  }
}

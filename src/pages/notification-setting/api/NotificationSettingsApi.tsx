import BaseApi from "@api/baseApi";
import { AlertSensitivity } from "../types/notification-settings.type";
// import { AlertSensitivity } from "./notification-settings.types";

export interface NotificationSettingsDto {
  enabled?: boolean;
  emailEnabled?: boolean;
  smsEnabled?: boolean;
  alertSensitivity?: AlertSensitivity;
}

export class NotificationSettingsApi extends BaseApi {
  private baseUrl: string = "notification-settings";

  async getNotificationSettings() {
    try {
      const { data } = await this.get(this.baseUrl);
      return data;
    } catch (error: any) {
      console.error("Error fetching notification settings:", error);
      throw error;
    }
  }

  async getNotificationSettingsForClinical(clinicalId: string) {
    try {
      const { data } = await this.get(`${this.baseUrl}/${clinicalId}`);
      return data;
    } catch (error: any) {
      console.error(
        `Error fetching notification settings for clinical ${clinicalId}:`,
        error
      );
      throw error;
    }
  }

  async updateNotificationSettings(settings: NotificationSettingsDto) {
    try {
      const { data } = await this.put(this.baseUrl, settings);
      return data;
    } catch (error: any) {
      console.error("Error updating notification settings:", error);
      throw error;
    }
  }

  async deleteNotificationSettings() {
    try {
      const { data } = await this.delete(this.baseUrl);
      return data;
    } catch (error: any) {
      console.error("Error deleting notification settings:", error);
      throw error;
    }
  }
}

// Export as a singleton instance
export const notificationSettingsApi = new NotificationSettingsApi();

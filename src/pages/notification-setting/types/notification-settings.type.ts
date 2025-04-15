export enum AlertSensitivity {
    IMMEDIATE = 'immediate',
    DAILY_SUMMARY = 'daily_summary',
    NONE = 'none',
  }
  
  export interface NotificationSettings {
    _id: string;
    clinicalId: string;
    enabled: boolean;
    emailEnabled: boolean;
    smsEnabled: boolean;
    alertSensitivity: AlertSensitivity;
    createdAt: string;
    updatedAt: string;
  }
  
  export interface NotificationSettingsResponse {
    success: boolean;
    message: string;
    data: NotificationSettings;
  }
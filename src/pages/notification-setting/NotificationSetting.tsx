import { Header } from "@components/Header";
import { RadioButton } from "@components/radiubtn/RadioButton";
import { Toggle } from "@components/toggle";
import { NotificationIcon } from "@svg";
import { useEffect, useState } from "react";
import { NotificationSettingsApi } from "./api/NotificationSettingsApi";
import {
  AlertSensitivity,
  NotificationSettings,
} from "./types/notification-settings.type";
import { toast } from "react-toastify";

const NotificationsSettings = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [settings, setSettings] = useState<NotificationSettings | null>(null);

  // UI state management
  const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(false);
  const [isEmailEnabled, setIsEmailEnabled] = useState(false);
  const [isSMSEnabled, setIsSMSEnabled] = useState(false);
  const [alertSensitivity, setAlertSensitivity] = useState<AlertSensitivity>(
    AlertSensitivity.IMMEDIATE
  );
  const notificationSettingsApi = new NotificationSettingsApi();

  // Fetch notification settings on component mount
  useEffect(() => {
    fetchNotificationSettings();
  }, []);

  const fetchNotificationSettings = async () => {
    try {
      setIsLoading(true);
      const response = await notificationSettingsApi.getNotificationSettings();

      if (response.success && response.data) {
        const settings = response.data;
        setSettings(settings);

        // Update UI state
        setIsNotificationsEnabled(settings.enabled);
        setIsEmailEnabled(settings.emailEnabled);
        setIsSMSEnabled(settings.smsEnabled);
        setAlertSensitivity(settings.alertSensitivity);
      }
    } catch (error) {
      console.error("Error fetching notification settings:", error);
      toast.error("Failed to load notification settings");
    } finally {
      setIsLoading(false);
    }
  };

  const updateSettings = async (
    updatedSettings: Partial<NotificationSettings>
  ) => {
    try {
      setIsLoading(true);
      const response = await notificationSettingsApi.updateNotificationSettings(
        updatedSettings
      );

      if (response.success && response.data) {
        setSettings(response.data);
        toast.success("Settings updated successfully");
      }
    } catch (error) {
      console.error("Error updating notification settings:", error);
      toast.error("Failed to update settings");

      // Revert UI state on error
      fetchNotificationSettings();
    } finally {
      setIsLoading(false);
    }
  };

  const handleNotificationsToggle = (value: boolean) => {
    setIsNotificationsEnabled(value);
    updateSettings({ enabled: value });
  };

  const handleEmailToggle = (value: boolean) => {
    setIsEmailEnabled(value);
    updateSettings({ emailEnabled: value });
  };

  const handleSMSToggle = (value: boolean) => {
    setIsSMSEnabled(value);
    updateSettings({ smsEnabled: value });
  };

  const handleAlertSensitivityChange = (value: AlertSensitivity) => {
    setAlertSensitivity(value);
    updateSettings({ alertSensitivity: value });
  };

  return (
    <>
      <div className="p-2 border-b-[0.5px] border-[#111827]/10 bg-white">
        <Header isSearchBar={false} title={"Notification Settings"} />
      </div>
      <div className="p-6 mx-auto">
        {isLoading && <div className="text-center">Loading settings...</div>}

        {!isLoading && (
          <>
            <div className="flex justify-between items-center bg-white shadow-md rounded-xl p-4">
              <div className="flex items-center space-x-2">
                <span className="text-purple-600 text-lg">
                  <NotificationIcon />
                </span>
                <h2 className="text-lg font-medium text-[#474747]">
                  Notifications
                </h2>
              </div>
              <div>
                <Toggle
                  checked={isNotificationsEnabled}
                  onChange={handleNotificationsToggle}
                />
              </div>
            </div>

            <div className="bg-white shadow-md rounded-xl p-6 mt-4">
              <h3 className="text-lg font-bold text-[#111827]">
                Notification Methods
              </h3>

              <div className="flex justify-between items-center mt-7">
                <p className="text-[#474747] textsm">
                  Email notifications for crisis alerts.
                </p>
                <div>
                  <Toggle
                    checked={isEmailEnabled}
                    onChange={handleEmailToggle}
                    disabled={!isNotificationsEnabled}
                  />
                </div>
              </div>

              <div className="flex justify-between items-center mt-4">
                <p className="text-[#474747]">SMS notifications.</p>
                <Toggle
                  checked={isSMSEnabled}
                  onChange={handleSMSToggle}
                  disabled={!isNotificationsEnabled}
                />
              </div>

              <h3 className="text-lg font-semibold my-4 mb-6">
                Alert Sensitivity
              </h3>
              <div className="flex flex-col space-y-6 mt-2">
                <div className="flex items-center space-x-2">
                  <RadioButton
                    name="alertSensitivity"
                    value={AlertSensitivity.IMMEDIATE}
                    checked={alertSensitivity === AlertSensitivity.IMMEDIATE}
                    onChange={() =>
                      handleAlertSensitivityChange(AlertSensitivity.IMMEDIATE)
                    }
                    disabled={!isNotificationsEnabled}
                  />
                  <span>Immediate alerts</span>
                </div>

                <div className="flex items-center space-x-2">
                  <RadioButton
                    name="alertSensitivity"
                    value={AlertSensitivity.DAILY_SUMMARY}
                    checked={
                      alertSensitivity === AlertSensitivity.DAILY_SUMMARY
                    }
                    onChange={() =>
                      handleAlertSensitivityChange(
                        AlertSensitivity.DAILY_SUMMARY
                      )
                    }
                    disabled={!isNotificationsEnabled}
                  />
                  <span>Grouped daily summary</span>
                </div>

                <div className="flex items-center space-x-2">
                  <RadioButton
                    name="alertSensitivity"
                    value={AlertSensitivity.NONE}
                    checked={alertSensitivity === AlertSensitivity.NONE}
                    onChange={() =>
                      handleAlertSensitivityChange(AlertSensitivity.NONE)
                    }
                    disabled={!isNotificationsEnabled}
                  />
                  <span>None</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default NotificationsSettings;

import BaseApi from "@api/baseApi";

export interface VacationModeSettings {
    clinicalId: string;
    enabled: boolean;
    startDate: string;
    returnDate: string;
    receiveNotifications: boolean;
    preSetMessage: boolean;
    message?: string;
}

export class VacationModeApi extends BaseApi {
    private baseUrl: string = "api/v1/vacation-mode";

    async getVacationModeSettings(clinicalId: string) {
        try {
            console.log(`Getting vacation mode settings for clinicalId: ${clinicalId}`);
            const { data } = await this.get(`${this.baseUrl}/${clinicalId}`);
            console.log("Vacation mode settings response:", data);
            return data;
        } catch (error: any) {
            console.error("Error in getVacationModeSettings:", error);
            if (error.response?.data) {
                console.error("Server response data:", error.response.data);
            }
            throw error;
        }
    }

    async updateVacationModeSettings(settings: VacationModeSettings) {
        try {
            console.log("Updating vacation mode settings:", settings);
            const { data } = await this.put(this.baseUrl, settings);
            console.log("Update response:", data);
            return data;
        } catch (error: any) {
            console.error("Error in updateVacationModeSettings:", error);
            if (error.response?.data) {
                console.error("Server response data:", error.response.data);
            }
            throw error;
        }
    }

    async toggleVacationMode(clinicalId: string, enabled: boolean) {
        try {
            console.log(`Toggling vacation mode for clinicalId: ${clinicalId} to ${enabled}`);
            const { data } = await this.put(`${this.baseUrl}/toggle`, {
                clinicalId,
                enabled
            });
            console.log("Toggle response:", data);
            return data;
        } catch (error: any) {
            console.error("Error in toggleVacationMode:", error);
            if (error.response?.data) {
                console.error("Server response data:", error.response.data);
            }
            throw error;
        }
    }

    async getMyClinicianVacationSettings() {
        try {
          const { data } = await this.get(`${this.baseUrl}/settings-for-client`);
          return {
            success: true,
            data: data.data,
          };
        } catch (error: any) {
          console.error("Error fetching vacation settings:", error);
          return {
            success: false,
            message: error.message || "Failed to fetch vacation settings",
            data: null,
          };
        }
      }
}
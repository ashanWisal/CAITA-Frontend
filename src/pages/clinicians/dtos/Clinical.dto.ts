import { ClientStatus } from "../types/index.types";

export class ClinicalDto {
  id?: string;
  _id?: string;
  clinicianName: string = "";
  practiceName: string = "";
  contactInformation: string = "";
  address: string = "";
  clients: number = 0;
  joinedDate: string = "";
  status: ClientStatus = ClientStatus.ACTIVE;
  isActive: boolean = false;
  inactiveReason?: string;
  static formatDate(dateString: string): string {
    if (!dateString) return "";

    try {
      const date = new Date(dateString);

      // Check if date is valid
      if (isNaN(date.getTime())) {
        return dateString;
      }

      // Extract UTC date components to avoid timezone issues
      const year = date.getUTCFullYear();
      const month = date.getUTCMonth();
      const day = date.getUTCDate();

      // Array of month names
      const monthNames = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];

      // Format as "Month Day, Year" using UTC values
      return `${monthNames[month]} ${day}, ${year}`;
    } catch (error) {
      console.error("Error formatting date:", error);
      return dateString;
    }
  }

  static fromApiResponse(apiData: any): ClinicalDto {
    const dto = new ClinicalDto();
    dto.id = apiData._id;
    dto._id = apiData._id;
    dto.clinicianName = apiData.full_name;
    dto.practiceName = apiData.practice_name;
    dto.contactInformation = apiData.email || apiData.phone_number;
    dto.address = `${apiData.practice_street_address || ""}, ${
      apiData.city || ""
    }, ${apiData.state || ""}`;
    dto.clients = apiData.clientCount || 0;
    dto.joinedDate = ClinicalDto.formatDate(apiData.createdAt);
    dto.status = apiData.status || ClientStatus.ACTIVE;
    dto.isActive = apiData.isActive;
    dto.inactiveReason = apiData.inactive_reason;
    return dto;
  }
}

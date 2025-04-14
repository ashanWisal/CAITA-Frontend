// import BaseApi from "@api/baseApi";
// import { CreatePractitionerDto } from "@dto/Practitioner.dto";
// // import BaseApi from "./baseApi";

// export class PractitionerApi extends BaseApi {
//   private baseUrl: string = "practitioners";

//   async createPractitioner(dto: CreatePractitionerDto) {
//     try {
//       const { data } = await this.post(this.baseUrl, dto);
//       return data;
//     } catch (error: any) {
//       console.error("Error in createPractitioner:", error);

//       if (error.response?.data) {
//         console.error("Server validation errors:", error.response.data);
//       }
//       throw error;
//     }
//   }

//   async updatePractitioner(dto: any) {
//     try {
//       const { data } = await this.put(this.baseUrl, dto);
//       return data;
//     } catch (error: any) {
//       console.error("Error in updatePractitioner:", error);

//       if (error.response?.data) {
//         console.error("Server validation errors:", error.response.data);
//       }
//       throw error;
//     }
//   }

//   async getAllPractitioners(filters = {}, page = 1, pageSize = 10) {
//     const queryParams = new URLSearchParams({
//       ...filters,
//       page: page.toString(),
//       pageSize: pageSize.toString(),
//     });

//     const { data } = await this.get(`${this.baseUrl}?${queryParams}`);
//     return data;
//   }

//   async getPractitionerById(id: string) {
//     const { data } = await this.get(`${this.baseUrl}/${id}`);
//     return data;
//   }

//   async updatePractitionerStatus(updateData: any) {
//     const { data } = await this.put(`${this.baseUrl}/update-status`, updateData);
//     return data;
//   }

//   async deletePractitioners(ids: string[], clinicalId: string, deleteReason?: string) {
//     const { data } = await this.delete(this.baseUrl,
//       { _ids: ids, deleteReason: deleteReason || `Deleted by clinical: ${clinicalId}` },
//     );
//     return data;
//   }

//   async updateMyPassword(passwordData: any) {
//     const { data } = await this.post(`${this.baseUrl}/update-my-password`, passwordData);
//     return data;
//   }

//   async resetPractitionerPassword(passwordData: any) {
//     const { data } = await this.post(`${this.baseUrl}/reset-practitioner-password`, passwordData);
//     return data;
//   }

//   async updateMyProfile(profileData: any) {
//     const { data } = await this.put(`${this.baseUrl}/update-profile`, profileData);
//     return data;
//   }

//   async forgotPassword(email: string) {
//     const { data } = await this.post(`${this.baseUrl}/forgot-password`, { email });
//     return data;
//   }

//   async resetPassword(resetData: any) {
//     const { data } = await this.post(`${this.baseUrl}/reset-password`, resetData);
//     return data;
//   }

//   // async getAllPractitioner(filters = {}, page = 1, pageSize = 10) {
//   //   const queryParams = new URLSearchParams({
//   //     ...filters,
//   //     page: page.toString(),
//   //     pageSize: pageSize.toString(),
//   //   });

//   //   const { data } = await this.get(`${this.baseUrl}?${queryParams}`);
//   //   return data;
//   // }



// }

// // Export as a singleton instance
// export const practitionerApi = new PractitionerApi();
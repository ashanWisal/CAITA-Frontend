import BaseApi from "./baseApi";
import { ClinicianInformationDto } from "@dto/ClinicianInformation.dto";

export default class clinicalApi extends BaseApi{
    private baseUrl: string = "clinical"

    async CreateClinical(dto: ClinicianInformationDto){
        const {data} = await this.post(`${this.baseUrl}`,dto);
        return data;   
    }

    async getDashboardStats() {
        try {
            const { data } = await this.get(`${this.baseUrl}/dashboard`);
            console.log('API getDashboardStats response:', data);
            return data;
        } catch (error) {
            console.error('Error in getDashboardStats:', error);
            throw error;
        }
    }

}
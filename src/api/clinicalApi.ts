import BaseApi from "./baseApi";
import { ClinicianInformationDto } from "@dto/ClinicianInformation.dto";

export default class clinicalApi extends BaseApi{
    private baseUrl: string = "clinical"

    async CreateClinical(dto: ClinicianInformationDto){
        const {data} = await this.post(`${this.baseUrl}`,dto);
        return data;   
    }
    async getClinicalById(id: string) {
        const { data } = await this.get(`${this.baseUrl}/${id}`);
        return data;
      }

}
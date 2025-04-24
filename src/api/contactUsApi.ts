 import BaseApi from "./baseApi";
import { ContactUsDto } from "@dto/ContactUs.dto";

export default class contactUsApi extends BaseApi{
    private baseUrl: string = "contact-requests"

    async SubmitContactUs(dto: ContactUsDto){
        const {data} = await this.post(`${this.baseUrl}`,dto);
        return data;   
    }

    async getAllRequest(filters = {}, page = 1, pageSize = 10) {
        const queryParams = new URLSearchParams({
          ...filters,
          page: page.toString(),
          pageSize: pageSize.toString(),
        });
    
        const { data } = await this.get(`${this.baseUrl}?${queryParams}`);
        return data;
      }
    
      async getRequestById(id: string) {
        const { data } = await this.get(`${this.baseUrl}/${id}`);
        return data;
      }

}
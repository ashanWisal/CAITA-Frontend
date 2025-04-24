 import BaseApi from "./baseApi";
import { ContactUsDto } from "@dto/ContactUs.dto";

export default class contactUsApi extends BaseApi{
    private baseUrl: string = "contact-requests"

    async SubmitContactUs(dto: ContactUsDto){
        const {data} = await this.post(`${this.baseUrl}`,dto);
        return data;   
    }

}
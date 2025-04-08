import { LoginDto } from "@dto/Login.dto";
import BaseApi from "./baseApi";

export default class UserApi extends BaseApi{
    private baseUrl: string = "user"

    async Login(dto: LoginDto){
        const {data} = await this.post(`${this.baseUrl}/login`,dto);
        return data;   
    }

    async refreshToken(){
        const res = await this.get(`${this.baseUrl}/refresh-token`)
        return res
    }

}
import BaseApi from "@api/baseApi";




export class ClinicianApi extends BaseApi {
    private baseUrl: string = 'admin';


    // to get all clinicians
    async getAllClinicians(filters={}, page=1, page_size=10){
        const queryParams = new URLSearchParams({
            ...filters,
            page: page.toString(),
            page_size: page_size.toString()
        })

        const {data} = await this.get(`${this.baseUrl}/clinicals?${queryParams}`)
        return data;
    }
}
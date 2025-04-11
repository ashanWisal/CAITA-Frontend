import { Practitioner } from "@components/Practitioner";
import BaseApi from "./baseApi";
import { PractitionerDto } from "@dto/Practitioner.dto";

export default class PractitionerApi extends BaseApi {
  private baseUrl: string = "practitioner";

  async PractitionerData(dto: PractitionerDto) {
    const { data } = await this.post(`${this.baseUrl}`, dto);
    return data;
  }
}

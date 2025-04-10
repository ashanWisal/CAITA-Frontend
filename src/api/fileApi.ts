import { LoginDto } from "@dto/Login.dto";
import BaseApi from "./baseApi";

export default class FileApi extends BaseApi {
  private baseUrl: string = "file";

  async UploadFile(formData: any) {
    const { data } = await this.post(`${this.baseUrl}/upload`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return data;
  }
}

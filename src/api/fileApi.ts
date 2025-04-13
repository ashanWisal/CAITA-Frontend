import BaseApi from "./baseApi";

class FileApi extends BaseApi {
  private baseUrl: string = "file";

  async UploadFile(formData: FormData) {
    try {
      const { data } = await this.post(`${this.baseUrl}/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return data;
    } catch (error: any) {
      console.error("Error uploading file:", error);
      throw error;
    }
  }

  async DeleteFile(fileUrl: string) {
    try {
      const { data } = await this.delete(`${this.baseUrl}/delete`, {
        data: { fileUrl },
      });
      return data;
    } catch (error: any) {
      console.error("Error deleting file:", error);
      throw error;
    }
  }

  async UploadMultipleFiles(formData: FormData) {
    try {
      const { data } = await this.post(`${this.baseUrl}/upload-multiple`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return data;
    } catch (error: any) {
      console.error("Error uploading multiple files:", error);
      throw error;
    }
  }
}

export default FileApi;
// export class ClinicalDto {
//   _id: string;
//   clinicianName: string = "";
//   practiceName: string = "";
//   contactInformation: string = "";
//   address: string = "";
//   clients: number = 0;
//   joinedDate: string = "";
//   status: boolean = false;
// }


export class ClinicalDto {
    id?: string;
    _id?: string; // Add this property
    clinicianName: string = "";
    practiceName: string = "";
    contactInformation: string = "";
    address: string = "";
    clients: number = 0;
    joinedDate: string = "";
    status: boolean = false;
    isActive: boolean = false;


    static fromApiResponse(apiData: any): ClinicalDto {
        const dto = new ClinicalDto();
        dto.id = apiData._id;
        dto._id = apiData._id; // Set both properties
        dto.clinicianName = apiData.full_name;
        dto.practiceName = apiData.practice_name;
        dto.contactInformation = apiData.email || apiData.phone_number;
        dto.address = `${apiData.practice_street_address || ''}, ${apiData.city || ''}, ${apiData.state || ''}`;
        dto.clients = apiData.clientCount || 0;
        dto.joinedDate = new Date(apiData.createdAt).toLocaleDateString();
        dto.status = apiData.isActive;
        dto.isActive = apiData.isActive;
        return dto;
      }

}
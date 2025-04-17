import * as Yup from "yup";

export class LicenseDetailsDto {
  stateOfLicensure?: string;
  licenseNumber?: string;
  licenseType?: string;
  supervisorName?: string;
  supervisorLicenseNumber?: string;
  supervisorLicenseState?: string;
  supervisorEmail?: string;

  static yupSchema() {
    return Yup.object({
      stateOfLicensure: Yup.string().required("State of licensure is required"),
      licenseNumber: Yup.string().required("License number is required"),
      licenseType: Yup.string().required("License type is required"),
      supervisorName: Yup.string().required("Supervisor's name is required"),
      supervisorLicenseNumber: Yup.string().required(
        "Supervisor's license number is required"
      ),
      supervisorLicenseState: Yup.string().required(
        "Supervisor's license state is required"
      ),
      supervisorEmail: Yup.string()
        .email("Invalid email address")
        .required("Supervisor's email is required"),
    });
  }
}

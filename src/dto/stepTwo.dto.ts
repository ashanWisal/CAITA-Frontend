import * as yup from "yup";

export class StepTwoDto {
  licenseNumber?: string;
  supervisorsName?: string;
  emailAddress?: string;
  static yupSchema() {
    return yup.object({
      licenseNumber: yup.string().required("Please enter your license number"),
      supervisorsName: yup.string().required("Please enter supervisor's name"),
      emailAddress: yup
        .string()
        .email("Invalid email")
        .required("Please enter an email address"),
    });
  }
}

import * as yup from "yup";

export class StepOneDto {
  licenseNumber?: string;

  static yupSchema() {
    return yup.object({
      licenseNumber: yup.string().required("Please enter your license number"),
    });
  }
}




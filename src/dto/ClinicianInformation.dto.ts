
import * as yup from "yup";
export class ClinicianInformationDto {
  prefix?: string;
  fullName?: string;
  practiceName?: string;
  email?: string;
  phoneNumber?: string;
  practiceStreetAddress?: string;
  zipCode?: string;
  password?: string;
  confirmPassword?: string;
  licenseNumber?: string;
  supervisorsName?: string;
  emailAddress?: string;


  static yupSchema() {
    return yup.object({
      prefix: yup.string().required("Please enter your prefix"),
      licenseNumber: yup.string().required("Please enter your license number"),
            supervisorsName: yup.string().required("Please enter supervisor's name"),
            emailAddress: yup.string().email("Invalid email").required("Please enter an email address"),
      fullName: yup.string().required("Please enter your full name"),
      practiceName: yup.string().required("Please enter your practice name"),
      email: yup.string().email("Invalid email").required("Please enter your email"),
      phoneNumber: yup.string().required("Please enter your phone number"),
      practiceStreetAddress: yup.string().required("Please enter your street address"),
      zipCode: yup.string().required("Please enter your zip code"),
      password: yup.string().min(6, "Password must be at least 6 characters").required("Please enter your password"),
      confirmPassword: yup
        .string()
        .oneOf([yup.ref("password")], "Passwords must match")
        .required("Please confirm your password"),
    });
  }
}
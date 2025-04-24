import * as Yup from "yup";

export class ContactUsDto {
  firstName: string = "";
  lastName: string = "";
  email: string = "";
  phoneNumber: string = "";
  message: string = "";

  static yupSchema() {
    return Yup.object({
      firstName: Yup.string().required("First Name is required"),
      lastName: Yup.string().required("Last Name is required"),
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      phoneNumber: Yup.string()
        .required("Phone number is required")
        .matches(/^[0-9]+$/, "Phone number must contain only digits"),
      message: Yup.string().required("Message is required"),
    });
  }
}
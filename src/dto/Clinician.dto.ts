import * as Yup from 'yup';

export class ClinicianDto {
  fullName?: string;
  practiceName?: string;
  email?: string;
  phoneNumber?: string;
  practiceStreetAddress?: string;
  city?: string;
  state?: string;
  zipCode?: string;

  static yupSchema() {
    return Yup.object({
      fullName: Yup.string().required("Full name is required"),
      practiceName: Yup.string().required("Practice name is required"),
      email: Yup.string()
        .email("Please enter a valid email")
        .required("Email is required"),
      phoneNumber: Yup.string()
        .matches(/^[0-9]+$/, "Must be only digits")
        .min(10, "Must be at least 10 digits")
        .required("Phone number is required"),
      practiceStreetAddress: Yup.string().required("Street address is required"),
      city: Yup.string().required("City is required"),
      state: Yup.string().required("State is required"),
      zipCode: Yup.string()
        .matches(/^[0-9]+$/, "Must be only digits")
        .min(5, "Must be at least 5 digits")
        .required("Zip code is required"),
    });
  }
}
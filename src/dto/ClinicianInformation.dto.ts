import * as yup from "yup";

export class ClinicianInformationDto {
  full_name?: string;
  practice_name?: string;
  email?: string;
  phone_number?: string;
  practice_street_address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  password?: string;
  state_of_license?: string;
  license_number?: string;
  license_type?: "MD" | "DO" | "NP" | "PA"; // Assuming license types can be MD, DO, NP, PA, etc.
  supervisor_name?: string;
  supervisor_license_number?: string;
  state_of_supervisor_active_license?: string;
  supervisors_email_address?: string;
  license_image?: string;
  profile_picture?: string;
  confirmPassword?: string;

  static yupSchema(step: number) {
    // Step 0: Clinician Information
    if (step === 0) {
      return yup.object({
        full_name: yup.string().required("Please enter your full name"),
        practice_name: yup.string().required("Please enter your practice name"),
        email: yup
          .string()
          .email("Invalid email")
          .required("Please enter your email"),
        phone_number: yup.string().required("Please enter your phone number"),
        practice_street_address: yup
          .string()
          .required("Please enter your street address"),
        city: yup.string().required("Please enter your city"),
        state: yup.string().required("Please enter your state"),
        zip_code: yup.string().required("Please enter your zip code"),
        password: yup
          .string()
          .min(6, "Password must be at least 6 characters")
          .required("Please enter your password"),
        confirmPassword: yup.string().when("password", {
          is: (password: string) => !!password,
          then: (schema) =>
            schema
              .oneOf([yup.ref("password")], "Passwords must match")
              .required("Please confirm your password"),
          otherwise: (schema) => schema.notRequired(),
        }),
      });
    }

    if (step === 1) {
      return yup.object({
        state_of_license: yup
          .string()
          .required("Please enter your state of license"),
        license_number: yup
          .string()
          .required("Please enter your license number"),
        license_type: yup.string().required("Please select your license type"),
        supervisor_name: yup
          .string()
          .required("Please enter supervisor's name"),
        supervisor_license_number: yup
          .string()
          .required("Please enter supervisor's license number"),
        state_of_supervisor_active_license: yup
          .string()
          .required("Please enter supervisor's state of active license"),
        supervisors_email_address: yup
          .string()
          .email("Invalid email")
          .required("Please enter supervisor's email address"),
        city: yup.string().required("City is required"),
      });
    }

    if (step === 3) {
      return yup.object({
        license_image: yup
          .string()
          .required("Please upload your license image"),
        profile_picture: yup
          .string()
          .required("Please upload your profile picture"),
      });
    }

    return yup.object();
  }
}

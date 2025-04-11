import * as yup from "yup";

export class PractitionerDto {
  practice_name?: string;
  email?: string;
  phone_number?: string;
  practice_street_address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  password?: string;
  confirmPassword?: string;
  profile_picture?: string

  static yupSchema() {
    return yup.object({
      practice_name: yup
        .string()
        .required("Please enter the practitioner's name"),
      email: yup
        .string()
        .email("Invalid email address")
        .required("Please enter the practitioner's email"),
        phone_number: yup
        .string()
        .required("Please enter the practitioner's phone number"),
        practice_street_address: yup
        .string()
        .required("Please enter the practitioner's practice street address"),
      city: yup.string().required("Please select a city"),
      state: yup.string().required("Please select a state"),
      profile_picture: yup.string().required("Please enter profile picture"),
      zip_code: yup
        .string()
        .matches(/^[0-9]{5,6}$/, "Invalid zip code")
        .required("Please enter a valid zip code"),
      password: yup
        .string()
        .min(8, "Password must be at least 8 characters")
        .required("Please enter a password"),


        
      confirmPassword: yup
        .string()
        .oneOf([yup.ref("password")], "Passwords must match")
        .required("Please confirm your password"),
    });
    
  }
}
import * as Yup from 'yup';

// Client DTO
export interface CreateClientDto {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dob: string;
  gender: "male" | "female" | "other";
  password: string;
  confirmPassword: string;
  profilePicture?: string | File | null;
}

export type ClientDataProps = {
 
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    dob: string;
    gender: "male" | "female" | "other";
    password: string;
    confirmPassword: string;
    profilePicture: string | null;
};
// Validation schema using Yup
export const ClientValidationSchema = Yup.object().shape({
  firstName: Yup.string().trim().required('First name is required'),
  lastName: Yup.string().trim().required('Last name is required'),
  email: Yup.string().email('Invalid email format').required('Email is required'),
  phoneNumber: Yup.string().required('Phone number is required'),
  dob: Yup.string().required('Date of birth is required'),
  gender: Yup.string()
    .oneOf(['male', 'female', 'other'], 'Please select a valid gender')
    .required('Gender is required'),
  password: Yup.string()
    .min(8, 'Password must be at least 8 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .test('passwords-match', 'Passwords must match', function(value) {
      return this.parent.password === value;
    })
    .required('Confirm password is required'),
});
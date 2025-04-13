import * as Yup from 'yup';

// Client DTO with proper initializers to fix TypeScript errors
export class CreateClientDto {
  id?: string;
  firstName: string = '';
  lastName: string = '';
  email: string = '';
  phoneNumber: string = '';
  dob: string = '';
  gender: 'male' | 'female' | 'other' = 'male';
  password: string = '';
  confirmPassword: string = '';
  profilePicture: File | string | null = null;
  clinicalId?: string;
  isActive: boolean = true;
}

// Make all properties optional with initializers to prevent TypeScript errors
export class ClientDataProps {
  id: string = '';
  firstName: string = '';
  lastName: string = '';
  email: string = '';
  phoneNumber: string = '';
  dob: string = '';
  gender: "male" | "female" | "other" = "male";
  status?: string = '';
  lastVisitAt?: string = '';
  password: string = '';
  confirmPassword: string = '';
  profilePicture: string | null = null;
  clinicalId?: string;
}

// Change Password DTO
export class ChangePasswordDto {
  oldPassword: string = '';
  newPassword: string = '';
  confirmNewPassword: string = '';

  static yupSchema() {
    return Yup.object({
      oldPassword: Yup.string().required('Current password is required'),
      newPassword: Yup.string()
        .min(8, 'Password must be at least 8 characters')
        .required('New password is required'),
      confirmNewPassword: Yup.string()
        .oneOf([Yup.ref('newPassword')], 'Passwords must match')
        .required('Confirm password is required'),
    });
  }
}

// Reset Password DTO
export class ResetPasswordDto {
  clientId: string = '';
  newPassword: string = '';
  confirmPassword: string = '';
}

// Validation schema using Yup with conditional password validation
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
    .when('$isEdit', {
      is: false,
      then: () => Yup.string()
        .min(8, 'Password must be at least 8 characters')
        .required('Password is required'),
      otherwise: () => Yup.string().notRequired(),
    }),
  confirmPassword: Yup.string()
    .when('$isEdit', {
      is: false,
      then: () => Yup.string()
        .oneOf([Yup.ref('password')], 'Passwords must match')
        .required('Confirm password is required'),
      otherwise: () => Yup.string().notRequired(),
    }),
  profilePicture: Yup.mixed().nullable()
});
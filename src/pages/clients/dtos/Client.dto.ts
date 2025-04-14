import * as Yup from 'yup';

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

export class ResetPasswordDto {
  clientId: string = '';
  newPassword: string = '';
  confirmPassword: string = '';
}

interface ClientValidationSchemaFields {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dob: string;
  gender: 'male' | 'female' | 'other';
  password?: string;
  confirmPassword?: string;
  profilePicture?: File | string | null;
  id?: string;
}

export const ClientValidationSchema: Yup.ObjectSchema<ClientValidationSchemaFields> = Yup.object().shape({
  firstName: Yup.string().trim().required('First name is required'),
  lastName: Yup.string().trim().required('Last name is required'),
  email: Yup.string().email('Invalid email format').required('Email is required'),
  phoneNumber: Yup.string().required('Phone number is required'),
  dob: Yup.string().required('Date of birth is required'),
  gender: Yup.string()
    .oneOf(['male', 'female', 'other'], 'Please select a valid gender')
    .required('Gender is required'),
  password: Yup.string().when('id', {
    is: (id: string | undefined) => !!id, // If ID exists, it's edit mode
    then: () => Yup.string(), // No validation in edit mode
    otherwise: () => Yup.string()
      .min(8, 'Password must be at least 8 characters')
      .required('Password is required'),
  }),
  confirmPassword: Yup.string().when('id', {
    is: (id: string | undefined) => !!id, // If ID exists, it's edit mode
    then: () => Yup.string(), // No validation in edit mode
    otherwise: () => Yup.string()
      .oneOf([Yup.ref('password')], 'Passwords must match')
      .required('Confirm password is required'),
  }),
  profilePicture: Yup.mixed<File | string>().nullable().optional(),
  id: Yup.string().optional()
});
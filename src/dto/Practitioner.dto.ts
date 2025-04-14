import * as Yup from 'yup';

export class CreatePractitionerDto {
  id?: string;
  firstName: string = '';
  lastName: string = '';
  practice_name: string = '';
  email: string = '';
  phoneNumber: string = '';
  practice_street_address: string = '';
  city: string = '';
  state: string = '';
  zip_code: string = '';
  license_number: string = '';
  license_type: string = '';
  dob: string = '';
  gender: 'male' | 'female' | 'other' = 'male';
  password: string = '';
  confirmPassword: string = '';
  profilePicture: File | string | null = null;
  clinicalId?: string;
  isActive: boolean = true;
}

export class PractitionerDataProps {
  id: string = '';
  firstName: string = '';
  lastName: string = '';
  practice_name: string = '';
  email: string = '';
  phoneNumber: string = '';
  practice_street_address: string = '';
  city: string = '';
  state: string = '';
  zip_code: string = '';
  license_number: string = '';
  license_type: string = '';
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

// Reset Password DTO
export class ResetPasswordDto {
  practitionerId: string = '';
  newPassword: string = '';
  confirmPassword: string = '';
}

interface PractitionerValidationSchemaFields {
  firstName: string;
  lastName: string;
  practice_name: string;
  email: string;
  phoneNumber: string;
  practice_street_address: string;
  city: string;
  state: string;
  zip_code: string;
  license_number: string;
  license_type: string;
  dob: string;
  gender: 'male' | 'female' | 'other';
  password?: string;
  confirmPassword?: string;
  profilePicture?: File | string | null;
  id?: string;
}

export const PractitionerValidationSchema: Yup.ObjectSchema<PractitionerValidationSchemaFields> = Yup.object().shape({
  firstName: Yup.string().trim().required('First name is required'),
  lastName: Yup.string().trim().required('Last name is required'),
  practice_name: Yup.string().trim().required('Practice name is required'),
  email: Yup.string().email('Invalid email format').required('Email is required'),
  phoneNumber: Yup.string().required('Phone number is required'),
  practice_street_address: Yup.string().trim().required('Practice street address is required'),
  city: Yup.string().trim().required('City is required'),
  state: Yup.string().trim().required('State is required'),
  zip_code: Yup.string().trim().required('Zip code is required'),
  license_number: Yup.string().trim().required('License number is required'),
  license_type: Yup.string().trim().required('License type is required'),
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
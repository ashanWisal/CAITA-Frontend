import * as Yup from "yup";
export class ChangePasswordDto {
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;

  static yupSchema() {
    return Yup.object({
      currentPassword: Yup.string().required("Current password is required"),
      newPassword: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("New password is required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("newPassword")], "Passwords must match")
        .required("Please confirm your password"),
    });
  }
}

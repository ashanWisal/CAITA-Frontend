import * as Yup from "yup";
const validationSchema = Yup.object({
  firstName: Yup.string().required("First Name is required"),
  lastName: Yup.string().required("Last Name is required"),
  email: Yup.string().email("Invalid email format").required("Email is required"),
  phone: Yup.string()
    .matches(/^\d+$/, "Phone number must be numeric") // Only digits allowed
    .required("Phone number is required"),
  message: Yup.string().required("Message is required"),
});

export default validationSchema;

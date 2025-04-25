import { useFormik } from "formik";
import { useDispatch } from "react-redux";
import { useMutation } from "@tanstack/react-query"; 
import { toast } from "react-toastify"; 
import { Button } from "react-bootstrap";
import { Input, TextArea } from "@components/common";
import { ContactUsDto } from "@dto/ContactUs.dto";
import { updateLoader } from "@redux/slices/loaderSlice";
import contactUsApi from "@api/contactUsApi";
  
const ContactUsForm = () => {
  const dispatch = useDispatch();
  const api = new contactUsApi(); 

  const SubmitContactUs = async (values: ContactUsDto) => {
    dispatch(updateLoader(true));
    try {
      const res = await api.SubmitContactUs(values);
      dispatch(updateLoader(false));
      return res;
    } catch (error) {
      dispatch(updateLoader(false));
      throw error; 
    }
  };
  const form = useFormik({
    initialValues: new ContactUsDto(),
    validationSchema: ContactUsDto.yupSchema(),
    onSubmit: async (values) => {
      const submissionValues = { ...values, email: values.email?.toLowerCase() };
      await mutateAsync(submissionValues);
    },
    enableReinitialize: true,
  });
  
  // Mutation setup — after form is defined
  const { mutateAsync, isPending } = useMutation({
    mutationFn: SubmitContactUs,
    onSuccess: (res: any) => {
      console.log(res, `Response`);
      toast.success("Form Submitted Successfully!");
      form.resetForm(); // ✅ Now this references the correct form instance
      console.log("Form reset called, new values:", form.values);      
    },
    onError: (error) => {
      toast.error("Form Submission failed");
      console.error("Submission error:", error);
    },
  });

  return (
    <div className="bg-gradient-to-r from-pink-100 to-pink-100 md:mx-14 py-10 rounded-lg border border-gray-300">
      <form onSubmit={form.handleSubmit} className="max-w-8xl mx-[6%]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            labelText="First Name"
            name="firstName"
            placeholder="Enter your first name"
            required
            formik={form}
          />
          <Input
            labelText="Last Name"
            name="lastName"
            placeholder="Enter your last name"
            required
            formik={form}
          />
          <Input
            labelText="Email"
            name="email"
            placeholder="Enter email"
            type="email"
            required
            formik={form}
          />
          <Input
            labelText="Phone Number"
            name="phoneNumber" 
            placeholder="Enter phone number"
            required
            formik={form}
          />
        </div>

        <div className="mt-4">
          <label className="text-[#071437] text-base">Message</label>
          <TextArea
            name="message"
            placeholder="Write your message here"
            className="w-full border-[#E4E8EE] border bg-[#FFFFFF] rounded-md p-4 mt-1 h-24 focus:outline-none"
            formik={form}
          />
        </div>

        <div className="mt-4">
          <Button
            type="submit"
            className="bg-gradient-to-r from-purple-700 to-red-500 w-full sm:w-[150px] rounded-lg text-white p-4 cursor-pointer"
            disabled={form.isSubmitting || isPending}
          >
            {isPending ? "Submitting..." : "Submit"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ContactUsForm;
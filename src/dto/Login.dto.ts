import * as Yup from 'yup';

export class LoginDto {
    email?: string;
    password?: string;
    
    static yupSchema() {
        return Yup.object({
            email: Yup.string().email("Please enter a valid email").required("Please Enter Your Email"),
            password: Yup.string().min(8).required("Please Enter Your Password")
        });
    }
}

import { EnhancePatient } from "@components/EnhancePatient";

import NewtwitterX from "@assets/Images/NewtwitterX.svg"
import NewInsta from "@assets/Images/Newinsta.svg"
import NewFacebook from "@assets/Images/NewFacebook.svg"
import ContactUsForm from "@components/ContactUsForm/ContactUsForm";
const ContactUs = () => {

  return (
    <div>
      <div className="mt-24">
        <EnhancePatient
          buttonHeading="Contact With Think AITA"
          title="Get in touch with us. "
          subtitle="We're here to assist you"
        />
      </div>
      <div className="mb-5 md:mb-12 flex justify-center ">
      <a href="#">
          <img src={ NewFacebook} alt="Twitter not found" />
          </a>
          <div className="mx-5">
          <a href="#">
          <img src={ NewInsta} alt="Twitter not found" />
          </a>
          </div>
          <a href="#">
            <img src={NewtwitterX} alt="Twitter not found" />
          </a>          
        </div>
      <div className="px-4 md:px-7">
        <ContactUsForm />
      </div>

    </div>
  );
};

export default ContactUs;

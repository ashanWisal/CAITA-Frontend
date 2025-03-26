import CtaComponent from "@components/CtaComponent/CtaComponent";
import { CustomSolution } from "@components/CustomeSolution";
import { EnhancePatient } from "@components/EnhancePatient";
import { Faq } from "@components/Faq";

const PricingComp = () => {
  return (
    <div>
      <div>
        <EnhancePatient
          buttonHeading="Subscription Plans"
          title="CAITA Pricing Plans for"
          subtitle="Practitioners"
          description="Enhance your practice with AI-powered support, helping clients stay engaged between sessions while providing you with valuable insights."
        />
      </div>

      {/* <div className="flex flex-col md:flex-row justify-center items-center gap-11 p-8">
        <div className="bg-white p-6 rounded-xl shadow-xl  md:w-[25%] h-[850px] flex flex-col justify-between ">
          <div>
            <h2 className="text-[32px] font-bold text-[#1E3A8A] flex justify-center">
              Essentials Plan
            </h2>
            <p className="text-[#474747] font-normal text-[16px] flex text-center">
              For solo practitioners and small practices
            </p>
            <p className="text-[40px] font-bold mt-4 flex justify-center text-[#170F49] items-center">
              $59.00{" "}
              <span className="text-[18px] text-[#474747] font-light">
                /monthly
              </span>
            </p>
            <p className="text-gray-500 flex justify-center">
              $539.00/year{" "}
              <span className="text-[#00BA54]"> (Save 1 Month)</span>
            </p>
          </div>
          <p className="w-[300px] h-[53px] rounded-lg flex items-center justify-center text-[#1E3A8A] border border-[#1E3A8A] ">
            Start 14-Day Free Trial
          </p>
          <div>
            <h3 className="font-semibold">What's included</h3>
            <ul className="list-none mt-2 text-gray-600">
              <li className="flex items-center">
                <span className="text-[#6B21A8] mr-2">✔</span> 1 Practitioner
                Account
              </li>
              <li className="flex items-center my-2">
                <span className="text-[#6B21A8] mr-2">✔</span> Up to 10 client
                accounts
              </li>
              <li className="flex  items-start">
                <span className="text-[#6B21A8] mr-2">✔</span> Access to CAITA
                Scribe – Automatically transcribes sessions and generates
                structured progress notes
              </li>
              <li className="flex items-center my-2">
                <span className="text-[#6B21A8] mr-2">✔</span> Client Access to
                CAITA's CBT Modality
              </li>
              <li className="flex items-start">
                <span className="text-[#6B21A8] mr-2">✔</span> Secure messaging
                with CAITA for client support
              </li>
              <li className="flex items-start my-2">
                <span className="text-[#6B21A8] mr-2">✔</span> Crisis detection
                alerts for urgent client needs
              </li>
              <li className="flex items-start">
                <span className="text-[#6B21A8] mr-2">✔</span> Basic analytics
                dashboard to track client engagement
              </li>
              <li className="flex items-center mt-2">
                <span className="text-[#6B21A8] mr-2">✔</span> HIPAA-compliant
                data protection
              </li>
            </ul>
          </div>
          <div className="bg-[#F1F2FF] p-3 rounded-[14px]">
            <p className="text-[#1E3A8A] text-center">
              Best for individual therapists who want to provide CBT-based AI
              support for clients between sessions.
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg w-full md:w-[25%] h-[850px] flex flex-col justify-between">
          <div>
            <div className="relative w-max">
              <div className="absolute -top-7 left-48 bg-gradient-to-r from-[#6A0DAD] to-[#B22222] text-white text-xs font-normal px-4 py-2 rounded-bl-2xl w-[150px] rounded-r-sm rounded rounded-tr-3xl">
                Most Popular
              </div>
            </div>

            <h2 className="text-[32px] font-bold text-[#1E3A8A] flex justify-center">
              Growth Plan
            </h2>
            <p className="text-[#474747] font-normal text-[16px] justify-center flex text-center">
              For high-volume clinics and group practices
            </p>
            <p className="text-[40px] font-bold mt-4 flex justify-center text-[#170F49] items-center">
              $109.00
              <span className="text-[18px] text-[#474747] font-light">
                /monthly
              </span>
            </p>
            <p className="text-gray-500 flex justify-center">
              $1,089.00/year{" "}
              <span className="text-[#00BA54]"> (Save 1 Month)</span>
            </p>
          </div>
          <button className="w-[300px] h-[53px] rounded-lg flex items-center justify-center text-[#ffffff] border border-[#1E3A8A] bg-gradient-to-r from-[#6A0DAD] to-[#B22222] ">
            Start 14-Day Free Trial
          </button>
          <div>
            <h3 className="font-semibold">What's included</h3>
            <ul className="list-none mt-2 text-gray-600">
              <li className="flex items-center">
                <span className="text-[#6B21A8] mr-2">✔</span> 1 Practitioner
                Account
              </li>
              <li className="flex items-center">
                <span className="text-[#6B21A8] mr-2 my-2">✔</span> Up to 25
                client accounts
              </li>
              <li className="flex items-start">
                <span className="text-[#6B21A8] mr-2">✔</span> Access to CAITA
                Scribe – Automatically transcribes sessions and generates
                structured progress notes
              </li>
              <li className="flex items-center">
                <span className="text-[#6B21A8] mr-2">✔</span> All features in
                the Essentials Plan
              </li>
              <li className="flex items-start my-2">
                <span className="text-[#6B21A8] mr-2 ">✔</span> Client Access to
                CAITA's CBT, DBT, & Solution-Focused Modalities
              </li>
              <li className="flex items-start">
                <span className="text-[#6B21A8] mr-2">✔</span> Advanced
                analytics with client progress insights
              </li>
              <li className="flex items-start my-2">
                <span className="text-[#6B21A8] mr-2">✔</span> Consult with
                CAITA for exercises and treatment plan recommendations
              </li>
              <li className="flex items-start">
                <span className="text-[#6B21A8] mr-2">✔</span> Session summary
                reports for streamlined documentation
              </li>
            </ul>
          </div>
          <div className="bg-[#F1F2FF] p-3 rounded-[14px]">
            <p className="text-[#1E3A8A] text-center ">
              Best for individual therapists who want to provide CBT-based AI
              support for clients between sessions.
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg w-full md:w-[25%] h-[850px] flex flex-col justify-between">
          <div>
            <h2 className="text-[32px] font-bold text-[#1E3A8A] flex justify-center">
              Premier Plan
            </h2>
            <p className="text-[#474747] font-normal text-[16px] flex justify-center text-center">
              For high-volume clinics and group practices
            </p>
            <p className="text-[40px] font-bold mt-4 flex justify-center text-[#170F49] items-center">
              $490.00
              <span className="text-[18px] text-[#474747] font-light">
                /monthly
              </span>
            </p>
            <p className="text-gray-500 flex justify-center">
              $4,389.00/year{" "}
              <span className="text-[#00BA54]"> (Save 1 Month)</span>
            </p>
          </div>
          <button className="w-[300px] h-[53px] rounded-lg flex items-center justify-center text-[#1E3A8A] border border-[#1E3A8A]">
            Start 14-Day Free Trial
          </button>
          <div>
            <h3 className="font-semibold">What's included</h3>
            <ul className="list-none mt-2 text-gray-600">
              <li className="flex items-center">
                <span className="text-[#6B21A8] mr-2">✔</span> 5 Practitioner
                Account
              </li>
              <li className="flex items-center ">
                <span className="text-[#6B21A8] mr-2 my-2">✔</span> Up to 100
                client accounts
              </li>
              <li className="flex items-start">
                <span className="text-[#6B21A8] mr-2">✔</span> Access to CAITA
                Scribe – Automatically transcribes sessions and generates
                structured progress notes
              </li>
              <li className="flex items-start">
                <span className="text-[#6B21A8] mr-2 my-2">✔</span> All features
                in the Growth Plan
              </li>
              <li className="flex items-start">
                <span className="text-[#6B21A8] mr-2">✔</span> Real-time
                clinician notifications for crisis alerts
              </li>
              <li className="flex items-start my-2">
                <span className="text-[#6B21A8] mr-2 ">✔</span> White-labeling
                options (branding customization)
              </li>
              <li className="flex items-start">
                <span className="text-[#6B21A8] mr-2">✔</span> Consult with
                CAITA for exercises and treatment plan recommendations
              </li>
            </ul>
          </div>
          <div className="bg-[#F1F2FF] p-3 rounded-[14px]">
            <p className="text-[#1E3A8A] text-center">
              Best for individual therapists who want to provide CBT-based AI
              support for clients between sessions.
            </p>
          </div>
        </div>
      </div> */}

      <div>
        <CtaComponent
          heading="Free Trial Available"
          paragraphOne="Try CAITA risk-free for 14 days and experience AI-powered client support firsthand."
          paragraphTwo="No credit card required to start your trial"
        />
      </div>
      <div>
        <Faq />
      </div>

      <div>
        <CustomSolution />
      </div>
    </div>
  );
};

export default PricingComp;

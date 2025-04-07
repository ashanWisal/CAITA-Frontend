import { EnhancePatient } from "@components/EnhancePatient";
import { TherapeuticJourney } from "@components/TherapeuticJourney";

import { Empowering } from "@components/EmpoweringClinicians";
import technology from "@assets/Images/technology.jpg";
import JoinFuture from "@components/JoinFeature/JoinFuture";
import { OverAll } from "@components/OerAll";
import newimg2 from "@assets/Images/newimg2.jpg";
import clinic_icon from "@assets/Images/clinic_icon.svg";
import new_safegurd from "@assets/Images/new_safegurd.svg";
import artificial_seting from "@assets/Images/artificial_seting.svg";
import new_data from "@assets/Images/new_data.svg";
import { ClientSupport } from "@components/ClientSupport";
import OurTechnology from "@components/OurTechnology/OurTechnology";
const customFeatures = [
  {
    icon: clinic_icon,
    title: "Clinician-Centered AI",
    description:
      "Built with direct input from healthcare professionals to enhance, not replace, human expertise",
  },
  {
    icon: artificial_seting,
    title: "Personalized Therapeutic Support",
    description:
      "AI-powered insights adapted to different treatment modalities and patient needs",
  },
  {
    icon: new_safegurd,
    title: "HIPAA-Compliant & Secure",
    description:
      "Industry-standard encryption and compliance for complete data protection",
  },
  {
    icon: new_data,
    title: "Data-Driven Decision Making",
    description:
      "Advanced analytics for clinicians to track progress and optimize client outcomes",
  },
];

const newData = [
  {
    title: "CAITA",
    descriptionOne: "Counseling AI Therapeutic Adjunct",
    description:
      "Supporting mental health practitioners with secure messaging, structured CBT exercises, crisis detection alerts, and AI-driven treatment recommendations.",
  },
  {
    title: "SLAITA",
    descriptionOne: "Speech Language AI Therapeutic Adjunct",
    description:
      "Providing speech therapists with interactive exercises, pronunciation analysis, and progress tracking tools to enhance speech therapy outcomes.",
  },
  {
    title: "RAITA",
    descriptionOne: "Rehabilitation Therapeutic Adjunct",
    description:
      "Provides AI-driven support between clinical sessions, enhancing patient engagement and outcomes across physical therapy, occupational therapy, and chiropractic care.",
  },
];

const newDataTwo = [
  {
    title: "MAITA",
    descriptionOne: "Medication AI Therapeutic Adjunct",
    description:
      "Providing primary care practitioners with medication adherence monitoring, side-effect tracking, patient education modules, and AI-driven medication management recommendations to improve treatment compliance and health outcomes.",
  },
  {
    title: "ABAITA",
    descriptionOne: "Applied Behavioral Analysis AI Therapeutic Adjunct",
    description:
      "Supporting ABA therapists with individualized behavioral intervention plans, real-time behavior tracking, data-driven progress analytics, and personalized skill-building exercises, optimizing intervention strategies for clients needing ABA services.",
  },
  {
    title: "PAITA",
    descriptionOne: "Pediatric AI Therapeutic Adjunct",
    description:
      "Assists pediatric healthcare providers with child-friendly symptom tracking, tailored psychoeducation for parents, and engagement-focused AI interactions designed specifically for children.",
  },
];

const About = () => {
  return (
    <div>
      <div className="mt-8 md:mt-24">
        <EnhancePatient
          buttonHeading="About ThinkAITA"
          title="About ThinkAITA"
          subtitle="Intelligent Technology"
          description="ThinkAITA is dedicated to developing AI-powered tools that enhance—not replace—the critical role of healthcare professionals, improving patient outcomes through intelligent support systems."
        />
      </div>

      <div className="mb-5 md:mb-52">
        <TherapeuticJourney
          heading="Innovating Therapeutic Support"
          paragraph=" At ThinkAITA, we're pioneering AI-powered therapeutic support systems designed to work alongside healthcare professionals, enhancing their practice without replacing the human connection that's central to effective care."
          paragraphTwo="Our flagship product, CAITA (Counseling AI Therapeutic Adjunct), provides mental health practitioners with a comprehensive suite of tools including secure messaging, structured CBT exercises, crisis detection alerts, and AI-driven treatment recommendations."
          paragraphThree="By supporting client care between sessions, CAITA helps clinicians maintain therapeutic momentum, identify concerns early, and optimize treatment strategies based on real-time data and insights."
          image={newimg2}
        />
      </div>

      <div>
        <ClientSupport
          heading="Expanding AI Solutions for Healthcare Professionals"
          subheading="ThinkAITA,s vision extends beyond mental health, with ongoing development of AI-powered adjuncts for speech therapy and physical therapy, bringing intelligent support to diverse healthcare fields."
          newData={newData}
        />

        <div>
          <ClientSupport newData={newDataTwo} />
        </div>
      </div>

      <div className="pt-5 md:pt-24">
        <OverAll />
      </div>

      <div>
        <Empowering
          heading="Why ThinkAITA? "
          subheading="Our approach to healthcare technology centers on augmenting human expertise with intelligent tools that enhance care delivery and improve outcomes."
          features={customFeatures}
          layoutType="homepage"
        />
      </div>

      <div className="mb-5 md:mb-24">
        <OurTechnology
          heading="Our Technology Approach"
          paragraph=" ThinkAITA's AI solutions utilize advanced natural language processing, machine learning, and behavioral analysis to provide intuitive, responsive support that adapts to each client's unique needs and therapeutic goals."
          paragraphTwo="Our platforms integrate seamlessly with existing healthcare workflows, requiring minimal training while providing maximum impact through intelligent automation of routine tasks and enhanced monitoring capabilities."
          image={technology}
        />
      </div>

      <div>
        <JoinFuture
          heading="Join the Future of Healthcare Support"
          paragraph="Explore how ThinkAITA can help expand access, improve outcomes, and support healthcare practitioners across multiple disciplines. Our AI-powered tools are designed to complement your expertise, not replace it."
        />
      </div>
    </div>
  );
};

export default About;

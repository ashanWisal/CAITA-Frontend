import hippa_icon from "@assets/Images/hippa_icon.svg";
import realtime_icon from "@assets/Images/realtime_icon.svg";
import ai_icon from "@assets/Images/ai_icon.svg";
import { EnhancePatient } from "@components/EnhancePatient";
import { Supported } from "@components/Supported";
import Empowering from "@components/EmpoweringClinicians/EmpoweringClinicians";
import { TherapeuticJourney } from "@components/TherapeuticJourney";
import newimg1 from "@assets/Images/newimg1.jpg";
import JoinFuture from "@components/JoinFeature/JoinFuture";
import HomeButtons from "@components/HomeButtons/HomeButtons";

import { ClientSupport } from "@components/ClientSupport";
import headset from "@assets/Images/headset.svg";
import intrective from "@assets/Images/intrective.svg";
import skill from "@assets/Images/skill.svg";

const Home = () => {
  const customFeatures = [
    {
      icon: ai_icon,
      title: "AI-Powered Support",
      description:
        "Intelligent therapeutic support between sessions, enhancing patient care",
    },
    {
      icon: realtime_icon,
      title: "Real-time Monitoring",
      description:
        "Track patient progress and receive instant alerts for critical situations",
    },
    {
      icon: hippa_icon,
      title: "HIPAA Compliant",
      description:
        "Secure, encrypted platform ensuring complete patient data protection",
    },
    {
      icon: hippa_icon,
      title: "Analytics Dashboard",
      description:
        "Comprehensive insights and progress tracking for better outcomes",
    },
  ];

  const newData = [
    {
      icon: headset,
      title: "24/7 Crisis Support",
      description:
        "Immediate notifications to clinicians if clients express suicidal ideations, with automated safety resources and emergency contact protocols.",
    },
    {
      icon: intrective,
      title: "Interactive Homework",
      description:
        "Customized assignments based on therapeutic modality, with progress tracking and gentle reminders.",
    },
    {
      icon: skill,
      title: "Skill Building",
      description:
        "AI-guided coping skill practice with visualization exercises and real-time feedback aligned with their chosen therapeutic approach.",
    },
  ];
  return (
    <div>
      <div className="mt-24">
        <EnhancePatient
          buttonHeading="Complementing Therapy, Empowering Change"
          title="Enhance Patient Care with"
          subtitle="CAITA"
          description="CAITA (Counseling AI Therapeutic Adjunct) provides intelligent support between therapy sessions, helping mental health professionals deliver better outcomes for their clients."
        />
      </div>
      <div className="mt-7 px-4">
        <HomeButtons
          primaryButtonText="Try for Free"
          secondaryButtonText="Learn More"
        />
      </div>
      <div className="mt-5 md:mt-11">
        <TherapeuticJourney
          heading=" Empowering the  Therapeutic Journey"
          paragraph=" CAITA is designed to complement, not replace, the vital work of mental
          health professionals. Our platform serves as a supportive bridge
          between therapy sessions, helping clients maintain engagement with
          their therapeutic goals while ensuring counselors stay informed of
          their progress."
          image={newimg1}
        />
      </div>
      <div className="md:mt-11 mb-11">
        <Supported
          mainHeading=" Supported Therapeutic Modalities"
          titleOne="CBT Support"
          descriptionOne="Assists with cognitive restructuring exercises, thought records, and behavioral activation tasks."
          titleTwo="DBT Integration"
          descriptionTwo="Guides through mindfulness practices, emotion regulation, and distress tolerance skills."
          titleThree="Solution-Focused"
          descriptionThree="Helps identify exceptions, set goals, and track progress toward solutions."
        />
      </div>

      <div className="md:mb-20">
        <ClientSupport
          heading="Client Support Features"
          subheading=""
          newData={newData}
        />
      </div>

      <div className="mt-4">
        <JoinFuture
          heading="Join the Future of Healthcare Support"
          paragraph="Explore how ThinkAITA can help expand access, improve outcomes, and support healthcare practitioners across multiple disciplines. Our AI-powered tools are designed to complement your expertise, not replace it."
        />
      </div>
      <div className="mt-5 md:mt-20">
        <Empowering
          heading="Empowering Clinicians with AI-Driven Support"
          subheading="Our comprehensive platform provides the tools you need to enhance client care between sessions"
          features={customFeatures}
          layoutType="homepage"
        />
      </div>
    </div>
  );
};

export default Home;

import EmpoweringClinicalFeatures from "@components/EmpoweringClinicalFeatures/EmpoweringClinicalFeatures";
import { EnhancePatient } from "@components/EnhancePatient";
import aiBrain from "@assets/Images/ai-brain-02.svg";
import aiSecurity from "@assets/Images/ai-security-03.svg";
import analytics from "@assets/Images/analytics-01.svg";
// import artificialIntelligenceIcon from "../../../src/assets/artificial-intelligence-06.svg";
// import clinic_icon from "../../../src/assets/clinic (1).svg";
import Pulse from "@assets/Images/pulse-01.svg";
import Stat_icon from "@assets/Images/waterfall-up-02.svg";
import clinic_icon from "@assets/Images/clinic_icon.svg";
import artificial_seting from "@assets/Images/artificial_seting.svg";
import CtaComponent from "@components/CtaComponent/CtaComponent";

const Features = () => {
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
      icon: aiSecurity,
      title: "HIPAA-Compliant & Secure",
      description:
        "Industry-standard encryption and compliance for complete data protection",
    },
    {
      icon: Stat_icon,
      title: "Data-Driven Decision Making",
      description:
        "Advanced analytics for clinicians to track progress and optimize client outcomes",
    },
    {
      icon: aiBrain,
      title: "AI-Powered Support",
      description:
        "Intelligent therapeutic support between sessions, enhancing patient care",
    },
    {
      icon: analytics,
      title: "Analytics Dashboard",
      description:
        "Comprehensive insights and progress tracking for better outcomes",
    },
    {
      icon: Pulse,
      title: "Real-time Monitoring",
      description:
        "Track patient progress and receive instant alerts for critical situations",
    },
  ];

  return (
    <div>
      <div className=" mt-8 md:mt-24">
        <EnhancePatient
          buttonHeading="Think AITA Features"
          title="Think AITA Features"
          subtitle="Advanced AI Solution"
          description="ThinkAITA is an AI-powered therapy software designed to enhance mental health care by providing intelligent support, personalized insights, and data-driven therapy solutions."
        />
      </div>

      <div>
        <EmpoweringClinicalFeatures
          features={customFeatures}
          heading=""
          subheading=""
          layoutType="features"
        />
      </div>
      <div>
        <CtaComponent
          heading="Join the Future of Healthcare Support"
          paragraphOne="Explore how ThinkAITA can help expand access, improve outcomes, and support healthcare practitioners across multiple disciplines. Our AI-powered tools are designed to complement your expertise, not replace it."
          paragraphTwo="No credit card required to start your trial"
        />
      </div>
    </div>
  );
};

export default Features;

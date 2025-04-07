import React from "react";
import { EnhancePatient } from "@components/EnhancePatient";
// import JoinFuture from "@components/JoinFeature/JoinFuture";
import WHYCIATA from "@assets/Images/WhyCIATA.png";
import CaitaBenefits from "@components/CaitaBenefits/CaitaBenefits";
import WhyCiataCTA from "@components/WhyCiataCta/CiataCta";

const newData = [
  {
    title: "Enhance Client Retention & Engagement",
    description:
      "Many clients drop out of therapy due to feeling disconnected or not seeing immediate results. CAITA bridges the gap between sessions, offering:",
    Pointone:
      "✔ Personalized check-ins that keep clients engaged and accountable.",
      PointTwo:
      "✔ Therapeutic reflections and coping tools to reinforce progress.",
      PointThree:
      "✔ Gamified progress tracking, motivating clients by showcasing milestones in their journey.",
      PointFour:
      "✔ CEU Recordings and/or search feature or library.",
      ResultHeading:
      "💡 The result?",
      Result:
      " More engaged clients who stay committed to therapy, reducing premature dropouts.",
  },
  

];

const newDataTwo = [
  {
    title: "Increase Efficiency & Reduce Burnout",
    description:
      "Repetitive psychoeducation, session prep, and administrative tasks consume valuable time. CAITA streamlines your workflow by:",
    Pointone:
      "✔ AITA Scribe – Automatically transcribes client sessions and generates structured SOAP, or Progress Notes, saving you time on documentation while maintaining accuracy and compliance.",
    PointTwo:
      "✔ Automating client check-ins so you no longer chase updates.",
    PointThree:
      "✔ Summarizing key client concerns before sessions, making therapy more efficient.",
    PointFour:
      "✔ Reducing time spent on psychoeducation, allowing you to focus on deeper therapeutic work.",
    PointFive:
      "✔ Secure messaging for clients to reach out between sessions.",
    ResultHeading: "💡 The result?",
    Result:
      "Less administrative burden, more time for billable sessions, and a sustainable workload.",
  },
  {
    title: "Gain a Competitive Edge in the Digital Age",
    description:
      "Modern therapy clients expect accessible, technology-enhanced solutions that fit their lifestyles. Offering CAITA sets your practice apart by:",
    Pointone:
      "✔ Providing AI-assisted support between sessions, ensuring continuity of care.",
    PointTwo:
      "✔ Appealing to tech-savvy clients who value innovation in mental health care.",
    PointThree:
      "✔ Strengthening your reputation as a forward-thinking clinician who integrates cutting-edge tools.",
    ResultHeading: "💡 The result?",
    Result:
      "More referrals, a differentiated practice, and increased client satisfaction.",
  },
  {
    title: "Proactive Support & Crisis Alerts",
    description:
      "Early intervention is critical for preventing crises. CAITA:",
    Pointone:
      "✔ Monitors client distress trends, allowing clinicians to step in before issues escalate.",
    PointTwo:
      "✔ Sends real-time alerts if a client’s check-ins indicate worsening mental health.",
    PointThree:
      "✔ Helps clients self-regulate with AI-driven coping strategies, reducing emergency calls.",
    ResultHeading: "💡 The result?",
    Result:
      "A proactive approach to client care, reducing crisis situations and maintaining therapeutic progress.",
  },
];


const WhyCaita = () => {
  return (
    <>
    <div>
      <div className="mt-8 md:mt-24">
        <EnhancePatient
          buttonHeading="Why CAITA?"
          title="Elevate Your Practice & Boost Client"
          subtitle="Retention with CAITA"
          description="An AI-driven therapeutic adjunct designed to enhance client engagement, reduce clinician workload, and unlock new revenue opportunities." />
      </div>
      <div className="md:my-24 flex justify-center">
        <img
          src={WHYCIATA}
          className="rounded-lg w-4/6 h-auto"
          alt="Why CAITA?" />
      </div>
      <div>
        <CaitaBenefits
          heading="How CAITA Benefits Your Practice & Clients"
          newData={newData} />
        <CaitaBenefits newData={newDataTwo} />
      </div>
    </div><div>
        <WhyCiataCTA
          heading="Experience the Future of Therapy with CAITA"
          paragraph="Join a growing community of clinicians using AI to enhance client outcomes, optimize efficiency, and increase profitability." />

      </div>
      </> 
      
  );
};

export default WhyCaita;

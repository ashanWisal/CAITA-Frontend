interface EnhancePatientProps {
  buttonHeading: string;
  title?: string;
  subtitle?: string;
  description?: string;
  primaryButtonText?: string;
  secondaryButtonText?: string;
}

const EnhancePatient: React.FC<EnhancePatientProps> = ({
  buttonHeading,
  title,
  subtitle,
  description,
}) => {
  return (
    <>
    <div className="flex flex-col items-center text-center md:px-6 md:pt-12">
  <div className="bg-[#F1F2FF] text-[#1E3A8A] text-sm font-medium px-4 py-4 rounded-full mb-4">
    {buttonHeading}
  </div>

  <h1 className="text-sm sm:text-5xl font-bold text-[#111827] leading-tight">
    {title} <br />
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6A0DAD] to-[#B22222]">
      {subtitle}
    </span>
  </h1>

  <p className="text-[#111827] mt-4 max-w-4xl mx-auto px-4 mb-4 lg:mb-0">
    {description}
  </p>
</div>

    </>
  );
};

export default EnhancePatient;

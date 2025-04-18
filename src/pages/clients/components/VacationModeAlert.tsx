import React from "react";

interface VacationModeAlertProps {
  clinicalName: string;
  startDate: string;
  returnDate: string;
  message: string;
}

const VacationModeAlert: React.FC<VacationModeAlertProps> = ({
  clinicalName,
  startDate,
  returnDate,
  message
}) => {
  return (
    <div className="mb-6 p-4 rounded-xl border border-red-200 shadow-md bg-gradient-to-r from-purple-50 to-red-50">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 rounded-full bg-red-100">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-lg font-semibold text-[#474747]">
          Vacation Mode Notice
        </h2>
      </div>
      
      <div className="mt-2 text-[#333]">
        <p className="font-medium mb-2">
          {clinicalName} is currently unavailable from {startDate} until {returnDate}.
        </p>
        
        {message ? (
          <div
          className="text-sm mb-3"
          dangerouslySetInnerHTML={{ __html: message }}
        />
        ) : (
          <p className="text-sm mb-3">
            During this time, CAITA will continue to be available to assist you. For urgent concerns, 
            please contact emergency services (988 or 911). For scheduling appointments or other matters 
            requiring immediate attention, please follow your clinician's guidance on alternative contacts.
          </p>
        )}
      </div>
    </div>
  );
};

export default VacationModeAlert;
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ClinicianApi } from "@pages/clinicians/api/cliniciansApi";
import { ClinicalDto } from "@pages/clinicians/dtos/Clinical.dto";

const ViewClinicalDetails: React.FC = () => {
  const { id } = useParams();
  const [clinical, setClinical] = useState<ClinicalDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const clinicianApi = new ClinicianApi();
  console.log("ID from URL:", id);

  const fetchClinical = async () => {
    if (!id) {
      setError("No ID found in URL.");
      setLoading(false);
      return;
    }

    try {
      const response = await clinicianApi.getClinicalById(id);

      console.log("API response:", response);
      if (response.success) {
        // Extract the actual clinical data from the response
        let clinicalData = null;

        // If the data comes as a single item
        if (
          response.data.data &&
          typeof response.data.data === "object" &&
          response.data.data
        ) {
          clinicalData = response.data.data;
        }
        // If the data comes nested in an items array
        else if (response.data?.items && response.data.items.length > 0) {
          clinicalData = response.data.items[0];
        }

        if (clinicalData) {
          const dto = ClinicalDto.fromApiResponse(clinicalData);
          setClinical(dto);
          setError(null);
        } else {
          setError("Clinical data not found in response.");
          setClinical(null);
        }
      } else {
        setError(response.message || "Failed to load clinical data.");
        setClinical(null);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unknown error occurred"
      );
      setClinical(null);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchClinical();
  }, [id]);

  console.log("Clinical data:", clinical);
  if (loading) return <p>Loading clinical details...</p>;
  if (error) return <p>{error}</p>;
  if (!clinical) return <p>No clinical data found.</p>;

  return (
    <div className="p-4 space-y-6 px-5">
      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-[20px] font-bold text-[#111827] mb-4">
          Clinical Details
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 text-sm">
          {[
            { label: "Full Name", value: clinical.clinicianName },
            { label: "Practice Name", value: clinical.practiceName },
            { label: "Email", value: clinical.contactInformation },
            { label: "Address", value: clinical.address },
            { label: "Status", value: clinical.status },
            { label: "Joined Date", value: clinical.joinedDate },
            // { label: "Clients", value: clinical.clients },
            // { label: "Inactive Reason", value: clinical.inactiveReason || "-" },
          ].map((item, idx) => (
            <div key={idx}>
              <p className="font-normal text-[#474747] text-sm">{item.label}</p>
              <p className="text-[#111827] text-[18px] font-medium">
                {item.value || "-"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ViewClinicalDetails;

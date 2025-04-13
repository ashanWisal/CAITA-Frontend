import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FilterIcon, PractitionerWhiteIcon } from "@svg";
import { Button } from "@components/common";
import { Header } from "@components/Header";
import BaseSearchBar from "@components/BaseSearch/BaseSearch";
import { BaseDataTable } from "@components/BaseDataTable";
import { PractitionerDummyData } from "@data/data";
import { PractitionerModel } from "@components/Modals/PractitionerModel";
import { DataListing } from "./DataListing";
import { PractitionerDto } from "@dto/Practitioner.dto";


const Practitioner = () => {
  const [isAddNewClientModelOpen, setisAddNewClientModelOpen] = useState(false);

  const navigate = useNavigate();

  const BaseAssignModel = () => {
    setisAddNewClientModelOpen(!isAddNewClientModelOpen);
  };
  const handleEditClick = () => {
    BaseAssignModel();
  };
  return (
    <div>
      <div className="p-2 border-b-[0.5px] border-[#111827]/10 bg-white">
        <Header isSearchBar={false} title={"Practitioner "} />
      </div>
      <div className="bg-white shadow-md p-6 border border-[#E5E5E5] rounded-[12px] flex flex-col justify-between m-6">
        <div className="mb-3 flex justify-between">
          <BaseSearchBar placeholder="Search...." />
          <div className="flex gap-2">
            <FilterIcon />
            <Button
              Icon={<PractitionerWhiteIcon />}
              className="text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer py-[10px]"
              onClick={BaseAssignModel}
            >
              Add New Practitioner
            </Button>
          </div>
        </div>
        <BaseDataTable
          customStyles={{
            headRow: {
              style: {
                background: "#FCFCFC",
                color: "#78829D",
                borderRadius: "5px",
                fontSize: "14px",
                fontWeight: "500",
              },
            },
            headCells: {
              style: {
                borderRight: "1px solid #d1d5db",
                "&:last-child": {
                  borderRight: "none",
                },
              },
            },
            cells: {
              style: {
                borderRight: "1px solid #d1d5db",
                "&:last-child": {
                  borderRight: "none",
                },
              },
            },
            pagination: {
              style: {
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              },
            },
          }}
          columns={DataListing({ handleEditClick, navigate })}
          data={PractitionerDummyData}
          pagination
        />
      </div>

      <PractitionerModel
        isOpen={isAddNewClientModelOpen}
        onClose={BaseAssignModel}
        heading={""}
        text={""} onSubmit={function (values: PractitionerDto): void {
          throw new Error("Function not implemented.");
        } }      />
    </div>
  );
};

export default Practitioner;


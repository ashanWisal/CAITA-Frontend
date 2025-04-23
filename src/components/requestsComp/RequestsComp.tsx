

import BaseSearchBar from '@components/BaseSearch/BaseSearch';
import { Header } from '@components/Header';
import { PractitionerDummyData } from '@data/data';
import React from 'react'
import { DataListing } from './DataListing';
import { BaseDataTable } from '@components/BaseDataTable';
import { useNavigate } from 'react-router';

 const Clinicians = () => {
    const navigate = useNavigate();

  return (
    <>
     {/* <div className='p-2 border-b-[0.5px] border-[#111827]/10 bg-white'>
        <Header title={'Clinicians'} />
    </div> */}
    <div className="bg-white shadow-md p-6 border border-[#E5E5E5] rounded-[12px] flex flex-col justify-between m-6">
        <div className='flex gap-3'>
        <span className='text-[#474747] text-1xl cursor-pointer'>All Clinicians</span>
        <span className='text-[#474747] text-1xl cursor-pointer'>Active</span>
        <span className='text-[#474747] text-1xl cursor-pointer'>Inactive</span>
        </div>
        
    </div>
    <div className="bg-white shadow-sn p-6 border border-[#E5E5E5] rounded-[12px] flex flex-col justify-between m-6">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-3 w-full">
  <BaseSearchBar placeholder="Search...." />
  <div className="flex gap-2 border border-[#E4E8EE] rounded-[8px] p-3 w-full sm:w-auto">
    <select
      name="option"
      className="font-weight-400 text-[14px] text-[#78829D] w-full"
    >
      <option value="all">Select Plan</option>
      <option value="active">Active</option>
      <option value="inactive">Inactive</option>
    </select>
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
          columns={DataListing({ navigate })}
          data={PractitionerDummyData}
          pagination
        />
      </div>
    </>
   
    
  )
}
export default Clinicians;












 

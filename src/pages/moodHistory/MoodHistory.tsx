// import { BaseDataTable } from "@components/BaseDataTable";
// import { moodData } from "@data/data";
// import { useState, useEffect } from "react";
// import { MoodApi } from "@api/moodApi";

// const columns = [

//   {
//     name: <span className="text-lg">Start Date</span>, 
//     selector: (row:any) => (
//       <span className="text-lg">
//         {`${row.startDate.month} ${row.startDate.day}, ${row.startDate.year}`}
//       </span>
//     ),
//     sortable: true,
//   },
//   {
//     name: <span className="text-lg">End Date</span>, 
//     selector: (row:any) => (
//       <span className="text-lg">
//         {`${row.endDate.month} ${row.endDate.day}, ${row.endDate.year}`}
//       </span>
//     ),
//     sortable: true,
//   },
//   {
//     name: <span className="text-lg">Mood</span>, 
//     cell: (row:any) =>
//       row.hasMood ? (
//         <div
//           className={`w-7 h-7 rounded-full bg-gradient-to-br ${row.moodColor}`}
//         ></div>
//       ) : (
//         <span
//           className="w-7 h-7 rounded-full block"
//           style={{ backgroundColor: row.moodColor }}
//         ></span>
//       ),
//     width: "280px",
//   },
//   {
//     name: <span className="text-lg">Message</span>,
//     selector: (row:any) => <span className=" text-lg">{row.journalEntry}</span>,
//     grow: 2,
//   },
// ];

// const MoodHistory = () => {

//   const moodApi = new MoodApi();
//   const [newMoodData, setnewMoodData] = useState<any[]>([]);

//   const [page, setPage] = useState(1);
//   const [pageSize, setPageSize] = useState(10);
//   const [totalRows, setTotalRows] = useState(moodData.length);




//   const fetchMoodData=async()=>{
//     try{
//       const response = await moodApi.getMoodHistory();
//       console.log("Mood data fetched successfully:", response?.data?.items.[0].);
//       if (response && response.data) {
//         setnewMoodData(response.data);
//       } else {
//         console.error("No data found in the response.");
//       }


//     }
//     catch(error){
//       console.error("Error fetching mood data:", error);
//       setnewMoodData([]);
//     }
//   }

//   useEffect(() => {
   
//     setTotalRows(moodData.length);
//   }, []);

  
//   const handlePageChange = (newPage:any) => {
//     setPage(newPage);
//   };

//   const handlePerRowsChange = (newPageSize:any) => {
//     setPageSize(newPageSize);
//     setPage(1); 
//   };

 
//   const getCurrentPageData = () => {
//     const startIndex = (page - 1) * pageSize;
//     const endIndex = Math.min(startIndex + pageSize, moodData.length);
//     return moodData.slice(startIndex, endIndex);
//   };





//   useEffect(()=>{
//     fetchMoodData();

//   },[])
//   return (
//     <div className="px-11">
//       <div className="bg-white rounded-lg p-6 py-8">
//         <BaseDataTable
//           columns={columns}
//           data={getCurrentPageData()}
//           onChangeRowsPerPage={handlePerRowsChange}
//           pagination
//           paginationServer

//           />
//       </div>
//     </div>
//   );
// };

// export default MoodHistory;
import { BaseDataTable } from "@components/BaseDataTable";
import { useState, useEffect } from "react";
import { MoodApi } from "@api/moodApi";
import { PinkCircleIcon } from "@svg";


const columns = [
  // {
  //   name: <span className="text-lg">Start Date</span>,
  //   selector: (row: any) => {
  //     const date = new Date(row.recordDate);  
  //     const month = date.toLocaleString('default', { month: 'long' }); 
  //     const day = date.getDate();  
  //     const year = date.getFullYear();  
  //     return (
  //       <span className="text-lg">
  //         {`${month} ${day}, ${year}`}
  //       </span>
  //     );
  //   },
  //   sortable: true,
  // },
  {
    name: <span className="text-lg">Record Date</span>,
    selector: (row: any) => {
      const date = new Date(row.recordDate);  
      const month = date.toLocaleString('default', { month: 'long' });
      const day = date.getDate();
      const year = date.getFullYear();
      return (
        <span className="text-lg">
          {`${month} ${day}, ${year}`}
        </span>
      );
    },
    sortable: true,
  },
  {
    name: <span className="text-lg">Mood</span>,
    cell: (row: any) => {
      return row.hasMood ? (
        <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${row?.moodColor}`}>
          <PinkCircleIcon color={row?.moodColor} />
        </div>
      ) : (
        <span className="w-7 h-7 rounded-full block" style={{ backgroundColor: row?.moodColor }}>
          <PinkCircleIcon color={row.moodColor} /> 
        </span>
      );
    },
    width: "280px",
  },
  {
    name: <span className="text-lg">Message</span>,
    selector: (row: any) => <span className="text-lg">{row.journalEntry}</span>,
    grow: 2,
  },
];

const MoodHistory = () => {
  const moodApi = new MoodApi();
  const [newMoodData, setnewMoodData] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  // Fetch Mood data from the API
  const fetchMoodData = async () => {
    try {
      const response = await moodApi.getMoodHistory();
      console.log("Mood data fetched successfully:", response?.data?.items);
      if (response && response.data?.items) {
        setnewMoodData(response.data.items);  
        setTotalRows(response.data.items.length);  
      } else {
        console.error("No data found in the response.");
      }
    } catch (error) {
      console.error("Error fetching mood data:", error);
      setnewMoodData([]); 
    }
  };

  const handlePageChange = (newPage: any) => {
    setPage(newPage);
  };

  const handlePerRowsChange = (newPageSize: any) => {
    setPageSize(newPageSize);
    setPage(1);
  };

  const getCurrentPageData = () => {
    const startIndex = (page - 1) * pageSize;
    const endIndex = Math.min(startIndex + pageSize, newMoodData.length);
    return newMoodData.slice(startIndex, endIndex); 
  };

  useEffect(() => {
    fetchMoodData();
  }, []);

  return (
    <div className="px-11">
      <div className="bg-white rounded-lg p-6 py-8">
        <BaseDataTable
          columns={columns}
          data={getCurrentPageData()}  
          onChangeRowsPerPage={handlePerRowsChange}
          pagination
          paginationServer
        />
      </div>
    </div>
  );
};

export default MoodHistory;

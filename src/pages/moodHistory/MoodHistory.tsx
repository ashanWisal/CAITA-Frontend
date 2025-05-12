import { BaseDataTable } from "@components/BaseDataTable";
import { useState, useEffect } from "react";
import { MoodApi } from "@api/moodApi";

const columns = [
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
      const moodEmojis = {
        0: "😢", 
        1: "😔", 
        2: "😐", 
        3: "🙂", 
        4: "😃", 
      };

      const moodEmoji = moodEmojis[row?.level as keyof typeof moodEmojis] || "😐";
      return (
        <span className="text-3xl">
          {moodEmoji}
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
  const [newMoodData, setNewMoodData] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

   const fetchMoodData = async () => {
    try {
      const response = await moodApi.getMoodHistory();
      console.log("Mood data fetched successfully:", response?.data?.items);
      if (response && response.data?.items) {
        setNewMoodData(response.data.items);  
        setTotalRows(response.data.items.length);  
      } else {
        console.error("No data found in the response.");
      }
    } catch (error) {
      console.error("Error fetching mood data:", error);
      setNewMoodData([]); 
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

   const handleNewMoodSubmit = (newMood: any) => {
    setNewMoodData((prevData) => [newMood, ...prevData]);
    setTotalRows((prev) => prev + 1);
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

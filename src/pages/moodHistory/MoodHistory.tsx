import React from "react";

const MoodHistory = () => {
  const moodData = [
    {
      date: { month: "April", day: "21", year: "2025" },
      hasMood: false,
      moodColor: "#9c4e97",
      message: "No mood recorded for this day"
    },
    {
      date: { month: "April", day: "23", year: "2025" },
      hasMood: true,
      moodColor: "from-orange-300 to-orange-500",
      message: "I did greate Today"
    },
    {
      date: { month: "April", day: "22", year: "2025" },
      hasMood: false,
      moodColor: "#9c4e97",
      message: "No mood recorded for this day"
    },
    {
      date: { month: "April", day: "1", year: "2025" },
      hasMood: true,
      moodColor: "from-orange-300 to-orange-500",
      message: "Testing"
    },
    {
      date: { month: "April", day: "22", year: "2025" },
      hasMood: false,
      moodColor: "#9c4e97",
      message: "i Had a greate Day to day"
    }
  ];

  return (
    <div className="px-11">
      {moodData.map((entry, index) => (
        <div key={index} className={`bg-white rounded-lg flex p-6 gap-11 items-center ${index > 0 ? 'mt-1' : ''}`}>
          <div className="w-[5%] font-semibold text-lg">
            <p>{entry?.date?.month}</p>
            <p>{entry?.date?.day},</p>
            <p>{entry?.date?.year}</p>
          </div>
          
          <div className="item-center">
            {entry.hasMood ? (
              <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${entry.moodColor}`}></div>
            ) : (
              <span className={`w-7 h-7 rounded-full block`} style={{ backgroundColor: entry.moodColor }}></span>
            )}
          </div>
          
          <div className="w-1/2 justify-end text-xl">
            {entry.message}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MoodHistory;
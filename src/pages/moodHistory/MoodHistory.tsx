
import { moodData } from "@data/data"; 

const MoodHistory = () => {
  return (
    <div className="px-11">
      {moodData.map((entry, index) => (
        <div
          key={index}
          className={`bg-white rounded-lg flex p-6 gap-11 items-center ${
            index > 0 ? "mt-1" : ""
          }`}
        >
          <div className="w-[5%] font-semibold text-lg">
            <p>{entry?.date?.month}</p>
            <p>{entry?.date?.day},</p>
            <p>{entry?.date?.year}</p>
          </div>

          <div className="item-center">
            {entry.hasMood ? (
              <div
                className={`w-7 h-7 rounded-full bg-gradient-to-br ${entry.moodColor}`}
              ></div>
            ) : (
              <span
                className={`w-7 h-7 rounded-full block`}
                style={{ backgroundColor: entry.moodColor }}
              ></span>
            )}
          </div>

          <div className="w-1/2 justify-end text-xl">{entry.message}</div>
        </div>
      ))}
    </div>
  );
};

export default MoodHistory;
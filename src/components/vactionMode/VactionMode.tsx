import { Header } from "@components/Header";
import { Toggle } from "@components/toggle";
import { VactionIcon } from "@svg";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useState } from "react";
import { FaCalendarAlt } from "react-icons/fa";

export default function VacationModeToggle() {
  const editor = useEditor({
    extensions: [StarterKit],
    content: "",
  });

  const [startDate, setStartDate] = useState("2025-03-12");
  const [returnDate, setReturnDate] = useState("2025-03-18");
  const [receiveNotifications, setReceiveNotifications] = useState(false);
  const [preSetMessage, setPreSetMessage] = useState(false);

  return (
    <>
      <div className="bg-white p-4 px-5">
        <Header isSearchBar={false} title={"Vacation Mode"} />
      </div>

      <div className="px-7">
        <div className="mt-10 p-4 rounded-2xl shadow-md bg-white">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <VactionIcon />
              <p className="font-medium text-[18px] text-[#474747]">
                Vacation Mode
              </p>
            </div>
            <Toggle />
          </div>
          <p className="mt-4 text-sm text-[#141B34] bg-gradient-to-r from-purple-100 to-red-100 p-3 rounded-lg ">
            When you enable Vacation Mode, CAITA will automatically inform your
            clients that you are currently unavailable. Clients will receive a
            pre-set message (customizable below) advising them to reach out to
            emergency services (988 or 911) for urgent concerns, or to contact
            your designated colleague if they need to schedule an appointment
            during your absence. This ensures your clients remain supported and
            clearly informed while you’re away.
          </p>
        </div>
      </div>

      <div className="px-7 pt-7">
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-[#111827] font-semibold text-lg mb-4">
            Vacation Time
          </p>

          <div className="  flex gap-6 mb-4">
            <div>
              <label className="block text-sm  text-[#071437] mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-[390px] border  rounded-md px-3 py-2 focus:outline-none "
              />
            </div>
            <div>
              <label className="block text-sm  text-[#071437] mb-1">
                Return Date
              </label>
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-[390px] border rounded-md px-3 py-2 focus:outline-none  "
              />
            </div>
          </div>

          <div className="space-y-3 mb-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={receiveNotifications}
                onChange={() => setReceiveNotifications(!receiveNotifications)}
                className="text-[#3C2998] h-4 w-4"
              />
              <span className="text-sm text-[#474747]">
                Would you like to receive notifications on vacation?
              </span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={preSetMessage}
                onChange={() => setPreSetMessage(!preSetMessage)}
                className="text-[#3C2998] h-4 w-4"
              />
              <span className="text-sm text-[#474747]">
                Set a Pre-set message for clients.
              </span>
            </label>
          </div>

          {/* <div className="border rounded-md p-3 min-h-[150px] mb-6">
            {editor && <EditorContent editor={editor} />}
          </div> */}

          <button className="bg-gradient-to-r from-[#6A0DAD] to-[#B22222] text-white px-5 text-sm py-2 rounded-md shadow cursor-pointer">
            Save
          </button>
        </div>
      </div>
    </>
  );
}

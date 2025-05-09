import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import { Header } from "@components/Header";
import { Toggle } from "@components/toggle";
import { RootState } from "@redux/store";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { VacationModeApi, VacationModeSettings } from "./api/vacationModeApi";
import VacationIcon from "./icons/vacationIcon";

export default function VacationModeToggle() {
  const [loading, setLoading] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [startDate, setStartDate] = useState(formatDate(new Date()));
  const [returnDate, setReturnDate] = useState(
    formatDate(addDays(new Date(), 7))
  );
  const [receiveNotifications, setReceiveNotifications] = useState(false);
  const [preSetMessage, setPreSetMessage] = useState(false);
  const [messageContent, setMessageContent] = useState("");
  const [isClient, setIsClient] = useState(false);

  const vacationModeApi = new VacationModeApi();
  const currentUser = useSelector(
    (state: RootState) => state.user_store?.user_info
  );
  const clinicalId = currentUser?.user?._id;

  useEffect(() => {
    setIsClient(true);
    if (clinicalId) {
      fetchVacationSettings();
    }
  }, [clinicalId]);

  const fetchVacationSettings = async () => {
    if (!clinicalId) return;
    try {
      setLoading(true);
      const response = await vacationModeApi.getVacationModeSettings(
        clinicalId
      );
      if (response.success) {
        const settings = response.data;
        setEnabled(settings.enabled);
        setStartDate(formatDate(new Date(settings.startDate)));
        setReturnDate(formatDate(new Date(settings.returnDate)));
        setReceiveNotifications(settings.receiveNotifications);
        setPreSetMessage(settings.preSetMessage);
        setMessageContent(settings.message || "");
      }
    } catch (error) {
      console.error("Error fetching vacation settings:", error);
      toast.error("Failed to load vacation mode settings");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleVacationMode = async (value: boolean) => {
    if (!clinicalId) return;
    try {
      setLoading(true);
      const response = await vacationModeApi.toggleVacationMode(
        clinicalId,
        value
      );
      if (response.success) {
        setEnabled(value);
        toast.success(
          `Vacation mode ${value ? "enabled" : "disabled"} successfully`
        );
      }
    } catch (error) {
      console.error("Error toggling vacation mode:", error);
      toast.error(`Failed to ${value ? "enable" : "disable"} vacation mode`);
    } finally {
      setLoading(false);
    }
  };

  // In the handleSaveSettings function in VacationModeToggle
  const handleSaveSettings = async () => {
    if (!clinicalId) return;
    try {
      setLoading(true);
      const settings: VacationModeSettings = {
        clinicalId,
        enabled,
        startDate,
        returnDate,
        receiveNotifications,
        preSetMessage,
        message: messageContent,
      };

      try {
        const response = await vacationModeApi.updateVacationModeSettings(
          settings
        );
        if (response.success) {
          toast.success("Vacation mode settings saved successfully");
        }
      } catch (error: any) {
        console.error("Error saving vacation settings:", error);

        // Check for subscription errors
        if (error.response?.status === 403 && error.response?.data?.message) {
          const errorMessage = error.response.data.message;
          if (
            errorMessage.includes("subscription") ||
            errorMessage.includes("plan") ||
            errorMessage.includes("feature")
          ) {
            toast.error(`Subscription Error: ${errorMessage}`, {
              autoClose: 5000,
              closeOnClick: true,
              position: "top-center",
            });
          } else {
            toast.error(errorMessage || "Failed to save settings");
          }
        } else {
          toast.error("Failed to save vacation mode settings");
        }
      }
    } catch (error: any) {
      console.error("General error in vacation mode:", error);
      toast.error("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  function formatDate(date: Date): string {
    return date.toISOString().split("T")[0];
  }

  function addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  return (
    <>
      {/* <div className="bg-white p-3 md:p-4 px-4 md:px-5">
        <Header isSearchBar={false} title={"Vacation Mode"} />
      </div> */}

      <div className="px-4 md:px-7">
        <div className="mt-6 md:mt-10 p-3 md:p-4 rounded-xl md:rounded-2xl shadow-md bg-white">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 md:gap-3">
              <VacationIcon />
              <p className="font-medium text-base md:text-lg text-[#474747]">
                Vacation Mode
              </p>
            </div>
            <Toggle
              checked={enabled}
              onChange={handleToggleVacationMode}
              disabled={loading}
            />
          </div>
          <p className="mt-3 md:mt-4 text-xs md:text-sm text-[#141B34] bg-gradient-to-r from-purple-100 to-red-100 p-2 md:p-3 rounded-lg">
            When you enable Vacation Mode, CAITA will automatically inform your
            clients that you are currently unavailable...
          </p>
        </div>
      </div>

      <div className="px-4 md:px-7 pt-5 md:pt-7">
        <div className="bg-white p-4 md:p-6 rounded-xl shadow">
          <p className="text-[#111827] font-semibold text-base md:text-lg mb-3 md:mb-4">
            Vacation Time
          </p>

          <div className="flex flex-col md:flex-row gap-4 md:gap-6 mb-4">
            <div className="w-full md:w-auto">
              <label className="block text-xs md:text-sm text-[#071437] mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full md:w-[390px] border rounded-md px-3 py-2 focus:outline-none"
                disabled={loading}
              />
            </div>
            <div className="w-full md:w-auto">
              <label className="block text-xs md:text-sm text-[#071437] mb-1">
                Return Date
              </label>
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full md:w-[390px] border rounded-md px-3 py-2 focus:outline-none"
                disabled={loading}
              />
            </div>
          </div>

          <div className="space-y-2 md:space-y-3 mb-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={receiveNotifications}
                onChange={() => setReceiveNotifications(!receiveNotifications)}
                className="h-4 w-4 text-purple-600"
                disabled={loading}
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
                className="h-4 w-4 text-purple-600"
                disabled={loading}
              />
              <span className="text-sm text-[#474747]">
                Set a Pre-set message for clients.
              </span>
            </label>
          </div>

          {isClient && preSetMessage && (
            <div className="border rounded-md p-3 min-h-[150px] mb-6">
              <CKEditor
                editor={ClassicEditor as any}
                data={messageContent}
                disabled={loading}
                config={{
                  toolbar: [
                    "undo",
                    "redo",
                    "|",
                    "heading",
                    "|",
                    "bold",
                    "italic",
                    "|",
                    "link",
                    "insertTable",
                    "mediaEmbed",
                    "|",
                    "bulletedList",
                    "numberedList",
                    "indent",
                    "outdent",
                  ],
                }}
                onChange={(_, editor) => {
                  const data = editor.getData();
                  setMessageContent(data);
                }}
              />
            </div>
          )}

          <button
            className="bg-gradient-to-r from-[#6A0DAD] to-[#B22222] text-white px-5 text-sm py-2 rounded-md shadow cursor-pointer"
            onClick={handleSaveSettings}
            disabled={loading}
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </>
  );
}

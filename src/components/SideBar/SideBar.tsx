import { Link, useLocation } from "react-router-dom";
import CAITA_logo from "@assets/Images/CAITA_logo.svg";
import {
  ROUTE_DASHBOARD,
  ROUTE_VACATION_MODE,
  ROUTE_NOTIFICATION_SETTING,
  ROUTE_CLIENTS,
  ROUTE_PRACTITIONER,
  ROUTE_CAITA_CHAT,
  ROUTE_CLINICIANS,
  ROUTE_VIEW_DETAILS,
  ROUTE_REQUESTS,
  ROUTE_MOOD_HISTORY,
  ROUTE_SUBSCRIPTION,
} from "../../routes/Constants";
import {
  CaitaChat,
  ClientsIcon,
  ClinicainIcon,
  DashBoardIcon,
  MenuIcon,
  NotificationSettingsIcon,
  PractitionerIcon,
  VacationModeIcon,
  RequestsIcon,
  MoodHistoryIcon,
  SubscriptionIcon,
} from "@svg";
import { JSX } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@redux/store";

interface MenuItem {
  id: string;
  label: string;
  link?: string;
  icon: ({ color }: { color: string }) => JSX.Element;
  subItems?: {
    id: string;
    label: string;
    link: string;
    icon: ({ color }: { color: string }) => JSX.Element;
  }[];
}
interface sideBarProps {
  toggleSidebar: () => void;
}

const Sidebar: React.FC<sideBarProps> = ({ toggleSidebar }) => {
  const location = useLocation();
  const userRole = useSelector(
    (state: RootState) => state.user_store?.user_info.role
  );

  const getMenuItems = (): MenuItem[] => {
    if (userRole === "SUPER_ADMIN") {
      return [
        {
          id: "dashboard",
          label: "Dashboard",
          link: ROUTE_DASHBOARD,
          icon: DashBoardIcon,
        },
        {
          id: "clinical",
          label: "Clinicians",
          link: ROUTE_CLINICIANS,
          icon: ClinicainIcon,
        },
        {
          id: "Requests",
          label: "Requests",
          link: ROUTE_REQUESTS,
          icon: RequestsIcon,
        },
      
      ];
    }

    return [
      {
        id: "dashboard",
        label: "Dashboard",
        link: ROUTE_DASHBOARD,
        icon: DashBoardIcon,
      },
      ...(userRole !== "CLIENT"
        ? [
            {
              id: "clients",
              label: "Clients",
              link: ROUTE_CLIENTS,
              icon: ClientsIcon,
            },
          ]
        : []),
      ...(userRole !== "CLINICAL"
        ? [
            {
              id: "caita-chat",
              label: "CAITA Chat",
              link: ROUTE_CAITA_CHAT,
              icon: CaitaChat,
            },
          ]
        : []),

        ...(userRole !== "CLINICAL"
          ? [
              {
                id: "mood-history",
                label: " Mood History",
                link: ROUTE_MOOD_HISTORY,
                icon: MoodHistoryIcon,
              },
            ]
          : []),
      ...(userRole !== "CLIENT"
        ? [
            {
              id: "practitioner",
              label: "Practitioner",
              link: ROUTE_PRACTITIONER,
              icon: PractitionerIcon,
            },
          ]
        : []),
      ...(userRole !== "CLIENT"
        ? [
            {
              id: "vacation-mode",
              label: "Vacation Mode",
              link: ROUTE_VACATION_MODE,
              icon: VacationModeIcon,
            },
          ]
        : []),
      ...(userRole !== "CLIENT"
        ? [
            {
              id: "notification-setting",
              label: "Notification Setting",
              link: ROUTE_NOTIFICATION_SETTING,
              icon: NotificationSettingsIcon,
            },
          ]
        : []),

        ...(userRole !== "CLIENT"
          ? [
              {
                id: "Subscription & Billing",
                label: "Subscription & Billing",
                link: ROUTE_SUBSCRIPTION,
                icon: SubscriptionIcon,
              },
            ]
          : []),
    ];
  };

  const baseMenuItems = getMenuItems();

  return (
    <div className="min-h-screen bg-white w-[200px] overflow-x-hidden lg:w-full md:w-full ">
      <div className="flex items-center p-4">
        <button
          className="p-2 rounded-md hover:bg-gray-100"
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
        >
          <MenuIcon />
        </button>
        <div className="ml-2 ">
          <div>
            <img
              src={CAITA_logo}
              alt="CAITA Logo"
              className="h-10 cursor-pointer"
            />
            <p className="text-center text-[#111827] text-xs md:text-sm font-normal">
              ThinkAITA LLC
            </p>
          </div>
        </div>
      </div>

      <nav className="mt-6">
        {baseMenuItems.map((item) => (
          <Link key={item?.id} to={item?.link || ""}>
            <div
              className={`flex items-center py-3 px-6 text-sm cursor-pointer transition-colors duration-300 ${
                location?.pathname === item?.link
                  ? "text-[#3C2998] border-r-4 border-[#3C2998] bg-purple-50 font-semibold"
                  : "text-gray-600 hover:text-[#3C2998] hover:bg-gray-50"
              }`}
            >
              <div className="h-5 w-5 mr-3 flex items-center justify-center">
                {item?.icon && (
                  <item.icon
                    color={
                      location.pathname === item?.link ? "#3C2998" : "#6B7280"
                    }
                  />
                )}
              </div>
              <span>{item?.label}</span>
            </div>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
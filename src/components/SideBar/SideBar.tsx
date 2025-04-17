import { Link, useLocation } from "react-router-dom";
import {
  ROUTE_DASHBOARD,
  ROUTE_VACATION_MODE,
  ROUTE_NOTIFICATION_SETTING,
  ROUTE_CLIENTS,
  ROUTE_PRACTITIONER,
  ROUTE_PROFILE,
  ROUTE_CAITA_CHAT,
  ROUTE_CLINICIANS,
} from "../../routes/Constants";
import {
  CaitaChat,
  ClientsIcon,
  ClinicainIcon,
  DashBoardIcon,
  Logo,
  MenuIcon,
  NotificationSettingsIcon,
  PractitionerIcon,
  VacationModeIcon,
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

  const baseMenuItems: MenuItem[] = [
    // Dashboard is available for ALL users now, including clients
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

    // {
    //   id: "clients-interventions",
    //   label: "Clients Interventions",
    //   link: ROUTE_CLIENTS_INTERVENTIONS,
    //   icon: ClientInterventionsIcon,
    // },
    // {
    //     id: "crisis-alert",
    //     label: "Crisis Alert",
    //     link: ROUTE_CRISIS_ALERT,
    //     icon: CrisisAlertsIcon,
    //  },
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
    ...(userRole === "ADMIN"
      ? [
          {
            id: "clinical",
            label: "Clinicians",
            link: ROUTE_CLINICIANS,
            icon: ClinicainIcon,
          },
        ]
      : []),
  ];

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
          <Logo />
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

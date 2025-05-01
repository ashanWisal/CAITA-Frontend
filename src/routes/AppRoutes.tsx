import ClientsDetail from "@components/ClientsDetail/ClientsDetail";
import { CaitaChat } from "@pages/Client_Chat";
import NotificationsSettings from "@pages/notification-setting/NotificationSetting";
import { Profile } from "@components/profile";
import BaseLayout from "@layouts/BaseLayout";
import DashboardLayout from "@layouts/DashboardLayout";
import { About } from "@pages/About";
import ContactUs from "@pages/Contact_Us/ContactUs";
import { Dashboard } from "@pages/Dashboard";
import Features from "@pages/Features/Features";
import Home from "@pages/Home/Home";
import Login from "@pages/Login/Login";
import { Pricing } from "@pages/Pricing";
import { SignUp } from "@pages/SignUp";
import WhyCaita from "@pages/Why-caita/WhyCaita";
import Clients from "@pages/clients/Clients";
import ClientProfile from "@pages/clients/components/ClientProfile";
import Practitioners from "@pages/practitioners/Practitioner";
import PractitionerProfile from "@pages/practitioners/components/PractitionerProfile";
import { Route, Routes } from "react-router-dom";
import {
  ROUTE_ABOUT,
  ROUTE_ADMIN_PROFILE,
  ROUTE_CAITA_CHAT,
  ROUTE_CLIENTS,
  ROUTE_CLIENTS_DETAILS,
  ROUTE_CLINICIANS,
  ROUTE_CONTACT_US,
  ROUTE_DASHBOARD,
  ROUTE_FEATURES,
  ROUTE_HOME,
  ROUTE_LOGIN,
  ROUTE_MOOD_HISTORY,
  ROUTE_NOTIFICATION_SETTING,
  ROUTE_PRACTITIONER,
  ROUTE_PRACTITIONERS_DETAILS,
  ROUTE_PRICING,
  ROUTE_PROFILE,
  ROUTE_REQUESTS,
  ROUTE_SIGNUP,
  ROUTE_SUBSCRIPTION,
  ROUTE_SUBSCRIPTION_BILLING,
  ROUTE_VACATION_MODE,
  ROUTE_VIEW_DETAILS,
  ROUTE_VIEW_DETAILS_CLINICIAN,
  ROUTE_VIEW_DETAILS_REQUEST,
  ROUTE_WHY_CAITA,
} from "./Constants";
import { VactionMode } from "@pages/vactionMode";
import { useSelector } from "react-redux";
import { RootState } from "@redux/store";
import ClientDashboard from "@pages/clients/components/ClientDashboard";
import ViewDtetails from "@pages/ViewRequestClinician/ViewDtetailsRequest";
import RequestsPage from "@pages/requestsPage/RequestsPage";
// import RequestsComp from "@components/requestsComp/requestsComp";
import Clinicians from "@pages/clinicians/Clinicians";
import ViewDetailsRequests from "@pages/ViewRequestClinician/ViewDtetailsRequest";
import ViewClinicalDetails from "@pages/ViewDetailsClinicians/ViewDetailsClinicians";
import { AdminProfile } from "@pages/AdminProfile";
import MoodHistory from "@pages/moodHistory/MoodHistory";
import Subscription from "@pages/Subscription/Subscription";

export const AppRoutes = () => {
  const userInfo = useSelector(
    (state: RootState) => state.user_store?.user_info
  );
  const userRole = userInfo?.role;
  const isClient = userRole === "CLIENT";

  return (
    <>
      <Routes>
        <Route
          path={ROUTE_HOME}
          element={
            <BaseLayout>
              <Home />
            </BaseLayout>
          }
        />

        <Route
          path={ROUTE_ABOUT}
          element={
            <BaseLayout>
              <About />
            </BaseLayout>
          }
        />

        <Route
          path={ROUTE_PRICING}
          element={
            <BaseLayout>
              <Pricing />
            </BaseLayout>
          }
        />
        <Route
          path={ROUTE_WHY_CAITA}
          element={
            <BaseLayout>
              <WhyCaita />
            </BaseLayout>
          }
        />

        <Route
          path={ROUTE_FEATURES}
          element={
            <BaseLayout>
              <Features />
            </BaseLayout>
          }
        />

        <Route
          path={ROUTE_CONTACT_US}
          element={
            <BaseLayout>
              <ContactUs />
            </BaseLayout>
          }
        />

        <Route path={ROUTE_LOGIN} element={<Login />} />

        <Route path={ROUTE_SIGNUP} element={<SignUp />} />

        <Route
          path={ROUTE_DASHBOARD}
          element={
            <DashboardLayout>
              {isClient ? <ClientDashboard /> : <Dashboard />}
            </DashboardLayout>
          }
        />

        <Route
          path={ROUTE_CLIENTS}
          element={
            <DashboardLayout>
              <Clients />
            </DashboardLayout>
          }
        />

        <Route
          path={ROUTE_CLIENTS_DETAILS}
          element={
            <DashboardLayout>
              <ClientsDetail />
            </DashboardLayout>
          }
        />

        <Route
          path={ROUTE_PRACTITIONER}
          element={
            <DashboardLayout>
              <Practitioners />
            </DashboardLayout>
          }
        />

        <Route
          path={ROUTE_NOTIFICATION_SETTING}
          element={
            <DashboardLayout>
              <NotificationsSettings />
            </DashboardLayout>
          }
        />

<Route
          path={ROUTE_SUBSCRIPTION}
          element={
            <DashboardLayout>
              <Subscription/>
            </DashboardLayout>
          }
        />

        <Route
          path={`${ROUTE_PROFILE}/:id`}
          element={
            <DashboardLayout>
              <Profile />
            </DashboardLayout>
          }
        />
        <Route
          path={`${ROUTE_ADMIN_PROFILE}/:id`}
          element={
            <DashboardLayout>
              <AdminProfile />
            </DashboardLayout>
          }
        />

        <Route
          path={`${ROUTE_CLIENTS_DETAILS}/:id`}
          element={
            <DashboardLayout>
              <ClientProfile />
            </DashboardLayout>
          }
        />

        <Route
          path={`${ROUTE_PRACTITIONERS_DETAILS}/:id`}
          element={
            <DashboardLayout>
              <PractitionerProfile />
            </DashboardLayout>
          }
        />

        <Route
          path={ROUTE_CAITA_CHAT}
          element={
            <DashboardLayout>
              <CaitaChat />
            </DashboardLayout>
          }
        />

        <Route
          path={ROUTE_VACATION_MODE}
          element={
            <DashboardLayout>
              <VactionMode />
            </DashboardLayout>
          }
        />
        <Route
          path={ROUTE_CLINICIANS}
          element={
            <DashboardLayout>
              <Clinicians />
            </DashboardLayout>
          }
        />
        <Route
          path={ROUTE_CLINICIANS}
          element={
            <DashboardLayout>
              <Clinicians />
            </DashboardLayout>
          }
        />

        <Route
          path={`${ROUTE_VIEW_DETAILS_CLINICIAN}`}
          element={
            <DashboardLayout>
              <ViewClinicalDetails />
            </DashboardLayout>
          }
        />
        <Route
          path={`${ROUTE_VIEW_DETAILS}/:id`}
          element={
            <DashboardLayout>
              <ViewDtetails />
            </DashboardLayout>
          }
        />

        <Route
          path={ROUTE_REQUESTS}
          element={
            <DashboardLayout>
              <RequestsPage />
            </DashboardLayout>
          }
        />

        <Route
          path={ROUTE_VIEW_DETAILS_REQUEST}
          element={
            <DashboardLayout>
              <ViewDetailsRequests />
            </DashboardLayout>
          }
        />
          <Route
          path={ROUTE_MOOD_HISTORY}
          element={
            <DashboardLayout>
              <MoodHistory />
            </DashboardLayout>
          }
        />
      </Routes>
    </>
  );
};

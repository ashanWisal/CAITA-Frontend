import { Route, Routes } from "react-router-dom";

import BaseLayout from "@layouts/BaseLayout";
import DashboardLayout from "@layouts/DashboardLayout";

import { Clients } from "@components/Clients";
import ClientProfile from "@components/Clients/ClientProfile";
import ClientsDetail from "@components/ClientsDetail/ClientsDetail";
import { Dashboard } from "@components/Dashboard";

import { CaitaChat } from "@components/caita-chat";
import NotificationsSettings from "@components/notification-setting/NotificationSetting";
import { Profile } from "@components/profile";
import { VactionMode } from "@components/vactionMode";
import { About } from "@pages/About";
import ContactUs from "@pages/Contact_Us/ContactUs";
import Features from "@pages/Features/Features";
import Home from "@pages/Home/Home";
import Login from "@pages/Login/Login";
import { Pricing } from "@pages/Pricing";
import { SignUp } from "@pages/SignUp";
import WhyCaita from "@pages/Why-caita/WhyCaita";
import {
  ROUTE_ABOUT,
  ROUTE_CAITA_CHAT,
  ROUTE_CLIENTS,
  ROUTE_CLIENTS_DETAILS,
  ROUTE_CLINICIANS,
  ROUTE_CONTACT_US,
  ROUTE_DASHBOARD,
  ROUTE_FEATURES,
  ROUTE_HOME,
  ROUTE_LOGIN,
  ROUTE_NOTIFICATION_SETTING,
  ROUTE_PRACTITIONER,
  ROUTE_PRACTITIONERS_DETAILS,
  ROUTE_PRICING,
  ROUTE_PROFILE,
  ROUTE_SIGNUP,
  ROUTE_VACATION_MODE,
  ROUTE_WHY_CAITA,
} from "./Constants";
import Practitioners from "@components/Practitioner/Practitioner";
import PractitionerProfile from "@components/Practitioner/PractitionerProfile";
import { Clinicians } from "@components/Clinicians";

export const AppRoutes = () => {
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

        <Route
          path={ROUTE_LOGIN}
          element={
            <BaseLayout>
              <Login />
            </BaseLayout>
          }
        />

        <Route
          path={ROUTE_SIGNUP}
          element={
            <BaseLayout>
              <SignUp />
            </BaseLayout>
          }
        />

        <Route
          path={ROUTE_DASHBOARD}
          element={
            <DashboardLayout>
              <Dashboard />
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
          path={ROUTE_PROFILE}
          element={
            <DashboardLayout>
              <Profile />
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
      </Routes>
    </>
  );
};
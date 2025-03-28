import { Route, Routes } from "react-router-dom";

import BaseLayout from "@layouts/BaseLayout";
import DashboardLayout from "@layouts/DashboardLayout";

import Home from "@pages/Home/Home";
import { Pricing } from "@pages/Pricing";
import ContactUs from "@pages/Contact_Us/ContactUs";
import Features from "@pages/Features/Features";
import { About } from "@pages/About";
import Login from "@pages/Login/Login";
import { SignUp } from "@pages/SignUp";
import { Dashboard } from "@components/Dashboard";
import { Clients } from "@components/Clients";
import {
  ROUTE_ABOUT,
  ROUTE_CONTACT_US,
  ROUTE_FEATURES,
  ROUTE_HOME,
  ROUTE_LOGIN,
  ROUTE_PRICING,
  ROUTE_SIGNUP,
  ROUTE_CLIENTS,
  ROUTE_WHY_CAITA,
  ROUTE_CLIENTS_DETAILS,
  ROUTE_DASHBOARD,
  ROUTE_PRACTITIONER,
  ROUTE_NOTIFICATION_SETTING,
  ROUTE_PROFILE,
  ROUTE_CAITA_CHAT,
} from "./Constants";
import { Practitioner } from "@components/Practitioner";
import NotificationsSettings from "@components/notification-setting/NotificationSetting";
import ClientsDetail from "@components/ClientsDetail/ClientsDetail";
import { Profile } from "@components/profile";
import { CaitaChat } from "@components/caita-chat";
import WhyCaita from "@pages/Why-caita/WhyCaita";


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
              <Practitioner />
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
              <  Profile />
            </DashboardLayout>
          }
        />
          <Route
          path={ROUTE_CAITA_CHAT}
          element={
            <DashboardLayout>
              <  CaitaChat />
            </DashboardLayout>
          }
        />


      
      </Routes>
    </>
  );
};

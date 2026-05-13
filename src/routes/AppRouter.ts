import { createBrowserRouter } from "react-router";
import * as components from "../components";
import * as pages from "../pages";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: components.layouts.LandingLayout,
    children: [
      {
        index: true,
        Component: pages.LandingPage,
      },
    ],
  },
  {
    path: "/auth",
    Component: components.layouts.AuthLayout,
    children: [
      { path: "login", Component: pages.LoginPage },
      { path: "register", Component: pages.RegisterPage }
    ]
  },
  {
    path: "/dashboard",
    Component: components.layouts.DashboardLayout,
    children: [
      { index: true, Component: pages.DashboardPage }
    ]
  }
]);
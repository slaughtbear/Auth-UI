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
]);
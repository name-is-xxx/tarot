import { Suspense } from "react";
import { createBrowserRouter, RouteObject } from "react-router-dom";
import Layout from "@/components/Layout";
import navConfig from "./nav-config";

const route: RouteObject[] = [
  {
    path: "/",
    element: (
      <Suspense fallback={<h1>Loading...</h1>}>
        <Layout />
      </Suspense>
    ),
    children: navConfig,
  },
];

const router = createBrowserRouter(route, { basename: "/tarot" });

export default router;

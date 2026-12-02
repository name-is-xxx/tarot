import React from "react";

const Home = React.lazy(() => import("@/page/home"));
const Blog = React.lazy(() => import("@/page/blog"));
const Contacts = React.lazy(() => import("@/page/contacts"));
const Support = React.lazy(() => import("@/page/support"));
const AddBlog = React.lazy(() => import("@/page/addBlog"));
const Detail = React.lazy(() => import("@/page/detail"));

const navConfig = [
  {
    index: true,
    handle: { title: "Home" },
    element: <Home />,
  },
  {
    path: "/blog",
    handle: { title: "Blog" },
    children: [
      { index: true, element: <Blog /> },
      {
        path: ":id",
        element: <Detail />,
      },
    ],
  },
  {
    path: "/contacts",
    handle: { title: "Contacts" },
    element: <Contacts />,
  },
  {
    path: "/support",
    handle: { title: "Support" },
    element: <Support />,
  },

  {
    path: "/add",
    handle: { title: "Add Blog", requiredRole: "admin" },
    element: <AddBlog />,
  },
];

export default navConfig;

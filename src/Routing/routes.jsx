import { createBrowserRouter } from "react-router";
import MainLayout from "./../Layout/MainLayout/MainLayout";
import Home from "../pages/Home/Home";
import Profile from "./../pages/Profile/Profile";
import NotFound from "./../pages/NotFound/NotFound";
import AuthLayout from "../Layout/AuthLayout/AuthLayout";
import Login from "../pages/Auth/Login/Login";
import Register from "./../pages/Auth/Register/Register";
import ProtectedRoutes from "./ProtectedRoutes";
import ProtectedAuthRoutes from "./ProtectedAuthRoutes";
import PostDetails from "../pages/PostDetails/PostDetails";
import Settings from "../pages/Settings/Settings";
import SuggestionsPage from "../pages/FollowSuggestions/SuggestionsPage";
import Notifications from "../pages/Notifications/Notifications";

export const router = createBrowserRouter([
  {
    path: "",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: (
          <ProtectedRoutes>
            <Home />
          </ProtectedRoutes>
        ),
      },
      {
        path: "/home",
        element: (
          <ProtectedRoutes>
            <Home />
          </ProtectedRoutes>
        ),
      },
      {
        path: "/post-details/:id",
        element: (
          <ProtectedRoutes>
            <PostDetails />
          </ProtectedRoutes>
        ),
      },
      {
        path: "/profile/:userId",
        element: (
          <ProtectedRoutes>
            <Profile />
          </ProtectedRoutes>
        ),
      },
      {
        path: "/settings",
        element: (
          <ProtectedRoutes>
            <Settings />
          </ProtectedRoutes>
        ),
      },
      {
        path: "/suggestions",
        element: (
          <ProtectedRoutes>
            <SuggestionsPage />
          </ProtectedRoutes>
        ),
      },
      {
        path: "/notifications",
        element: (
          <ProtectedRoutes>
            <Notifications />
          </ProtectedRoutes>
        ),
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
  {
    path: "",
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: (
          <ProtectedAuthRoutes>
            <Login />
          </ProtectedAuthRoutes>
        ),
      },
      {
        path: "register",
        element: (
          <ProtectedAuthRoutes>
            <Register />
          </ProtectedAuthRoutes>
        ),
      },
    ],
  },
]);

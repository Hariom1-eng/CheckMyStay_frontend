import React, { useMemo } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./components/auth/AuthLayout";

import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import HotelDetails from "./pages/HotelDetails";
import Favorites from "./pages/Favorites";
import UserDetails from "./pages/UserDetails";
import Ratings from "./pages/Ratings";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

import { FavoritesProvider } from "./contexts/FavoritesContext";
import { ToastProvider } from "./contexts/ToastContext";
import { UserProvider, useUser } from "./contexts/UserContext";

const queryClient = new QueryClient();

function AppRoutes() {
  const { user } = useUser();
  const token = localStorage.getItem("token");
  const isAuthenticated = !!(token && user);

  return (
    <Routes>
      {!isAuthenticated ? (
        <Route path="*" element={<AuthLayout />} />
      ) : (
        <>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/hotels" element={<Hotels />} />
            <Route path="/hotels/:hotelId" element={<HotelDetails />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/ratings" element={<Ratings />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/users/:userId" element={<UserDetails />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </>
      )}
    </Routes>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <UserProvider>
          <FavoritesProvider>
            <AppRoutes />
          </FavoritesProvider>
        </UserProvider>
      </ToastProvider>
    </QueryClientProvider>
  );
}
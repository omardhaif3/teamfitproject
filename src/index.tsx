import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./lib/auth";
import { Welcome } from "./screens/Welcome/Welcome";
import { Frame } from "./screens/Frame";
import { SignUp } from "./screens/SignUp/SignUp";
import { ProfileSetup } from "./screens/ProfileSetup/ProfileSetup";
import { Home } from "./screens/Home/Home";
import { Profile } from "./screens/Profile/Profile";
import { Clubs } from "./screens/Clubs/Clubs";
import { CreateClub } from "./screens/CreateClub/CreateClub";
import { CreateMatch } from "./screens/CreateMatch/CreateMatch";
import { Notifications } from "./screens/Notifications/Notifications";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#2ca0aa]">
        <p className="text-white text-2xl">Loading...</p>
      </div>
    );
  }

  return user ? <>{children}</> : <Navigate to="/welcome" />;
};

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/welcome" />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/login" element={<Frame />} />
          <Route path="/signup" element={<SignUp />} />
          <Route
            path="/profile-setup"
            element={
              <ProtectedRoute>
                <ProfileSetup />
              </ProtectedRoute>
            }
          />
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clubs"
            element={
              <ProtectedRoute>
                <Clubs />
              </ProtectedRoute>
            }
          />
          <Route
            path="/create-club"
            element={
              <ProtectedRoute>
                <CreateClub />
              </ProtectedRoute>
            }
          />
          <Route
            path="/create-match"
            element={
              <ProtectedRoute>
                <CreateMatch />
              </ProtectedRoute>
            }
          />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <Notifications />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);

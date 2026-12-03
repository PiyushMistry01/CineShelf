import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import SearchSection from "./components/SearchSection";
import ShowDetailsPage from "./components/ShowDetailsPage";
import SignOrLog from "./components/SignOrLog";
import Header from "./components/Header";
import netflixBg from "./assets/netflix-background-gs7hjuwvv2g0e9fj.jpg";
import "./index.css";

function AppLayout() {
  const { pathname } = useLocation();
  const isAuthPage = pathname === "/";

  return (
    <div
      className={`relative text-zinc-200 px-4 sm:px-6 ${
        isAuthPage
          ? "h-dvh overflow-hidden bg-black py-3 sm:py-8 flex items-center justify-center"
          : "min-h-screen overflow-hidden bg-zinc-900 py-8"
      }`}
    >
      {isAuthPage && (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          <img
            src={netflixBg}
            alt="Background"
            className="w-full h-full object-cover opacity-95 brightness-105 animate-bg"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/50" />
        </div>
      )}

      <div className={`relative z-10 max-w-6xl mx-auto ${isAuthPage ? "w-full" : ""}`}>
        {!isAuthPage && <Header />}
        <main>
          <Routes>
            <Route path="/" element={<SignOrLog />} />
            <Route path="/search" element={<SearchSection />} />
            <Route path="/show/:id" element={<ShowDetailsPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
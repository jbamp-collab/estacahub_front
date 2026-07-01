import { useState } from "react";
import { Outlet } from "react-router";

import Footer from "./Footer";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function AppLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-900 selection:bg-cyan-200 selection:text-cyan-950">
      <div
        className="pointer-events-none fixed inset-0 opacity-70"
        aria-hidden="true"
      >
        <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-cyan-200/35 blur-3xl" />
        <div className="absolute right-[-12rem] top-[22%] h-[30rem] w-[30rem] rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute bottom-[-18rem] left-[38%] h-[34rem] w-[34rem] rounded-full bg-indigo-200/20 blur-3xl" />
      </div>

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="relative flex min-h-screen flex-col lg:pl-[17.5rem]">
        <Header onOpenSidebar={() => setIsSidebarOpen(true)} />

        <main className="flex-1 px-4 py-5 sm:px-6 sm:py-7 xl:px-10 xl:py-9">
          <div className="mx-auto w-full max-w-[1700px]">
            <Outlet />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

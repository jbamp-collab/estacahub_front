import { useState } from "react";
import { Outlet } from "react-router";

import Footer from "./Footer";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function AppLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f3f7fa] text-[#173a4b] selection:bg-[#ccebf2] selection:text-[#14566d]">
      <div className="pointer-events-none fixed inset-0" aria-hidden="true">
        <div className="absolute right-[-12rem] top-[12%] h-[34rem] w-[34rem] rounded-full bg-[#dcecf5]/70 blur-3xl" />
        <div className="absolute bottom-[-18rem] left-[30%] h-[34rem] w-[34rem] rounded-full bg-[#e2f1f4]/65 blur-3xl" />
      </div>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="relative flex min-h-screen flex-col lg:pl-[16.75rem]">
        <Header onOpenSidebar={() => setIsSidebarOpen(true)} />

        <main className="flex-1 px-4 py-6 sm:px-6 xl:px-8 xl:py-8">
          <div className="mx-auto w-full max-w-[1700px]">
            <Outlet />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

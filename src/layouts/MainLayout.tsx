import { useState } from "react";
import { MainContent } from "./MainContent";
import { SideNavbar } from "./SideNavbar";
import HamburgerMenuButton from "../components/buttons/HamburgerMenuButton";

export const MainLayout = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 z-40 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      <SideNavbar isOpen={isOpen} toggleSidebar={toggleSidebar} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Top Header Bar */}
        <header className="bg-white border-b border-gray-200 p-4 flex items-center justify-between md:hidden">
          <span className="text-lg font-bold text-gray-800">Dashboard</span>
          <HamburgerMenuButton onClick={toggleSidebar} />
        </header>

        <MainContent />
      </div>
    </div>
  );
};

import { MainContent } from "./MainContent";
import { SideNavbar } from "./SideNavbar";

export const Layout = () => {
  return (
    <div className="flex flex-col h-screen">
      {/* <TopNavbar /> */}

      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        <SideNavbar />

        <main className="flex-1 overflow-y-auto p-4">
          <MainContent />
        </main>
      </div>
    </div>
  );
};

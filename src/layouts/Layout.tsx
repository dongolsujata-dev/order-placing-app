import { MainContent } from "./MainContent";
import { SideNavbar } from "./SideNavbar";
import CustomText from "../components/CustomText";

export const Layout = () => {
  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* <TopNavbar /> */}

      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        <SideNavbar />

        <main className="flex-1 overflow-y-auto p-4">
          <CustomText
            className="font-weight-600 pb-4 border-b-2 border-gray-200 mb-4"
            text="Dashboard"
          />
          <MainContent />
        </main>
      </div>
    </div>
  );
};

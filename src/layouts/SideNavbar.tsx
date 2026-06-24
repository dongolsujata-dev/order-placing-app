import Image from "../components/Image";
import windowpaneLogo from "../assets/windowpane_logo.jpg";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import CustomText from "../components/CustomText";

type SideNavbarProps = {};

const navLinks = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "Menu", path: "/item-list" },
  { name: "QR Scanner", path: "/qr-scanner" },
];

const Title = () => {
  return (
    <CustomText
      className="font-semibold text-[#1f8dad] px-2"
      text="Nepali Coffee"
      style={{ fontSize: "1.2rem" }}
    />
  );
};

const MenuItem = () => {
  return navLinks.map((link) => (
    <NavLink
      key={link.path}
      to={link.path}
      className={({ isActive }) =>
        `w-full text-left rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 ${isActive ? "bg-gray-200" : ""}`
      }
    >
      {link.name}
    </NavLink>
  ));
};

export const SideNavbar = ({}: SideNavbarProps) => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  return (
    <>
      <aside className="hidden md:flex md:w-64 flex-col bg-white border-r border-gray-200 p-4 gap-4">
        <Title />
        <div className="flex flex-col gap-2">
          <MenuItem />
        </div>
      </aside>

      <div className="md:hidden relative">
        <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
          <Title />
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            className="rounded-lg bg-gray-100 px-3 py-2 text-sm text-gray-700"
          >
            O
          </button>
        </div>

        {mobileNavOpen && (
          <div className="fixed inset-0 z-50 flex">
            <div
              className="absolute inset-0 bg-black/30"
              onClick={() => setMobileNavOpen(false)}
            />
            <aside className="relative h-full w-64 bg-white p-4 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <Title />
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-lg bg-gray-100 px-3 py-2 text-sm text-gray-700"
                >
                  X
                </button>
              </div>
              <div className="flex flex-col gap-2">
                <MenuItem />
              </div>
            </aside>
          </div>
        )}
      </div>
    </>
  );
};

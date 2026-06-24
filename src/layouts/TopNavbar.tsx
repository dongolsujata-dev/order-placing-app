import Image from "../components/Image";
import windowpaneLogo from "../assets/windowpane_logo.jpg";
import { NavLink } from "react-router-dom";

type TopNavbarProps = {
  // isOpen: boolean;
  // toggleSidebar: () => void;
};

const navLinks = [
  { name: "Menu", path: "/item-list" },
  { name: "QR Scanner", path: "/qr-scanner" },
];

export const TopNavbar = ({}: TopNavbarProps) => {
  return (
    <div>
      <div className="flex justify-center bg-[${Theme.Light.background}] p-3">
        <Image
          src={windowpaneLogo}
          alt="Logo"
          isRounded={true}
          width={50}
          height={50}
        />
      </div>

      {/* Navigation Links */}
      <div className="flex justify-center gap-6 p-4">
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `font-semibold px-2  rounded-2xl cursor-pointer border-2 border-[#c07528] hover:bg-[#c07528] hover:text-white transition ${isActive ? "bg-[#c07528] text-white" : "text-[#c07528]"}`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

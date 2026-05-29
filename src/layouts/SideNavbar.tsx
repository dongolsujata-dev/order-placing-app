import CloseButton from "../components/buttons/CloseButton";

type SideNavbarProps = {
  isOpen: boolean;
  toggleSidebar: () => void;
};

export const SideNavbar = ({ isOpen, toggleSidebar }: SideNavbarProps) => {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-300 flex flex-col justify-between p-4 transform transition-transform duration-200 ease-in-out md:relative md:transform-none md:flex
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
    >
      <div>
        {/* Brand Logo & Mobile Close Button */}
        <div className="flex items-center justify-between px-2 py-4 mb-6 border-b border-slate-500">
          <span className="text-xl font-bold tracking-wider">Dashboard</span>

          {/* Close Button (Mobile Only) */}
          <CloseButton onClick={toggleSidebar} />
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1">
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2 font-medium hover:bg-slate-500 rounded transition"
          >
            <span>Dashboard</span>
          </a>
          <a
            href="qr-scanner"
            className="flex items-center gap-3 px-3 py-2 font-medium hover:bg-slate-500 rounded transition"
          >
            <span>QR scanner</span>
          </a>
        </nav>
      </div>
    </aside>
  );
};

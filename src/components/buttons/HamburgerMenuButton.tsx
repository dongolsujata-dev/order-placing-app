type HamburgerMenuButtonProps = {
  onClick?: () => void;
};

const HamburgerMenuButton = ({ onClick }: HamburgerMenuButtonProps) => {
  return (
    <button
      onClick={onClick}
      className="p-1 rounded-md hover:bg-slate-800 md:hidden"
      aria-label="Open"
    >
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M6 18L18 6M6 6l12 12"
        />
      </svg>
    </button>
  );
};

export default HamburgerMenuButton;

import React, { useRef, useEffect } from "react";
import Sidebar from "./Sidebar";

interface SidebarNavigationProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const SidebarNavigation: React.FC<SidebarNavigationProps> = ({
  sidebarOpen,
  setSidebarOpen,
}) => {
  const sidebarRef = useRef<HTMLDivElement>(null);

  // Close the sidebar if clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        setSidebarOpen(false);
      }
    }
    if (sidebarOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [sidebarOpen, setSidebarOpen]);

  return (
    // <div
    //     ref={sidebarRef}
    //     className={`fixed xl:relative top-0 overflow-scroll left-0 h-full bg-white z-40 transition-transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full xl:translate-x-0'
    //         }`}
    // >
    <div
      ref={sidebarRef}
      className={`fixed xl:relative top-0  left-0 h-full bg-white z-40 transition-transform ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full xl:translate-x-0"
      }`}
    >
      <Sidebar />
    </div>
  );
};

export default SidebarNavigation;

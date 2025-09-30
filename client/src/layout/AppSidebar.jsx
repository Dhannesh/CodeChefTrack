import { Link, useLocation } from "react-router";
import { useSidebar } from "../context/SidebarContext";
import { HiDotsHorizontal } from "react-icons/hi";
import { GrDocumentPerformance } from "react-icons/gr";

import Spinner from "../components/common/Spinner";

const AppSidebar = ({ sections, loading }) => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();

  const getSectionName = (section) => {
    return section.substring(0, 3) + "-" + section.substring(3);
  };

  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const renderMenuItems = (items) => (
    <ul className="flex flex-col gap-4">
      {items.map((item, index) => (
        <li key={index}>
          <Link
            to={item._id}
            className={`menu-item group ${
              isActive(item._id) ? "menu-item-active" : "menu-item-inactive"
            }`}
          >
            <span
              className={`menu-item-icon-size ${
                isActive(item._id)
                  ? "menu-item-icon-active"
                  : "menu-item-icon-inactive"
              }`}
            >
              {<GrDocumentPerformance />}
            </span>
            {(isExpanded || isHovered || isMobileOpen) && (
              <span className="menu-item-text">{getSectionName(item._id)}</span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <>
      {loading ? (
        <Spinner />
      ) : (
        <aside
          className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200 
        ${
          isExpanded || isMobileOpen
            ? "w-[290px]"
            : isHovered
            ? "w-[290px]"
            : "w-[90px]"
        }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
          onMouseEnter={() => !isExpanded && setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            className={`py-8 flex ${
              !isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
            }`}
          >
            <Link to="/">
              {isExpanded || isHovered || isMobileOpen ? (
                <>
                  <img
                    className="dark:hidden h-20"
                    src="/images/logo/logo.svg"
                    alt="Logo"
                  />
                  <img
                    className="hidden dark:block h-20"
                    src="/images/logo/logo-dark.svg"
                    alt="Logo"
                  />
                </>
              ) : (
                <img
                  src="/images/logo/logo-icon.svg"
                  alt="Logo"
                  width={48}
                  height={48}
                />
              )}
            </Link>
          </div>
          <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
            <nav className="mb-6">
              <div className="flex flex-col gap-4">
                <div>
                  <h2
                    className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
                      !isExpanded && !isHovered
                        ? "lg:justify-center"
                        : "justify-start"
                    }`}
                  >
                    {isExpanded || isHovered || isMobileOpen ? (
                      "Select Batch"
                    ) : (
                      <HiDotsHorizontal className="size-6" />
                    )}
                  </h2>
                  {renderMenuItems(sections, "main")}
                </div>
              </div>
            </nav>
          </div>
        </aside>
      )}
    </>
  );
};

export default AppSidebar;

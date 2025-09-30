import { SidebarProvider, useSidebar } from "../context/SidebarContext";
import { Outlet } from "react-router";
import AppHeader from "./AppHeader";
import Backdrop from "./Backdrop";
import AppSidebar from "./AppSidebar";
import { useEffect, useState } from "react";
import axios from "axios";
import { SERVER_URL } from "../serverUrl";
import Spinner from "../components/common/Spinner";

const LayoutContent = () => {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchSections = async () => {
    try {
      setLoading(true);
      const resp = await axios.get(`${SERVER_URL}/sections`);
      setSections(resp.data.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };
  useEffect(() => {
    fetchSections();
  }, []);
  return (
    <div className="min-h-screen xl:flex">
      <div>
        <AppSidebar sections={sections} loading={loading} />
        <Backdrop />
      </div>
      <div
        className={`flex-1 transition-all duration-300 ease-in-out ${
          isExpanded || isHovered ? "lg:ml-[290px]" : "lg:ml-[90px]"
        } ${isMobileOpen ? "ml-0" : ""}`}
      >
        <AppHeader />
        <div className="p-4 mx-auto max-w-(--breakpoint-2xl) md:p-6">
          <Outlet context={sections} />
        </div>
      </div>
    </div>
  );
};

const AppLayout = () => {
  return (
    <SidebarProvider>
      <LayoutContent />
    </SidebarProvider>
  );
};
export default AppLayout;

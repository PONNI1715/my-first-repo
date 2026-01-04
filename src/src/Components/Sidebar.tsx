import "./Sidebar.css";
import {
  LayoutDashboard,
  Star,
  Clock,
  Shield,
  Grid,
  FileText,
  Settings
} from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <SidebarIcon icon={<LayoutDashboard />} active />
      <SidebarIcon icon={<Star />} />
      <SidebarIcon icon={<Clock />} />
      <SidebarIcon icon={<Shield />} />
      <SidebarIcon icon={<Grid />} />
      <SidebarIcon icon={<FileText />} />
      <SidebarIcon icon={<Settings />} />
    </aside>
  );
};

const SidebarIcon = ({
  icon,
  active = false,
}: {
  icon: React.ReactNode;
  active?: boolean;
}) => (
  <div className={`sidebar-icon ${active ? "active" : ""}`}>
    {icon}
  </div>
);

export default Sidebar;

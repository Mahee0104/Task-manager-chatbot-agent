import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import RightPanel from "./RightPanel";

export default function AppLayout({ children }) {
  return (
    <div style={{ display: "flex", height: "100vh" }}>

      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* CENTER AREA */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Topbar />

        <div style={{ flex: 1, display: "flex" }}>
          {children}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <RightPanel />

    </div>
  );
}
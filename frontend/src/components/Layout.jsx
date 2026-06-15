import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

function Layout({ children }) {
  return (
    <div style={{ display: "flex", height: "100vh" }}>

      {/* Sidebar */}
      <Sidebar />

      {/* Main Area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>

        <Navbar />

        {/* Page Content */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#0b1220",
            overflowY: "auto",
            padding: "20px",
          }}
        >
          {children}
        </div>

      </div>

    </div>
  );
}

export default Layout;
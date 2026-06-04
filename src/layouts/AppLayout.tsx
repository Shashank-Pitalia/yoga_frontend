import { Outlet } from "react-router-dom";

function AppLayout() {
  return (
    <div>
      <nav>
        Dashboard Navbar
      </nav>

      <Outlet />
    </div>
  );
}

export default AppLayout;

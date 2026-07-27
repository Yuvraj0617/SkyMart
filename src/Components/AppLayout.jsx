import { Outlet } from "react-router";
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
}

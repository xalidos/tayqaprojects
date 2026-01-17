import { ReactNode } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import LiveChat from "../components/LiveChat";

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />
      <main className="pt-20">{children}</main>
      <Footer />
      <LiveChat />
    </div>
  );
};

export default MainLayout;

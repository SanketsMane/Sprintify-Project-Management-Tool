import { Outlet } from "react-router-dom";
import Footer from "@/components/footer";

const BaseLayout = () => {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <div className="w-full flex-1 flex items-center justify-center">
        <div className="w-full mx-auto h-auto ">
          <Outlet />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BaseLayout;

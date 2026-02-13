// import React, { useState } from 'react';
// import { Outlet } from 'react-router-dom';
// import SidebarNavigation from './SidebarNavigation';
// import TopNav from './TopNav';
// // import { Toaster } from 'sonner'
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { Menu } from 'lucide-react';

// const Layout: React.FC = () => {
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   return (
//     <div className="h-screen flex flex-row w-full border mx-auto min-w-[150px]">
//       <SidebarNavigation
//         sidebarOpen={sidebarOpen}
//         setSidebarOpen={setSidebarOpen}
//       />
//       <div className="flex flex-col flex-1 h-screen mx-auto min-h-5 max-w-customMaxWidth">
//         <div className="flex items-center justify-between p-4 xl:hidden">
//           <button
//             onClick={() => setSidebarOpen(!sidebarOpen)}
//             className="text-customBlack"
//           >
//             <Menu size={24} />
//           </button>
//           <TopNav />
//         </div>
//         <div className="hidden xl:block ">
//           <TopNav />
//         </div>
//         <main className="flex-col flex-1 w-full gap-4 px-4 py-3 overflow-x-hidden overflow-y-scroll md:gap-8 md:px-8 md:py-3 no-scrollbar">
//           <Outlet />
//         </main>
//       </div>
//       <ToastContainer />
//     </div>
//   );
// };

// export default Layout;


import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import SidebarNavigation from './SidebarNavigation';
import TopNav from './TopNav';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Menu } from 'lucide-react';

const Layout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex flex-row w-full h-screen min-w-0 mx-auto">
      <SidebarNavigation
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      <div className="flex flex-col flex-1 h-screen mx-auto overflow-x-hidden">
        <div className="flex items-center justify-between p-4 xl:hidden">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-customBlack"
          >
            <Menu size={24} />
          </button>
          <TopNav />
        </div>
        <div className="hidden xl:block ">
          <TopNav />
        </div>
        <main className="flex-col flex-1 w-full gap-4 px-4 py-3 overflow-x-hidden overflow-y-auto md:gap-8 md:px-8 md:py-3 no-scrollbar">
          <Outlet />
        </main>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Layout;

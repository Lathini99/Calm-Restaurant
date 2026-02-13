// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from '@/components/ui/dropdown-menu';
// import { CircleUser } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// import { useAuthStore } from '../store/authStore';
// import { Button } from './ui/button';

// const TopNav = () => {
//   const navigate = useNavigate();
//   const { logout } = useAuthStore();

//   const handleSignout = async () => {
//     try {
//       logout();
//       localStorage.removeItem('userInfo');
//       navigate('/');
//     } catch (error) {
//       console.error(error);
//     }
//   };



//   const handlePasswordChange = async () => {
//     try {

//       navigate('/password-change');
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   return (
//     <div className='flex flex-col'>
//       <div className='flex h-14 items-center justify-end gap-4   md:px-4 lg:h-[77px] lg:px-6 border-b border-customVeryLightGray'>
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button
//               variant='secondary'
//               size='icon'
//               className='rounded-full xl:mr-10 md:mr-5 '
//             >
//               <CircleUser className='w-8 h-8' />
//               <span className='sr-only'>Toggle user menu</span>
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align='end'>
//             <DropdownMenuLabel>My Account</DropdownMenuLabel>
//             <DropdownMenuSeparator />
//             {/* <DropdownMenuItem>Settings</DropdownMenuItem>
//             <DropdownMenuItem>Support</DropdownMenuItem> */}
//             <DropdownMenuItem onClick={handlePasswordChange}>Change Password</DropdownMenuItem>
//             <DropdownMenuSeparator />
//             <DropdownMenuItem onClick={handleSignout}>Logout</DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//       </div>
//     </div>
//   );
// };

// export default TopNav;


import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown, CircleUser } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Button } from './ui/button';

const TopNav = () => {
  const navigate = useNavigate();
  const { logout } = useAuthStore();

  const handleSignout = async () => {
    try {
      logout();
      localStorage.removeItem('userInfo');
      navigate('/');
    } catch (error) {
      console.error(error);
    }
  };

  const handlePasswordChange = async () => {
    try {
      navigate('/password-change');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex flex-col">
      <div className="flex h-14 items-center justify-end gap-4 md:px-4 lg:h-[74px] lg:px-6 border-b-2 border-customVeryLightGray">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center justify-center gap-2 md:mr-5 xl:mr-3">
              <Button variant="secondary" size="icon" className="rounded-full">
                <CircleUser className="w-8 h-8" />
              </Button>
              <ChevronDown />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {/* <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Support</DropdownMenuItem> */}
            <DropdownMenuItem onClick={handlePasswordChange}>
              Change Password
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleSignout}>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default TopNav;

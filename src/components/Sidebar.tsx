import { useState, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../assets/images/Logo-white.png';
import '@/index.css';
import {
  FileSearch,
  ChevronDown,
  LayoutDashboard,
  FileText,
  UserRoundCog,
  UserRound,
  UserRoundPlus,
  SquareCheckBig,
  FolderClock,
  Award,
  TicketCheck,
  BadgePercent,
  ClipboardList,
  List,
  UserPlus,
  ChartNoAxesCombined,
  Table
} from 'lucide-react';
import { GoGitBranch } from 'react-icons/go';
import { RxExternalLink } from 'react-icons/rx';
import { IoFastFoodOutline } from 'react-icons/io5';
import { BiFoodMenu } from 'react-icons/bi';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface Tab {
  name: string;
  icon: JSX.Element;
  path: string;
  children?: Tab[];
}

const tabs: Tab[] = [
  {
    name: 'Dashboard',
    icon: <LayoutDashboard className="w-4 h-4" />,
    path: '/dashboard',
  },
  {
    name: 'Customer Management',
    icon: <UserPlus className="w-4 h-4" />,
    path: '/customer-management',
  },
  {
    name: 'Menu Management',
    icon: <IoFastFoodOutline className="w-4 h-4" />,
    path: '/menu',
    children: [
      {
        name: 'Menu',
        icon: <BiFoodMenu className="w-4 h-4" />,
        path: '/menu',
      },
      {
        name: 'Category',
        icon: <List className="w-4 h-4" />,
        path: '/category',
      },
    ],
  },
  {
    name: 'Order Management',
    icon: <ClipboardList className="w-4 h-4" />,
    path: '/orders-management',
    children: [
      {
        name: 'Confirmed',
        icon: <SquareCheckBig className="w-4 h-4" />,
        path: '/orders-management',
      },
      {
        name: 'Pending',
        icon: <FolderClock className="w-4 h-4" />,
        path: '/pending-reservations',
      },
    ],
  },
  {
    name: 'User Management',
    icon: <UserRoundCog className="w-4 h-4" />,
    path: '/user',
    children: [
      {
        name: 'System User',
        icon: <UserRound className="w-4 h-4" />,
        path: '/user',
      },
      {
        name: 'External Party',
        icon: <RxExternalLink className="w-4 h-4" />,
        path: '/external-party',
      },
      {
        name: 'Role',
        icon: <UserRoundPlus className="w-4 h-4" />,
        path: '/role',
      },
      {
        name: 'Branch',
        icon: <GoGitBranch className="w-4 h-4" />,
        path: '/branch',
      },
    ],
  },
  {
    name: 'Sales Report',
    icon: <FileText className="w-4 h-4" />,
    path: '/report',
    children: [
      {
        name: 'Details',
        icon: <FileSearch className="w-4 h-4" />,
        path: '/report',
      },
      {
        name: 'Comparison',
        icon: <ChartNoAxesCombined className="w-4 h-4" />,
        path: '/comparison',
      },
    ],
  },
  {
    name: 'Offer Management',
    icon: <Award className="w-4 h-4" />,
    path: '/coupons',
    children: [
      {
        name: 'Coupon Type',
        icon: <TicketCheck className="w-4 h-4" />,
        path: '/coupons',
      },
      {
        name: 'Discount Map',
        icon: <BadgePercent className="w-5 h-5" />,
        path: '/discount-map',
      },
    ],
  },
  {
    name: 'Table Management',
    icon: <Table className="w-4 h-4" />,
    path: '/table-management',
  },
];

const Sidebar = () => {
  const location = useLocation();
  const [expandedTabs, setExpandedTabs] = useState<{ [key: string]: boolean }>(
    {}
  );
  const [userInfo, setUserInfo] = useState({ name: '', email: '' });

  useEffect(() => {
    const userInfoString = localStorage.getItem('userInfo');
    if (userInfoString) {
      try {
        const {
          data: { user },
        } = JSON.parse(userInfoString);
        setUserInfo({ name: user?.firstName || '', email: user?.email || '' });
      } catch (error) {
        console.error('Error parsing userInfo from localStorage', error);
      }
    }
  }, []);

  const handleTabClick = (tabPath: string, isChildTab: boolean = false) => {
    // Only collapse other parent tabs if it's not a child tab
    if (!isChildTab) {
      setExpandedTabs((prev) => ({
        ...Object.keys(prev).reduce(
          (acc, key) => ({ ...acc, [key]: false }),
          {}
        ),
        [tabPath]: !prev[tabPath],
      }));
    }
  };

  const memoizedTabs = useMemo(() => tabs, []);

  // Helper function to check if current location is under a specific tab or child
  const isTabActive = (tab: Tab): boolean => {
    if (location.pathname === tab.path || location.pathname.startsWith(tab.path)) {
      return true;
    }

    // Check if any of the child paths are active
    if (tab.children) {
      return tab.children.some((child) => location.pathname.startsWith(child.path));
    }

    return false;
  };

  return (
    <div className="grid min-h-screen overflow-x-hidden overflow-y-auto bg-customBlack">
      <div className="border-r md:block">
        <div className="flex flex-col h-full gap-2">
          <div className="flex h-14 items-center justify-center px-4 lg:h-[60px] lg:px-6">
            <Link
              to="/dashboard"
              className="flex items-center justify-center mt-3 font-semibold text-center"
            >
              <img src={Logo} className="w-[107px]" alt="Logo" />
            </Link>
          </div>
          <Separator className="my-2 bg-customDarkGray" />
          <div className="flex-1">
            <nav className="grid items-start text-sm font-medium">
              {memoizedTabs.map((tab, index) => {
                const isActive = isTabActive(tab);
                const hasChildren = tab.children && tab.children.length > 0;
                const isExpanded = expandedTabs[tab.path] || false;

                return (
                  <div key={index}>
                    <div>
                      <Link
                        to={tab.path}
                        onClick={() => handleTabClick(tab.path)}
                        className={`flex items-center gap-3 rounded-lg px-4 py-4 transition-all relative font-inter ${
                          isActive ? 'text-white' : 'text-customGray'
                        } hover:text-customVeryLightGray`}
                      >
                        {tab.icon}
                        {tab.name}
                        {hasChildren && (
                          <ChevronDown
                            className={`ml-auto h-4 w-4 transition-transform duration-300 ease-in-out ${
                              isExpanded ? 'rotate-180' : 'rotate-0'
                            }`}
                          />
                        )}
                        {isActive && (
                          <span className="absolute left-0 w-1 h-full transform -translate-y-1/2 bg-white top-1/2" />
                        )}
                      </Link>
                      {hasChildren && (
                        <div
                          className={`overflow-hidden transition-all duration-500 ease-in-out ${
                            isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                          }`}
                        >
                          <div className="pl-6 mt-2">
                            {tab.children?.map((child, childIndex) => {
                              // Check if the current path matches any child path
                              const isChildActive =
                                location.pathname === child.path ||
                                location.pathname.startsWith(child.path);
                              
                              return (
                                <Link
                                  key={childIndex}
                                  to={child.path}
                                  onClick={() => handleTabClick(child.path, true)}
                                  className={`flex items-center gap-3 rounded-lg px-3 py-4 transition-all font-inter ${
                                    isChildActive ? 'text-white' : 'text-customGray'
                                  } hover:text-customVeryLightGray`}
                                >
                                  {child.icon}
                                  {child.name}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </nav>
          </div>
          <div>
            <Separator className="my-10 bg-customDarkGray" />
            <div className="flex items-center justify-center gap-3 mb-10 font-inter">
              <Avatar>
                <AvatarImage
                  src="https://github.com/shadcn.png"
                  alt="@shadcn"
                />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <div className="text-sm">
                <p className="text-white">{userInfo.name}</p>
                <p className="text-xs text-customGray">{userInfo.email}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

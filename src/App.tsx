import Login from "./pages/Login";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Selection from "./pages/Selection";
import FirstLogin from "./pages/FirstLogin";
import ForgetPassword from "./pages/ForgetPassword";
import ResetPassword from "./pages/ResetPassword";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import CustomPuffLoader from "./components/CustomPuffLoader";
import Categories from "./pages/MenuManagement/Category/Categories";
import CategoryPage from "./pages/MenuManagement/Category/Category";
import Menus from "./pages/MenuManagement/Menu/Menus";
import MenuPage from "./pages/MenuManagement/Menu/Menu";
import Confirmed from "./pages/OrderManagement/Confirmed/Confirmed";
import AddOrderPage from "./pages/OrderManagement/Confirmed/AddNewOrder";
import OrderId from "./pages/OrderManagement/Confirmed/id/OrderId";
import EditOrder from "./pages/OrderManagement/Confirmed/id/EditOrder";
import Pending from "./pages/OrderManagement/Pending/Pending";
import UserManagement from "./pages/UserManagement/SystemUser/Users";
import UserAddNew from "./pages/UserManagement/SystemUser/User";
import Coupons from "./pages/coupon/Coupons";
import DiscountMap from "./pages/offerManagement/DiscountMap";
import RoleManage from "./pages/UserManagement/Role/Roles";
import CustomerManagement from "./pages/CustomerManagement/Customers";
import AddNewCustomer from "./pages/CustomerManagement/Customer";
import Branches from "./pages/UserManagement/Branch/Branches";
import Branch from "./pages/UserManagement/Branch/Branch";
import Parties from "./pages/UserManagement/Externalparty/Parties";
import PartyAddNew from "./pages/UserManagement/Externalparty/Party";
import TableManagement from "./pages/TableManagement/Tables";
import AddNewTable from "./pages/TableManagement/Table";

function App() {
  return (
    <>
      <CustomPuffLoader />
      {/* <Toaster richColors /> */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Selection />} />
          <Route path="/login" element={<Login />} />
          <Route path="/first-login" element={<FirstLogin />} />
          <Route path="/forget-password" element={<ForgetPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="/" element={<Layout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="menu" element={<Menus />} />
            <Route path="/menu/view/:id" element={<MenuPage action="view" />} />
            <Route path="/menu/edit/:id" element={<MenuPage action="edit" />} />
            <Route path="/menu/add-new" element={<MenuPage />} />
            <Route path="category" element={<Categories />} />
            <Route
              path="/category/view/:id"
              element={<CategoryPage action="view" />}
            />
            <Route
              path="/category/edit/:id"
              element={<CategoryPage action="edit" />}
            />
            <Route path="/category/add-new" element={<CategoryPage />} />
            <Route path="orders-management" element={<Confirmed />} />
            <Route
              path="customer-management"
              element={<CustomerManagement />}
            />
            <Route
              path="/customer-management/add-new"
              element={<AddNewCustomer />}
            />
            <Route
              path="/customer-management/view/:id"
              element={<AddNewCustomer action="view" />}
            />
            <Route
              path="/customer-management/edit/:id"
              element={<AddNewCustomer action="edit" />}
            />
            <Route path="/orders-management/:id" element={<OrderId />} />
            <Route path="/orders-management/:id/edit" element={<EditOrder />} />
            <Route
              path="/orders-management/add-new"
              element={<AddOrderPage />}
            />
            <Route path="pending-reservations" element={<Pending />} />
            <Route path="/user" element={<UserManagement />} />
            <Route
              path="/user/view/:id"
              element={<UserAddNew action="view" />}
            />
            <Route
              path="/user/edit/:id"
              element={<UserAddNew action="edit" />}
            />
            <Route path="/user/add-new" element={<UserAddNew />} />
            <Route path="/external-party" element={<Parties />} />
            <Route
              path="/external-party/view/:id"
              element={<PartyAddNew action="view" />}
            />
            <Route
              path="/external-party/edit/:id"
              element={<PartyAddNew action="edit" />}
            />
            <Route path="/external-party/add-new" element={<PartyAddNew />} />
            <Route path="/branch" element={<Branches />} />
            <Route path="/branch/view/:id" element={<Branch action="view" />} />
            <Route path="/branch/edit/:id" element={<Branch action="edit" />} />
            <Route path="/branch/add-new" element={<Branch />} />
            <Route path="/role" element={<RoleManage />} />
            <Route path="/coupons" element={<Coupons />} />
            <Route path="/discount-map" element={<DiscountMap />} />
            <Route path="table-management" element={<TableManagement />} />
            <Route path="/table-management/add-new" element={<AddNewTable />} />
            <Route
              path="/table-management/view/:id"
              element={<AddNewTable action="view" />}
            />
            <Route
              path="/table-management/edit/:id"
              element={<AddNewTable action="edit" />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

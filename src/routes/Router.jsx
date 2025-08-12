import {
	createRoutesFromElements,
	createBrowserRouter,
	RouterProvider,
	Route,
} from 'react-router-dom';
import Login from '../components/auth/Login';
import ErrorPage from '../components/error/errorPage';
import Spinner from '../components/error/Spinner';
import RootLayout from '../layouts/RootLayout';
import Landing from '../pages/Landing';

import PasswordReset from '../components/auth/PasswordReset';
import Customer from '../pages/Customer';
import Stall from '../pages/Stall';
import StallDetails from '../pages/StallDetails';
import SingleStallForStallAdmin from '../pages/SingleStallForStallAdmin';
import MenuAndOrder from '../pages/MenuAndOrder';
import CustomerAllInfo from '../pages/CustomerAllInfo';
import MyOrders from '../pages/MyOrders';
import AllCustomer from '../pages/AllCustomer';
import AllStallsDetails from '../pages/AllStallsDetails';
import Register from '../pages/Register';
import UpdateMenuPage from '../pages/UpdateMenuPage';

export default function Routers() {
	const router = createBrowserRouter(
		createRoutesFromElements(
			<Route path="/" errorElement={<ErrorPage />}>
				<Route errorElement={<ErrorPage />} element={<RootLayout />}>
					<Route index element={<Landing />} />
					<Route path="customer" element={<Customer />} />
					<Route path="stall" element={<Stall />} />
					<Route path="allStall/:stallId" element={<StallDetails/>}/>
					<Route path="myStall" element={<SingleStallForStallAdmin/>}/>
					<Route path="myStall/:menuId" element={<UpdateMenuPage/>}/>
					<Route path="order" element={<MenuAndOrder/>}/>
					<Route path="customerInfo" element={<CustomerAllInfo/>}/>
					<Route path="myOrders" element={<MyOrders/>}/>
					<Route path="allCustomer" element={<AllCustomer/>}/>
					<Route path="allStall" element={<AllStallsDetails/>}/>
					<Route path="register" element={<Register/>}/>
				</Route>
				<Route path="login" element={<Login />}/>
				<Route path="password-reset" element={<PasswordReset />} />
				{/* <Route path="signup" element={<SignUp />}></Route> */}
			</Route>
		)
	);
	return <RouterProvider router={router} fallbackElement={<Spinner />} />;
}

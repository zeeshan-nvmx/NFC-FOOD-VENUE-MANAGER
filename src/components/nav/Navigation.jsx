import { NavLink, Link } from 'react-router-dom';
import Styles from './Navigation.module.scss';
import { HiMenu } from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';
import { BiHome, BiLogOut, BiUser, BiStore, BiShoppingBag, BiCreditCard, BiUserPlus } from 'react-icons/bi';
import { MdDashboard, MdRestaurantMenu, MdPeople, MdAccountBalance } from 'react-icons/md';
import PropTypes from 'prop-types';
import { allUserRoles } from '../../utilities/constants';
import { useState } from 'react';

export default function Navigation({ closeBtn }) {
	const navigate = useNavigate();
	const userDetails = JSON.parse(localStorage.getItem('user'));
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	
	function onLogOutClick() {
		if (confirm('Do you want to logout?')) {
			localStorage.clear();
			navigate('/login');
		} else {
			return;
		}
	}

	const toggleMobileMenu = () => {
		setMobileMenuOpen(!mobileMenuOpen);
		if (closeBtn) closeBtn();
	};

	return (
		<div className={Styles.main}>
			<div className={Styles.linkContainer}>
				<div className={Styles.head}>
					<Link to="/" className={Styles.logoText}>
						Menu Master
					</Link>
					<HiMenu
						className={Styles.icon}
						onClick={toggleMobileMenu}
					/>
				</div>

				<div className={`${Styles.navLinks} ${mobileMenuOpen ? Styles.mobileOpen : ''}`}>
					<NavLink to="/" className={Styles.link}>
						<MdDashboard /> Dashboard
					</NavLink>

					{userDetails?.user?.role === allUserRoles.masterAdmin && (
						<>
							<NavLink to="/register" className={Styles.link}>
								<BiUserPlus /> Register Admin User
							</NavLink>
							<NavLink to="/stall" className={Styles.link}>
								<BiStore /> Stall Management
							</NavLink>
							<NavLink to="/allStall" className={Styles.link}>
								<MdAccountBalance /> All Stalls
							</NavLink>
							<NavLink to="/allCustomer" className={Styles.link}>
								<MdPeople /> All Customers
							</NavLink>
						</>
					)}

					{userDetails?.user?.role === allUserRoles.rechargerAdmin && (
						<>
							<NavLink to="/register" className={Styles.link}>
								<BiUserPlus /> Register Admin User
							</NavLink>
							<NavLink to="/customer" className={Styles.link}>
								<BiUser /> Customer Management
							</NavLink>
							<NavLink to="/allCustomer" className={Styles.link}>
								<MdPeople /> All Customers
							</NavLink>
							<NavLink to="/customerInfo" className={Styles.link}>
								<BiCreditCard /> Customer Info
							</NavLink>
						</>
					)}
					
					{userDetails?.user?.role === allUserRoles.recharger && (
						<>
							<NavLink to="/customer" className={Styles.link}>
								<BiUser /> Customer Management
							</NavLink>
							<NavLink to="/allCustomer" className={Styles.link}>
								<MdPeople /> All Customers
							</NavLink>
							<NavLink to="/customerInfo" className={Styles.link}>
								<BiCreditCard /> Customer Info
							</NavLink>
						</>
					)}
					
					{userDetails?.user?.role === allUserRoles.stallAdmin && (
						<>
							<NavLink to="/register" className={Styles.link}>
								<BiUserPlus /> Register Admin User
							</NavLink>
							<NavLink to="/myStall" className={Styles.link}>
								<MdRestaurantMenu /> My Menu
							</NavLink>
							<NavLink to="/order" className={Styles.link}>
								<BiShoppingBag /> Create Order
							</NavLink>
							<NavLink to="/myOrders" className={Styles.link}>
								<BiHome /> My Orders
							</NavLink>
						</>
					)}
					
					{userDetails?.user?.role === allUserRoles.stallCashier && (
						<>
							<NavLink to="/myStall" className={Styles.link}>
								<MdRestaurantMenu /> My Menu
							</NavLink>
							<NavLink to="/order" className={Styles.link}>
								<BiShoppingBag /> Create Order
							</NavLink>
							<NavLink to="/myOrders" className={Styles.link}>
								<BiHome /> My Orders
							</NavLink>
						</>
					)}

					<div className={Styles.userSection}>
						<div className={Styles.userInfo}>
							<div className={Styles.userName}>
								{userDetails?.user?.name || 'User'}
							</div>
							<div className={Styles.userRole}>
								{userDetails?.user?.role || 'User'}
							</div>
						</div>
						<button className={Styles.logoutBtn} onClick={onLogOutClick}>
							<BiLogOut /> Logout
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
Navigation.propTypes = {
  closeBtn: PropTypes.any,
};
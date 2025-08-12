import Dashboard from "../components/dashboard/Dashboard";
import Styles from "./Landing.module.scss";
import { Link } from "react-router-dom";
import { userRoles, allUserRoles } from "../utilities/constants";
import { BiStore, BiUser, BiShoppingBag, BiCreditCard, BiUserPlus } from 'react-icons/bi';
import { MdRestaurantMenu, MdPeople, MdAccountBalance, MdDashboard } from 'react-icons/md';

export default function Landing() {
  const userDetails = JSON.parse(localStorage.getItem('user'));
  
  const getQuickActions = () => {
    const role = userDetails?.user?.role;
    const actions = [];

    if (role === allUserRoles.masterAdmin) {
      actions.push(
        { to: "/register", icon: <BiUserPlus />, label: "Register User" },
        { to: "/stall", icon: <BiStore />, label: "Stall Management" },
        { to: "/allStall", icon: <MdAccountBalance />, label: "All Stalls" },
        { to: "/allCustomer", icon: <MdPeople />, label: "All Customers" }
      );
    } else if (role === allUserRoles.rechargerAdmin) {
      actions.push(
        { to: "/register", icon: <BiUserPlus />, label: "Register User" },
        { to: "/customer", icon: <BiUser />, label: "Customer Management" },
        { to: "/allCustomer", icon: <MdPeople />, label: "All Customers" },
        { to: "/customerInfo", icon: <BiCreditCard />, label: "Customer Info" }
      );
    } else if (role === allUserRoles.recharger) {
      actions.push(
        { to: "/customer", icon: <BiUser />, label: "Customer Management" },
        { to: "/allCustomer", icon: <MdPeople />, label: "All Customers" },
        { to: "/customerInfo", icon: <BiCreditCard />, label: "Customer Info" }
      );
    } else if (role === allUserRoles.stallAdmin) {
      actions.push(
        { to: "/register", icon: <BiUserPlus />, label: "Register User" },
        { to: "/myStall", icon: <MdRestaurantMenu />, label: "My Menu" },
        { to: "/order", icon: <BiShoppingBag />, label: "Create Order" },
        { to: "/myOrders", icon: <MdDashboard />, label: "My Orders" }
      );
    } else if (role === allUserRoles.stallCashier) {
      actions.push(
        { to: "/myStall", icon: <MdRestaurantMenu />, label: "My Menu" },
        { to: "/order", icon: <BiShoppingBag />, label: "Create Order" },
        { to: "/myOrders", icon: <MdDashboard />, label: "My Orders" }
      );
    }

    return actions;
  };

  return (
    <div className={Styles.main}>
      <div className={Styles.welcomeSection}>
        <div className={Styles.header}>
          <h1 className={Styles.title}>Welcome back, {userDetails?.user?.name}!</h1>
          <div className={Styles.time}>{new Date().toLocaleDateString()}</div>
        </div>
        <p className={Styles.subtitle}>
          Manage your food venue operations with our comprehensive management system
        </p>
      </div>

      <div className={Styles.statsGrid}>
        <div className={Styles.statCard}>
          <div className={Styles.statHeader}>
            <div className={Styles.statLabel}>Account Status</div>
            <div className={`${Styles.statIcon} ${Styles.success}`}>
              <BiUser />
            </div>
          </div>
          <div className={Styles.statValue}>Active</div>
          <div className={Styles.statChange}>✓ Verified Account</div>
        </div>

        <div className={Styles.statCard}>
          <div className={Styles.statHeader}>
            <div className={Styles.statLabel}>Your Role</div>
            <div className={`${Styles.statIcon} ${Styles.primary}`}>
              <MdDashboard />
            </div>
          </div>
          <div className={Styles.statValue}>{userRoles[userDetails?.user?.role] || 'User'}</div>
          <div className={Styles.statChange}>System Access Level</div>
        </div>

        {userDetails?.user?.motherStall && (
          <div className={Styles.statCard}>
            <div className={Styles.statHeader}>
              <div className={Styles.statLabel}>Assigned Stall</div>
              <div className={`${Styles.statIcon} ${Styles.info}`}>
                <BiStore />
              </div>
            </div>
            <div className={Styles.statValue}>{userDetails.user.motherStall}</div>
            <div className={Styles.statChange}>Management Access</div>
          </div>
        )}

        <div className={Styles.statCard}>
          <div className={Styles.statHeader}>
            <div className={Styles.statLabel}>Contact Info</div>
            <div className={`${Styles.statIcon} ${Styles.warning}`}>
              <BiCreditCard />
            </div>
          </div>
          <div className={Styles.statValue}>{userDetails?.user?.phone}</div>
          <div className={Styles.statChange}>Primary Contact</div>
        </div>
      </div>

      <div className={Styles.dashboardGrid}>
        <div className={Styles.quickActions}>
          <h2 className={Styles.sectionTitle}>Quick Actions</h2>
          <div className={Styles.actionGrid}>
            {getQuickActions().map((action, index) => (
              <Link key={index} to={action.to} className={Styles.actionButton}>
                <div className={Styles.actionIcon}>{action.icon}</div>
                <span>{action.label}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className={Styles.recentActivity}>
          <h2 className={Styles.sectionTitle}>Recent Activity</h2>
          <div className={Styles.activityList}>
            <div className={Styles.activityItem}>
              <div className={Styles.activityIcon}>
                <BiUser />
              </div>
              <div className={Styles.activityInfo}>
                <div className={Styles.activityTitle}>Account Login</div>
                <div className={Styles.activityTime}>Just now</div>
              </div>
            </div>
            <div className={Styles.activityItem}>
              <div className={Styles.activityIcon}>
                <MdDashboard />
              </div>
              <div className={Styles.activityInfo}>
                <div className={Styles.activityTitle}>Dashboard Access</div>
                <div className={Styles.activityTime}>2 minutes ago</div>
              </div>
            </div>
            <div className={Styles.activityItem}>
              <div className={Styles.activityIcon}>
                <BiStore />
              </div>
              <div className={Styles.activityInfo}>
                <div className={Styles.activityTitle}>System Status Check</div>
                <div className={Styles.activityTime}>5 minutes ago</div>
              </div>
            </div>
          </div>
          <Link to="/myOrders" className={Styles.viewAllBtn}>
            View All Activity
          </Link>
        </div>
      </div>

      <Dashboard />
    </div>
  );
}

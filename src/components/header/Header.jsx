import { userRoles } from "../../utilities/constants";
import Styles from "./Header.module.scss";
import PropTypes from 'prop-types';

export default function Header({ title, breadcrumb }) {
  const userDetails = JSON.parse(localStorage.getItem('user'));
  
  const getInitials = (name) => {
    return name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U';
  };

  return (
    <div className={Styles.main}>
      <div className={Styles.headerContent}>
        <div className={Styles.left}>
          <h1 className={Styles.pageTitle}>{title}</h1>
          {breadcrumb && (
            <nav className={Styles.breadcrumb}>
              {breadcrumb.map((item, index) => (
                <span key={index} className={Styles.breadcrumbItem}>
                  {item}
                </span>
              ))}
            </nav>
          )}
        </div>
        
        <div className={Styles.right}>
          <div className={Styles.userWelcome}>
            <div className={Styles.greeting}>Welcome back,</div>
            <div className={Styles.userName}>{userDetails?.user?.name || "Guest"}</div>
          </div>
          
          <span className={Styles.role}>
            {userRoles[userDetails?.user?.role] || "User"}
          </span>
          
          <div className={Styles.avatar}>
            {getInitials(userDetails?.user?.name)}
          </div>
        </div>
      </div>
    </div>
  );
}

Header.propTypes = {
  title: PropTypes.string.isRequired,
  breadcrumb: PropTypes.arrayOf(PropTypes.string),
};
import { userRoles } from "../../utilities/constants";
import Styles from "./Dashboard.module.scss";

export default function Dashboard() {
  const userDetails = JSON.parse(localStorage.getItem("user"));
  return (
    <div className={Styles.main}>
      <h2 className={Styles.title}>Account Details</h2>
      <div className={Styles.userInfo}>
        <div className={Styles.infoItem}>
          <div className={Styles.label}>Full Name</div>
          <div className={Styles.value}>{userDetails?.user?.name}</div>
        </div>
        
        <div className={Styles.infoItem}>
          <div className={Styles.label}>Phone Number</div>
          <div className={Styles.value}>{userDetails?.user?.phone}</div>
        </div>
        
        <div className={Styles.infoItem}>
          <div className={Styles.label}>Role</div>
          <div className={Styles.value}>{userRoles[userDetails?.user?.role]}</div>
        </div>
        
        {userDetails?.user?.motherStall && (
          <div className={Styles.infoItem}>
            <div className={Styles.label}>Stall Name</div>
            <div className={Styles.value}>{userDetails.user.motherStall}</div>
          </div>
        )}
      </div>
    </div>
  );
}

import styles from "./Register.module.scss";
import Headers from "../components/header/Header";
import { allUserRoles } from "../utilities/constants";
import CreateRechargerAdmin from "../components/signup/CreateRechargerAdmin";
import CreateRecharger from "../components/signup/CreateRecharger";
import CreateStallCashier from "../components/signup/CreateStallCashier";

export default function Register() {
  const userDetails = JSON.parse(localStorage.getItem("user"));
  return (
    <div className={styles.main}>
      <Headers title="Register" />
      {
        userDetails?.user?.role ===  allUserRoles.masterAdmin && <CreateRechargerAdmin/>
      }
      {
        userDetails?.user?.role ===  allUserRoles.rechargerAdmin && <CreateRecharger/>
      }
      {
        userDetails?.user?.role ===  allUserRoles.stallAdmin && <CreateStallCashier/>
      }
    </div>
  )
}

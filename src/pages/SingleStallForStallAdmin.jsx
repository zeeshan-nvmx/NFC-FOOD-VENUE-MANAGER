import Header from "../components/header/Header"
import SingleStallByStallId from "../components/stall/SingleStallByStallId"
import styles from "./SingleStallForStallAdmin.module.scss"
export default function SingleStallForStallAdmin() {
  return (
    <div className={styles.main}>
      <Header title="My Stall Food Menu"/>
      <SingleStallByStallId/>
    </div>
  )
}

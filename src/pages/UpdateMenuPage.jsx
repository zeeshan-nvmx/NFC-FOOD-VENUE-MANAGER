import Header from "../components/header/Header"
import UpdateMenu from "../components/stall/UpdateMenu"
import styles from "./UpdateMenuPage.module.scss"
export default function UpdateMenuPage() {
  return (
    <div className={styles.main}>
      <Header title="Update Menu"/>
      <UpdateMenu/>
    </div>
  )
}

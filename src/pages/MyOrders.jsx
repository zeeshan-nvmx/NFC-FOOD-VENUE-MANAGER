import Header from '../components/header/Header'
import AllOrders from '../components/order/AllOrders'
import styles from './MyOrders.module.scss'

export default function MyOrders() {
  return (
    <div className={styles.main}>
      <Header title="My Orders"/>
      <AllOrders/>
    </div>
  )
}

import GetAllCustomer from '../components/customer/GetAllCustomer';
import styles from './AllCustomer.module.scss';

export default function AllCustomer() {
  return (
    <div className={styles.main}>
      <GetAllCustomer/>
    </div>
  )
}

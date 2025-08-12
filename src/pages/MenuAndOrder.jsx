import Header from '../components/header/Header';
import GetMenu from '../components/menu/GetMenu';
import styles from './MenuAndOrder.module.scss';

export default function MenuAndOrder() {
	return <div className={styles.main}>
    <Header title="Order"/>
    <GetMenu/>
  </div>;
}

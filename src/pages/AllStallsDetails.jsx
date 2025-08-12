import styles from './AllStallsDetails.module.scss';
import AllStalls from '../components/allStalls/AllStalls';
import Header from '../components/header/Header';
export default function AllStallsDetails() {
	return (
		<div className={styles.main}>
      <Header title="All Stall Details" />
			<AllStalls />
		</div>
	);
}

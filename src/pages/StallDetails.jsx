import SingleStall from '../components/stall/SingleStall';
import styles from './StallDetails.module.scss';
import Header from '../components/header/Header';
export default function StallDetails() {
	return (
		<div className={styles.main}>
			<Header title="Stall Details" />
			<div className={styles.container}>
				<SingleStall />
			</div>
		</div>
	);
}

import { useState } from 'react';
import CreateStall from '../components/createStall/CreateStall';
import Header from '../components/header/Header';
import CreateStallAdmin from '../components/stall/CreateStallAdmin';
import styles from './Stall.module.scss';
export default function Stall() {
	const [viewCreateStallAdmin, setViewCreateStallAdmin] = useState(false);
	const [viewCreateStall, setViewCreateStall] = useState(true);
	return (
		<div className={styles.main}>
			<Header title="Stall Management" />
			
			<div className={styles.tabContainer}>
				<button
					className={`${styles.tabBtn} ${viewCreateStall ? styles.active : ''}`}
					onClick={() => {
						setViewCreateStall(true);
						setViewCreateStallAdmin(false);
					}}
				>
					Create Stall
				</button>
				<button
					className={`${styles.tabBtn} ${viewCreateStallAdmin ? styles.active : ''}`}
					onClick={() => {
						setViewCreateStallAdmin(true);
						setViewCreateStall(false);
					}}
				>
					Create Stall Admin
				</button>
			</div>

			<div className={styles.content}>
				{viewCreateStallAdmin && <CreateStallAdmin />}
				{viewCreateStall && <CreateStall />}
			</div>
		</div>
	);
}

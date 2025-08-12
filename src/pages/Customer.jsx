import CreateCustomer from '../components/createCustomer/CreateCustomer';
import { useState } from 'react';
import Header from '../components/header/Header';
import RechargeCard from '../components/rechargeCard/RechargeCard';
import styles from './Customer.module.scss';
export default function Customer() {
	const [viewCreateCustomer, setViewCreateCustomer] = useState(false);
	const [viewRechargeCard, setViewRechargeCard] = useState(true);
	return (
		<div className={styles.main}>
			<Header title="Customer" />
			<div className={styles.btnContainer} style={{padding: "20px"}}>
				<button className={styles.btn}
					style={viewCreateCustomer ? null : {background:"gray"}}
					onClick={() => {
							setViewCreateCustomer(!viewCreateCustomer);
							setViewRechargeCard(!viewRechargeCard);
						}
					}>Create Customer</button>
				<button className={styles.btn}
					style={viewRechargeCard ? null : {background:"gray"}}
					onClick={() => {
						setViewRechargeCard(!viewRechargeCard);
						setViewCreateCustomer(!viewCreateCustomer);
					}}>Recharge Card</button>
			</div>
			<div className={styles.container}>
				{viewCreateCustomer && <CreateCustomer />}
				{viewRechargeCard && <RechargeCard />}
			</div>
		</div>
	);
}

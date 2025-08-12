import CustomerInfo from '../components/customer/CustomerInfo';
import Header from '../components/header/Header';

import Styles from './CustomerAllInfo.module.scss';
export default function CustomerAllInfo() {
	return (
		<div className={Styles.main}>
			<Header title="Customer Info" />
			<div className={Styles.container}>
				<CustomerInfo />
			</div>
		</div>
	);
}

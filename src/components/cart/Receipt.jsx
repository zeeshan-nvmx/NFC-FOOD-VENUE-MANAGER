import moment from 'moment';
import styles from './Receipt.module.scss';
import PropTypes from 'prop-types';
import { getAmountsWithCommas } from '../../utilities/utils';
export default function Receipt({
	stallName,
	orderItems = [],
	totalAmount,
	date,
	createdBy,
	customerName,
	customerPhone,
	orderId,
}) {

	const renderOrderItems = () => {
		return (
			<div>
        <div className={styles.itemsContainer}>
          <p className={styles.name}><b>Item</b></p>
          <p className={styles.quantity}><b>Qty</b></p>
          <p className={styles.price}><b>Price</b></p>
        </div>
				{orderItems && orderItems?.map((item) => {
					return (
						<div key={item?._id} className={styles.itemsContainer}>
							<p className={styles.name}>{item?.foodName}</p>
							<p className={styles.quantity}>{item?.quantity}</p>
							<p className={styles.price}>
								{getAmountsWithCommas(item?.foodPrice)}
							</p>
						</div>
					);
				})}
			</div>
		);
	};
	return (
		<div className={styles.main}>
			<br />
			<h2>{stallName}</h2>
			{customerName && <small>Customer Name: {customerName}</small>}
			{customerPhone && <small>Customer Phone: {customerPhone}</small>}
			<small>Date: {moment(date).format('DD MMMM, YYYY, h:mm a')}</small>
			<br />
			{orderItems && orderItems?.length > 0 && renderOrderItems()}
			<br />
			<div className={styles.total}>
				<h3>Total Amount: {totalAmount}</h3>
			</div>
			{orderId && <small>Order Id: {orderId}</small>}
			{createdBy && <small>Created By: {createdBy}</small>}
			<small>Thank you</small>
		</div>
	);
}

Receipt.propTypes = {
	stallName: PropTypes.string,
	orderItems: PropTypes.array,
	totalAmount: PropTypes.number,
	date: PropTypes.any,
	createdBy: PropTypes.string,
	customerName: PropTypes.string,
	customerPhone: PropTypes.string,
	orderId: PropTypes.string,
};

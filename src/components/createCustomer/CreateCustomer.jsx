import { useEffect, useState } from 'react';
import styles from './CreateCustomer.module.scss';
import useAxios from '../../hooks/useAxios';
import { instance } from '../../utilities/axiosInstance';
import { configuration } from '../../configurations/configurations';
import Loading from '../error/Loading';
export default function CreateCustomer() {
	const [data, setData] = useState();
  //eslint-disable-next-line
  const [response, error, loading, axiosFetch, message] = useAxios();
  const userDetails = JSON.parse(localStorage.getItem('user'));
	function handleChange(event) {
		const { name, value } = event.target;
		setData({ ...data, [name]: value });
	}
  const createCustomerHandler = (e) => {
    e.preventDefault();
    axiosFetch({
      axiosInstance: instance,
      method: 'Post',
      url: configuration.createCustomer,
      requestConfig: {...data, createdBy: userDetails?.user?.id}
    })
  }

	const renderCustomerInfo = () => {
		return (
			<>
				<h3>Name: {response?.data?.data?.name}</h3>
				<p>Phone: {response?.data?.data?.phone}</p>
				<p>Balance: {response?.data?.data?.moneyLeft}</p>
			</>
		)
	}

	useEffect(() => {
		if (response || error || loading) {
			setData({});
		}
	},[response, error, loading])

	return (
		<div className={styles.main}>
			<div className={styles.formTitle}>Create Customer</div>
			
			<form onSubmit={createCustomerHandler}>
				<div className={styles.formGrid}>
					<div className={styles.inputGroup}>
						<label htmlFor="name">Customer Name</label>
						<input
							id="name"
							type="text"
							name="name"
							placeholder="Enter customer name"
							onChange={handleChange}
							required
							value={data?.name || ""}
						/>
					</div>

					<div className={styles.inputGroup}>
						<label htmlFor="phone">Phone Number</label>
						<input
							id="phone"
							type="text"
							placeholder="Enter phone number"
							name="phone"
							onChange={handleChange}
							required
							value={data?.phone || ''}
						/>
					</div>

					<div className={styles.inputGroup}>
						<label htmlFor="cardUid">NFC Card</label>
						<input
							id="cardUid"
							className={styles.card}
							type="password"
							name="cardUid"
							required
							placeholder="Click here to scan NFC card"
							onChange={handleChange}
							value={data?.cardUid || ''}
						/>
						<small>Click the field above to scan your NFC card</small>
					</div>
				</div>

				{response?.data && !error && !loading && (
					<div className={styles.successInfo}>
						<h4>Customer Created Successfully!</h4>
						{renderCustomerInfo()}
					</div>
				)}

				<div className={styles.msg}>
					{error?.response?.data?.message && error.response.data.message}
				</div>

				{loading && <Loading/>}

				<div className={styles.buttonGroup}>
					<button type="submit" disabled={loading}>
						{loading ? 'Creating Customer...' : 'Create Customer'}
					</button>
				</div>
			</form>
		</div>
	);
}

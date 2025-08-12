import styles from './CustomerInfo.module.scss';
import { useState } from 'react';
import useAxios from '../../hooks/useAxios';
import { instance } from '../../utilities/axiosInstance';
import { configuration } from '../../configurations/configurations';
import moment from 'moment';
import Loading from '../error/Loading';

export default function CustomerInfo() {
	const [identifier, setIdentifier] = useState();
	//eslint-disable-next-line
	const [response, error, loading, axiosFetch, message] = useAxios();
	//eslint-disable-next-line
	const [responseRemoveCard, errorRemoveCard, loadingRemoveCard, axiosFetchRemoveCard, messageRemoveCard] = useAxios();
	//eslint-disable-next-line
	const [responseAddNewCard, errorAddNewCard, loadingAddNewCard, axiosFetchAddNewCard, messageAddNewCard] = useAxios();


	const [newCardUid, setNewCardUid] = useState();

	const getCustomerInfo = () => {
		if (!identifier) return
		axiosFetch({
			axiosInstance: instance,
			method: 'Get',
			url: `${configuration.getCustomerByIdentifier}/${identifier}`,
		});
	};

	const removeCardFromUser = (cardId) => {
		if (confirm('Do you want to remove card from this customer?')) {
			axiosFetchRemoveCard({
				axiosInstance: instance,
				method: 'Post',
				url: configuration.removeCardFromCustomer,
				requestConfig: { cardUid: cardId.toString() },
			});
		}
	}

	const addCardFromUser = () => {
		if (confirm('Do you want to add this card to this customer?')) {
			axiosFetchAddNewCard({
				axiosInstance: instance,
				method: 'Post',
				url: configuration.addCardToCustomer,
				requestConfig: { phone: response?.data?.data?.phone, newCardUid: newCardUid },
			});
		}
	}

  const renderCustomerInfo = () => {
    return (
      <div className={styles.form}>
				<h3>Name: {response?.data?.data?.name}</h3>
				<p>Phone: {response?.data?.data?.phone}</p>
				<p>Balance: {response?.data?.data?.moneyLeft}</p>
				<p>Card: {response?.data?.data?.cardUid ? "Connected" : "No Card Available"}</p>
				<h3>Recharge History</h3>
				{response?.data?.data?.rechargeHistory?.map((recharge,i) => (
					<div key={recharge._id} style={{display: 'flex', gap: "10px"}}>
            <p>{i+1}.</p>
            <div key={i}>
              <p>Date: {moment(recharge.date).format('DD MMMM, YYYY hh:mm a')}</p>
              <p>Amount: {recharge.amount}</p>
              <p>Recharger: {recharge.rechargerName}</p>
            </div>
					</div>
				))}
				{response?.data?.data?.cardUid && (
				<button style={{background:"red", border: "none"}}
					onClick={() => removeCardFromUser(response?.data?.data?.cardUid)}>
						Remove Card from this User
				</button>)}
				{!response?.data?.data?.cardUid && (
				<div>
					<br />
					<label>Scan a card to add to this customer</label>
					<input type="password" placeholder='Scan a card' onChange={(e) => setNewCardUid(e.target.value)} value={newCardUid} />
					<button onClick={() => addCardFromUser(newCardUid)}>Add</button>
				</div>)}

				{errorRemoveCard?.response?.data?.message && <p className={styles.msg}>{errorRemoveCard?.response?.data?.message}</p>}
				{errorAddNewCard?.response?.data?.message && <p className={styles.msg}>{errorAddNewCard?.response?.data?.message}</p>}
				{responseAddNewCard?.data && !errorAddNewCard?.response?.data?.message && <p className={styles.msg}>Card Added successfully</p>}
				{responseRemoveCard?.data && !errorRemoveCard?.response?.data?.message && <p className={styles.msg}>Card removed successfully</p>}
				<br />
			</div>
    )
  }

	return (
		<div className={styles.main}>
			<h3>Get Customer info</h3>
			<br />
			<div className={styles.form}>
				<input
					type="password"
					name="name"
					placeholder="Enter customers card uid or phone"
					required
					onChange={(e) => setIdentifier(e.target.value)}
				/>
				<button onClick={getCustomerInfo}>Get Customer info</button>
			</div>

			<br />
			{loading && <Loading/>}
      {response?.data && !loading && !error && renderCustomerInfo()}
			{error?.response?.data?.message && <p className={styles.msg}>{error?.response?.data?.message}</p>}

		</div>
	);
}

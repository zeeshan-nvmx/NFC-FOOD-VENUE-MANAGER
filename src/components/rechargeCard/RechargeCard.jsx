import styles from './RechargeCard.module.scss'
import { useEffect, useState } from 'react';
import useAxios from '../../hooks/useAxios';
import { instance } from '../../utilities/axiosInstance';
import { configuration } from '../../configurations/configurations';
import moment from 'moment';
import Loading from '../error/Loading';
export default function RechargeCard() {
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
		if (!data.amount || !data.cardUid) {
			return;
		}
    axiosFetch({
      axiosInstance: instance,
      method: 'Post',
      url: configuration.recharge,
      requestConfig: {...data, rechargerId: userDetails?.user?.id}
    })
  }
	const renderCustomerInfo = () => {
    return (
      <div className={styles.form}>
				<h3>Name: {response?.data?.data?.name}</h3>
				<p>Phone: {response?.data?.data?.phone}</p>
				<p>Balance: {response?.data?.data?.moneyLeft}</p>
				<h3>Recharge History</h3>
				{response?.data?.data?.rechargeHistory?.map((recharge,i) => (
					<div key={i} style={{display: 'flex', gap: "10px"}}>
            <p>{i+1}.</p>
            <div key={i}>
              <p> <b>Date:</b>  {moment(recharge.date).format('DD MMMM, YYYY hh:mm a')}</p>
              <p> <b>Amount:</b> {recharge.amount}</p>
              <p><b>Recharger:</b> {recharge.rechargerName}</p>
            </div>
					</div>
				))}
			</div>
    )
  }
	useEffect(() => {
		if (response || error || loading) {
			setData({});
		}
	},[response, error, loading])
  return (
    <div className={styles.main}>
			<h3>Recharge Card</h3>
			<br />
			<form onSubmit={createCustomerHandler}>
			<input
					type="number"
					placeholder="Enter amount"
					name="amount"
					onChange={handleChange}
					required
					value={data?.amount || ''}
				/>
				<small>Click below to scan your card</small>
				<input
					type="password"
					name="cardUid"
					required
					placeholder="Click here to scan your card"
					onChange={handleChange}
					value={data?.cardUid || ''}
				/>
				<button type="submit">Submit</button>
				<br />
				{loading && <Loading/>}

				{response?.data && !loading && !error && renderCustomerInfo()}
				{error?.response?.data?.message && <p className={styles.msg}>{error?.response?.data?.message}</p>}

				<br />
			</form>

		</div>
  )
}

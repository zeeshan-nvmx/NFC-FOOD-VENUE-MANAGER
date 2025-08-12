import { useState } from 'react';
import styles from './CreateMenu.module.scss';
import useAxios from '../../hooks/useAxios';
import { instance } from '../../utilities/axiosInstance';
import { configuration } from '../../configurations/configurations';
import Loading from '../error/Loading';
import PropTypes from 'prop-types';

export default function CreateMenu({stallId, setRefreshMenuTable}) {
	const [data, setData] = useState();
  //eslint-disable-next-line
  const [response, error, loading, axiosFetch, message] = useAxios();
	function handleChange(event) {
		const { name, value } = event.target;
		setData({ ...data, [name]: value });
	}
  const createMenuHandler = (e) => {
    e.preventDefault();
    axiosFetch({
      axiosInstance: instance,
      method: 'Post',
      url: `${configuration.stall}/${stallId}/menu`,
      requestConfig: data
    })
  }

	return (
		<div className={styles.main}>
			<h3>Create Menu</h3>
			<br />
			<form onSubmit={createMenuHandler}>
				<input
					type="text"
					name="foodName"
					placeholder="Enter food name"
					onChange={handleChange}
					required
				/>
				<input
					type="text"
					name="foodPrice"
					placeholder="Enter food price"
					onChange={handleChange}
					required
				/>
				<input
					type="number"
					name="currentStock"
					placeholder="Enter current stock"
					onChange={handleChange}
					required
				/>
				{/* <select name="isAvailable" onChange={handleChange} defaultValue={'DEFAULT'}>
					<option value="DEFAULT" disabled >Select Availability</option>
					<option value={true}>Yes</option>
					<option value={false}>No</option>
				</select> */}
				<button type="submit">Submit</button>
				{loading && <Loading/>}
				{response?.data && !loading && <p className={styles.msg}> {response?.data?.message}</p>}
				{/* updating this state to change food menu table which the parent of this component */}
				{response?.data && setRefreshMenuTable(response?.data?.data?.createdAt)}
				<br />
			</form>
		</div>
	);
}
CreateMenu.propTypes = {
  stallId: PropTypes.number,
  setRefreshMenuTable: PropTypes.func
};
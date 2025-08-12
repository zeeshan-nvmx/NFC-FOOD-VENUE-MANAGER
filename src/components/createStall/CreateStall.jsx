import { useState } from 'react';
import styles from './CreateStall.module.scss';
import useAxios from '../../hooks/useAxios';
import { instance } from '../../utilities/axiosInstance';
import { configuration } from '../../configurations/configurations';
import Loading from '../error/Loading';
export default function CreateStall() {
	const [data, setData] = useState();
  //eslint-disable-next-line
  const [response, error, loading, axiosFetch, message] = useAxios();
	function handleChange(event) {
		const { name, value } = event.target;
		setData({ ...data, [name]: value });
	}
  const createCustomerHandler = (e) => {
    e.preventDefault();
    axiosFetch({
      axiosInstance: instance,
      method: 'Post',
      url: configuration.stall,
      requestConfig: data
    })
  }

	return (
		<div className={styles.main}>
			<div className={styles.formTitle}>Create Stall</div>
			
			<form onSubmit={createCustomerHandler}>
				<div className={styles.formGrid}>
					<div className={styles.inputGroup}>
						<label htmlFor="motherStall">Stall Name</label>
						<input
							id="motherStall"
							type="text"
							name="motherStall"
							placeholder="Enter stall name"
							onChange={handleChange}
							required
						/>
					</div>
				</div>

				<div className={styles.msg}>
					{response?.data && !loading && response.data.message}
					{error?.response?.data?.message && error.response.data.message}
				</div>

				{loading && <Loading/>}

				<div className={styles.buttonGroup}>
					<button type="submit" disabled={loading}>
						{loading ? 'Creating...' : 'Create Stall'}
					</button>
				</div>
			</form>
		</div>
	);
}

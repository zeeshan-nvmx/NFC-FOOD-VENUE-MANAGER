import styles from './CreateRechargerAdmin.module.scss';
import { useLayoutEffect, useState } from 'react';
import useAxios from '../../hooks/useAxios';
import { userRoleRechargerAdmin } from '../../utilities/constants';
import { instance } from '../../utilities/axiosInstance';
import { configuration } from '../../configurations/configurations';
import Loading from '../error/Loading';

export default function CreateRechargerAdmin() {
	const [data, setData] = useState({});
	const [confirmPassword, setConfirmPassword] = useState();
	const [btnDisabled, setBtnDisabled] = useState(true);
	const userDetails = JSON.parse(localStorage.getItem('user'));

	// eslint-disable-next-line no-unused-vars
	const [response, error, loading, axiosFetch, message] = useAxios();

	useLayoutEffect(() => {
		if (data.password && confirmPassword) {
			if (data.password === confirmPassword) {
				setBtnDisabled(false);
			} else {
				setBtnDisabled(true);
			}
		}
		if (loading) {
			setBtnDisabled(true);
		}
	}, [data.password, confirmPassword, loading]);

	function handleChange(event) {
		const { name, value } = event.target;
		setData({ ...data, [name]: value });
	}

	const onClickSubmitHandler = (e) => {
		e.preventDefault();
		axiosFetch({
			axiosInstance: instance,
			method: 'Post',
			url: configuration.registerUser,
			requestConfig: { ...data, creatorsRole: userDetails?.user?.role },
		});
	};

	return (
		<div className={styles.main}>
			<div className={styles.formTitle}>Create Recharger Admin</div>
			
			<form onSubmit={onClickSubmitHandler}>
				<div className={styles.formGrid}>
					<div className={styles.inputGroup}>
						<label htmlFor="name">Full Name</label>
						<input
							id="name"
							type="text"
							name="name"
							placeholder="Enter full name"
							onChange={handleChange}
							required
						/>
					</div>

					<div className={styles.inputGroup}>
						<label htmlFor="phone">Phone Number</label>
						<input
							id="phone"
							type="text"
							placeholder="Enter phone number"
							name="phone"
							pattern="^01[3-9]\d{8}$"
							onChange={handleChange}
							required
						/>
					</div>

					<div className={styles.inputGroup}>
						<label htmlFor="role">Role</label>
						<select id="role" name="role" onChange={handleChange} defaultValue={'DEFAULT'} required>
							<option value='DEFAULT' disabled>
								Select Role
							</option>
							{userRoleRechargerAdmin?.map((role) => (
								<option key={role.role} value={role.role}>
									{role.title}
								</option>
							))}
						</select>
					</div>

					<div className={styles.inputGroup}>
						<label htmlFor="password">Password</label>
						<input
							id="password"
							type="password"
							name="password"
							placeholder="Enter password"
							onChange={handleChange}
							required
						/>
					</div>

					<div className={styles.inputGroup}>
						<label htmlFor="confirmPassword">Confirm Password</label>
						<input
							id="confirmPassword"
							type="password"
							name="confirmPassword"
							placeholder="Confirm password"
							onChange={(e) => setConfirmPassword(e.target.value)}
							required
						/>
					</div>
				</div>

				<div className={styles.msg}>
					{response?.data && !error && !loading && response.data.message}
					{error?.response?.data?.message && error.response.data.message}
				</div>

				{loading && <Loading/>}

				<div className={styles.buttonGroup}>
					<button type="submit" disabled={btnDisabled || loading}>
						{loading ? 'Creating...' : 'Create Recharger Admin'}
					</button>
				</div>
			</form>
		</div>
	);
}

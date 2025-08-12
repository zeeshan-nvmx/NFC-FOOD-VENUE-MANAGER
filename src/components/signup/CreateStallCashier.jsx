import styles from './CreateStallCashier.module.scss';
import { useLayoutEffect, useState, } from 'react';
import useAxios from '../../hooks/useAxios';
import { userRoleStallCashier } from '../../utilities/constants';
import { instance } from '../../utilities/axiosInstance';
import { configuration } from '../../configurations/configurations';
import Loading from '../error/Loading';

export default function CreateStallCashier() {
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
			requestConfig: { ...data,
				creatorsRole: userDetails?.user?.role,
				stallId: userDetails?.user?.stallId,
				motherStall: userDetails?.user?.motherStall
			},
		});
	};

	return (
		<div className={styles.main}>
			<h3>Create Stall Cashier</h3>
			<br />
			<form onSubmit={onClickSubmitHandler}>
				<input
					type="text"
					name="name"
					placeholder="Enter your name"
					onChange={handleChange}
				/>
				<input
					type="text"
					placeholder="Enter your phone number"
					name="phone"
					pattern="^01[3-9]\d{8}$"
					onChange={handleChange}
				/>
				<select name="role" onChange={handleChange} defaultValue={'DEFAULT'}>
					<option value='DEFAULT' disabled >
						Select Role
					</option>
					{userRoleStallCashier?.map((role) => (
						<option key={role.role} value={role.role}>
							{role.title}
						</option>
					))}
				</select>
				<input
					type="password"
					name="password"
					placeholder="Enter your password"
					onChange={handleChange}
				/>
				<input
					type="password"
					name="confirmPassword"
					placeholder="Confirm your password"
					onChange={(e) => setConfirmPassword(e.target.value)}
				/>
				<button
					disabled={btnDisabled}
					style={
						btnDisabled
							? { background: 'gray', border: 'none' }
							: null
					}
				>
					SignUp
				</button>

					{loading && <Loading/>}
					{response?.data && !error && !loading && <p className={styles.msg}>{response?.data?.message}</p>}
					{error?.response?.data?.message && <p className={styles.msg}>{error?.response?.data?.message}</p>}
				<br />
			</form>
		</div>
	);
}

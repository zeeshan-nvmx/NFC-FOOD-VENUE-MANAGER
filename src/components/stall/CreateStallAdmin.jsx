import styles from './CreateStallAdmin.module.scss';
import { useLayoutEffect, useState, useEffect } from 'react';
import useAxios from '../../hooks/useAxios';
import { userRoleStallAdmin } from '../../utilities/constants';
import { instance } from '../../utilities/axiosInstance';
import { configuration } from '../../configurations/configurations';
import Loading from '../error/Loading';

export default function CreateStallAdmin() {
	const [data, setData] = useState({});
	const [confirmPassword, setConfirmPassword] = useState();
	const [btnDisabled, setBtnDisabled] = useState(true);
	const userDetails = JSON.parse(localStorage.getItem('user'));

	// eslint-disable-next-line no-unused-vars
	const [response, error, loading, axiosFetch, message] = useAxios();

	// eslint-disable-next-line no-unused-vars
	const [ responseAllStall, errorAllStall, loadingAllStall, axiosFetchAllStall, messageAllStall] = useAxios();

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

	useEffect(() => {
		axiosFetchAllStall({
			axiosInstance: instance,
			method: 'Get',
			url: configuration.stall,
		});
	}, []);

	function handleChange(event) {
		const { name, value } = event.target;
		setData({ ...data, [name]: value });
	}

	function handleChangeSelectStall(event) {
    const stallName = responseAllStall?.data?.data[event.target.value].motherStall;
    const stallId = responseAllStall?.data?.data[event.target.value]._id;
		setData({ ...data, motherStall: stallName, stallId: stallId });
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
			<h3>Create Stall Admin</h3>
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
				<select name="motherStall" onChange={handleChangeSelectStall} defaultValue={'DEFAULT'}>
					<option value='DEFAULT' disabled >
						Select Stall
					</option>
					{response &&
						responseAllStall?.data?.data?.map((stall, i) => (
							<option key={stall._id} value={i}>
								{stall.motherStall}
							</option>
						))}
				</select>
				<select name="role" onChange={handleChange} defaultValue={'DEFAULT'}>
					<option value='DEFAULT' disabled >
						Select Role
					</option>
					{userRoleStallAdmin?.map((role) => (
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

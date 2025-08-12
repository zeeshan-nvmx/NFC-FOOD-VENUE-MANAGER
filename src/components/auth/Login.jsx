import Styles from './Login.module.scss';
import { useEffect, useLayoutEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import useAxios from '../../hooks/useAxios';
import { instance } from '../../utilities/axiosInstance';
import { configuration } from '../../configurations/configurations';
import Loading from '../error/Loading';


export default function Login() {
	const navigate = useNavigate();
	const [data, setData] = useState({});
	const [btnDisabled, setBtnDisabled] = useState(true);
	//eslint-disable-next-line
	const [response, error, loading, axiosFetch, message] = useAxios();
	const userDetails = JSON.parse(localStorage.getItem('user'));


	function handleChange(event) {
		const { name, value } = event.target;
		setData({ ...data, [name]: value });
	}

	function onLoginSubmitHandlerAsync(e) {
		e.preventDefault();
		axiosFetch({
			axiosInstance: instance,
			method: 'Post',
			url: configuration.loginUser,
			requestConfig: data,
		});
	}

	useLayoutEffect(() => {
		if (loading) {
			setBtnDisabled(true);
		}
		if (data.phone && data.password) {
			setBtnDisabled(false);
		}
	}, [data.phone, data.password, loading]);

	//storing token in local storage
	useEffect(() => {
		if (response?.data?.token) {
			localStorage.setItem('user', JSON.stringify(response?.data));
		}
	}, [loading, response]);

	//navigating a logged in user from login page to home page
	useEffect(() => {
		if (userDetails?.token || response?.data?.token) {
			navigate('/');
		}
	}, [loading, response]);

	return (
		<div className={Styles.main}>
			<div className={Styles.container}>
				<div className={Styles.logoSection}>
					<h1 className={Styles.logoText}>Menu Master</h1>
					<p className={Styles.subtitle}>Sign in to your account</p>
				</div>

				<form onSubmit={onLoginSubmitHandlerAsync}>
					<div className={Styles.inputGroup}>
						<label htmlFor="phone">Phone Number</label>
						<input
							id="phone"
							type="text"
							placeholder="Enter your phone number"
							name="phone"
							pattern="^01[3-9]\d{8}$"
							onChange={handleChange}
							required
						/>
					</div>

					<div className={Styles.inputGroup}>
						<label htmlFor="password">Password</label>
						<input
							id="password"
							type="password"
							placeholder="Enter your password"
							name="password"
							onChange={handleChange}
							required
						/>
					</div>

					<div className={Styles.msg}>
						{response?.data?.message && response.data.message}
						{error?.response?.data?.message && error.response.data.message}
					</div>

					{loading && <Loading />}

					<button
						type="submit"
						disabled={btnDisabled || loading}
					>
						{loading ? 'Signing in...' : 'Sign in'}
					</button>
				</form>

				<small>
					Forgot your password?{' '}
					<Link to="/password-reset" className={Styles.link}>
						Reset here
					</Link>
				</small>
			</div>
		</div>
	);
}

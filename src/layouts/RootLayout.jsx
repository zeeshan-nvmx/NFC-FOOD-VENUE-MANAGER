import { Outlet } from 'react-router-dom';
import Navigation from '../components/nav/Navigation';
import Styles from './RootLayout.module.scss';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export default function RootLayout() {
	const navigate = useNavigate();
	const userDetails = JSON.parse(localStorage.getItem('user'));

	useEffect(() => {
		if (!userDetails?.token) {
			navigate('/login');
		}
	}, [userDetails?.token, navigate]);

	return (
		<div className={Styles.main}>
			<Navigation />
			<div className={Styles.content}>
				{userDetails?.token && <Outlet />}
			</div>
		</div>
	);
}

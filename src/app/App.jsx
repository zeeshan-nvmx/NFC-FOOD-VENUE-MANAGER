import Router from '../routes/Router';
import Styles from './App.module.scss';
import { useState } from 'react';
import { CartContext } from '../context/context';
import { Toaster } from 'react-hot-toast';
export default function App() {
	const [cartInfo, setCartInfo] = useState([]);

	return (
		<CartContext.Provider value={{ cartInfo, setCartInfo }}>
			<div className={Styles.main}>
				<Router />
				<Toaster/>
			</div>
		</CartContext.Provider>
	);
}

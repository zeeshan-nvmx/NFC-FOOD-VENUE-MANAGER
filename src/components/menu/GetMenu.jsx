import styles from './GetMenu.module.scss';
import { useEffect, useState, useContext } from 'react';
import useAxios from '../../hooks/useAxios';
import { instance } from '../../utilities/axiosInstance';
import { configuration } from '../../configurations/configurations';
import { Table } from 'antd';
import Cart from '../cart/Cart';
import { CartContext } from '../../context/context';
import Loading from '../error/Loading';
import { getAmountsWithCommas } from '../../utilities/utils';

export default function GetMenu() {
	//eslint-disable-next-line
	const [response, error, loading, axiosFetch, message] = useAxios();

	const [dataSource, setDataSource] = useState([]);
	const userDetails = JSON.parse(localStorage.getItem('user'));
  const {setCartInfo} = useContext(CartContext);
	const [refreshMenuTable, setRefreshMenuTable] = useState();

	// rowSelection objects indicates the need for row selection
	const rowSelection = {
		onSelect: (record, selected, selectedRows) => {
      setCartInfo({record, selected, selectedRows});
		},
    hideSelectAll: true,
	};

	const columns = [
		{
			title: 'Food Name',
			dataIndex: 'foodName',
			key: 'foodName',
		},
		{
			title: 'Food Price',
			dataIndex: 'foodPrice',
			key: 'foodPrice',
			render: (item) => <span>{getAmountsWithCommas(item)}</span>
		},
		{
			title: 'Current Stock',
			dataIndex: 'currentStock',
			key: 'currentStock',
		}
	];

	const getMyStallMenu = () => {
		axiosFetch({
			axiosInstance: instance,
			method: 'Get',
			url: `${configuration.stall}/${userDetails?.user?.stallId}`,
		});
	};

	useEffect(() => {
		getMyStallMenu();
	}, [refreshMenuTable]);

	useEffect(() => {
		if (response?.data?.data && !error && !loading) {
			setDataSource(response?.data?.data?.menu);
		}
	}, [response]);

	return (
		<div className={styles.main}>
			<div className={styles.container}>
				<div className={styles.menuContainer}>
					<p><b>Stall Name:</b> {response?.data?.data?.motherStall}</p>
					<br />
					{loading && <Loading/>}
					{error?.response?.data?.message && <p>{error?.response?.data?.message}</p>}
					{!loading && !error &&
						<Table
							dataSource={dataSource}
							columns={columns}
							pagination={false}
							rowKey={(record) => record._id}
							rowSelection={{ type: 'checkbox', ...rowSelection }}
							rowClassName={record => record.currentStock <= 0 && "disabled-row"}
						/>
					}
					<br />
					<br />
					<br />
					<br />
					<br />
				</div>
				<Cart setRefreshMenuTable={setRefreshMenuTable}/>
			</div>

		</div>
	);
}

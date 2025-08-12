import styles from './AllOrders.module.scss';
import { useEffect, useState } from 'react';
import useAxios from '../../hooks/useAxios';
import { instance } from '../../utilities/axiosInstance';
import { configuration } from '../../configurations/configurations';
import { Table } from 'antd';
import moment from 'moment';
import Loading from '../error/Loading';
import { getAmountsWithCommas } from '../../utilities/utils';
//import { MdDelete } from "react-icons/md";
export default function AllOrders() {
	//eslint-disable-next-line no-unused-vars
	const [response, error, loading, axiosFetch, message] = useAxios();
	const userDetails = JSON.parse(localStorage.getItem('user'));
	const [dataSource, setDataSource] = useState([]);
	//eslint-disable-next-line no-unused-vars
	const [ responseDelete, errorDelete, loadingDelete, axiosFetchDelete, messageDelete, ] = useAxios();

	// const deleteOrderItem = (_id) => {

	// 	if (confirm('Do you want to delete this order?')) {
	// 		axiosFetchDelete({
	// 			axiosInstance: instance,
	// 			method: 'Delete',
	// 			url: `${configuration.orders}/${_id}`,
	// 		});
	// 	}
	// };

	const columns = [
		{
			title: 'Name',
			dataIndex: 'customer',
			key: 'customer',
			render: (item) => <span>{item?.name}</span>
		}
		,
		{
			title: 'Phone',
			dataIndex: 'customer',
			key: 'customer',
			render: (item) => <span>{item?.phone}</span>
		},
		{
			title: 'Total Amount',
			dataIndex: 'totalAmount',
			key: 'totalAmount',
			render: (item) => <span>{getAmountsWithCommas(item)}</span>
		},
		{
			title: 'Date',
			dataIndex: 'orderDate',
			key: 'orderDate',
				render: (orderDate) => moment(orderDate).format('DD-MM-YYYY hh:mm a'),
		},
		{
			title: 'Order Items',
			dataIndex: 'orderItems',
			key: 'orderItems',
			render: (item) => <>
				{item?.map((item, i) => <p key={i}>
					{`${i+1}. Food: ${item?.foodName}, Price: ${getAmountsWithCommas(item?.foodPrice)}, Quantity: ${item?.quantity}`}
				</p>)}
			</>
		}
		// {
		// 	title: 'Action',
		// 	key: 'x',
		// 	dataIndex: '_id',
		// 	render: (_id) => <MdDelete className={styles.delete} onClick={() => deleteOrderItem(_id)}/>,
		// },
	];
	const getAllCustomers = () => {
		axiosFetch({
			axiosInstance: instance,
			method: 'Get',
			url: `${configuration.stall}/${userDetails?.user?.stallId}/orders`,
		});
	};

	useEffect(() => {
		getAllCustomers();
	}, [loadingDelete]);

	useEffect(() => {
		if (response?.data?.data?.orders && !error && !loading) {
			setDataSource(response?.data?.data?.orders);
		}
	}, [response]);

	return (
		<div className={styles.main}>
			{loading  && <Loading/>}
			{loadingDelete && <Loading/>}
			{!loading && !loadingDelete && !error && !errorDelete &&
				<Table
					dataSource={dataSource}
					columns={columns}
					rowKey={(record) => record._id}
				/>
			}
		</div>
	);
}

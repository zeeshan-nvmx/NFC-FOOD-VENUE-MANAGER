import styles from './GetOrdersByStallId.module.scss';
import { useEffect, useState } from 'react';
import useAxios from '../../hooks/useAxios';
import { instance } from '../../utilities/axiosInstance';
import { configuration } from '../../configurations/configurations';
import { Table } from 'antd';
import moment from 'moment';
import Loading from '../error/Loading';
import { MdDelete } from "react-icons/md";
import { allUserRoles } from '../../utilities/constants';
import PropTypes from 'prop-types';
import { getAmountsWithCommas } from '../../utilities/utils';

export default function GetOrdersByStallId({stallId}) {
	//eslint-disable-next-line no-unused-vars
	const [response, error, loading, axiosFetch, message] = useAxios();
	const [dataSource, setDataSource] = useState([]);
	//eslint-disable-next-line no-unused-vars
	const [ responseDelete, errorDelete, loadingDelete, axiosFetchDelete, messageDelete, ] = useAxios();
  const userDetails = JSON.parse(localStorage.getItem('user'));

	const deleteOrderItem = (_id) => {
		if (confirm('Do you want to delete this order?')) {
			axiosFetchDelete({
				axiosInstance: instance,
				method: 'Delete',
				url: `${configuration.orders}/${_id}`,
			});
		}
	};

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
		},
		{
			title: '',
			key: 'x',
			dataIndex: '_id',
      render: (_id) => {
				return (
					userDetails.user.role != allUserRoles.masterAdmin &&
          <MdDelete className={styles.delete} onClick={() => deleteOrderItem(_id)}/>)
			},
		},
	];
	const getAllCustomers = () => {
		axiosFetch({
			axiosInstance: instance,
			method: 'Get',
			url: `${configuration.stall}/${stallId}/orders`,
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

GetOrdersByStallId.propTypes = {
  stallId: PropTypes.string,
};
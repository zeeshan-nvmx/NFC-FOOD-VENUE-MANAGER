import styles from './GetAllCustomer.module.scss';
import { useEffect, useState } from 'react';
import useAxios from '../../hooks/useAxios';
import { instance } from '../../utilities/axiosInstance';
import { configuration } from '../../configurations/configurations';
import { Table } from 'antd';
import Loading from '../error/Loading';
import { getAmountsWithCommas } from '../../utilities/utils';
import {allUserRoles } from '../../utilities/constants';
import { MdDelete } from "react-icons/md";

export default function GetAllCustomer() {
	//eslint-disable-next-line
	const [response, error, loading, axiosFetch, message] = useAxios();
	//eslint-disable-next-line
	const [responseDelete, errorDelete, loadingDelete, axiosFetchDelete, messageDelete] = useAxios();
	const userDetails = JSON.parse(localStorage.getItem('user'));
	const [dataSource, setDataSource] = useState([]);
	const columns = [
		{
			title: 'Name',
			dataIndex: 'name',
			key: 'name',
		},
		{
			title: 'Phone',
			dataIndex: 'phone',
			key: 'phone',
		},
		{
			title: 'Balance',
			dataIndex: 'moneyLeft',
			key: 'moneyLeft',
			render: (item) => <span>{getAmountsWithCommas(item)}</span>
		},
		{
			title: '',
			key: 'x',
			dataIndex: '_id',
			render: (_id) => {
			return (userDetails.user.role === allUserRoles?.superAdmin &&
				<MdDelete onClick={() => deleteCustomer(_id)} className={styles.delete}/>)
			},
		}
	];

	const deleteCustomer = (_id) => {
		if (confirm('Do you want to delete this customer?')) {
			axiosFetchDelete({
				axiosInstance: instance,
				method: 'Delete',
				url: `${configuration.getAllCustomers}delete/${_id}`,
			});
		}
	}

	const getAllCustomer = () => {
		axiosFetch({
			axiosInstance: instance,
			method: 'Get',
			url: configuration.getAllCustomers,
		});
	};

	useEffect(() => {
		getAllCustomer();
	}, [loadingDelete]);

	useEffect(() => {
		if (response?.data?.data && !error && !loading) {
			setDataSource(response?.data?.data);
		}
	}, [response]);

	return (
		<div className={styles.main}>
			<h3>All Customer</h3>
			{loading && <Loading/>}
			{loadingDelete && <Loading/>}
			{!loading && !loadingDelete && !error && !errorDelete &&
			<Table
				dataSource={dataSource}
				columns={columns}
				rowKey={(record) => record._id}
			/> }
			{errorDelete && <p className={styles.msg}>{errorDelete?.response?.data?.message}</p>}
		</div>
	);
}

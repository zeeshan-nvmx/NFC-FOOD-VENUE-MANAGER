import styles from './AllStalls.module.scss';
import { useEffect, useState } from 'react';
import useAxios from '../../hooks/useAxios';
import { instance } from '../../utilities/axiosInstance';
import { configuration } from '../../configurations/configurations';
import { Table } from 'antd';
import { useNavigate } from 'react-router-dom';
import Loading from '../error/Loading';
import { allUserRoles } from '../../utilities/constants';
import { MdDelete } from "react-icons/md";
import { getAmountsWithCommas } from '../../utilities/utils';

export default function AllStalls() {
	//eslint-disable-next-line
	const [response, error, loading, axiosFetch, message] = useAxios();
	//eslint-disable-next-line
	const [responseDelete, errorDelete, loadingDelete, axiosFetchDelete, messageDelete] = useAxios();
	const [dataSource, setDataSource] = useState([]);
	const navigate = useNavigate();
	const userDetails = JSON.parse(localStorage.getItem('user'));

	const getAllStall = () => {
		axiosFetch({
			axiosInstance: instance,
			method: 'Get',
			url: configuration.stall,
		});
	};

	useEffect(() => {
		getAllStall();
	}, [loadingDelete]);

	useEffect(() => {
		if (response?.data?.data && !error && !loading) {
			setDataSource(response?.data?.data);
		}
	}, [response]);

	const deleteStallHandler = (_id) => {
		if (confirm('Do you want to delete this stall?')) {
			axiosFetchDelete({
				axiosInstance: instance,
				method: 'Delete',
				url: `${configuration.stall}/${_id}`,
			});
		}
	}

	const columns = [
		{
			title: 'Stall Name',
			dataIndex: 'motherStall',
			key: 'name',
		},
		{
			title: 'Todays Orders',
			dataIndex: 'todayOrderCount',
			key: 'todayOrderCount',
		},
		{
			title: 'Todays Total Amount',
			dataIndex: 'todayTotalOrderValue',
			key: 'todayTotalOrderValue',
			render: (item) => <span>{getAmountsWithCommas(item)}</span>,
		},
		{
			title: 'All Orders',
			dataIndex: 'lifetimeOrderCount',
			key: 'lifetimeOrderCount',
		},
		{
			title: 'Total Amount',
			dataIndex: 'lifetimeTotalOrderValue',
			key: 'lifetimeTotalOrderValue',
			render: (item) => <span>{getAmountsWithCommas(item)}</span>,
		},
		{
			title: 'Stall Admin',
			dataIndex: 'stallAdminDetails',
			key: 'stallAdminDetails',
			render: (stallAdmin) => (
				<span>{stallAdmin?.name}</span>
			),
		},
		{
			title: 'Phone',
			dataIndex: 'stallAdminDetails',
			key: 'stallAdminDetails',
			render: (stallAdmin) => (
				<span>{stallAdmin?.phone}</span>
			),
		},
		{
			title: '',
			key: 'x',
			dataIndex: '_id',
			render: (_id) => {
				return ( <p className={styles.view} onClick={() => navigate(`/allStall/${_id}`)}>View</p>)
			},
		},
		{
			title: '',
			key: 'x',
			dataIndex: '_id',
			render: (_id) => {
				return (
					userDetails.user.role === allUserRoles.masterAdmin &&
						<MdDelete onClick={() => deleteStallHandler(_id)} className={styles.delete}/>)
			},
		}
	];

	return (
		<div className={styles.main}>
			<h3>All Stalls</h3>
			<br />
			{loading && <Loading/>}
			{loadingDelete && <Loading/>}
			{!loading && !error && !loadingDelete &&
			<Table dataSource={dataSource} columns={columns}
				rowKey={record => record._id}
			/>}
		</div>
	);
}

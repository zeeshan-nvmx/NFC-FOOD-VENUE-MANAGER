import styles from './SingleStall.module.scss';
import { useEffect, useState } from 'react';
import useAxios from '../../hooks/useAxios';
import { instance } from '../../utilities/axiosInstance';
import { configuration } from '../../configurations/configurations';
import { Table } from 'antd';
import { useParams } from 'react-router-dom';
import moment from 'moment';
import CreateMenu from './CreateMenu';
import Loading from '../error/Loading';
import { MdDelete } from "react-icons/md";
import GetOrdersByStallId from '../order/GetOrdersByStallId';
import { allUserRoles } from '../../utilities/constants';
import { getAmountsWithCommas } from '../../utilities/utils';

export default function SingleStall() {
	const { stallId } = useParams();
	//eslint-disable-next-line
	const [response, error, loading, axiosFetch, message] = useAxios();
	//eslint-disable-next-line
	const [ responseDelete, errorDelete, loadingDelete, axiosFetchDelete, messageDelete, ] = useAxios();
	const [dataSource, setDataSource] = useState([]);
	const userDetails = JSON.parse(localStorage.getItem('user'));

	const deleteStall = (_id) => {

		if (confirm('Do you want to delete this stall?')) {
			axiosFetchDelete({
				axiosInstance: instance,
				method: 'Delete',
				url: `${configuration.stall}/${stallId}/menu/${_id}`,
			});
		}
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

		},
		{
			title: '',
			key: 'action',
			dataIndex: '_id',
			render: (_id) => {
				return (
					userDetails.user.role != allUserRoles.masterAdmin &&
          <MdDelete className={styles.delete} onClick={() => deleteStall(_id)}/>)
			},
		},
	];

	const getAllStall = () => {
		axiosFetch({
			axiosInstance: instance,
			method: 'Get',
			url: `${configuration.stall}/${stallId}`,
		});
	};

	useEffect(() => {
		getAllStall();
	}, []);

	useEffect(() => {
		if (responseDelete?.data && !errorDelete && !loadingDelete) {
			getAllStall();
		}
	}, [responseDelete, errorDelete, loadingDelete]);

	useEffect(() => {
		if (response?.data?.data && !error && !loading) {
			setDataSource(response?.data?.data?.menu);
		}
	}, [response]);

	return (
		<div className={styles.main}>
			<div className={styles.container}>
				<h2>{response?.data?.data?.motherStall}</h2>
				<p>
					Date:{' '}
					{moment(response?.data?.data?.createdAt).format(
						' DD MMMM, YYYY, h:mm a'
					)}
				</p>
			</div>
			{userDetails?.user?.role != allUserRoles.masterAdmin && (
				<CreateMenu stallId={stallId}/>
			)}
			<div className={styles.container}>
				<h3>Menu</h3>
				{responseDelete?.data && <p>{responseDelete.data.message}</p>}
				{loading && <Loading/>}
				{loadingDelete && <Loading/>}
				{!loading && !loadingDelete && !error && !errorDelete &&
					<Table
						dataSource={dataSource}
						columns={columns}
						rowKey={(record) => record._id}
					/>
				}
			</div>
			{userDetails?.user?.role === allUserRoles.masterAdmin && (
				<div >
					<h2 style={{padding: '20px'}}>All Orders</h2>
					<GetOrdersByStallId stallId={stallId}/>
				</div>
			)}
		</div>
	);
}

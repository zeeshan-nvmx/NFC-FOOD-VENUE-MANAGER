import styles from "./SingleStallByStallId.module.scss"
import { useEffect, useState } from 'react';
import useAxios from '../../hooks/useAxios';
import { instance } from '../../utilities/axiosInstance';
import { configuration } from '../../configurations/configurations';
import { Table } from 'antd';
import moment from 'moment';
import CreateMenu from './CreateMenu';
import Loading from "../error/Loading";
import { MdDelete } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import { getAmountsWithCommas } from '../../utilities/utils';

export default function SingleStallByStallId() {
	//eslint-disable-next-line
	const [response, error, loading, axiosFetch, message] = useAxios();
	//eslint-disable-next-line
	const [ responseDelete, errorDelete, loadingDelete, axiosFetchDelete, messageDelete, ] = useAxios();
	const [dataSource, setDataSource] = useState([]);
	const [refreshMenuTable, setRefreshMenuTable] = useState();
  const userDetails = JSON.parse(localStorage.getItem('user'))
	const navigate = useNavigate();

  const deleteStall = (_id) => {

		if (confirm('Do you want to delete this stall item?')) {
			axiosFetchDelete({
				axiosInstance: instance,
				method: 'Delete',
				url: `${configuration.stall}/${userDetails?.user?.stallId}/menu/${_id}`,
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
			title:'',
			dataIndex: '_id',
			key: '_id',
			render: (_id) => <p onClick={() => navigate(`/myStall/${_id}`)} className={styles.view}>Edit Item</p>,
		},
    {
			title: '',
			key: 'action',
			dataIndex: '_id',
			render: (_id) => <MdDelete className={styles.delete} onClick={() => deleteStall(_id)}/>,
		},
	];

	const getAllStall = () => {
		axiosFetch({
			axiosInstance: instance,
			method: 'Get',
			url: `${configuration.stall}/${userDetails?.user?.stallId}`,
		});
	};

	useEffect(() => {
		getAllStall();
	}, [loadingDelete, refreshMenuTable]);

	useEffect(() => {
		if (response?.data?.data && !error && !loading) {
			setDataSource(response?.data?.data?.menu);
		}
	}, [response]);

	return (
		<div className={styles.main}>
			<div className={styles.container}>
				{response?.data?.data?.createdAt &&
					<>
						<h2>{response?.data?.data?.motherStall}</h2>
						<p>
							Date:{' '}
							{moment(response?.data?.data?.createdAt).format(
								' DD MMMM, YYYY, h:mm a'
							)}
						</p>
						<br />
						<div className={styles.infoContainer}>
							<div className={styles.info}>
									<p>Todays Orders</p>
									<h2>{response?.data?.data?.todayOrderCount}</h2>
							</div>
							<div className={styles.info}>
									<p>Todays Order Amount</p>
									<h2>{getAmountsWithCommas(response?.data?.data?.todayTotalOrderValue)}</h2>
							</div>
							<div className={styles.info}>
									<p>Lifetime Orders</p>
									<h2>{response?.data?.data?.lifetimeOrderCount}</h2>
							</div>
							<div className={styles.info}>
									<p>Lifetime Order Amount</p>
									<h2>{getAmountsWithCommas(response?.data?.data?.lifetimeTotalOrderValue)}</h2>
							</div>
						</div>
					</>
				}
			</div>
			<CreateMenu stallId={userDetails?.user?.stallId} setRefreshMenuTable={setRefreshMenuTable}/>

			<div className={styles.container}>
				<h3>Menu</h3>
				{responseDelete?.data && <small className={styles.msg}>{responseDelete.data.message}</small>}
				{errorDelete?.response?.data?.message && <p className={styles.msg}>{errorDelete?.response?.data?.message}</p>}
				{loading && <Loading/>}
				{loadingDelete && <Loading/>}
				{error?.response?.data?.message && <p className={styles.msg}>{error?.response?.data?.message}</p>}
				{!loading && !error && !loadingDelete &&
					<Table
						dataSource={dataSource}
						columns={columns}
						rowKey={(record) => record._id}
					/>
				}
			</div>
		</div>
	);
}

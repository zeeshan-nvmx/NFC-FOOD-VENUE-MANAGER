import { useEffect, useState } from "react";
import styles from "./UpdateMenu.module.scss"
import { useParams } from 'react-router-dom';
import { instance } from "../../utilities/axiosInstance";
import { configuration } from "../../configurations/configurations";
import useAxios from "../../hooks/useAxios";
import Loading from "../error/Loading";
export default function UpdateMenu() {
  const { menuId } = useParams();
  //eslint-disable-next-line
	const [response, error, loading, axiosFetch, message] = useAxios();
  //eslint-disable-next-line
	const [responseUpdateMenu, errorUpdateMenu, loadingUpdateMenu, axiosFetchUpdateMenu, messageUpdateMenu] = useAxios();
  const [data, setData] = useState();
  const userDetails = JSON.parse(localStorage.getItem('user'))
  const getStallMenu = () => {
		axiosFetch({
			axiosInstance: instance,
			method: 'Get',
			url: `${configuration.stall}/${userDetails?.user?.stallId}/menu`,
		});
	};

	useEffect(() => {
		getStallMenu();
	}, []);

  useEffect(() => {
    const items = response?.data?.data?.filter((item) => item._id == menuId)[0]

    setData(items)
  },[response?.data?.data])

  function handleChange(event) {
		const { name, value } = event.target;
		setData({ ...data, [name]: value });
	}

  const updateMenuHandler = (e) => {
    e.preventDefault();
    axiosFetchUpdateMenu({
      axiosInstance: instance,
      method: 'Put',
      url: `${configuration.stall}/${userDetails?.user?.stallId}/menu/${menuId}`,
      requestConfig: data
    })
  }

  return (
    <div className={styles.main}>
      <h3>Update Menu</h3>
			<br />
			<form onSubmit={updateMenuHandler}>
				<input
					type="text"
					name="foodName"
					placeholder="Enter food name"
          value={data?.foodName}
					onChange={handleChange}
				/>
				<input
					type="text"
					name="foodPrice"
					placeholder="Enter food price"
          value={data?.foodPrice}
					onChange={handleChange}
				/>
				<input
					type="number"
					name="currentStock"
					placeholder="Enter current stock"
          value={data?.currentStock}
					onChange={handleChange}
				/>
				<button type="submit">Submit</button>
				{loading && <Loading/>}
				{responseUpdateMenu?.data && !loading && <p className={styles.msg}> {responseUpdateMenu?.data?.message}</p>}
				<br />
			</form>
    </div>
  )
}

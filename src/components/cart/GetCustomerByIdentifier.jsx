
import styles from './GetCustomerByIdentifier.module.scss';
import { useEffect, useState } from 'react';
import useAxios from '../../hooks/useAxios';
import { instance } from '../../utilities/axiosInstance';
import { configuration } from '../../configurations/configurations';
import Loading from '../error/Loading';
import PropTypes from 'prop-types';
export default function GetCustomerByIdentifier({setCustomerId, setCustomerDetails}) {
  const [identifier, setIdentifier] = useState();
  //eslint-disable-next-line
  const [response, error, loading, axiosFetch, message] = useAxios();

  const getCustomerInfo = (e) => {
    if (e.key === 'Enter') {
      axiosFetch({
        axiosInstance: instance,
        method: 'Get',
        url: `${configuration.getCustomerByIdentifier}/${identifier}`
      })
    }
  }
  
  const renderCustomerInfo = () => {
    return(
      <div>
        {response?.data?.data?.moneyLeft && <h3>Balance: {response?.data?.data?.moneyLeft} </h3>}
        {response?.data?.data?.data?.moneyLeft < 0 && <p style={{color:"red"}}>Insufficient Balance</p>}
      </div>
    )
  }
  useEffect(() => {
    setCustomerDetails({name: response?.data?.data?.name, phone: response?.data?.data?.phone})
    setCustomerId(response?.data?.data?._id)
  },[response])

	return (
		<div className={styles.main}>
			<h3>Get Customer info</h3>
			<br />
      <div className={styles.form}>
				<input
					type="password"
					name="name"
					placeholder="Scan customers card here"
					onChange={(e) => setIdentifier(e.target.value)}
          onKeyDown={(e) => getCustomerInfo(e)}
				/>
        {loading && <Loading/>}
        {response?.data && !loading && renderCustomerInfo()}
        </div>

		</div>
	);
}

GetCustomerByIdentifier.propTypes = {
  setCustomerId: PropTypes.func,
  setCustomerDetails: PropTypes.func
};
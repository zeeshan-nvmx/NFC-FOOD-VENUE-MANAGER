import { useState, useContext, useEffect, useRef } from 'react';
import styles from './Cart.module.scss';
import { CartContext } from '../../context/context';
//import { getPercentageToDecimal } from '../../utilities/utils';
import GetCustomerByIdentifier from './GetCustomerByIdentifier';
import useAxios from '../../hooks/useAxios';
import { instance } from '../../utilities/axiosInstance';
import { configuration } from '../../configurations/configurations';
import Loading from '../error/Loading';
import Receipt from './Receipt';
import PropTypes from 'prop-types';
import { useReactToPrint } from 'react-to-print';
import { getAmountsWithCommas } from '../../utilities/utils';


export default function Cart({setRefreshMenuTable}) {
	const { cartInfo } = useContext(CartContext);
  const [cartItems, setCartItems] = useState([]);
  const userDetails = JSON.parse(localStorage.getItem('user'));
  const [customerId, setCustomerId] = useState("");
  const [customerDetails , setCustomerDetails] = useState()
  const [btnDisabled, setBtnDisabled] = useState(true);
  //eslint-disable-next-line
  const [response, error, loading, axiosFetch, message] = useAxios();

  const contentToPrint = useRef(null);
  const handlePrint = useReactToPrint({
    documentTitle: "Receipt",
    removeAfterPrint: true,
  });

  const cartItemHandler = ()=>{
    const existingItemIndex = cartItems.findIndex(cartItem => cartItem._id === cartInfo?.record?._id);
    if (existingItemIndex !== -1) {
      removeItemFromCart(cartInfo?.record?._id);
    } else {
      if (cartItems?.length === 0 && cartInfo.length === 0) {
        return
      } else {
        addItemToCart(cartInfo?.record);
      }
    }
  }
  const removeItemFromCart = (id)=>{
    const newArray = cartItems.filter(item => item._id !== id);
    setCartItems(newArray);
  }

  const addItemToCart = (item) => {
    setCartItems(prevItems => [...prevItems, { ...item, quantity: 1 }]);
  };

  useEffect(() => {
    cartItemHandler()
  }, [cartInfo]);

  const handleQuantityChange = (index, change) => {
    if (cartItems[index].quantity + change < 1) {
      return
    }
    setCartItems(prevItems => {
      const newItems = [...prevItems];
      newItems[index].quantity += change;
      return newItems;
    });
  };

  const changeBtnDisableStatus = () => {
    if(!customerId && !customerDetails) return
    if (cartItems.length > 0) {
      setBtnDisabled(false);
    }
  }
  useEffect(() => {
    changeBtnDisableStatus()
  }, [cartItems, customerId]);

  const totalPrice = cartItems?.reduce((total, item) => total + (item.quantity * item.foodPrice), 0).toFixed(2);

  const onCheckOutHandler = () => {
    if (cartItems?.length <= 0 || !customerId) {
      alert('Please add items to cart and scan customers card')
      return
    }
    if(confirm('Do you want to checkout?')) {
      const modifiedData = cartItems?.map(item => {
        //eslint-disable-next-line
        const {currentStock, isAvailable, _id, ...rest} = item
        return rest
      })

      const data = {
        customer: customerId,
        stallId: userDetails?.user?.stallId,
        orderItems: modifiedData,
        totalAmount: totalPrice,
        orderServedBy: userDetails?.user?.id,
        vat: 0
      }

      axiosFetch({
        axiosInstance: instance,
        method: 'Post',
        url: configuration.orders,
        requestConfig: data
      })
    }
  }

  return (
    <div className={styles.main}>
    <GetCustomerByIdentifier setCustomerId={setCustomerId} setCustomerDetails={setCustomerDetails}/>
      <div className={styles.box}>
        <h2>Cart</h2>
        {cartItems?.map((item, index) => (
          <div key={index} className={styles.cartItem}>
            <p className={styles.name}>{item.foodName}</p>
            <div className={styles.quantity}>
              <button className={styles.cartBtn} onClick={() => handleQuantityChange(index, -1)}>-</button>
              <span>{item.quantity}</span>
              <button className={styles.cartBtn} onClick={() => handleQuantityChange(index, 1)}>+</button>
            </div>
            <p className={styles.price}> {parseFloat(item.foodPrice * item.quantity).toFixed(2)}</p>
          </div>
        ))}
        <br />
        <hr />
        <br />
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <h3>Total Amount: </h3>
          <h3>{getAmountsWithCommas(totalPrice)}</h3>
        </div>
        <p>You have {cartItems?.length} items in your cart</p>

        <div className={styles.btnContainer}>
          <button
            disabled={btnDisabled}
            style={btnDisabled ? { background: 'gray' } : null}
            className={styles.checkout}
            onClick={onCheckOutHandler}
          >
              Checkout
          </button>
          <button className={styles.reset}
            onClick={()=> window.location.reload()}>
            Reset
          </button>
        </div>

        <br />
        <br />
        {loading && <Loading/>}
        {error?.response?.data?.message && !loading && <p className={styles.msg}>{error?.response?.data?.message}</p>}
        {response?.data?.message && !error && !loading && <p className={styles.msg}>{response?.data?.message}</p>}
        {response?.data?.order && setRefreshMenuTable(response?.data?.order)}
        <br />
        {
          !btnDisabled &&
          <>
            <button
              disabled={btnDisabled}
              className={styles.print}
              onClick={() => {handlePrint(null, () => contentToPrint.current)}}>
              Print Now
            </button>
            <div ref={contentToPrint}>
              <Receipt
                stallName={userDetails?.user?.motherStall}
                createdBy={userDetails?.user?.name}
                totalAmount={Number(totalPrice)}
                orderItems={cartItems}
                date={ response?.data?.order?.orderDate || new Date()}
                customerName={customerDetails?.name}
                customerPhone={customerDetails?.phone}
                orderId={response?.data?.order?._id}
              />
            </div>
          </>
        }
      </div>
    </div>
  );
}

Cart.propTypes = {
  setRefreshMenuTable: PropTypes.func,
};

export const configuration = {
  //baseUrl: "http://localhost:3000/api/v1",
  baseUrl: "https://nfc-food-stall-venue-management-production.up.railway.app/api/v1",

  registerUser: "/auth/register",
  loginUser: "/auth/login",
  logoutUser: "/auth/logout",
  self: "/showme",
  passwordReset: "/auth/validate-otp-and-reset-password",
  requestOTP: "/auth/request-password-reset",

  createCustomer: "/customers/create",
  recharge: "/customers/recharge",
  deleteCustomer: "/customers/delete",
  removeCardFromCustomer: "/customers/removeCard",
  addCardToCustomer: "/customers/addCard",
  getCustomerByIdentifier: "/customers/getCustomer",
  getAllCustomers: "/customers/",
  addCard: "/customers/addCard",

  stall: "/stall",
  orders: "/orders",



};

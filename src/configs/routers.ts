import HOME from '../pages/home.jsx';
import ADD_CUSTOMER from '../pages/add-customer.jsx';
import PROFILE from '../pages/profile.jsx';
import CUSTOMER_MANAGEMENT from '../pages/customer-management.jsx';
import CUSTOMER_DETAIL from '../pages/customer-detail.jsx';
import CUSTOMER_FILTER from '../pages/customer-filter.jsx';
import TEST_DRIVE-BOOKING from '../pages/test-drive-booking.jsx';
import CREATE_FOLLOW-UP from '../pages/create-follow-up.jsx';
import BACKEND_CONFIG from '../pages/backend-config.jsx';
import ORDER_MANAGEMENT from '../pages/order-management.jsx';
import ORDER_DETAIL from '../pages/order-detail.jsx';
export const routers = [{
  id: "home",
  component: HOME
}, {
  id: "add-customer",
  component: ADD_CUSTOMER
}, {
  id: "profile",
  component: PROFILE
}, {
  id: "customer-management",
  component: CUSTOMER_MANAGEMENT
}, {
  id: "customer-detail",
  component: CUSTOMER_DETAIL
}, {
  id: "customer-filter",
  component: CUSTOMER_FILTER
}, {
  id: "test-drive-booking",
  component: TEST_DRIVE-BOOKING
}, {
  id: "create-follow-up",
  component: CREATE_FOLLOW-UP
}, {
  id: "backend-config",
  component: BACKEND_CONFIG
}, {
  id: "order-management",
  component: ORDER_MANAGEMENT
}, {
  id: "order-detail",
  component: ORDER_DETAIL
}]
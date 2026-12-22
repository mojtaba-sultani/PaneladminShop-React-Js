import AllProductPage from "./Pages/Products/AllProduct/AllProduct.jsx";
import Dashborad from "./Pages/Dashborad/Dashborad.jsx";
import DiscountEdit from "./Pages/Discounts/DiscountEdit/DiscountEdit.jsx";
import DiscountNew from "./Pages/Discounts/DiscountNew/DiscountNew.jsx";
import Discounts from "./Pages/Discounts/Alldiscounts/Discounts.jsx";
import EditProduct from "./Pages/Products/EditPage/EditProduct.jsx";
import NewProductPage from "./Pages/Products/NewProduct/NewProduct.jsx";
import NotFoundPage from "./Pages/NotFoundPage/NotFoundPage.jsx";
import OrderView from "./Pages/Orders/OrderView/OrderView.jsx";
import OrdersList from "./Pages/Orders/OrdersList/OrdersList.jsx";
import DetailsProduct from "./Pages/Products/DetailsProduct/DetailsProduct.jsx";
import SettingsLayout from "./Pages/Settings/SettingsLayout/SettingsLayout.jsx";
import SettingsIndex from "./Pages/Settings/SettingsIndex/SettingsIndex.jsx";
import Profile from "./Pages/Profile/Profile.jsx";
import StoreInfo from "./Pages/Settings/StoreInfo/StoreInfo.jsx";
import Shipping from "./Pages/Settings/Shipping/Shipping.jsx";
import Payment from "./Pages/Settings/Payment/Payment.jsx";
import Notifications from "./Pages/Settings/Notifications/Notifications.jsx";
import Users from "./Pages/Settings/Users/Users.jsx";
import Appearance from "./Pages/Settings/Appearance/Appearance.jsx";
import Security from "./Pages/Settings/Security/Security.jsx";
let routes = [
    { path: '/', element: <Dashborad /> },
    { path: '/product', element: <AllProductPage /> },
    { path: '/product/new', element: <NewProductPage /> },
    { path: '/product/edit/:productId', element: <EditProduct /> },
    { path: '/product/:detailsProduct', element: <DetailsProduct /> },
    { path: '/orders', element: <OrdersList /> },
    { path: '/orders/view/:orderId', element: <OrderView /> },
    { path: '/discounts', element: <Discounts /> },
    { path: '/discounts/new', element: <DiscountNew /> },
    { path: '/discount/edit/:discountEdit', element: <DiscountEdit /> },
    { path: '/profile', element: <Profile /> },
    {
        path: '/settings',
        element: <SettingsLayout />,
        children: [
            { index: true, element: <SettingsIndex /> },
            { path: 'store-info', element: <StoreInfo /> },
            { path: 'shipping', element: <Shipping /> },
            { path: 'payment', element: <Payment /> },
            { path: 'notifications', element: <Notifications /> },
            { path: 'users', element: <Users /> },
            { path: 'appearance', element: <Appearance /> },
            { path: 'security', element: <Security /> },
        ],
    },
    { path: '*', element: <NotFoundPage /> },
]
export default routes;

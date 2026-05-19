import { Toaster} from "react-hot-toast";
import {Route, Routes} from "react-router-dom";
import Login from "./pages/Login.tsx";
import Home from "./pages/Home.tsx";
import AppLayout from "./pages/AppLayout.tsx";
import Products from "./pages/Products.tsx";
import ProductPage from "./pages/ProductPage.tsx";
import SearchResult from "./pages/SearchResult.tsx";
import FlashDetailes from "./pages/FlashDetailes.tsx";
import CheckOut from "./pages/CheckOut.tsx";
import MyOrders from "./pages/MyOrders.tsx";
import OrderTracking from "./pages/OrderTracking.tsx";
import Addresses from "./pages/Addresses.tsx";
import ProtectedRoute from "./components/ProtectedRoute.tsx";


const App = () => {
    return (
        <>
         <Toaster position="top-right" toastOptions={{duration: 3000,style:{
             backgroundColor:'#1b3022',
                 color:'white',
                 borderRadius:'12px',
                 fontSize:'14px',
          }
         }}/>
        {/* routes */}
            <Routes>
            {/*    auth page no-navbar*/}
                <Route path='/login' element={<Login/>} />
                <Route path={'/'} element={<AppLayout/>}>
                    <Route index element={<Home/>}/>
                    <Route path={'products'} element={<Products/>}/>
                    <Route path={'products/:id'} element={<ProductPage/>}/>
                    <Route path='search' element={<SearchResult/>}/>
                    <Route path='deals' element={<FlashDetailes/>}/>
                    <Route element={<ProtectedRoute/>}>
                        <Route path={'checkout'} element={<CheckOut/>}/>
                        <Route path={'orders'} element={<MyOrders/>}/>
                        <Route path={'orders/:id'} element={<OrderTracking/>}/>
                        <Route path={'addresses'} element={<Addresses/>}/>
                    </Route>
                    <Route path={'*'} element={<div className={'min-h-screen flex-center text-5xl'}>404 not found
                    </div>}/>
                </Route>
            </Routes>
        </>
    )
}
export default App

// import {Route, Routes} from "react-router-dom";


import {Route, Routes} from "react-router-dom";
import {Home} from "../../pages/home/Home.tsx";
import About from "../../pages/About/About.tsx";
import Service from "../../pages/Service/Service.tsx";
import Contact from "../../pages/Contact/Contact.tsx";
import * as React from "react";


export function Main() {

    return (
        <>
            <div className="py-5 px-5 h-full">

                <Routes>
                    <Route path="/home" element={<Home/>}></Route>
                    <Route path="/about" element={<About/>}></Route>
                    <Route path="/service" element={<Service/>}></Route>
                    <Route path="/contact" element={<Contact/>}></Route>
                    {/*<Route path="/transport-job" element={<TransportJob/>}></Route>*/}
                    {/*<Route path="/admin-dashboard" element={<AdminDashboard/>}></Route>*/}
                    {/*<Route path="/admin-employee" element={<AdminEmployeeManage/>}></Route>*/}
                    {/*<Route path="/admin-customer" element={<AdminCostomers/>}></Route>*/}
                    {/*<Route path="/admin/jobView" element={<AdminViewJobs/>}></Route>*/}
                    {/*<Route path="/customer/profile" element={<CustomerProfile/>}></Route>*/}
                    {/*<Route path="/transport/job" element={<TransportJob/>}></Route>*/}
                    {/*<Route path="/JobHistory" element={<CustomerJobHistory/>}></Route>*/}


                </Routes>
            </div>
        </>
    );
}
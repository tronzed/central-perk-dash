import { useEffect, useState } from "react";
import SectionHeader from "../components/SectionHeader";

import { addRestaurantDetails } from "../utils/functions"

export default function Settings() {

    const [restName, setRestName] = useState();
    const [phone, setPhone] = useState();
    const [logo, setLogo] = useState();
    const [address, setAddress] = useState();
    const [time, setTime] = useState();
    const [homeDelivery, setHomeDelivery] = useState();
    const [takeaway, setTakeaway] = useState();

    const handleForm = async (e) => {

        e.preventDefault();

        const data = { restName, phone, address, time, homeDelivery, takeaway };

        const result = await addRestaurantDetails(data);

        if (result) {
            console.log('done');
        } else {
            console.log('no done');
        }

    }

    return (

        <>

            <div className="main-content">
                <section className="section">

                    <SectionHeader />

                    <div className="section-body">
                        <div className="card">
                            <div className="card-header">
                                <h4>Settings</h4>
                            </div>

                            <form onSubmit={handleForm}>
                                <div className="card-body">

                                    <div className="form-row">
                                        <div className="form-group col-md-12">
                                            <label>Restaurant Name</label>
                                            <input type="text" className="form-control" value={restName} onChange={(e) => setRestName(e.target.value)} />
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group col-md-12">
                                            <label>Contact Number</label>
                                            <input type="text" className="form-control" placeholder="Enter contact number" value={phone} onChange={(e) => setPhone(e.target.value)} />
                                        </div>
                                    </div>

                                    <div className="upload_img_box">
                                        <div className="form-group">
                                            <label>Restaurant Logo</label>
                                            <div className="custom-file">
                                                <input type="file" className="custom-file-input" id="customFile" />
                                                <label className="custom-file-label" htmlFor="customFile">Choose logo</label>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label>Restaurant Address</label>
                                        <textarea className="form-control" placeholder="Enter restaurant address" value={address} onChange={(e) => setAddress(e.target.value)} ></textarea>
                                    </div>

                                    <div className="form-group">
                                        <label>Opening Hours</label>
                                        <input type="text" className="form-control" placeholder="e.g. 10:00 AM - 11:00 PM" value={time} onChange={(e) => setTime(e.target.value)} />
                                    </div>

                                    <div className="form-group">
                                        <div className="form-row">

                                            <div className="form-group col-md-6">
                                                <div className="control-label">Home Delivery</div>
                                                <label className="custom-switch mt-2">
                                                    <input type="checkbox" className="custom-switch-input" value={homeDelivery} onChange={(e) => setHomeDelivery(e.target.checked)} />
                                                    <span className="custom-switch-indicator" />
                                                </label>
                                            </div>

                                            <div className="form-group col-md-6">
                                                <div className="control-label">Takeaway Orders</div>
                                                <label className="custom-switch mt-2">
                                                    <input type="checkbox" className="custom-switch-input" value={takeaway} onChange={(e) => setTakeaway(e.target.checked)} />
                                                    <span className="custom-switch-indicator" />
                                                </label>
                                            </div>

                                        </div>
                                    </div>

                                </div>

                                <div className="card-footer text-right">
                                    <button className="btn btn-primary mr-1" type="submit">
                                        Save Settings
                                    </button>
                                </div>
                            </form>



                        </div>

                    </div>

                </section>
            </div>

        </>

    );

}
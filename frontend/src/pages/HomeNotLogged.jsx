
import Header from "../components/Header";
import "../styles/HomeNotLoggedIn.css"
import { useNavigate } from "react-router-dom";

function HomeNotLogged() {
    const navigate = useNavigate();



    return (
        <div>
            <Header method={"signup"} />
            
            <section id="banner">
                <div className="container">
                    <div className="row">
                        <div className="col-md promo-title">
                            <h1 className="promo-title">Plan Your Journey, Capture Your Memories</h1>
                            <p>Mark your travel spots, post your favorite shots, and share your stories.</p>
                            <a href="" className="btn start-mapping btn-primary btn-lg active" role="button" aria-pressed="true" onClick={() => { navigate('/register') }}>Start Mapping</a>

                        </div>
                    </div>
                </div>
            </section>


           
            <section id="features">
                <div className="container-fluid">
                    <div className="row justify-content-between">
                        <div className="col-md-4 features-col">
                            <img src="images\map-pin.png" className="map-pin-img" alt="Map Pin" />
                            <h4>Pin your locations</h4>
                            <p>Drop pins anywhere in the world and keep track of your travels.</p>
                        </div>
                        <div className="col-md-4 features-col">
                            <img src="images\camera.png" className="camera-img" alt="Camera" />
                            <h4>Attach Photos</h4>
                            <p>Upload beautiful memories and share what you saw and felt.</p>
                        </div>
                        <div className="col-md-4 features-col">
                            <img src="images\speech-bubble.png" className="speach-bubble-img" alt="Speech Bubble" />
                            <h4>Share your Stories</h4>
                            <p>Tell your unique travel story with notes and tips for others.</p>
                        </div>
                    </div>
                </div>




            </section>

         
            <section id="community">
                <h4>Community Highligts</h4>

                <div className="container">
                    <div className="row justify-content-evenly">
                        <div className="col-12 col-sm-6 col-md-4 col-lg-3 test-col">
                            <div className="p3 img-border border bg-light align-items-end">
                                <img src="images\dolomites.jpg" alt="Trip Photo" />
                                <p className="testimonies">"Hiking through the Dolomites was unforgettable!"</p>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-md-4 col-lg-3 test-col">
                            <div className="p3 img-border border bg-light">
                                <img src="images\santorini.jpg" alt="Trip Photo" />
                                <p className="testimonies">"Sunset in Santorini - absolutely magical."</p>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-md-4 col-lg-3 test-col">
                            <div className="p3 img-border border bg-light">
                                <img src="images\kyoto.jpg" alt="Trip Photo" />
                                <p className="testimonies">"Exploring Kyoto in the fall is a must-do!"</p>
                            </div>
                        </div>
                    </div>
                </div>

            </section>





        </div>


    )
}

export default HomeNotLogged;
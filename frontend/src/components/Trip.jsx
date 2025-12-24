import { use, useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import api from "../api";
import '../styles/trip.css'
import LikesComments from "./Likes-Comments";

function Trip({ trip, onDelete, onFavouriteSuccess, caller, isFavourite }) {

    const formattedDate = new Date(trip.posted_at).toLocaleDateString("en-UK")
    const formattedStartDate = new Date(trip.Start_Date).toLocaleDateString("en-UK")
    const formattedEndDate = new Date(trip.End_Date).toLocaleDateString("en-UK")

    const [username, setUsername] = useState('')


    const navigate = useNavigate();


    const addFavouriteTrip = (trip) => {
        api.patch('/api/user/', { favourite_trip: trip.id })
            .then((res) => {

                onFavouriteSuccess(trip);
                alert("Favourite trip updated");
                console.log(res.data);
            })
            .catch((err) => { console.log(err); alert(err) });
    }

    const deleteTrip = (id) => {
        api.delete(`api/trips/delete/${id}/`)
            .then((res) => {
                if (res.status === 204) {

                    onDelete();
                    alert("Trip deleted successfully");
                } else {
                    alert("Failed to delete trip");

                }
            }
            ).catch((error) => {
                alert(error);
                console.log(error);
            })
    }




    return (
        <div className="container trip-container">
            <div className="row">
                <div className="col-12 trip-title">
                    <h4 className="trip-destination">{trip.Destination}</h4>
                </div>
                <div className="col-12 trip-photos">
                    {trip.images && trip.images.map((imgObj) => (
                        <img key={imgObj.id}
                            className="trip-photo"
                            src= {imgObj.image}
                            alt="Trip Memory">
                        </img>))}
                </div>
                <div className="col trip-description">
                    <p>{trip.Description}</p>
                </div>
                <div className="row d-flex justify-content-start gap-3 trip-dates">
                    <div className="col trip-date">
                        <p className="trip-startDate">Start Date: {formattedStartDate}</p>



                    </div>
                    <div className="col">
                        <p className="trip-endDate">End Date: {formattedEndDate}</p>
                    </div>
                    <div className="col">
                        <p className="trip-postedAt">Posted at: {formattedDate}</p>
                    </div>

                    {caller === "home"
                        && <div className="col-12 trip-author-section">
                            <p className="trip-author"> by <a href="" onClick={() => navigate(`/profile/${trip.author.username}`)}>{trip.author.username}</a>     <img className="author-profile-pic" src={trip.author.picture} alt=" pic" />   </p>
                        </div>

                    }

                </div>


                <LikesComments trip={trip} />
                <div className="edit-trip-section w-100">
                    {caller === 'myprofile' && (
                        <div className='d-grid gap-2 d-md-flex justify-content-md-center'>
                            <button className="btn btn-lg delete-btn " role="button" aria-pressed="true" onClick={() => deleteTrip(trip.id)}>
                                Delete
                            </button>

                            {isFavourite ? (
                                <button
                                    className="btn current-favourite btn-primary btn-lg active" role="button" aria-pressed="true"
                                    disabled
                                    style={{ backgroundColor: 'green', cursor: 'default' }}
                                >
                                    Current Favourite
                                </button>
                            ) : (
                                <button
                                    className="btn btn-lg set-favorite-btn " role="button" aria-pressed="true"
                                    onClick={() => addFavouriteTrip(trip)}

                                >
                                    Set as Favourite
                                </button>
                            )}
                        </div>
                    )}
                </div>





            </div>




        </div>



    );
}

export default Trip;
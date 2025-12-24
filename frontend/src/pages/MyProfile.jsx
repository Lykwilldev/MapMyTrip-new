

import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useState, useEffect } from 'react';
import Trip from '../components/Trip'
import '../styles/profile.css'




function MyProfile() {


    // User Data
    const [username, setUsername] = useState('');
    const [first_name, setFirst_Name] = useState('');
    const [last_name, setLast_Name] = useState('');
    const [bio, setBio] = useState('');
    const [picture, setPicture] = useState(null);
    const [home, setHome] = useState('')
    const [favourite_trip, setFavourite_Trip] = useState(null)


    
    const [trips, setTrips] = useState([]);
 

    
    useEffect(() => {
        getUser();
        getTrips();
    }, [])

    const getUser = () => {
        api.get('/api/user/')
            .then((res) => res.data)
            .then((data) => {
                setUsername(data.username);
                setFirst_Name(data.first_name);
                setLast_Name(data.last_name);
                setBio(data.bio);
                setPicture(data.picture);
                setHome(data.home);
                setFavourite_Trip(data.favourite_trip);
            })
            .catch((error) => {
                alert(error);
            })
    }


    const handleDelete = (id) => {
        setTrips((prevTrips) => prevTrips.filter((t) => t.id !== id));
    }


    const getTrips = () => {
        api.
            get("api/trips/")
            .then((res) => {
                let sortedTrips = res.data.slice();

                const SortByDate = sortedTrips.sort((a, b) =>
                    new Date(b.posted_at) - new Date(a.posted_at)
                );
                setTrips(SortByDate);
            }
            ).catch((error) => {
                console.log(error);
            }

            )
    }

    const handleFavouriteChange = (trip) => {
        setFavourite_Trip(trip);
    }










    const navigate = useNavigate();

    return (

        <div className='react-page'>
            <section className="profile-banner">
                <div className="container">
                    <div className="row">
                        <div className="col-12 col-sm-6 col-md-4 col-lg-3">
                            <img className="profile-picture" src={picture ? `${picture}` : '/profile_pics/default.png'} alt="Profile" width="200" height="150" ></img>
                        </div>
                        <div className="col-12 col-sm-6 col-md-4 col-lg-3 user-name">
                            <h1 className="user-name">{username}</h1>
                            <p>{first_name} {last_name}</p>
                            <p><img className="location" src="/images/location.jpg" alt="Location" /> {home}</p>
                            <a href="" className="btn edit-profile btn-primary btn-lg active" role="button" aria-pressed="true" onClick={() => navigate('/edit-profile')}> Edit Profile </a>

                        </div>
                    </div>
                </div>
            </section>

            <section id="description">
                <div className="container">
                    <div className="row">
                        <div className="col-12 col-md-6 about-me-col">
                            <h4 className="description-titles">About Me:</h4>
                            <p>{bio ? bio : 'Nothing to show'}</p>
                        </div>
                        <div className="col-12 col-md-6 memory">
                            <h4>My Favourite Trip:</h4>
                            {favourite_trip ? (
                                <div>
                                    <Trip trip={favourite_trip}
                                    caller='myprofile' 
                                    onFavouriteSuccess={() => handleFavouriteChange(favourite_trip)}
                                    isFavourite={true}/>
                                </div>
                            ) : (
                                <p>This user hasn't selected a favourite trip yet.</p>
                            )}
                        </div>
                    </div>
                </div>
            </section>
            <div>
                {trips.map((trip) => (

                    <div key={trip.id} className="trip-item-container">
                        <Trip trip={trip}
                            caller='myprofile'
                            onDelete={() => (handleDelete(trip.id))}
                            onFavouriteSuccess={(tripData) => handleFavouriteChange(tripData) }/>
                        
                    </div>))
                }








            </div>




        </div>




    )

}
export default MyProfile;
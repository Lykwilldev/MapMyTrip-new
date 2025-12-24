
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';
import { useState, useEffect } from 'react';
import Trip from '../components/Trip'
import '../styles/profile.css'



function Profile() {


    const { username } = useParams();
    const [loggedUsername, setLoggedUsername] = useState('');
    const [error, setError] = useState(null);


    
    const [first_name, setFirst_Name] = useState('');
    const [last_name, setLast_Name] = useState('');
    const [bio, setBio] = useState('');
    const [picture, setPicture] = useState(null);
    const [home, setHome] = useState('')
    const [favourite_trip, setFavourite_Trip] = useState(null)
    
    const [trips, setTrips] = useState([]);

    
    const navigate = useNavigate();
    useEffect(() => {
        getUser();
        getLoggedUser();
        getUserTrips();
    }, [username]);

    useEffect(() => {
        if (loggedUsername === username) {
            navigate('/myprofile');
        }
    }, [loggedUsername, username, navigate]);

    function getUser() {
        api.get(`/api/user/${username}/`)
            .then((res) => res.data)
            .then((data) => {

                setFirst_Name(data.first_name);
                setLast_Name(data.last_name);
                setBio(data.bio);
                setPicture(data.picture);
                setHome(data.home);
                setFavourite_Trip(data.favourite_trip)
            })
            .catch((error) => {
                setError(true);
                console.log(error);
                alert(error);
            })
    }


    function getLoggedUser() {
        api.get('/api/user/')
            .then((res) => res.data)
            .then((data) => {
                setLoggedUsername(data.username);
            })
            .catch((error) => {
                alert(error);
            })
    }
  
    const getUserTrips = () => {
        api.
            get(`api/trips/${username}/`)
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

    
    if (error) return <div>User not found!</div>;



    return (<div className='react-page'>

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
                                <Trip trip={favourite_trip} isFavourite={true}/>
                            </div>
                        ) : (
                            <p>This user hasn't selected a favourite trip yet.</p>
                        )}
                    </div>
                </div>
            </div>
        </section>
        <div>
            {trips.map((trip) => <div key={trip.id}> <Trip trip={trip}  />  </div>)}

        </div>



    </div>




    )
}
export default Profile;
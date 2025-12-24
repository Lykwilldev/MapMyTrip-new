import api from '../api';

import { useState, useEffect } from 'react';
import Trip from '../components/Trip';
import '../styles/home-logged-in.css'





function HomeLoggedIn() {


    const [Alltrips, setAllTrips] = useState([]);
    const [Username, setUsername] = useState('');
    const [sortType, setSortType] = useState('latest');




    useEffect(() => {
        getAllTrips();
        getUser();
    }, []);

    const getAllTrips = (isSorByLikes) => {
        api.
            get("api/trips/all/")
            .then((res) => {
                let sortedTrips = res.data.slice();

                const SortByDate = sortedTrips.sort((a, b) =>
                    new Date(b.posted_at) - new Date(a.posted_at)
                );
                setAllTrips(SortByDate);
            }
            ).catch((error) => {
                console.log(error);
            }

            )
    }
    const handleSort = (type) => {
        
        setSortType(type)
        let sorted = [...Alltrips];
        if (type === 'liked'){
            sorted.sort((a,b) => b.total_likes - a.total_likes);
        } else {
            sorted.sort((a,b) => new Date(b.posted_at) - new Date(a.posted_at));
        }
        setAllTrips(sorted)
    }


    


    const getUser = () => {
        api.get('/api/user/')
            .then((res) => res.data)
            .then((data) => {
                setUsername(data.username);
            })
            .catch((error) => {
                alert(error);
            })
    }







    return (
        <div>


            <div>
                <h2 style={{ textAlign: 'center', padding: '20px 5px' }}>Trips</h2>
                <div>
                    
                    <div className="dropdown-container">
                        <div className="dropdown">
                            <button className="dropbtn">Sort By</button>
                            <div className="dropdown-content">
                                <a href="#" onClick={(e) => { e.preventDefault(); handleSort('latest') }} >Latest</a>
                                <a href="#" onClick={(e) => { e.preventDefault(); handleSort('liked') }}>Most Likes</a>
                            </div>

                        </div>
                    </div>
                    {Alltrips.map((trip) => (

                        <div key={trip.id} >
                            <Trip trip={trip} caller='home' />



                        </div>))}







                </div>
            </div>



        </div>




    )
}



export default HomeLoggedIn
import { useState, useEffect } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';
import "../styles/form.css"
import Autocomplete from "react-google-autocomplete";

function EditForm() {


    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const [validLocation, setValidLocation] = useState(false)

    const [formData, setFormData] = useState({
        username: '',
        first_name: '',
        last_name: '',
        email: '',
        bio: '',
        home: '',
        picture: null
    });

    useEffect(() => {
        api.get('api/user/')
            .then(res => {
                console.log(res.data)
                setFormData({
                    username: res.data.username,
                    first_name: res.data.first_name,
                    last_name: res.data.last_name,
                    email: res.data.email,
                    home: res.data.home,
                    bio: res.data.bio || " ",
                    home: res.data.home || " ",

                });
                setLoading(false);
            }).catch(err => { alert(err); console.log(err) })
    }, []);




    const handleSubmit = async (e) => {
        setLoading(true);
        e.preventDefault();
        const dataToSend = new FormData();
        Object.keys(formData).forEach(key => {
            if (key === 'picture' && formData[key] === null) {
                return;
            }
            dataToSend.append(key, formData[key]);
        });
        try {
            const res = await api.patch('/api/user/', dataToSend, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            if (!validLocation) {
                alert("Please select a valid location")
                return;
            }
            alert("Profile updated successfully");
            navigate('/myprofile');
        } catch (error) {
            if (error.response.status === 400) { alert("Username or e-mail already in use. Try something else"); }
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    const handleChange = (e) => {
        const { name, value, files, type } = e.target;
        setFormData((prevData) => ({
            ...prevData, [name]: type === 'file' ? files[0] : value
        }));
    }

    const handleLocationSelect = (place) => {

        const address = place.formatted_address;

        setFormData((prevData) => ({
            ...prevData,
            home: address

        }));
    };





    return (
        <form onSubmit={handleSubmit} className="form-container">


            <div className="form">
                <h2>Edit your information</h2>

                <div className="form-group form-field">
                    <label htmlFor='form-container'>Username</label>
                    <br />
                    <input
                        className="form-input"
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                    />

                    <div className="form-group form-field">
                        <label htmlFor='form-container'>First Name</label>
                        <br />
                        <input
                            className="form-input"
                            type="text"
                            value={formData.first_name}
                            name="first_name"
                            onChange={handleChange}
                        />

                    </div>
                    <div className="form-group form-field">
                        <label htmlFor='form-container'>Last Name</label>
                        <br />
                        <input
                            className="form-input"
                            type="text"
                            name="last_name"
                            value={formData.last_name}
                            onChange={handleChange}
                        />

                    </div>
                    <div className="form-group form-field">
                        <label htmlFor='form-container'>E-mail address</label>
                        <br />
                        <input
                            className="form-input"
                            type="email"
                            value={formData.email}
                            name="email"
                            onChange={handleChange}
                        />

                    </div>
                    <div className="form-group form-field">
                        <label htmlFor='form-container'>Your Location</label>
                        <br />
                        <Autocomplete
                            apiKey="AIzaSyD0geSBQPhMYwNaHm1TCK-_UzFJP45ZAfI"
                            className="form-input"
                            language="en"
                            placeholder=""

                            options={{
                                types: ['(cities)'],
                            }}

                            name="destination"



                            onPlaceSelected={(place) => { handleLocationSelect(place); setValidLocation(true) }}


                            onChange={(e) => {
                                setFormData(prev => ({ ...prev, home: e.target.value }));
                                setValidLocation(false);
                            }}

                        />

                    </div>
                    <div className="form-group form-field">
                        <label htmlFor='form-container'>Your Bio </label>
                        <br />
                        <textarea
                            rows='3'
                            className="form-input"
                            type="text"
                            value={formData.bio}
                            name="bio"
                            onChange={handleChange}
                        />

                    </div>
                    <div className="form-group form-field">
                        <label htmlFor='profile-pic'>Update Profile Picture</label>
                        <br />
                        <input
                            id="profile-pic"
                            className="form-input"
                            type="file"
                            accept="image/*"
                            name="picture"
                            onChange={handleChange}
                        />
                    </div>
                    <button className="btn btn-primary btn-lg active submit-btn" type="submit">Save changes</button>
                    <br />

                </div>


            </div>














        </form>);
}

export default EditForm;

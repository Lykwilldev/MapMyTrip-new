import { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';
import "../styles/form.css"
import Autocomplete from "react-google-autocomplete";



function SignUpForm() {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        first_name: '',
        last_name: '',
        email: '',
        bio: '',
        home: '',
        picture: null
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();



    const handleSubmit = async (e) => {
        setLoading(true);
        e.preventDefault();
        const dataToSend = new FormData();
        Object.keys(formData).forEach(key => {
            if (formData[key] !== null) {
                dataToSend.append(key, formData[key]);
            }
        });

        try {
            const res = await api.post('/api/user/register/', dataToSend, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert("Profile created successfully");
            navigate('/register');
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
            ...prevData,

            [name]: type === 'file' ? files[0] : value
        }));
    }

    const handleLocationSelect = (place) => {

        const address = place.formatted_address;

        setFormData((prevData) => ({
            ...prevData,
            home: address
        }));
    };







    return (<form onSubmit={handleSubmit} className="form-container">

        <div className="col-md-6 d-flex flex-column justify-content-center align-items-center">



            <div className="form-group form-field">
                <label htmlFor='form-container'>Username</label>
                <br />
                <input
                    className="form-input"
                    type="text"
                    name="username"
                    value={formData.username}
                    required
                    onChange={handleChange}
                />
                <div className="form-group form-field">
                    <label htmlFor='form-container'>Password</label>
                    <br />
                    <input
                        className="form-input"
                        type="password"
                        name="password"
                        value={formData.password}
                        required
                        onChange={handleChange}
                    />

                </div>

                <div className="form-group form-field">
                    <label htmlFor='form-container'>First Name</label>
                    <br />
                    <input
                        className="form-input"
                        type="text"
                        name="first_name"
                        value={formData.first_name}
                        required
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
                        type="text"
                        name="email"
                        value={formData.email}
                        required
                        onChange={handleChange}
                    />

                </div>
                <div className="form-group form-field">
                    <label htmlFor='form-container'>Where are you from?</label>
                    <br />
                    <Autocomplete
                        apiKey="AIzaSyD0geSBQPhMYwNaHm1TCK-_UzFJP45ZAfI"
                        className="form-input"
                        language="en"
                        placeholder=""
                        required

                        options={{
                            types: ['(cities)'],
                        }}

                        name="home"
                        defaultValue={formData.home}

                        // When the user clicks a suggestion:
                        onPlaceSelected={(place) => handleLocationSelect(place)}


                        onChange={handleChange}

                    />

                </div>

                <div className="form-group form-field">
                    <label htmlFor='form-container'>A few things about you </label>
                    <br />
                    <area
                        rows='3'
                        className="form-input"
                        type="text"
                        name="bio"
                        value={formData.bio}
                        onChange={handleChange}
                    />

                    <br />
                    <h3>Set your Profile Picture</h3>
                    <input
                        id="profile-pic"
                        className="form-input"
                        type="file"
                        name="picture"
                        accept="image/*"

                        onChange={handleChange}
                    />

                </div>
                <button className="btn btn-primary btn-lg active submit-btn" type="submit">Sign Up</button>
                <br />






            </div>






        </div>







    </form>);
}

export default SignUpForm;

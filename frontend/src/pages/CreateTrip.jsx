import { useState } from "react";
import { data, useNavigate } from "react-router-dom";
import api from '../api';
import Autocomplete from "react-google-autocomplete";
import "../styles/form.css";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import dayjs from 'dayjs';


function CreateTrip() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [validLocation, setValidLocation] = useState(false);
    


    const [formData, setFormData] = useState({
        destination: '',
        description: '',
        start_date: '',
        end_date: '',
        images: []
    });

    const handleTextChange = (e) => {

        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleImageChange = (e) => {
        for (let i = 0; i < e.target.files.length; i++) {
            setFormData((prevData) => ({
                ...prevData,
                images: [...prevData.images, e.target.files[i]]
            }));


        }
        console.log(formData.images);

    }

    const handleDateChange = (newValue, fieldName) => {
        const formattedDate = newValue ? dayjs(newValue).format('YYYY-MM-DD') : '';
        console.log('about to update state')
        console.log(formattedDate);
        setFormData((prevData) => ({ ...prevData, [fieldName]: formattedDate }))
    }


    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);


        if (!validLocation) {
            alert("Please select a valid location from the suggestions.");
            setLoading(false);
            return;
        }


        if (!formData.destination || !formData.description || !formData.start_date || !formData.end_date) {
            alert("Please fill in all required fields.");
            setLoading(false);
            return;
        }


        const dataToSend = new FormData();

        dataToSend.append('Destination', formData.destination);
        dataToSend.append('Description', formData.description);
        dataToSend.append('Start_Date', formData.start_date);
        dataToSend.append('End_Date', formData.end_date);

        if (formData.images) {
            if (formData.images.length > 5) {
                alert("You can upload a maximum of 5 images.");
                setLoading(false);
                setFormData((prevData) => ({ ...prevData, images: [] }));
                return;
            }
            formData.images.forEach((file) => { dataToSend.append('images', file); })



        }



        try {
            const res = await api.post('api/trips/', dataToSend, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (res.status === 201) {
                alert("Trip created successfully");
                console.log(res.data);
                navigate('/');
            } else {
                alert("Failed to create trip");
            }
        } catch (error) {
            console.log(error);
            alert("Error creating trip");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="form-container">
            <div className="section">
                <div className="post-trip-form">
                    <h3>Post a Trip</h3>

                    {/* DESTINATION (Autocomplete) */}
                    <div className="form-group form-field">
                        <label htmlFor="destination">Destination:</label>
                        <br />
                        <Autocomplete
                            apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}
                            className="form-input"
                            language="en"
                            options={{ types: ['(cities)'] }}
                            name="destination"


                            value={formData.destination}


                            onPlaceSelected={(place) => {
                                setFormData(prev => ({ ...prev, destination: place.formatted_address }));
                                setValidLocation(true);
                            }}


                            onChange={(e) => {
                                setFormData(prev => ({ ...prev, destination: e.target.value }));
                                setValidLocation(false);
                            }}
                        />
                    </div>


                    <div className="form-group form-field">
                        <label htmlFor="description">Description:</label>
                        <br />
                        <textarea
                            className="form-input"
                            rows="3"
                            name="description"
                            value={formData.description}
                            onChange={handleTextChange}
                            required
                        />
                    </div>


                    <div className="form-group form-field">
                        <label htmlFor="dates">Trip Dates:</label>

                        <br />
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={['DatePicker']}>
                                <DatePicker label="Start Date"
                                    value={formData.start_date ? dayjs(formData.start_date) : null}
                                    onChange={(newValue) => handleDateChange(newValue, 'start_date')}
                                />
                                <DatePicker
                                    label="End Date"
                                    value={formData.end_date ? dayjs(formData.end_date) : null}
                                    onChange={(newValue) => handleDateChange(newValue, 'end_date')}
                                />
                            </DemoContainer>



                        </LocalizationProvider>
                        <br />



                    </div>


                


                    <div className="form-group form-field">
                        <label htmlFor="images">Trip Photos:</label>
                        <br />
                        <input
                            className="form-input"
                            type="file"
                            accept="image/*"
                            id='images'
                            name="images"
                            multiple
                            onChange={handleImageChange}
                        />

                        {formData.images && <div>
                            <small>{formData.images.length}/5</small>
                        </div>}
                    </div>

                    <button
                        className="btn btn-primary btn-lg active submit-btn"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Posting..." : "Create Trip"}
                    </button>
                    <br />

                </div>
            </div>
            <br />



        </form>

    );
}

export default CreateTrip;
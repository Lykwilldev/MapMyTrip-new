import { useState } from 'react';
import api from '../api';
import { ACCESS_TOKEN, REFRESH_TOKEN } from '../constants';
import { useNavigate } from 'react-router-dom';
import "../styles/form.css"

function LogInForm() {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        setLoading(true);
        e.preventDefault();
        try {
            const res = await api.post('/api/token/', { username, password });
            localStorage.setItem(ACCESS_TOKEN, res.data.access);
            localStorage.setItem(REFRESH_TOKEN, res.data.refresh);
            navigate('/');

        } catch (error) {
            if (error.response.status === 401){alert("Invalid username or password");}
            else{alert(error); console.log(error);}
        } finally {
            setLoading(false);
        }
    }


  



    return (<form onSubmit={handleSubmit} className="form-container">

        <div className="col-md-6 d-flex flex-column justify-content-center align-items-center">
            <div className="form">

                <h4>Log In</h4>
                <div className="form-group form-field">
                    <label htmlFor='form-container'>Username</label>
                    <br />
                    <input
                        className="form-input"
                        type="text"
                        value={username}
                        onChange={(e) => { setUsername(e.target.value) }}
                    />

                </div>



                <div className="form-group form-field">
                    <label htmlFor='form-container'>Password</label>
                    <br />
                    <input
                        className="form-input"
                        type="password"
                        value={password}
                        onChange={(e) => { setPassword(e.target.value) }}
                    />

                </div>

                <button className="btn btn-primary btn-lg active submit-btn" type="submit">Log In</button>

            </div>
        </div>
      




    </form>);
}

export default LogInForm;

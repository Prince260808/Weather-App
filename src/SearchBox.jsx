import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';

export default function SearchBox({ UpdateInfo }) {
    let [city, setCity] = useState("");
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_kEY = "2488622fa5a360c281b8cdc9df74518d";


    let getWeatherInfo = async() => {
    let response = await fetch(`${API_URL}?q=${city}&appid=${API_kEY}&units=metric`);
    let jsonResponse = await response.json();
    console.log(jsonResponse);
    let result = {
        city: city,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelsLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
    };
      console.log(result);
      return result;
    
}

    
    let handleChange =  (event) => {
        setCity(event.target.value);
    };

    let handleSubmit = async (event) => {
            event.preventDefault();
            console.log(city);
            setCity("");
            let newInfo = await getWeatherInfo();
            UpdateInfo(newInfo);
        } 
    
        return(
        <div className="SearchBox">
            <form onSubmit={handleSubmit}>
            <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handleChange}/> 
            <br></br><br></br>
            <Button variant="contained" type='submit'onClick={handleSubmit}>Search</Button>
            </form>
        </div>
    );
}
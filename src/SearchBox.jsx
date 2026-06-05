import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';
import { API_KEY, API_URL } from "./api";

export default function SearchBox({updateInfo}) {
    let [city, setCity]=useState("");
    let [error, setError]=useState(false);

   
    let getWeatherInfo = async ()=> {
        try{
            let response= await fetch(
                `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
            );
            let jsonResponse=await response.json();
            console.log(jsonResponse);
            let result={
                city:city,
                temp: jsonResponse.main.temp,
                tempMin: jsonResponse.main.temp_min,
                tempMax: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feelsLike: jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description,
                visibility: jsonResponse.visibility,
                timezone: jsonResponse.timezone,
                windDirection: jsonResponse.wind.deg,
                windSpeed: jsonResponse.wind.speed,
            };
            console.log(result);
            return result;
        } catch(err){
            throw(err);
        }
    };

    let handleInputChange=(event) => {
        setCity(event.target.value);

    };

    let handleSubmit= async (event) => {
        try{
            console.log(city);
            event.preventDefault();
            setCity("");
            let newInfo= await getWeatherInfo();
            updateInfo(newInfo);
        } catch(err){
             setError(true);
        }
           
    };

    return (
        <div className="SearchBox">
            <form onSubmit={handleSubmit} className='df'>
                <TextField id="city" 
                        label="City Name"
                        variant="outlined" 
                        value={city}
                        onChange={handleInputChange}
                        required/>
                <br></br> <br></br>
                <Button variant="contained" type="submit" >Search </Button>  
                {error && <p style={{color:'red'}}>No such place in our API!</p>} 
            </form>
        </div>
       
    );
}
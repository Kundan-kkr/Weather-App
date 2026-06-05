import { useState } from 'react';
import InfoBox from './InfoBox';
import SearchBox from './SearchBox'; 
import "./WeatherApp.css";
import { ClassNames } from '@emotion/react';

export default function WeatherApp() {

    const [weatherInfo,setWeatherInfo]=useState({
       city: "Patna",
        feelslike: 34.62,
        humidity: 23,
        temp: 35.96,
        tempMax: 35.96,
        tempMin: 35.96,
        wind : 0/0,
        visibility : 3000,
        timezone : 19800,
        wind : 6.17,
        weather: "haze",  
    });

    let updateInfo=(newInfo) => {
        setWeatherInfo(newInfo);
    }

    return(
        <>
            <h1 className='head'>Real-Time Weather Dashboard</h1>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </>
    );
}
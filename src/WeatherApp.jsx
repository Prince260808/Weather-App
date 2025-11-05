import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react"

export default function WeatherApp() {
    const [weatherInfo, setWeatherinfo] = useState({
        city: "Goa",
        feelsLike: 30.47,
        temp: 30.08,
        tempMin: 30.08,
        tempMax: 30.05,
        humidity: 47,
        weather: "haze",
    });

    let UpdateInfo = (newInfo) => {
        setWeatherinfo(newInfo);
    }
    return(
        <div style={{textAlign: "center"}}>
            <h2>
                Weather App by Me
            </h2>
            <SearchBox UpdateInfo={UpdateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}
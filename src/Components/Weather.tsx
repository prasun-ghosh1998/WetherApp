import axios from 'axios';
import { CloudSun, ThermometerSun } from 'lucide-react';
import { useState } from 'react'
const API_KEY="43b532425b8b230abc551fcb70c80841"
interface WeatherData {
  name: string;
  main: {
    temp: number;
  };
  weather: {
    description: string;
    icon: string;
  }[];
}

const Weather = () => {
    const[city,setCity]=useState<string>("")
    const [weather,setWeather]=useState<WeatherData|null>(null);
    const [loading,setLoading]=useState<boolean>(false);
    const [error,setError]=useState<string|null>(null)

    const fetchdata=async()=>{
        setLoading(true)
        try{
            const responce=await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`)
            setWeather(responce.data);
        }catch(error:any){
            setError(error.message)
        }finally {
      setLoading(false);
        }
    }

    const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        setCity(e.target.value)
    }
  return (
    <div style={{ textAlign: "center", marginTop: "50px"}}>
        <h2> <CloudSun />Weather App</h2>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={handleChange}
        style={{paddingTop:"5px",paddingBottom:"5px"}}
      />

      <button onClick={fetchdata} style={{paddingTop:"8px",marginLeft:"5px" }}>Search</button>
      {loading && <p>Loading...</p>}
      {error&& <p style={{ color: "red" }}>{error}</p> }
       {weather && (
        <>
        <h3>{weather.name}</h3>
          <p style={{display:"flex",alignItems:"center", gap:"5px"}}>
            <ThermometerSun />Temperature: {(weather.main.temp - 273.15).toFixed(2)} °C
          </p>
          <p>Condition: {weather.weather[0].description}</p>
        </>
       )
    }
          

    </div>
      
  )
}

export default Weather
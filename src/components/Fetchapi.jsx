import React, { useState } from 'react'

function Fetchapi() {
    const [val, setVal] = useState('');
    const [weather, setWeather] = useState({})
    const handleSearch = async () => {

        try {
            const results = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${val}&units=imperial&appid=0cf3d05c6cb443424f42856d18e090b3`)
            const resp = await results.json()
            setWeather(resp)
        }
        catch (err) {
            console.error("API Error:", err);
        }
    }
    return (
        <div>
            <input type='text' onChange={(e) => setVal(e.target.value)} value={val} />
            <button onClick={handleSearch}>Search</button>
            {weather && weather.main && (
                <>
                    <h2>Weather</h2>
                    <p>Country : {weather.sys.country}</p>
                    <p>Temperature : {weather.main.temp}</p>
                    <p>Pressure : {weather.main.pressure}</p>
                    <p>Humidity : {weather.main.humidity}</p>
                </>
            )}
            {!weather.main && <p>{weather.message}</p>}
        </div>
    )
}

export default Fetchapi
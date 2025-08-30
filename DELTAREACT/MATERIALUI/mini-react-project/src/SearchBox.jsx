import { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

export default function SearchBox({ updateInfo }) {
  const [city, setCity] = useState("");
  const [error, setError] = useState(null);

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "555bd16e8e4c83dfbad0a0af04575388";

  // Fetch weather info
  const getWeatherInfo = async (cityName) => {
    try {
      let response = await fetch(
        `${API_URL}?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      let jsonResponse = await response.json();

      if (jsonResponse.cod !== 200) {
        throw new Error(jsonResponse.message || "City not found");
      }

      let result = {
        city: jsonResponse.name,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelsLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
      };

      return result;
    } catch (err) {
      throw err;
    }
  };

  // Handle input change
  const handleChange = (evt) => {
    setCity(evt.target.value);
  };

  // Handle form submit
  const handleSubmit = async (evt) => {
    evt.preventDefault();
    try {
      setError(null); // reset error
      let newInfo = await getWeatherInfo(city);
      updateInfo(newInfo);
      setCity(""); // reset input only after successful search
    } catch (err) {
      setError("❌ No such place exists. Try again!");
    }
  };

  return (
    <Box
      className="SearchBox"
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="30vh"
    >
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "1rem" }}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <Button variant="contained" type="submit">
          Search
        </Button>
      </form>
      {error && (
        <p style={{ color: "red", marginTop: "1rem", marginLeft: "1rem" }}>
          {error}
        </p>
      )}
    </Box>
  );
}

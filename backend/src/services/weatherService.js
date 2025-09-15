//const axios = require('axios');
//async function checkRainOnDate(lat, lon, dateISO) {
//  const key = process.env.302fac02d7d195ae6452cefa5a405d86;
//  if (!key) return { rain: false };
//  const url = `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&exclude=minutely,hourly,alerts&appid=${key}&units=metric`;
//  const res = await axios.get(url);
//  const daily = res.data.daily || [];
//  const target = daily.find(d => new Date(d.dt * 1000).toISOString().slice(0,10) === dateISO);
//  if (!target) return { rain: false };
//  const rain = (target.rain && target.rain > 0) || (target.pop && target.pop >= 0.5);
//  return { rain, raw: target };
//}
//module.exports = { checkRainOnDate };

import axios from "axios";

const API_KEY = process.env.OPENWEATHER_KEY;

export const checkRainOnDate = async (lat, lon, date) => {
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/onecall`, {
        params: {
          lat,
          lon,
          exclude: "minutely,hourly,alerts",
          appid: API_KEY,
          units: "metric"
        }
      }
    );

    const forecast = response.data.daily.find(
      (day) => new Date(day.dt * 1000).toDateString() === date.toDateString()
    );

    if (!forecast) return { rain: false };

    const rain = forecast.weather.some((w) =>
      w.main.toLowerCase().includes("rain")
    );

    return { rain };
  } catch (err) {
    console.error("Erro na API de clima:", err.response?.data || err.message);
    return { rain: false, error: "Falha ao consultar clima" };
  }
};

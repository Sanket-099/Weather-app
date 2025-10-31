let bottom = document.getElementById("button");
// let input = document.getElementById('input').value
async function weather(cityName) {
    let api = await fetch(`http://api.weatherapi.com/v1/current.json?key=915069c13d8f43d7a39144417251710&q=${cityName},india&aqi=yes`)
    let data = await api.json()
    let temp = data.current.temp_c;
    let humidity = data.current.humidity;
    let wind = data.current.wind_kph;
    document.getElementById('temp').innerText = temp
    document.getElementById('city').innerText = cityName
    document.getElementById('humidity').innerText = humidity
    document.getElementById('wind').innerText = wind
    
    // console.log(`humidity ${data.current.humidity}%`,`temp ${data.current.temp_c}°c`,`Wind speed ${data.current.wind_kph} km/h`);
}

button.addEventListener("click", function (event) {
    // console.log(button);
    let input = document.getElementById('input').value
    weather(input)
    // console.log(input);
    
});


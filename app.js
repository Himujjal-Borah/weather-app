const express = require("express");
const https = require("https");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.urlencoded({extended: true}));  // it is necessery for bodyParser


app.get("/" ,function (req,res){

    res.sendFile(__dirname + "/index.html")
})

app.post("/", function(req, res){

     const query =req.body.cityName
    const apikey = "db09ee32b3285d2b192458421b5c7df7";
    const units = "metric";
    const url = "https://api.openweathermap.org/data/2.5/weather?q="+ query +"&appid="+ apikey +"&units=" + units;

    https.get(url, function(response){
        console.log(response.statusCode);

        response.on("data", function(data){
            const WeatherData = JSON.parse(data)
            const temp = WeatherData.main.temp
            console.log(temp);
            const weatherDescription = WeatherData.weather[0].description
            const icon = WeatherData.weather[0].icon
            const imageURL = "http://openweathermap.org/img/wn/" + icon + "@2x.png"
            res.write("<h1>The temperature in " + query + " is " + temp + " degree celcius.</h1>");
            res.write("<h2><p>The weather is currently:- " + weatherDescription + "<p></h2>");
            res.write("<img src = " + imageURL + "</img>");
            res.send();   // we can only write one "res.send" but multiple "res.write"
       
       })
    })
    
})


app.listen(3000,function(){
    console.log("Server is running on the port 3000.")
})
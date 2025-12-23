const fs = require("fs"); 


const data = fs.readFileSync("data/cities.json", "utf-8");


const cities = JSON.parse(data);


for(const city of cities) {
    console.log(city.name);
}
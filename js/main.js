const input = document.getElementById('cityName');
const toddayDay = document.getElementById('toddayDay');
const toddayDate = document.getElementById('toddayDate');
const tommorowDay = document.getElementById('tommorowDay');
const afterTommorowDay = document.getElementById('afterTommorowDay');
const todaydegree = document.getElementById('todaydegree');
const tommorowDegree = document.getElementById('tommorowDegree');
const afterTommorowDegree = document.getElementById('afterTommorowDegree');
const toadayIcon = document.getElementById('toadayIcon');
const tommorowIcon = document.getElementById('tommorowIcon');
const afterTommorowIcon = document.getElementById('afterTommorowIcon');

const location23 = document.getElementById('Location');
let day = '';
let weather = '';


async function displayOnOpen() {
    weather = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=cb54bbfb3bbf4de88b2100038250811&q=alexa&days=3`)
    weather = await weather.json()
    console.log(weather);

    let todday =  weather.forecast.forecastday[0].date;
    let tommorow =  weather.forecast.forecastday[1].date;
    let aftertommorow =  weather.forecast.forecastday[2].date;
    
    const toddaydate = new Date(todday)
    console.log(toddaydate.toLocaleString('default' , {weekday: 'long'}));
    const tommorowdate = new Date(tommorow)
    console.log(tommorowdate.toLocaleString('default' , {weekday: 'long'}));
    const AfterTommorowdate = new Date(aftertommorow)
    console.log(AfterTommorowdate.toLocaleString('default' , {weekday: 'long'}));
    

    toddayDay.innerHTML = toddaydate.toLocaleString('default' , {weekday: 'long'})
    tommorowDay.innerHTML = tommorowdate.toLocaleString('default' , {weekday: 'long'})
    afterTommorowDay.innerHTML = AfterTommorowdate.toLocaleString('default' , {weekday: 'long'})
    toddayDate.innerHTML =toddaydate.getDate() +  toddaydate.toLocaleString('default' , {month: 'long'})
    location23.innerHTML = weather.location.name
    todaydegree.innerHTML = weather.forecast.forecastday[0].day.avgtemp_c + '<sup>o</sup>C'
    tommorowDegree.innerHTML = weather.forecast.forecastday[1].day.avgtemp_c + '<sup>o</sup>C'
    afterTommorowDegree.innerHTML = weather.forecast.forecastday[2].day.avgtemp_c + '<sup>o</sup>C'
    toadayIcon.src='https:' + weather.forecast.forecastday[0].day.condition.icon
    tommorowIcon.src='https:' + weather.forecast.forecastday[1].day.condition.icon
    afterTommorowIcon.src='https:' + weather.forecast.forecastday[2].day.condition.icon
    document.getElementById('todayTempInText').innerHTML= weather.forecast.forecastday[0].day.condition.text
    document.getElementById('tommorowTempInText').innerHTML= weather.forecast.forecastday[1].day.condition.text
    document.getElementById('afterTommorowTempInText').innerHTML= weather.forecast.forecastday[2].day.condition.text
    
}


displayOnOpen()
input.addEventListener('input' , function (e){
    if( e.target.value === ''){
        day = 'cairo'
    } else{

        day= e.target.value
    }
    console.log(day);
    
    getWeatherAPI()
})


async function getWeatherAPI (){
    weather = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=cb54bbfb3bbf4de88b2100038250811&q=${day}&days=3`)
    weather = await weather.json()
    console.log(weather);
    let todday =  weather.forecast.forecastday[0].date;
    let tommorow =  weather.forecast.forecastday[1].date;
    let aftertommorow =  weather.forecast.forecastday[2].date;
    
    const toddaydate = new Date(todday)
    console.log(toddaydate.toLocaleString('default' , {weekday: 'long'}));
    const tommorowdate = new Date(tommorow)
    console.log(tommorowdate.toLocaleString('default' , {weekday: 'long'}));
    const AfterTommorowdate = new Date(aftertommorow)
    console.log(AfterTommorowdate.toLocaleString('default' , {weekday: 'long'}));
    toddayDay.innerHTML = toddaydate.toLocaleString('default' , {weekday: 'long'})
    tommorowDay.innerHTML = tommorowdate.toLocaleString('default' , {weekday: 'long'})
    afterTommorowDay.innerHTML = AfterTommorowdate.toLocaleString('default' , {weekday: 'long'})
    toddayDate.innerHTML =toddaydate.getDate() +  toddaydate.toLocaleString('default' , {month: 'long'})
    location23.innerHTML = weather.location.name
    todaydegree.innerHTML = weather.forecast.forecastday[0].day.avgtemp_c + '<sup>o</sup>C'
    tommorowDegree.innerHTML = weather.forecast.forecastday[1].day.avgtemp_c + '<sup>o</sup>C'
    afterTommorowDegree.innerHTML = weather.forecast.forecastday[2].day.avgtemp_c + '<sup>o</sup>C'
    toadayIcon.src='https:' + weather.forecast.forecastday[0].day.condition.icon
    tommorowIcon.src='https:' + weather.forecast.forecastday[1].day.condition.icon
    afterTommorowIcon.src='https:' + weather.forecast.forecastday[2].day.condition.icon
    document.getElementById('todayTempInText').innerHTML= weather.forecast.forecastday[0].day.condition.text
    document.getElementById('tommorowTempInText').innerHTML= weather.forecast.forecastday[1].day.condition.text
    document.getElementById('afterTommorowTempInText').innerHTML= weather.forecast.forecastday[2].day.condition.text
}






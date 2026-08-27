
const weatherform=document.querySelector(".weather-form");
const cityinput=document.querySelector(".city-input");
const card=document.querySelector(".card")
const apikey="2af3a7ee4eb84d9fdf4dbb8f15d3bd93";
 weatherform.addEventListener("submit", async event=>{
      event.preventDefault();
      const  city=cityinput.value;
      if(city){
        try{
        const data=await getweatherdata(city);
        displayweatherinfo(data)


        }
        catch(error){
        console.error(error);
        displayError(error);
         }


      }
      else{
        displayError("enter a city")
      }
      
 })
 async  function getweatherdata(city){
const apiurl=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;
 const response=await fetch(apiurl);
 if(!response.ok){
    throw new Error("data not fetched")

 }
   const data= await response.json();
   console.log(data)
   return data;
 }
 function displayweatherinfo(data) {

 
  const {
    name: city,
    main: { temp, humidity },
    weather: [{ description, id }]
  } = data;
  card.textContent = "";
  card.style.display = "flex";

  const cityDisplay = document.createElement("h1");
  cityDisplay.textContent = city;

  const tempDisplay = document.createElement("p");
  tempDisplay.textContent = `${temp.toFixed(1)}°C`;

  const humidityDisplay = document.createElement("p");
  humidityDisplay.textContent = `Humidity: ${humidity}%`;

  const descDisplay = document.createElement("p");
  descDisplay.textContent = description;
card.appendChild(cityDisplay);
  card.appendChild(tempDisplay);
  card.appendChild(humidityDisplay);
  card.appendChild(descDisplay);
}

  


    
 function displayError(message){
    const errordisplay=document.createElement("p");
    errordisplay.textContent=message;
    errordisplay.classList.add("error-display");
    card.textContent="";
    card.style.display="flex";
     card.appendChild(errordisplay);
 }
  
  

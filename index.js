
const weatherform=document.querySelector(".weather-form");
const cityinput=document.querySelector(".city-input");
const card=document.querySelector(".card")
const apikey="a83f131ad0101616f00c36b3d1d19c31";
 weatherform.addEventListener("submit", async event=>{
      event.preventDefault();
      const city=cityinput.value;
       if(city){
        try {
          const data=await getweatherdata(city);
          displayweatherinfo(data)
          
          
        }
         catch(error){
          console.error(error);
          displayError(error.message);
          
        }


       }
       else{
    displayError("please enter city name")
       }

      })


 async function getweatherdata(city)   {
const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`; 
 const response=await fetch(apiurl);
  if(!response.ok){
    throw new Error("data not fetched")
  }
  const data=response.json();
  return data;


 }  
  function displayweatherinfo(data){
    const {name:city,main:{temp,humidity},weather:[{description,id}]}=data;
card.textContent="";
card.style.display = "flex";
const cityDisplay=document.createElement("p");
cityDisplay.textContent=city;
const tempDisplay=document.createElement("p");
tempDisplay.textContent=temp;
const humidityDisplay=document.createElement("p");
humidityDisplay.textContent=humidity;
const descDisplay=document.createElement("p");
descDisplay.textContent=description;
ard.appendChild(cityDisplay);
  card.appendChild(tempDisplay);
  card.appendChild(humidityDisplay);
  card.appendChild(descDisplay);


 }
 function displayError(message){
  const errordisplay=document.createElement("h2");
  errordisplay.textContent=message;
  errordisplay.classList.add("error-display");
  card.style.display="flex"
  card.textContent="";
  
  card.appendChild(errordisplay);

 }

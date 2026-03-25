const event_form = document.getElementById("event-form");
const event_container = document.getElementById("grid");
const form_popup = document.getElementById("cleaning-popup");
const date =document.getElementById("date");
const river =document.getElementById("river");
const start_time =document.getElementById("start-time");
const finish_time =document.getElementById("end-time");
const text =document.getElementById("text");
const dateErrorMassageCSS = document.querySelector(".date-error");
const dayErrorMassageCSS = document.querySelector(".day-error");
const timeErrorMassageCSS = document.querySelector(".time-error");

let date_boolean=false,time_boolean =false;

///setting the date validation(in 2 weeks and only on weekends)
date.addEventListener("change", ()=>{
  date_boolean=false;
  const chosen  =new Date(date.value);
  const today = new Date();
  
  chosen.setHours(0,0,0,0);
  today.setHours(0,0,0,0);

  const twoWeeks = new Date(today);
  twoWeeks.setDate(twoWeeks.getDate()+14);

  const day = chosen.getDay();
  const isWeekend = day === 0 || day === 6;

  if(chosen < twoWeeks){
    dateErrorMassageCSS.style.display = "block";
  }
  else{
    dateErrorMassageCSS.style.display = "none";
    if(!isWeekend){
    dayErrorMassageCSS.style.display ="block";
  }
  else{
    dayErrorMassageCSS.style.display = "none";
    date_boolean=true;
  }
  }
})


// converting time to minute
function toMinutes(timeString) {
    const [h, m] = timeString.split(":").map(Number);
    return h * 60 + m;
}

function toTimeString(minutes) {
    const h = Math.floor(minutes / 60).toString().padStart(2, "0");
    const m = (minutes % 60).toString().padStart(2, "0");
    return `${h}:${m}`;
}



// changing start time and the alert for it
start_time.addEventListener("change",()=>{
  time_boolean =false;
      if(start_time.value <"09:00" || start_time.value >"14:00"){
        timeErrorMassageCSS.style.display = "block";
      }
      else{
        timeErrorMassageCSS.style.display = "none";
        time_boolean=true;
      }

      const start_Min = toMinutes(start_time.value);
      const end_Min = start_Min+180;

      finish_time.value= toTimeString(end_Min);
      

      }
    )



  
  event_form.addEventListener("submit",(e) =>{
    e.preventDefault();
    if(date_boolean && time_boolean){
            const newEventCard = document.createElement("div");
            newEventCard.classList.add("event-card")

            newEventCard.innerHTML = `
            <div class="Date"> ${date.value}</div>
                <div class="river-name">${river.value}</div>
                <div class="time"> ${start_time.value} - ${finish_time.value}</div>
                <div class="diplay-text">${text.value}</div>
                <button class="join" onclick="login_check()" >Join Crew</button>
          `;

          event_container.appendChild(newEventCard);
          event_form.reset();
          form_popup.style.display = "none";
          
    }
    else{
      alert("Please check your form data")
    }
  })
  

  

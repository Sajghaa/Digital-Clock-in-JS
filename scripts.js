function updateClock(){
 // get the current time
 const now = new Date();
 let hours = now.getHours();
 let minutes =  now.getMinutes();
 let seconds = now.getSeconds();

 //Then we need to format to have 2 digits
 //that's means if 9 becomes 09
 hours = String(hours).padStart(2, '0');
 minutes = String(minutes).padStart(2, '0');
 seconds = String(seconds).padStart(2, '0');

 //Then hwe need to show it on the page

 document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`
};

//Run once right away

updateClock();

setInterval(updateClock, 1000); //to keep it updating every second
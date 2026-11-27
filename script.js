// LOADER
window.onload = () =>{
document.getElementById("loader").style.display="none"
}

// SLIDER
let slides = document.querySelectorAll(".slide")
let i=0

setInterval(()=>{
slides[i].classList.remove("active")
i=(i+1)%slides.length
slides[i].classList.add("active")
},4000)


// COUNTERS
document.querySelectorAll(".counter").forEach(c=>{
let update=()=>{
let target=+c.dataset.target
let current=+c.innerText
let inc=target/100

if(current<target){
c.innerText=Math.ceil(current+inc)
setTimeout(update,20)
}else c.innerText=target
}
update()
})


// NAV SHRINK
window.addEventListener("scroll",()=>{
navbar.classList.toggle("shrink",window.scrollY>50)
})

// SCROLL PROGRESS
window.onscroll=()=>{
let winScroll=document.body.scrollTop||document.documentElement.scrollTop
let height=document.documentElement.scrollHeight-document.documentElement.clientHeight
document.getElementById("progressBar").style.width=(winScroll/height)*100+"%"
}

// WHATSAPP
function bookWhatsApp(){
window.open("https://wa.me/27681915286?text=Hello%20I%20need%20appliance%20repair")
}

// CONTACT FORM: validate details, open a pre-filled WhatsApp enquiry,
 // then show the on-site confirmation page.
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const area = document.getElementById("area").value.trim();
    const problem = document.getElementById("problem").value.trim();

    if (!name || !phone || !area) {
      bookingForm.reportValidity();
      return;
    }

    const message = [
      "Hello, I need appliance repair.",
      "Name: " + name,
      "Phone: " + phone,
      "Area: " + area,
      "Problem: " + (problem || "Not specified")
    ].join("\\n");

    const whatsappUrl = "https://wa.me/27681915286?text=" + encodeURIComponent(message);

    // Open WhatsApp directly from the user's submit action (avoids popup blocking).
    window.open(whatsappUrl, "_blank", "noopener");

    // This page view can be used as the Google Ads thank-you URL conversion.
    window.location.assign("thank-you.html");
  });
}

let observer=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("show")
}
})
})

document.querySelectorAll("section").forEach(sec=>{
sec.classList.add("fade")
observer.observe(sec)
})

// ACTIVE NAVIGATION
let links = document.querySelectorAll(".nav-links a")

links.forEach(link=>{
let fileName = location.pathname.split("/").pop()

if(link.getAttribute("href") === fileName){
link.classList.add("active")
}
})

let current = location.pathname.split("/").pop()

if(current === ""){
current = "index.html"
}

links.forEach(link=>{
if(link.getAttribute("href") === current){
link.classList.add("active")
}
})

// PREMIUM SCROLL ANIMATION
let premiumObserver = new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("show")
}
})
})

document.querySelectorAll(".fade-up").forEach(el=>{
premiumObserver.observe(el)
})
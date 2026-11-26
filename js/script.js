// 1. IMAGE SLIDER
let images = [
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80"
];
let names = ["Deluxe Room", "Double Room", "Luxury Suite"];
let current = 0;

function showImage() {
  document.getElementById("slideImage").src = images[current];
  document.getElementById("roomName").innerText = names[current];
}
function nextImage() {
  current = (current + 1) % images.length;
  showImage();
}
function prevImage() {
  current = (current - 1 + images.length) % images.length;
  showImage();
}

// 2. CALCULATE TOTAL COST + CHECK DATES
document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let checkIn = new Date(document.getElementById("checkIn").value);
  let checkOut = new Date(document.getElementById("checkOut").value);
  let price = Number(document.getElementById("roomType").value);
  let name = document.getElementById("name").value;

  if (checkOut <= checkIn) {
    document.getElementById("error").innerText = "Error: Check-out must be after check-in!";
    document.getElementById("result").innerText = "";
    return;
  }

  let nights = (checkOut - checkIn) / (1000 * 60 * 60 * 24);
  let total = nights * price;

  document.getElementById("error").innerText = "";
  document.getElementById("result").innerText =
    "Thank you " + name + "! You booked for " + nights + " night(s). Total Cost: KSh " + total;
});
async function loadHotels(){

  const response = await fetch('/api/hotels');

  const hotels = await response.json();

  const hotelList = document.getElementById('hotel-list');

  hotels.forEach(hotel => {

    hotelList.innerHTML += `
    <div class="hotel-card">

      <img src="${hotel.image}">

      <div class="hotel-card-content">

        <h2>${hotel.name}</h2>

        <p>📍 ${hotel.location}</p>

        <p>⭐ ${hotel.rating}</p>

        <p>₹${hotel.price}</p>

        <button onclick='viewDetails(${JSON.stringify(hotel)})'>View Details</button>

      </div>

    </div>
    `;
  });
}

function viewDetails(hotel){

  localStorage.setItem('selectedHotel', JSON.stringify(hotel));

  window.location.href = 'details.html';
}

if(document.getElementById('hotel-list')){
  loadHotels();
}
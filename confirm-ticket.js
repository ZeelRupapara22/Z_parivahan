const seatMap = document.getElementById('seatMap');
const busInfoDiv = document.getElementById('busInfo');
const routeInfoDiv = document.getElementById('routeInfo');
const priceInfo = document.getElementById('priceInfo');
const form = document.getElementById('confirmForm');

const busName = localStorage.getItem('selectedBus') || 'Default Bus';
const busPrice = parseFloat(localStorage.getItem('busPrice')) || 0.00;
const departure = localStorage.getItem('departure') || 'Unknown Departure';
const destination = localStorage.getItem('destination') || 'Unknown Destination';

busInfoDiv.innerHTML = `<span class="bus_name">Bus:</span> ${busName}`;
routeInfoDiv.innerHTML = `<span class="bus_name">Route:</span> ${departure} → ${destination}`;

const totalSeats = 40;
let selectedSeats = [];

const occupiedSeats = new Set();
while (occupiedSeats.size < 12) {
    occupiedSeats.add(Math.floor(Math.random() * totalSeats) + 1);
}

function updatePrice() {
    let total = selectedSeats.length * busPrice;
    priceInfo.textContent = `Total Price: ₹${total}`;

    const button = document.getElementById('submit');
    button.innerHTML = `Pay ₹<strong>${total}</strong>`;

}

function createSeat(number) {
    const seat = document.createElement('div');
    seat.classList.add('seat');
    seat.textContent = number;

    if (occupiedSeats.has(number)) {
        seat.classList.add('occupied');
        seat.title = 'Occupied';
    } else {
        seat.classList.add('available');
        seat.title = 'Available';
        seat.addEventListener('click', () => {
            if (selectedSeats.includes(number)) {
                selectedSeats = selectedSeats.filter(s => s !== number);
                seat.classList.remove('selected');
            } else {
                selectedSeats.push(number);
                seat.classList.add('selected');
            }
            updatePrice();
        });
    }

    return seat;
}

for (let i = 1; i <= totalSeats; i++) {
    seatMap.appendChild(createSeat(i));
}

form.addEventListener('submit', e => {
    e.preventDefault();

    if (selectedSeats.length === 0) {
        alert('Please select at least one seat.');
        return;
    }

    const total = selectedSeats.length * busPrice;

    localStorage.setItem('ticketTotalPrice', total);
    localStorage.setItem('numberOfPassengers', selectedSeats.length);
    localStorage.setItem('selectedSeats', JSON.stringify(selectedSeats));

    selectedSeats = [];
    document.querySelectorAll('.seat.selected').forEach(seat => seat.classList.remove('selected'));
    updatePrice();
    form.reset();

    if (typeof openModal === 'function') {
        openModal(); // only call if function is defined
    }

});

updatePrice();
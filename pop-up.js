
function openModal() {
    const modal = document.getElementById("paymentModal");
    const content = document.getElementById("paymentContent");
    const loading = document.getElementById("loadingScreen");
    const success = document.getElementById("successScreen");
    const btn = document.getElementById("pay-btn");
    const amount = localStorage.getItem('ticketTotalPrice');

    modal.style.display = "flex";
    content.style.display = "block";
    loading.style.display = "none";
    success.style.display = "none";

    btn.innerHTML = `
      <button type="button" onclick="startPayment()" id="p-btn">Pay ₹<strong>${amount}</strong></button>
    `;
    localStorage.removeItem("selectedMethod");
    const options = document.querySelectorAll(".payment-option");
    options.forEach(opt => opt.classList.remove("selected"));
}

function closeModal() {
    document.getElementById("paymentModal").style.display = "none";
}

function selectPaymentMethod(methodName) {
    localStorage.setItem("selectedMethod", methodName);
    const options = document.querySelectorAll(".payment-option");
    options.forEach(opt => opt.classList.remove("selected"));

    const selected = Array.from(options).find(opt =>
        opt.innerText.toLowerCase().includes(methodName.toLowerCase())
    );
    if (selected) selected.classList.add("selected");
}

function startPayment() {
    const amount = localStorage.getItem('ticketTotalPrice');
    const method = localStorage.getItem("selectedMethod");
    if (!method) {
        alert("Please select a payment method first.");
        return;
    }
    else {
        alert("Are you sure, To confirm ticket");
    }

    const content = document.getElementById("paymentContent");
    const loading = document.getElementById("loadingScreen");
    const success = document.getElementById("successScreen");

    content.style.display = "none";
    loading.style.display = "flex";
    document.getElementById('p-btn').style.display = "none";

    setTimeout(() => {
        loading.style.display = "none";
        success.innerHTML = `
<div class="checkmark" aria-hidden="true"></div>
<div style="display=flex;">
    <h2>Rs <strong>${amount}</strong><h2>
    <h3 id="H3">Payment Successful via <strong>${method}</strong>!</h3>
</div
    `;
        success.style.display = "flex";
        if (method === "Google Pay" && method!="Cash On Board") {
            document.getElementById('gpaySound').play();
        }

        else if(method != "Google Pay" && method!="Cash On Board") {
            document.getElementById('paytmSound').play();
        }

        else{
  document.getElementById("H3").innerHTML=`Payment Will be collected on Board! `;
        }
        setTimeout(() => {
            // Get data from localStorage
            const busName = localStorage.getItem('selectedBus') || 'Default Bus';
            const departure = localStorage.getItem("departure");
            const destination = localStorage.getItem("destination");
            const selectedSeats = JSON.parse(localStorage.getItem("selectedSeats") || "[]");
            const total = localStorage.getItem("total");

            // Display alert with the data
            alert(`Ticket booked successfully!\n
Bus: ${busName}
Route: ${departure} → ${destination}
Seat No: ${selectedSeats.join(', ')}
Total Price: ₹${selectedSeats.length * busPrice}`);


            window.location.href = "ticket.html";
        }, 3000);

    }, 3000);
}

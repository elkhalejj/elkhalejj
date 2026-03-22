// --- Screen Management ---
const splash = document.getElementById('splash');
const discover = document.getElementById('discover');
const details = document.getElementById('details');
const btnLetsGo = document.getElementById('btn-lets-go');

if (btnLetsGo) {
    btnLetsGo.addEventListener('click', () => {
        splash.classList.remove('active');
        setTimeout(() => {
            discover.classList.add('active');
        }, 100);
    });
}

// App State
let currentCar = null;

function renderDiscoverCars(filterType = "All") {
    const cars = getCars();
    const grid = document.getElementById('dynamicCarsGrid');
    if (!grid) return;

    grid.innerHTML = '';

    let filteredCars = cars;
    if (filterType !== "All") {
        filteredCars = cars.filter(c => c.type === filterType);
    }

    if (filteredCars.length === 0) {
        grid.innerHTML = `<p style="text-align:center; color: var(--text-sub);">No cars found in this category.</p>`;
        return;
    }

    filteredCars.forEach(car => {
        const div = document.createElement('div');
        div.className = 'car-card';
        div.onclick = () => { openDetails(car.id); };

        div.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${car.image}" alt="${car.name}" class="car-img" onerror="this.src='https://images.unsplash.com/photo-1544839655-32e7c3b889eb'">
                <button class="fav-btn" onclick="event.stopPropagation();"><i class="fa-regular fa-heart"></i></button>
            </div>
            <div class="card-info">
                <h4 class="car-name">${car.name}</h4>
                <div class="car-rating">
                    <i class="fa-solid fa-star"></i> ${(!isNaN(parseFloat(car.rating))) ? parseFloat(car.rating).toFixed(1) : "5.0"}
                </div>
            </div>
            <div class="card-footer">
                <div class="price">
                    <span class="currency">$</span>${car.price}<span class="period">/day</span>
                </div>
                <button class="small-book-btn" onclick="event.stopPropagation(); openDetails('${car.id}')"><i class="fa-solid fa-plus"></i></button>
            </div>
        `;
        grid.appendChild(div);
    });
}

function openDetails(carId) {
    const cars = getCars();
    const drivers = getDrivers();
    const car = cars.find(c => c.id === carId);
    if (!car) return;

    currentCar = car;

    // Assign Driver Data
    const driver = drivers.find(d => d.id === car.driverId) || { name: 'VIP Driver', image: 'https://i.pravatar.cc/150', rating: 5.0 };

    document.getElementById('detail-name').innerText = car.name;
    document.getElementById('detail-img').src = car.image;
    document.getElementById('detail-type').innerText = car.type;
    document.getElementById('detail-engine').innerText = car.engine;
    document.getElementById('detail-speed').innerText = car.speed;
    document.getElementById('detail-seats').innerText = car.seats;

    document.getElementById('detail-price').innerHTML = `$${car.price} <span class="period">/ day</span>`;

    // Update booking modal with driver name if needed
    document.getElementById('bookDriverName') && (document.getElementById('bookDriverName').innerText = driver.name);

    discover.classList.remove('active');
    window.scrollTo(0, 0);
    setTimeout(() => {
        details.classList.add('active');
    }, 50);
}

function closeDetails() {
    details.classList.remove('active');
    setTimeout(() => {
        discover.classList.add('active');
    }, 50);
}

// --- Modal Injection ---
function injectBookingModal() {
    if (document.getElementById('booking-modal')) return;

    const modalHTML = `
        <div id="booking-modal" class="modal-overlay">
            <div class="modal-content dark-card">
                <div class="modal-header">
                    <h3>تأكيد الحجز</h3>
                    <button class="close-modal" onclick="closeBookingModal()"><i class="fa-solid fa-xmark"></i></button>
                </div>
                <form id="expressBookingForm">
                    <div class="form-group">
                        <label>تاريخ الاستلام</label>
                        <input type="date" id="bookDate" required>
                    </div>
                    <div class="form-group">
                        <label>المدة (أيام)</label>
                        <input type="number" id="bookDuration" min="1" value="1" required>
                    </div>
                    <div class="form-group">
                        <label>رقم الواتساب</label>
                        <input type="tel" id="bookPhone" placeholder="01..." required>
                    </div>
                    <div class="form-group">
                        <label>الاسم بالكامل</label>
                        <input type="text" id="bookName" placeholder="أدخل اسمك" required>
                    </div>
                    <p id="bookingStatus"></p>
                    <button type="submit" class="glow-btn full-width">تأكيد عبر واتساب</button>
                </form>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Re-attach form listener after injection
    const newForm = document.getElementById('expressBookingForm');
    if (newForm) {
        newForm.addEventListener('submit', handleBookingSubmit);
    }
}

async function handleBookingSubmit(e) {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const statusMsg = document.getElementById('bookingStatus');

    submitBtn.innerText = 'جاري التجهيز...';
    submitBtn.disabled = true;

    const data = {
        car: currentCar.name,
        service: "بسيارة من الخليج",
        customerName: document.getElementById('bookName').value,
        phone: document.getElementById('bookPhone').value,
        duration: document.getElementById('bookDuration').value,
        pickupDate: document.getElementById('bookDate').value,
    };

    const waMsg = `مرحباً الخليج،%0Aأريد تأكيد حجزي: ${data.car}%0Aالاسم: ${data.customerName}%0Aرقم الهاتف: ${data.phone}%0Aالمدة: ${data.duration} أيام بداية من ${data.pickupDate}`;
    const waNumber = '201111912323';

    statusMsg.innerText = 'تم التوجيه للواتساب...';
    statusMsg.style.color = '#25D366';

    setTimeout(() => {
        window.open(`https://wa.me/${waNumber}?text=${waMsg}`, '_blank');
        closeBookingModal();
        submitBtn.innerText = 'تأكيد عبر واتساب';
        submitBtn.disabled = false;
    }, 1000);
}

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
    injectBookingModal();

    if (document.getElementById('dynamicCarsGrid')) {
        const grid = document.getElementById('dynamicCarsGrid');
        grid.innerHTML = '<p style="text-align:center; color:#fff; width:100%; margin-top:30px;"><i class="fa-solid fa-spinner fa-spin"></i> جاري تحميل أسطول السيارات...</p>';

        const res = await loadDataFromSheet();

        // Filter cars based on page if necessary
        const path = window.location.pathname;
        if (path.includes('wedding.html')) {
            renderDiscoverCars("VIP");
        } else if (path.includes('business.html')) {
            renderDiscoverCars("VIP");
        } else if (path.includes('trips.html')) {
            renderDiscoverCars("Family");
        } else {
            renderDiscoverCars();
        }
    }
});

const bookingDate = document.getElementById('bookingDate');
const bookingTime = document.getElementById('bookingTime');
const whatsappBtn = document.getElementById('whatsappBtn');
const guestName = document.getElementById('guestName');
const guestPhone = document.getElementById('guestPhone');
const guestEmail = document.getElementById('guestEmail');
const serviceType = document.getElementById('serviceType');
const guestMessage = document.getElementById('guestMessage');

if (bookingDate) {
  const today = new Date();
  const minDate = new Date(today);
  minDate.setHours(0, 0, 0, 0);
  bookingDate.min = minDate.toISOString().split('T')[0];
}

function checkBookingState() {
  if (!whatsappBtn || !guestName || !guestPhone || !bookingDate || !bookingTime) return;

  const valid = guestName.value.trim() && guestPhone.value.trim() && bookingDate.value && bookingTime.value;
  whatsappBtn.disabled = !valid;
}

[guestName, guestPhone, bookingDate, bookingTime].forEach((field) => {
  if (!field) return;
  field.addEventListener('input', checkBookingState);
  field.addEventListener('change', checkBookingState);
});

if (whatsappBtn) {
  whatsappBtn.addEventListener('click', function () {
    if (!guestName || !guestPhone || !bookingDate || !bookingTime) return;

    if (!guestName.value.trim() || !guestPhone.value.trim() || !bookingDate.value || !bookingTime.value) {
      alert('Te rugăm să completezi numele, telefonul, data și ora!');
      return;
    }

    const name = guestName.value.trim();
    const phone = guestPhone.value.trim();
    const email = guestEmail && guestEmail.value.trim() ? `Email: ${guestEmail.value.trim()}\n` : '';
    const service = serviceType ? serviceType.value : 'Sesiune de ThetaHealing';
    const messageText = guestMessage && guestMessage.value.trim() ? guestMessage.value.trim() : 'Vreau să rezerv o sesiune.';

    const message = `Bună ziua! Mă numesc ${name}. Vreau să rezerv o ${service} la data de ${bookingDate.value} la ora ${bookingTime.value}. Telefon: ${phone}.\n${email}Mesaj: ${messageText}`;
    const url = `https://wa.me/40768368992?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  });
}

function updateHolidayCountdown() {
  const countdown = document.getElementById('holidayCountdown');
  if (!countdown) return;

  const now = new Date();
  let target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);

  if (now.getMonth() === 11 && now.getDate() === 31) {
    target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
  }

  if (now >= target) {
    countdown.textContent = 'La mulți ani!';
    return;
  }

  const difference = target - now;
  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference / 3600000) % 24);
  const minutes = Math.floor((difference / 60000) % 60);

  countdown.textContent = `${days} zile • ${hours} ore • ${minutes} minute`;
}

function createSnowfall() {
  const snowfall = document.querySelector('.snowfall');
  if (!snowfall || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const fragment = document.createDocumentFragment();
  for (let i = 0; i < 22; i += 1) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.textContent = i % 3 === 0 ? '✦' : '•';
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${5 + Math.random() * 8}px`;
    flake.style.opacity = `${0.25 + Math.random() * 0.55}`;
    flake.style.animationDuration = `${8 + Math.random() * 10}s`;
    flake.style.animationDelay = `${-Math.random() * 18}s`;
    flake.style.setProperty('--drift', `${-40 + Math.random() * 80}px`);
    fragment.appendChild(flake);
  }
  snowfall.appendChild(fragment);
}

updateHolidayCountdown();
setInterval(updateHolidayCountdown, 60000);
createSnowfall();

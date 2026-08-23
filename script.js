const service = document.querySelector('#service');
const date = document.querySelector('#date');
const summary = document.querySelector('#form-summary');
const toast = document.querySelector('#toast');
const times = [...document.querySelectorAll('.time-option')];
const form = document.querySelector('#booking-form');
const bookingResult = document.querySelector('#booking-result');
const whatsappMessage = document.querySelector('#whatsapp-message');
const copyMessage = document.querySelector('#copy-message');
const DEMO_MODE = true;
const DEMO_WHATSAPP_NUMBER = '51999999999';
const today = new Date();
today.setDate(today.getDate() + 1);
date.min = today.toISOString().slice(0, 10);
date.value = today.toISOString().slice(0, 10);
let selectedTime = '';

function updateSummary() {
  const dateLabel = date.value ? new Date(`${date.value}T12:00:00`).toLocaleDateString('es-PE', {weekday:'short', day:'numeric', month:'short'}) : '';
  if (service.value && selectedTime && dateLabel) {
    summary.textContent = `${service.value} · ${dateLabel} · ${selectedTime}`;
    summary.classList.add('ready');
  } else {
    summary.textContent = 'Selecciona servicio, fecha y hora para ver el resumen.';
    summary.classList.remove('ready');
  }
}
service.addEventListener('change', updateSummary);
date.addEventListener('change', updateSummary);
times.forEach(button => button.addEventListener('click', () => {
  times.forEach(item => item.classList.remove('selected'));
  button.classList.add('selected');
  selectedTime = button.dataset.time;
  updateSummary();
}));
document.querySelectorAll('.choose-service').forEach(button => button.addEventListener('click', () => {
  const option = [...service.options].find(item => item.textContent.startsWith(button.dataset.service));
  if (option) service.value = option.value;
  document.querySelector('#reservar').scrollIntoView({behavior:'smooth'});
  updateSummary();
}));
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!selectedTime) {
    toast.textContent = 'Elige un horario para continuar.';
  } else {
    const dateLabel = new Date(`${date.value}T12:00:00`).toLocaleDateString('es-PE', {weekday:'long', day:'numeric', month:'long'});
    const message = `Hola, quiero reservar ${service.value} el ${dateLabel} a las ${selectedTime}.`;
    whatsappMessage.textContent = message;
    bookingResult.hidden = false;
    toast.textContent = DEMO_MODE ? 'Demo: mensaje listo para copiar.' : 'Abriendo WhatsApp…';
    if (!DEMO_MODE) window.open(`https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  }
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
});
copyMessage.addEventListener('click', async () => {
  await navigator.clipboard?.writeText(whatsappMessage.textContent);
  toast.textContent = 'Mensaje copiado.';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
});
updateSummary();

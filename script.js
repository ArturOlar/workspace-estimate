const step1 = document.getElementById('step-1');
const step2 = document.getElementById('step-2');
const prefs = document.getElementById('preferences');
const prefsDetails = document.getElementById('preferences-details');

function show(step) {
  step1.hidden = step !== 1;
  step2.hidden = step !== 2;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.getElementById('form-contact').addEventListener('submit', (e) => {
  e.preventDefault();
  if (e.target.reportValidity()) show(2);
});

document.getElementById('back').addEventListener('click', () => show(1));

prefs.addEventListener('change', () => {
  prefsDetails.hidden = prefs.value !== 'yes';
});

document.getElementById('form-requirements').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you! Your request has been submitted.');
});

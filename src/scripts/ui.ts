/** Small UI behaviour: close the mobile menu on navigation, fake the sign-up. */

const menu = document.getElementById('menu');
menu?.addEventListener('click', (event) => {
  if ((event.target as HTMLElement).closest('a')) menu.hidePopover();
});

const form = document.querySelector<HTMLFormElement>('[data-signup]');
const status = document.getElementById('signup-status');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const input = form.elements.namedItem('email') as HTMLInputElement;
  if (!status) return;
  if (!input.checkValidity()) {
    input.setAttribute('aria-invalid', 'true');
    status.textContent = 'Please enter a valid email address.';
    input.focus();
    return;
  }
  input.removeAttribute('aria-invalid');
  // Concept site: nothing is sent anywhere.
  status.textContent = status.dataset.done ?? '';
  form.reset();
});
export {};

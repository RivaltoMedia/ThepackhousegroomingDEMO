for (const input of document.querySelectorAll('.ba input')) {
  const set = () => input.parentElement.style.setProperty('--p', input.value + '%');
  input.addEventListener('input', set);
  set();
}

const dropdownBtn = document.getElementById('dropdownBtn');
const dropdownContent = document.getElementById('dropdownContent');
dropdownBtn.addEventListener('click', () => {
  dropdownContent.style.display =
    dropdownContent.style.display === 'block' ? 'none' : 'block';
});

const openModal = document.getElementById('openModal');
const closeModal = document.getElementById('closeModal');
const modal = document.getElementById('myModal');

openModal.addEventListener('click', () => modal.style.display = 'flex');
closeModal.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', (e) => {
  if (e.target === modal) modal.style.display = 'none';
});

const form = document.getElementById('myForm');
const errorMsg = document.getElementById('errorMsg');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();

  if (name === '' || email === '') {
    errorMsg.textContent = "All fields are required!";
    return;
  }

  if (!email.includes('@') || !email.includes('.')) {
    errorMsg.textContent = "Please enter a valid email!";
    return;
  }

  errorMsg.textContent = "";
  alert("Form submitted successfully!");
  form.reset();
});
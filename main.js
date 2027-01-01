const form = document.querySelector('form');
const labelusername = document.createElement('label');
labelusername.textContent = 'username: ';
const usernameInput = document.createElement('input');
usernameInput.type = 'text';
const labelemail = document.createElement('label');
labelemail.textContent = 'email: ';
const emailInput = document.createElement('input');
emailInput.type = 'email';
const labelbirthdate = document.createElement('label');
labelbirthdate.textContent = 'birthdate: ';
const birthdateInput = document.createElement('input');
birthdateInput.type = 'date';
const labelpicture = document.createElement('label');
labelpicture.textContent = 'picture: ';
const pictureInput = document.createElement('input');
pictureInput.type = 'file';
pictureInput.accept = 'image/*';
const submitButton = document.createElement('button');
submitButton.textContent = 'Submit';
submitButton.type = 'submit';

usernameInput.required = true;
emailInput.required = true;
birthdateInput.required = true;
pictureInput.required = true;




labelusername.appendChild(usernameInput);
labelemail.appendChild(emailInput);
labelbirthdate.appendChild(birthdateInput);
labelpicture.appendChild(pictureInput);
form.appendChild(labelusername);
form.appendChild(labelemail);
form.appendChild(labelbirthdate);
form.appendChild(labelpicture);
form.appendChild(submitButton);

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!isValidEmail(emailInput.value)) {
    alert('Please enter a valid email address');
    return;
  }
});

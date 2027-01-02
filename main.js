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

async function compressImage(file) {
  const options = {
    maxSizeMB: 0.5,          
    maxWidthOrHeight: 800,  
    fileType: 'image/jpeg', 
    useWebWorker: true      
  };
  return await imageCompression(file, options);
}

async function addUser() {
    const file=pictureInput.files[0];
    if(!file) {
        alert('Please select a picture.');
        return;
    }

    const email=emailInput.value.trim();
    if(!isValidEmail(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    try {

    const compressedPicture = await compressImage(file);
    const fileName = file.name.replace(/\.[^.]+$/, '.jpg');

    const formData = new FormData();
    formData.append('username', usernameInput.value);
    formData.append('email', email);
    formData.append('birthdate', birthdateInput.value);
    formData.append('picture', compressedPicture, fileName);
    const response = await fetch('https://localhost:5074/api/users', {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();
    console.log('User created:', data);
    form.reset();
  } catch (error) {
    console.error('Error creating user:', error);
    alert('Failed to create user.');
  }

}

// 4. חיבור לטופס בלחיצה על Submit
form.addEventListener('submit', (e) => {
  e.preventDefault();
  addUser();
});


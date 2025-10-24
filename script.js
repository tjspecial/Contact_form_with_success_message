const form = document.getElementById('form');

//Names and Email Inputs
const firstName = document.getElementById('firstname');
const lastName = document.getElementById('lastname');
const emailInput = document.getElementById('email');

//Radio Button Inputs
const radioInputs = document.querySelectorAll('.radio-input');
const queryType = document.getElementsByName('query-type');

//Textarea Input
const messageInput = document.getElementById('message');

//Checkbox Input
const checkboxInput = document.getElementById('consent');

//Error message elements
const firstNameError = document.getElementById('firstname-error');
const lastNameError = document.getElementById('lastname-error');
const emailError = document.getElementById('email-error');
const radioError = document.getElementById('radio-error');
const messageError = document.getElementById('message-error');
const checkboxError = document.getElementById('checkbox-error');

//Success message element
const successMessage = document.querySelector('.success-message');



//Forms submission event
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    validateInputs(data);
})

function validateInputs(data) {
    let err = 0;

    //First Name Validation
    if (data.firstname.trim() === '')  {
        firstNameError.style.display = 'block';
        firstName.style.border = '1px solid hsl(0, 66%, 54%)';
        err++;
    } else {
        firstNameError.style.display = 'none';
        firstName.style.border = '';
    }

    //Last Name Validation
    if (data.lastname.trim() === '') {
        lastNameError.style.display = 'block';
        lastName.style.border = "1px solid hsl(0, 66%, 54%)";
        err++;
    } else {
        lastNameError.style.display = 'none';
        lastName.style.border = '';
    }

    //Email Validation
    if (data.email.trim() === '' || !emailInput.validity.valid) {
        emailError.style.display = 'block';
        emailInput.style.border = '1px solid hsl(0, 66%, 54%)';
        err++;
    } else {
        emailError.style.display = 'none';
        emailInput.style.border = '';
    }

    //Radio Button Validation
    let radioChecked = false;
    radioInputs.forEach((radio) => {
        if (radio.checked) {
            radioChecked = true;
        } 
    })

    if (!radioChecked) {
        radioError.style.display = 'block';
        err++;
    } else {
        radioError.style.display = 'none';
    }

    //Message Validation
    if (data.message.trim() === '') {
        messageError.style.display = 'block';
        messageInput.style.border = '1px solid hsl(0, 66%, 54%)';
        err++;
    } else {
        messageError.style.display = 'none';
        messageInput.style.border = '';
    }

    //Checkbox Validation
    if (!checkboxInput.checked) {
        checkboxError.style.display = 'block';
        err++;
    } else {
        checkboxError.style.display = 'none';
    }

    //If no errors, submit the form (here we just log the data)
    if (err === 0) {
        successMessage.style.display = 'block';
    }
}
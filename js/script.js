// Show main test options based on sub-topic selection
const testCategory = document.getElementById('test-category');
const mainTestsContainer = document.getElementById('main-tests-container');
const mainTestsSelect = document.getElementById('main-tests');

const testOptions = {
    cbc: ['CBC Full Report', 'Widal Test', 'ESR Test'],
    covid: ['Covid RT-PCR', 'Covid Antigen', 'Covid Antibodies'],
    biochemical: ['SGOT SGPT', 'Urea Creatinine', 'Calcium, Sodium, Potassium'],
    profiles: ['Lipid Profile', 'Liver Function Test', 'Thyroid Profile']
};

testCategory.addEventListener('change', () => {
    const selected = testCategory.value;
    mainTestsSelect.innerHTML = '<option value="">-- Select Main Test or Skip --</option>';

    if (testOptions[selected]) {
        testOptions[selected].forEach(opt => {
            const optionElement = document.createElement('option');
            optionElement.value = opt;
            optionElement.textContent = opt;
            mainTestsSelect.appendChild(optionElement);
        });
        mainTestsContainer.style.display = 'block';
    } else {
        mainTestsContainer.style.display = 'none';
    }
});

// WhatsApp form submission
const form = document.querySelector('.appointment-form');
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent default form submission

    const name = document.getElementById('name').value.trim();
    const age = document.getElementById('age').value.trim();
    const sex = document.getElementById('sex').value.trim();
    const whatsapp = document.getElementById('whatsapp').value.trim();
    const email = document.getElementById('email').value.trim();
    const testCategoryVal = document.getElementById('test-category').value.trim();
    const mainTestVal = document.getElementById('main-tests').value.trim();

    if (!whatsapp) {
        alert("WhatsApp number is required!");
        return;
    }

    // Construct the message
    let message = `*New Appointment Request*\n`;
    message += `Name: ${name}\n`;
    message += `Age: ${age}\n`;
    message += `Sex: ${sex}\n`;
    message += `WhatsApp: ${whatsapp}\n`;
    if (email) message += `Email: ${email}\n`;
    if (testCategoryVal) message += `Test Category: ${testCategoryVal}\n`;
    if (mainTestVal) message += `Main Test: ${mainTestVal}`;

    // Encode the message
    const encodedMessage = encodeURIComponent(message);

    // Replace the phone number with your clinic WhatsApp number
const clinicWhatsAppNumber = "918516837638";
const whatsappURL = `https://wa.me/${clinicWhatsAppNumber}?text=${encodedMessage}`;


    // Open WhatsApp link in a new tab
    window.open(whatsappURL, '_blank');
});

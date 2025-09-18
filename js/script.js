// Event listener example
        const button = document.querySelector('#buttn');
        button.addEventListener('click', () => {
            alert('Button Clicked!');
        });// end of addEventListener function
        
    // Form validation example 
    // Prevent default action 
    const form = document.querySelector('#myForm');
    form.addEventListener('submit', (event) => {
        event.preventDefault();  // Prevents the default form submission
        alert('Form submission prevented!');
    })

    // Modal functionality
    const openModalBtn = document.querySelector('#openModal');
    const closeModalBtn = document.querySelector('#closeModal');
    const modal = document.querySelector('#modal');
    const modalText = document.querySelector('#modalText');
    openModalBtn.addEventListener('click', () => {
        modal.style.display = 'flex';
        modalText.textContent = 'This is a modal dialog!';
    });
    closeModalBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Slider control example
    const slider = document.querySelector('#slider');
    const sliderValue = document.querySelector('#sliderValue');
    slider.addEventListener('input', () => {
        sliderValue.textContent = slider.value;
    });

// Toggle visibility example 
    const toggleBtn = document.querySelector('#toggleBtn');
    const toggleText = document.querySelector('#toggleText');
    toggleBtn.addEventListener('click', () => {
        if (toggleText.style.display === 'none') {
            toggleText.style.display = 'block';
        } else {
            toggleText.style.display = 'none';
        }
    });


    // Full form validation example
    const fullForm = document.querySelector('#fullForm');
    fullForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent form submission
        const name = document.querySelector('#name').value;
        const email = document.querySelector('#email').value;
        const password = document.querySelector('#password').value;
        if (name && email && password) {
            alert('Form submitted successfully!');
        } else {
            alert('Please fill in all fields.');
        }
    });

    // Real-time feedback example
    const realTimeInput = document.querySelector('#realTimeInput');
    const realTimeOutput = document.querySelector('#realTimeOutput');
    realTimeInput.addEventListener('input', () => {
        realTimeOutput.textContent = `You typed: ${realTimeInput.value}`;
    });

    // Custom validation with setCustomValidity
    const customForm = document.querySelector('#customForm');
    const customInput = document.querySelector('#customInput');
    customInput.addEventListener('input', () => {
        if (customInput.value.toLowerCase() !== 'hello') {
            customInput.setCustomValidity("Input must be 'hello'");
        } else {
            customInput.setCustomValidity('');
        }
    });
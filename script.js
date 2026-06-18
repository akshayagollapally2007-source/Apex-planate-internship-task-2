document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const formSuccess = document.getElementById('formSuccess');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); 
        
        let isValid = true;
        
        nameError.textContent = '';
        emailError.textContent = '';
        formSuccess.textContent = '';
        if (nameInput.value.trim() === '') {
            nameError.textContent = 'Name is required.';
            isValid = false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value.trim() === '') {
            emailError.textContent = 'Email is required.';
            isValid = false;
        } else if (!emailRegex.test(emailInput.value.trim())) {
            emailError.textContent = 'Please enter a valid email address.';
            isValid = false;
        }
        if (isValid) {
            formSuccess.textContent = 'Form submitted successfully!';
            contactForm.reset();
        }
    });
    const todoInput = document.getElementById('todoInput');
    const addTodoBtn = document.getElementById('addTodoBtn');
    const todoList = document.getElementById('todoList');

    function addTask() {
        const taskText = todoInput.value.trim();
        
        if (taskText === '') return; 
        const li = document.createElement('li');
        const span = document.createElement('span');
        const deleteBtn = document.createElement('button');
        span.textContent = taskText;
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'btn-delete';
        deleteBtn.addEventListener('click', () => {
            todoList.removeChild(li);
        });
        li.appendChild(span);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
        todoInput.value = '';
    }
    addTodoBtn.addEventListener('click', addTask);
    
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
});
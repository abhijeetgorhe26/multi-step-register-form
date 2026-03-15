import { register } from './logic.js';

// Elements
const btn1 = document.getElementById('continue-btn1');
const btn2 = document.getElementById('continue-btn2');
const topicOptions = document.querySelectorAll('.topic-option');

// --- Step 1 Logic ---
if (btn1) {
    btn1.addEventListener('click', function () {
        const valueInput = register();
        if (!valueInput) return;
        localStorage.setItem('userRegistration', JSON.stringify(valueInput));
        window.location.href = 'step2.html';
    });
}

// --- Step 2 Logic ---
let selectedTopics = [];

if (topicOptions.length > 0) {
    topicOptions.forEach(option => {
        option.addEventListener('click', () => {
            option.classList.toggle('selected'); // Toggle visual selection
            const val = option.getAttribute('data-value');

            if (selectedTopics.includes(val)) {
                selectedTopics = selectedTopics.filter(t => t !== val);
            } else {
                selectedTopics.push(val);
            }
        });
    });
}

if (btn2) {
    btn2.addEventListener('click', () => {
        if (selectedTopics.length === 0) {
            alert("Please select at least one topic");
            return;
        }

        // 1. Get the data, or create an empty object if Step 1 was skipped
        const rawData = localStorage.getItem('userRegistration');
        const data = rawData ? JSON.parse(rawData) : { name: "Guest", email: "Unknown" };

        // 2. Now you can safely set the properties
        data.topics = selectedTopics;

        // 3. Save it back
        localStorage.setItem('userRegistration', JSON.stringify(data));
        window.location.href = 'step3.html';
    });
}

// --- Step 3 Logic ---
if (window.location.pathname.includes('step3.html')) {
    const finalData = JSON.parse(localStorage.getItem('userRegistration'));
    if (finalData) {
        document.getElementById('summary-name').textContent = finalData.name;
        document.getElementById('summary-email').textContent = finalData.email;

        const list = document.getElementById('summary-topics');
        finalData.topics.forEach(topic => {
            const li = document.createElement('li');
            li.textContent = topic;
            list.appendChild(li);
        });
    }

    document.getElementById('confirm-btn')?.addEventListener('click', () => {
        alert("Success! Registration Completed.");
        localStorage.clear();
        window.location.href = 'step1.html';
    });
}
// --- API CHECKER LOGIC ---
document.addEventListener('DOMContentLoaded', () => {
    const urlInput = document.getElementById('urlInput');
    const checkButton = document.getElementById('checkBtn');
    const resultContainer = document.getElementById('result-container');
    const resultText = document.getElementById('result-text');

    const API_ENDPOINT = "https://netdefend-api.onrender.com/check";

    function checkUrl() {
        const urlToCheck = urlInput.value.trim();
        if (!urlToCheck) {
            resultText.textContent = 'Please enter a URL.';
            resultContainer.style.backgroundColor = '#fff3cd'; // Yellow
            return;
        }

        resultText.textContent = 'Checking...';
        resultContainer.style.backgroundColor = '#e2e3e5'; // Gray

        fetch(API_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: urlToCheck }),
        })
        .then(response => response.json())
        .then(data => {
            if (data.is_phishing) {
                resultText.textContent = `Warning! Phishing Detected. Reasons: ${data.reasons.join(', ')}`;
                resultContainer.style.backgroundColor = '#f8d7da'; // Red
            } else {
                resultText.textContent = 'This site looks safe.';
                resultContainer.style.backgroundColor = '#d4edda'; // Green
            }
        })
        .catch(error => {
            console.error('Error:', error);
            resultText.textContent = 'Could not check site. API error.';
            resultContainer.style.backgroundColor = '#fff3cd'; // Yellow
        });
    }

    checkButton.addEventListener('click', checkUrl);
    
    urlInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            checkUrl();
        }
    });
});


// --- CLICK ANIMATION LOGIC ---
document.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    document.body.appendChild(ripple);

    ripple.style.left = `${e.clientX - ripple.offsetWidth / 2}px`;
    ripple.style.top = `${e.clientY - ripple.offsetHeight / 2}px`;

    ripple.addEventListener('animationend', () => {
        ripple.remove();
    });
});
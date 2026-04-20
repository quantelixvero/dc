// Context-Aware UI (Dynamic Theming)
function applyDynamicTheme() {
    const hour = new Date().getHours();
    const body = document.body;
    body.classList.remove('theme-morning', 'theme-evening', 'theme-night');
    
    if (hour >= 6 && hour < 16) {
        body.classList.add('theme-morning');
    } else if (hour >= 16 && hour < 20) {
        body.classList.add('theme-evening');
    } else {
        body.classList.add('theme-night');
    }
}
applyDynamicTheme(); // Run on load

// Skeleton Screens removal
window.addEventListener('load', () => {
    setTimeout(() => {
        const skeletonOverlay = document.getElementById('skeletonOverlay');
        if(skeletonOverlay) {
            skeletonOverlay.style.opacity = '0';
            setTimeout(() => skeletonOverlay.style.display = 'none', 500);
        }
        document.body.classList.remove('skeleton-active');
        initChart(); // Initialize chart after loading
    }, 2000); // 2 second simulated load for skeleton effect
});

// Custom Cursor
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});
document.querySelectorAll('a, button, input, select, .cmd-item').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});

// Command Palette (Ctrl+K or Cmd+K)
const cmdPalette = document.getElementById('cmdPalette');
const cmdInput = document.getElementById('cmdInput');
const cmdResults = document.getElementById('cmdResults');

const searchData = [
    { title: "Physics Department (বিজ্ঞান স্কুল)", link: "#about" },
    { title: "HSC Class Routine (রুটিন)", link: "#utilities" },
    { title: "Hostel Seat Tracker (আবাসিক হল)", link: "#utilities" },
    { title: "Admission Statistics (সাফল্যের ড্যাশবোর্ড)", link: "#dashboard" },
    { title: "Lecture Notes & Resources (লাইব্রেরি)", link: "#resources" },
    { title: "Principal Message", link: "#home" }
];

function toggleCmdPalette() {
    cmdPalette.classList.toggle('active');
    if (cmdPalette.classList.contains('active')) {
        cmdInput.focus();
        cmdInput.value = '';
        cmdResults.innerHTML = '';
    }
}

document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        toggleCmdPalette();
    }
    if (e.key === 'Escape' && cmdPalette.classList.contains('active')) {
        toggleCmdPalette();
    }
});

function handleCmdSearch() {
    const query = cmdInput.value.toLowerCase();
    cmdResults.innerHTML = '';
    if (!query) return;

    const filtered = searchData.filter(item => item.title.toLowerCase().includes(query));
    if (filtered.length === 0) {
        cmdResults.innerHTML = '<div class="cmd-item">No results found</div>';
        return;
    }

    filtered.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cmd-item';
        div.innerText = item.title;
        div.onclick = () => {
            window.location.href = item.link;
            toggleCmdPalette();
        };
        cmdResults.appendChild(div);
    });
}

// Data Visualization (Chart.js)
function initChart() {
    const ctx = document.getElementById('successChart');
    if(!ctx) return;
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['2021', '2022', '2023', '2024', '2025'],
            datasets: [
                {
                    label: 'Dhaka University (DU)',
                    data: [150, 180, 210, 240, 290],
                    borderColor: '#3498db',
                    tension: 0.4,
                    fill: false
                },
                {
                    label: 'BUET',
                    data: [40, 55, 60, 85, 110],
                    borderColor: '#e74c3c',
                    tension: 0.4,
                    fill: false
                },
                {
                    label: 'Medical Colleges',
                    data: [90, 110, 130, 160, 200],
                    borderColor: '#2ecc71',
                    tension: 0.4,
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { labels: { color: getComputedStyle(document.body).getPropertyValue('--text-main') } }
            },
            scales: {
                x: { ticks: { color: '#666' } },
                y: { ticks: { color: '#666' } }
            }
        }
    });
}

// Terminal Interface (Dev Mode)
const terminal = document.getElementById('devTerminal');
const terminalBody = document.getElementById('terminalBody');
const terminalInput = document.getElementById('terminalInput');

function toggleTerminal() {
    terminal.classList.toggle('open');
    if(terminal.classList.contains('open')) {
        terminalInput.focus();
    }
}

function handleTerminal(e) {
    if (e.key === 'Enter') {
        const cmd = terminalInput.value.trim().toLowerCase();
        printTerminal(`<span style="color:#00ff00">root@dc:~#</span> ${cmd}`);
        
        if (cmd === 'help') {
            printTerminal('Available commands: <br> - get -student -info <br> - clear <br> - theme toggle <br> - exit');
        } else if (cmd === 'get -student -info') {
            printTerminal('Fetching...<br>Total Students: 17,231<br>Undergrad: 13,336<br>Postgrad: 1,545');
        } else if (cmd === 'clear') {
            terminalBody.innerHTML = '';
        } else if (cmd === 'theme toggle') {
            document.body.classList.toggle('theme-night');
            printTerminal('Theme toggled. Override applied.');
        } else if (cmd === 'exit') {
            toggleTerminal();
        } else if (cmd !== '') {
            printTerminal(`Command not found: ${cmd}`);
        }
        
        terminalInput.value = '';
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }
}

function printTerminal(text) {
    const p = document.createElement('p');
    p.innerHTML = text;
    terminalBody.appendChild(p);
}

// Scroll Animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});
document.querySelectorAll('.scroll-anim').forEach((el) => observer.observe(el));

// Parallax Effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxBg = document.querySelector('.parallax-bg');
    if(parallaxBg) {
        parallaxBg.style.transform = `translateY(${scrolled * 0.4}px) scale(1.1)`;
    }
});

// GPA Calculator
function calculateAdmission() {
    let ssc = parseFloat(document.getElementById("sscGpa").value) || 0;
    let hsc = parseFloat(document.getElementById("hscGpa").value) || 0;
    let resultText = document.getElementById("calcResult");
    
    if (ssc === 0 || hsc === 0) {
        resultText.innerText = "দয়া করে সঠিক জিপিএ ইনপুট দিন।";
        return;
    }
    
    let total = ssc + hsc;
    if (total >= 9.5) {
        resultText.innerText = "আপনার ভর্তির সম্ভাবনা: ৯৫% (খুবই ভালো)";
        resultText.style.color = "#2ecc71";
    } else if (total >= 8.5) {
        resultText.innerText = "আপনার ভর্তির সম্ভাবনা: ৭০% (ভালো)";
        resultText.style.color = "#f39c12";
    } else {
        resultText.innerText = "আপনার ভর্তির সম্ভাবনা: ৪০% (প্রতিযোগিতাপূর্ণ)";
        resultText.style.color = "#e74c3c";
    }
}

// Routine Toggle
function showRoutine() {
    let select = document.getElementById("routineSelect").value;
    let display = document.getElementById("routineDisplay");
    
    if (select === "honours1") {
        display.innerHTML = `
            <table class="data-table" style="width:100%; text-align:left;">
                <tr><th>Time</th><th>Subject</th><th>Room</th></tr>
                <tr><td>09:00 AM</td><td>Physics</td><td>101</td></tr>
                <tr><td>10:00 AM</td><td>Chemistry</td><td>Lab 2</td></tr>
                <tr><td>11:00 AM</td><td>Math</td><td>105</td></tr>
            </table>
        `;
    } else {
        display.innerHTML = `<p class="text-muted">সিলেক্ট করুন</p>`;
    }
}

// AI Chatbot with Gemini API
const GEMINI_API_KEY = 'AIzaSyBllhvyP5fpGojzKZbm2CRf6qetzPiu6CU';
const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=' + GEMINI_API_KEY;

function toggleChatbot() {
    document.getElementById('chatbot-container').classList.toggle('open');
}

function handleChatEnter(e) {
    if (e.key === 'Enter') {
        sendChatMessage();
    }
}

async function sendChatMessage() {
    const inputField = document.getElementById('chatInput');
    const message = inputField.value.trim();
    if (!message) return;
    
    // Add user message
    addMessageToChat(message, 'user-msg');
    inputField.value = '';
    
    // Show typing indicator
    const typingId = addMessageToChat('চিন্তা করছে...', 'bot-msg');
    
    try {
        const response = await fetch(GEMINI_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: message }] }],
                systemInstruction: {
                    parts: [{ text: "You are the official AI Assistant for Dhaka College in Bangladesh. Your name is 'Dhaka College AI'. Reply in Bengali. Be extremely polite, helpful, and knowledgeable about Dhaka College's history (established 1841), departments, hostels, and admission rules. Keep answers short and precise." }]
                }
            })
        });
        
        const data = await response.json();
        
        // Remove typing indicator
        document.getElementById(typingId).remove();
        
        if (data.candidates && data.candidates[0].content.parts[0].text) {
            const botReply = data.candidates[0].content.parts[0].text;
            addMessageToChat(botReply, 'bot-msg');
            speakText(botReply); // Speak the reply if possible
        } else {
            addMessageToChat('দুঃখিত, আমি এই মুহূর্তে উত্তর দিতে পারছি না।', 'bot-msg');
        }
        
    } catch (error) {
        document.getElementById(typingId).remove();
        addMessageToChat('সার্ভার এরর! দয়া করে আবার চেষ্টা করুন।', 'bot-msg');
    }
}

function addMessageToChat(text, className) {
    const messagesContainer = document.getElementById('chatbot-messages');
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message ' + className;
    msgDiv.id = 'msg-' + Date.now(); // unique ID
    
    // Simple markdown parsing for bold text
    const formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    msgDiv.innerHTML = formattedText;
    
    messagesContainer.appendChild(msgDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    return msgDiv.id;
}

// Web Speech API for Voice Recognition
function startVoiceRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        alert("আপনার ব্রাউজার ভয়েস কমান্ড সাপোর্ট করে না।");
        return;
    }
    
    const recognition = new SpeechRecognition();
    recognition.lang = 'bn-BD'; // Bengali language
    const voiceBtn = document.getElementById('voiceBtn');
    
    recognition.onstart = function() {
        voiceBtn.classList.add('recording');
        document.getElementById('chatInput').placeholder = "শুনছি...";
    };
    
    recognition.onspeechend = function() {
        recognition.stop();
        voiceBtn.classList.remove('recording');
        document.getElementById('chatInput').placeholder = "আপনার প্রশ্ন লিখুন...";
    };
    
    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript;
        document.getElementById('chatInput').value = transcript;
        sendChatMessage();
    };
    
    recognition.start();
}

// Text-to-Speech
function speakText(text) {
    if ('speechSynthesis' in window) {
        // Strip markdown before speaking
        const cleanText = text.replace(/\*\*(.*?)\*\*/g, '$1');
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.lang = 'bn-BD';
        window.speechSynthesis.speak(utterance);
    }
}

// Draggable Sticky Notes Logic
const notes = document.querySelectorAll('.sticky-note');
let activeNote = null;
let currentX;
let currentY;
let initialX;
let initialY;
let xOffset = 0;
let yOffset = 0;

notes.forEach(note => {
    note.addEventListener('mousedown', dragStart);
    note.addEventListener('mouseup', dragEnd);
    note.addEventListener('mousemove', drag);
    // Random tilt on load
    note.style.setProperty('--random', Math.random());
});

function dragStart(e) {
    activeNote = this;
    const style = window.getComputedStyle(activeNote);
    const matrix = new WebKitCSSMatrix(style.transform);
    xOffset = matrix.m41 || 0;
    yOffset = matrix.m42 || 0;
    
    initialX = e.clientX - xOffset;
    initialY = e.clientY - yOffset;
    
    // Bring to front
    notes.forEach(n => n.style.zIndex = '1');
    activeNote.style.zIndex = '10';
}

function dragEnd(e) {
    initialX = currentX;
    initialY = currentY;
    activeNote = null;
}

function drag(e) {
    if (activeNote) {
        e.preventDefault();
        currentX = e.clientX - initialX;
        currentY = e.clientY - initialY;
        xOffset = currentX;
        yOffset = currentY;
        setTranslate(currentX, currentY, activeNote);
    }
}

function setTranslate(xPos, yPos, el) {
    // Keep the random rotation while dragging
    const randomTilt = el.style.getPropertyValue('--random');
    el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0) rotate(calc(-3deg + 6deg * ${randomTilt}))`;
}

// Easter Eggs (Secret Codes)
let secretBuffer = '';
const hackCode = 'hack';
const dhakaCode = 'dhaka';

window.addEventListener('keydown', (e) => {
    // Ignore if typing in input
    if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;
    
    secretBuffer += e.key.toLowerCase();
    
    // Check Hacker Mode
    if (secretBuffer.includes(hackCode)) {
        document.body.classList.toggle('hacker-mode');
        secretBuffer = '';
        if(document.body.classList.contains('hacker-mode')) {
            alert('HACKER MODE INITIATED: Welcome to the Matrix.');
            if(window.terminal) document.getElementById('devTerminal').classList.add('open');
            if(typeof printTerminal === 'function') printTerminal('<span style="color:#00ff00">SYSTEM COMPROMISED. OVERRIDE ACCEPTED.</span>');
        } else {
            alert('SYSTEM RESTORED.');
        }
    }
    
    // Check Confetti (Dhaka)
    if (secretBuffer.includes(dhakaCode)) {
        fireConfetti();
        secretBuffer = '';
    }
    
    // Keep buffer small
    if (secretBuffer.length > 20) {
        secretBuffer = secretBuffer.substring(secretBuffer.length - 10);
    }
});

function fireConfetti() {
    var duration = 3000;
    var end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#0a192f', '#d4af37']
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#0a192f', '#d4af37']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

// Mock Google Login for UI Demonstration
function mockGoogleLogin() {
    const authContainer = document.getElementById('authContainer');
    
    // Simulate API delay
    const loginBtn = document.getElementById('loginBtn');
    loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> লগইন হচ্ছে...';
    
    setTimeout(() => {
        // Replace button with User Profile Mockup
        authContainer.innerHTML = `
            <div class="user-profile">
                <img src="https://ui-avatars.com/api/?name=Adib+Student&background=d4af37&color=000" alt="User Avatar" class="user-avatar">
                <span class="user-name">Hello, Adib!</span>
                <button onclick="mockLogout()" class="logout-btn"><i class="fas fa-sign-out-alt"></i></button>
            </div>
        `;
        
        // Throw some confetti on successful login!
        if(typeof fireConfetti === 'function') fireConfetti();
        
        // Welcome message in AI Chatbot
        if(typeof addMessageToChat === 'function') {
            document.getElementById('chatbot-container').classList.add('open');
            addMessageToChat('স্বাগতম আদিব! আপনি সফলভাবে গুগল অ্যাকাউন্ট দিয়ে লগইন করেছেন।', 'bot-msg');
            if(typeof speakText === 'function') speakText('স্বাগতম আদিব! আপনি সফলভাবে গুগল অ্যাকাউন্ট দিয়ে লগইন করেছেন।');
        }
        
    }, 1500);
}

function mockLogout() {
    const authContainer = document.getElementById('authContainer');
    authContainer.innerHTML = `<button class="login-btn" id="loginBtn" onclick="mockGoogleLogin()"><i class="fab fa-google"></i> লগইন</button>`;
}

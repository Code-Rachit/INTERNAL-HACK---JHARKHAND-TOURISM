// AI itinerary planner with location-based plans
const plansDB = {
  Netarhat: [
    "Sunrise viewpoint hike",
    "Visit Netarhat Dam",
    "Village cultural tour",
    "Stargazing night"
  ],
  Betla: [
    "Safari in Betla National Park",
    "Butterfly garden visit",
    "Boat rides on Palpala river"
  ],
  Deoghar: [
    "Visit Baidyanath Temple",
    "Local street food tour",
    "Attend evening Aarti"
  ],
  Patratu: [
    "Explore Patratu Valley",
    "Visit Patratu Dam",
    "Photography at sunset spots"
  ],
  default: [
    "Explore local landmarks and eco spots",
    "Engage with tribal crafts & markets",
    "Participate in cultural events",
    "Enjoy authentic Jharkhand cuisine"
  ]
};

document.getElementById('itinerary-form').onsubmit = function(event){
  event.preventDefault();
  const destination = event.target[0].value.trim();
  const date = event.target[1].value;
  const days = event.target[2].value;
  const result = document.getElementById('itinerary-result');

  const placePlan = plansDB[destination] || plansDB.default;
  let planItems = placePlan.map(item => `<li>${item}</li>`).join('');

  result.innerHTML = `
    <div>
      <h3>Your Personalized Itinerary for ${destination}</h3>
      <p><strong>Travel Date:</strong> ${date}</p>
      <p><strong>Duration:</strong> ${days} day${days > 1 ? 's' : ''}</p>
      <ul>${planItems}</ul>
      <p style="font-style: italic; color: #2c6e49;">
        For more details, chat with our AI Assistant (coming soon!)
      </p>
    </div>
  `;
  result.style.animation = 'none';
  void result.offsetWidth; // trigger reflow for animation
  result.style.animation = 'popIn 0.5s ease forwards';
};

// Feedback form - mockup
document.getElementById('feedback-form').onsubmit = function(event){
  event.preventDefault();
  alert('Thank you for sharing your feedback!');
  event.target.reset();
};

// Lightbox for collage gallery images
document.querySelectorAll('.collage-gallery img').forEach(img => {
  img.onclick = function() {
    let lightBox = document.createElement("div");
    lightBox.className = "zmImg";
    lightBox.innerHTML = `<img src="${img.src}" alt="${img.alt}" style="border: 4px solid #d68c45; border-radius: 14px;">`;
    document.body.appendChild(lightBox);
    setTimeout(() => lightBox.classList.add("active"), 50);
    lightBox.onclick = () => {
      lightBox.classList.remove("active");
      setTimeout(() => document.body.removeChild(lightBox), 350);
    };
  };
});

// Chatbot popup handlers
const botIcon = document.getElementById('bot-icon');
const chatbotPopup = document.getElementById('chatbot-popup');
const chatbotWindow = document.getElementById("chatbot-window");
const chatbotInput = document.getElementById("chatbot-input");
const chatbotSend = document.getElementById("chatbot-send");
const chatbotClose = document.getElementById("chatbot-close");

botIcon.onclick = () => {
  chatbotPopup.classList.toggle('active');
  if (chatbotPopup.classList.contains('active')) {
    chatbotInput.focus();
    chatbotPopup.setAttribute('aria-hidden', 'false');
  } else {
    chatbotPopup.setAttribute('aria-hidden', 'true');
  }
};
chatbotClose.onclick = () => {
  chatbotPopup.classList.remove('active');
  chatbotPopup.setAttribute('aria-hidden', 'true');
};

const responses = [
  { match: /hello|hi|hey/i, reply: "Hello! How can I assist your tour plans in Jharkhand today?" },
  { match: /netarhat|patratu|betla/i, reply: "These are wonderful destinations! Would you like recommendations for places to stay, local events or cultural activities nearby?" },
  { match: /best time|season/i, reply: "The best time to visit is during winter (October to March), when the weather is pleasant." },
  { match: /handicraft|market/i, reply: "Jharkhand is known for its Sohrai and tribal art. Visit local markets listed above for authentic crafts." },
  { match: /transport|reach/i, reply: "You can travel by trains, buses, or cabs within Jharkhand. Ask about any destination for transport info." },
  { match: /.*/, reply: "I'm here to guide you about Jharkhand tourism, culture, and eco-hotspots!" }
];

chatbotSend.onclick = function() {
  const msg = chatbotInput.value.trim();
  if (!msg) return;
  chatbotWindow.innerHTML += `<div><strong>You:</strong> ${msg}</div>`;
  chatbotInput.value = '';
  
  let reply = responses.find(r => r.match.test(msg))?.reply || responses[responses.length-1].reply;
  setTimeout(() => {
    chatbotWindow.innerHTML += `<div style="color:#2c6e49"><strong>AI:</strong> ${reply}</div>`;
    chatbotWindow.scrollTop = chatbotWindow.scrollHeight;
  }, 600);
};

chatbotInput.onkeydown = (e) => {
  if (e.key === "Enter") chatbotSend.click();
};

// Leaflet map for tourist spots
document.addEventListener("DOMContentLoaded", function(){
  if (document.getElementById('jh-map')) {
    var map = L.map('jh-map').setView([23.6102, 85.2799], 7);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OSM, Jharkhand'
    }).addTo(map);

    var spots = [
      { name: "Netarhat", coords: [23.4774, 84.1436]},
      { name: "Patratu Valley", coords: [23.6927, 85.2727]},
      { name: "Betla National Park", coords: [23.8544, 84.1922]},
      { name: "Hundru Falls", coords: [23.1012, 85.3844]},
      { name: "Deoghar", coords: [24.4858, 86.6995]}
    ];

    spots.forEach(spot => {
      L.marker(spot.coords).addTo(map).bindPopup(`<b>${spot.name}</b>`);
    });
  }
});

// Scroll reveal animations
function revealSections() {
  document.querySelectorAll('section').forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight - 140) section.classList.add('visible');
  });
}
window.addEventListener('scroll', revealSections);
window.addEventListener('load', revealSections);

// Animated quick info modal button
if (!document.getElementById('modalPop')) {
  let popBtn = document.createElement("button");
  popBtn.innerHTML = "Quick Info";
  popBtn.style.cssText = "margin: 1rem; padding: 1rem 2rem; font-size:1.1rem; border-radius:12px; background:#ffe066; color:#2c6e49; font-weight:900; box-shadow:0 2px 14px #2c6e4940; cursor:pointer; position:fixed; bottom:28px; right:32px; z-index:8888;";
  document.body.appendChild(popBtn);

  popBtn.onclick = function() {
    let modal = document.createElement("div");
    modal.id = "modalPop";
    modal.style = "position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(0,0,0,0.62); display:flex; align-items:center; justify-content:center; z-index:99999; animation: popIn 0.7s cubic-bezier(0.31,1.54,0.26,1.36) both;";
    modal.innerHTML = `<div style="background:#fffbe8; padding:2.2rem 2.7rem; border-radius:18px; box-shadow:0 12px 60px #2c6e491b; max-width:340px; font-size:1.11rem; position:relative;">
      <span id="closePop" style="position:absolute;top:-23px;right:-23px; background:#d68c45; color:#fff; font-size:2rem; border-radius:50%; width:38px; height:38px;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 18px #d68c4575;">✖</span>
      <h3 style="margin-top:0;">Why Jharkhand?</h3>
      <p><strong>Eco & Cultural Tourism</strong> in Jharkhand connects you with serene landscapes, vibrant tribal communities, and heritage sites like Netarhat, Patratu, Betla, Hundru Falls, Deoghar and more!</p>
      <ul style="margin-left:-1.25rem;">
        <li>AI itinerary planner</li>
        <li>Interactive eco/culture map</li>
        <li>Tribal marketplace & events</li>
        <li>Live chat/feedback</li>
      </ul>
    </div>`;
    document.body.appendChild(modal);
    document.getElementById('closePop').onclick = () => document.body.removeChild(modal);
    modal.onclick = e => {if (e.target===modal) document.body.removeChild(modal);}
  };
}

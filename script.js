// Backend API configuration
const API_BASE_URL = (
    window.location.hostname === "127.0.0.1" ||
    window.location.hostname === "localhost"
)
    ? "http://127.0.0.1:5001"
    : "";
// Website translations
const translations = {

    en: {
        chatWelcome: "Hello! Welcome to Yadgir Citizen Assistance. How can I help you today?",
        logo: "AI Citizen Assistant",
        home: "Home",
        services: "Services",
        about: "About Us",
        welcome: "Welcome to AI-Based Information Assistance System",
        description: "Your trusted digital assistant for government schemes, scholarships, healthcare and citizen services.",
        searchPlaceholder: "Search for schemes, scholarships or services...",
        searchButton: "Search",
        explore: "Explore Our Services",
        scholarships: "🎓 Scholarships",
        scholarshipDesc: "Find scholarships and check eligibility.",
        government: "🏛️ Government Schemes",
        governmentDesc: "Discover government welfare schemes.",
        medical: "🏥 Medical Assistance",
        medicalDesc: "Explore healthcare schemes and hospitals.",
        agriculture: "🌾 Agriculture",
        agricultureDesc: "Find farmer benefits and subsidies.",
        chatTitle: "Need Help? Ask Our AI Assistant",
        chatDesc: "Ask questions and get guidance about government services.",
        chatButton: "Start Chatting",
        aboutTitle: "About Our Platform",
        aboutDesc: "Our mission is to make government information accessible to every citizen through AI and multilingual assistance.",
        district: "Initial Pilot District: Yadgiri, Karnataka",
        footer: "AI Citizen Assistance System | Yadgiri, Karnataka",
        clearChat: "Clear Chat",
        searchResults: "Search Results",
        searching: "Searching...",
        noResults: "No matching information found. Try another keyword.",
        exploreButton: "Explore",

    },

    kn: {
        chatWelcome: "ನಮಸ್ಕಾರ! ಯಾದಗಿರಿ ನಾಗರಿಕ ಸಹಾಯ ಕೇಂದ್ರಕ್ಕೆ ಸ್ವಾಗತ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
        logo: "AI ನಾಗರಿಕ ಸಹಾಯಕ",
        home: "ಮುಖಪುಟ",
        services: "ಸೇವೆಗಳು",
        about: "ನಮ್ಮ ಬಗ್ಗೆ",
        welcome: "AI ಮಾಹಿತಿ ಸಹಾಯ ವ್ಯವಸ್ಥೆಗೆ ಸ್ವಾಗತ",
        description: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ವಿದ್ಯಾರ್ಥಿವೇತನ, ಆರೋಗ್ಯ ಮತ್ತು ನಾಗರಿಕ ಸೇವೆಗಳಿಗಾಗಿ ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಸಹಾಯಕ.",
        searchPlaceholder: "ಯೋಜನೆಗಳು ಅಥವಾ ಸೇವೆಗಳನ್ನು ಹುಡುಕಿ...",
        searchButton: "ಹುಡುಕಿ",
        explore: "ನಮ್ಮ ಸೇವೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
        scholarships: "🎓 ವಿದ್ಯಾರ್ಥಿವೇತನ",
        scholarshipDesc: "ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಅರ್ಹತೆಯ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
        government: "🏛️ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
        governmentDesc: "ಸರ್ಕಾರದ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳನ್ನು ತಿಳಿಯಿರಿ.",
        medical: "🏥 ವೈದ್ಯಕೀಯ ಸಹಾಯ",
        medicalDesc: "ಆರೋಗ್ಯ ಯೋಜನೆಗಳು ಮತ್ತು ಆಸ್ಪತ್ರೆಗಳನ್ನು ಹುಡುಕಿ.",
        agriculture: "🌾 ಕೃಷಿ",
        agricultureDesc: "ರೈತರ ಸೌಲಭ್ಯಗಳು ಮತ್ತು ಸಹಾಯಧನ ತಿಳಿಯಿರಿ.",
        chatTitle: "ಸಹಾಯ ಬೇಕೇ? ನಮ್ಮ AI ಸಹಾಯಕರನ್ನು ಕೇಳಿ",
        chatDesc: "ಸರ್ಕಾರಿ ಸೇವೆಗಳ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ.",
        chatButton: "ಚಾಟ್ ಪ್ರಾರಂಭಿಸಿ",
        aboutTitle: "ನಮ್ಮ ವೇದಿಕೆಯ ಬಗ್ಗೆ",
        aboutDesc: "AI ಮತ್ತು ಬಹುಭಾಷಾ ಸಹಾಯದ ಮೂಲಕ ಸರ್ಕಾರಿ ಮಾಹಿತಿಯನ್ನು ಪ್ರತಿಯೊಬ್ಬ ನಾಗರಿಕನಿಗೂ ತಲುಪಿಸುವುದು ನಮ್ಮ ಉದ್ದೇಶ.",
        district: "ಆರಂಭಿಕ ಜಿಲ್ಲೆ: ಯಾದಗಿರಿ, ಕರ್ನಾಟಕ",
        footer: "AI ನಾಗರಿಕ ಸಹಾಯಕ | ಯಾದಗಿರಿ, ಕರ್ನಾಟಕ",
        clearChat: "ಚಾಟ್ ತೆರವುಗೊಳಿಸಿ",
        searchResults: "ಹುಡುಕಾಟದ ಫಲಿತಾಂಶಗಳು",
        searching: "ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
        noResults: "ಯಾವುದೇ ಹೊಂದಾಣಿಕೆಯ ಮಾಹಿತಿ ಕಂಡುಬಂದಿಲ್ಲ. ಬೇರೆ ಪದವನ್ನು ಪ್ರಯತ್ನಿಸಿ.",
        exploreButton: "ವೀಕ್ಷಿಸಿ",
    },

    te: {
        chatWelcome: "నమస్కారం! యాదగిరి పౌర సహాయ కేంద్రానికి స్వాగతం. ఈరోజు నేను మీకు ఎలా సహాయం చేయగలను?",
        logo: "AI పౌర సహాయకుడు",
        home: "హోమ్",
        services: "సేవలు",
        about: "మా గురించి",
        welcome: "AI సమాచార సహాయ వ్యవస్థకు స్వాగతం",
        description: "ప్రభుత్వ పథకాలు, స్కాలర్‌షిప్‌లు, ఆరోగ్య సేవలు మరియు పౌర సేవల కోసం మీ డిజిటల్ సహాయకుడు.",
        searchPlaceholder: "పథకాలు లేదా సేవల కోసం వెతకండి...",
        searchButton: "వెతకండి",
        explore: "మా సేవలను అన్వేషించండి",
        scholarships: "🎓 స్కాలర్‌షిప్‌లు",
        scholarshipDesc: "స్కాలర్‌షిప్‌లు మరియు అర్హత వివరాలు తెలుసుకోండి.",
        government: "🏛️ ప్రభుత్వ పథకాలు",
        governmentDesc: "ప్రభుత్వ సంక్షేమ పథకాల గురించి తెలుసుకోండి.",
        medical: "🏥 వైద్య సహాయం",
        medicalDesc: "ఆరోగ్య పథకాలు మరియు ఆసుపత్రులను తెలుసుకోండి.",
        agriculture: "🌾 వ్యవసాయం",
        agricultureDesc: "రైతుల ప్రయోజనాలు మరియు సబ్సిడీలను తెలుసుకోండి.",
        chatTitle: "సహాయం కావాలా? మా AI సహాయకుడిని అడగండి",
        chatDesc: "ప్రభుత్వ సేవల గురించి ప్రశ్నలు అడగండి.",
        chatButton: "చాట్ ప్రారంభించండి",
        aboutTitle: "మా ప్లాట్‌ఫారమ్ గురించి",
        aboutDesc: "AI మరియు బహుభాషా సహాయంతో ప్రభుత్వ సమాచారాన్ని ప్రతి పౌరుడికి అందించడం మా లక్ష్యం.",
        district: "ప్రారంభ జిల్లా: యాదగిరి, కర్ణాటక",
        footer: "AI పౌర సహాయకుడు | యాదగిరి, కర్ణాటక",
        clearChat: "చాట్ తొలగించండి",
        searchResults: "శోధన ఫలితాలు",
        searching: "వెతుకుతోంది...",
        noResults: "సరిపోలే సమాచారం కనుగొనబడలేదు. మరో పదాన్ని ప్రయత్నించండి.",
        exploreButton: "చూడండి",

    },

    hi: {
        chatWelcome: "नमस्कार! यादगीर नागरिक सहायता केंद्र में आपका स्वागत है। आज मैं आपकी कैसे सहायता कर सकता हूँ?",
        logo: "AI नागरिक सहायक",
        home: "होम",
        services: "सेवाएँ",
        about: "हमारे बारे में",
        welcome: "AI सूचना सहायता प्रणाली में आपका स्वागत है",
        description: "सरकारी योजनाओं, छात्रवृत्ति, स्वास्थ्य सेवाओं और नागरिक सेवाओं के लिए आपका डिजिटल सहायक।",
        searchPlaceholder: "योजनाएँ या सेवाएँ खोजें...",
        searchButton: "खोजें",
        explore: "हमारी सेवाएँ देखें",
        scholarships: "🎓 छात्रवृत्ति",
        scholarshipDesc: "छात्रवृत्ति और पात्रता की जानकारी प्राप्त करें।",
        government: "🏛️ सरकारी योजनाएँ",
        governmentDesc: "सरकारी कल्याणकारी योजनाओं के बारे में जानें।",
        medical: "🏥 चिकित्सा सहायता",
        medicalDesc: "स्वास्थ्य योजनाओं और अस्पतालों की जानकारी प्राप्त करें।",
        agriculture: "🌾 कृषि",
        agricultureDesc: "किसानों के लाभ और सब्सिडी की जानकारी प्राप्त करें।",
        chatTitle: "मदद चाहिए? हमारे AI सहायक से पूछें",
        chatDesc: "सरकारी सेवाओं के बारे में प्रश्न पूछें।",
        chatButton: "चैट शुरू करें",
        aboutTitle: "हमारे प्लेटफॉर्म के बारे में",
        aboutDesc: "AI और बहुभाषी सहायता के माध्यम से सरकारी जानकारी हर नागरिक तक पहुँचाना हमारा लक्ष्य है।",
        district: "प्रारंभिक जिला: यादगीर, कर्नाटक",
        footer: "AI नागरिक सहायक | यादगीर, कर्नाटक",
        clearChat: "चैट साफ़ करें",
        searchResults: "खोज परिणाम",
        searching: "खोजा जा रहा है...",
        noResults: "कोई मिलती-जुलती जानकारी नहीं मिली। दूसरा शब्द आज़माएँ।",
        exploreButton: "देखें",
    }

};

// Track the currently opened service and detail page
let currentServiceCategory = null;
let currentDetailType = null;
// Change website language
const languageSelector = document.getElementById("language");

languageSelector.addEventListener("change", function () {

    const selectedLanguage = this.value;
    const words = translations[selectedLanguage];

    document.querySelectorAll("[data-i18n]").forEach(function(element) {

        const key = element.getAttribute("data-i18n");

        if (words[key]) {
            element.textContent = words[key];
        }

    });

    // Translate search placeholder

    const searchBox = document.getElementById("searchBox");

if (searchBox) {
    searchBox.placeholder = words.searchPlaceholder;
}

    // Update page language
    document.documentElement.lang = selectedLanguage;
    // Automatically refresh the currently open service page
const serviceContent = document.getElementById("serviceContent");

if (serviceContent && serviceContent.style.display !== "none") {

    if (currentDetailType && currentServiceCategory) {

        // Refresh the currently open detail page
        if (currentServiceCategory === "scholarships") {
            showScholarshipDetails(currentDetailType);
        }
        else if (currentServiceCategory === "government") {
            showGovernmentDetails(currentDetailType);
        }
        else if (currentServiceCategory === "medical") {
            showMedicalDetails(currentDetailType);
        }
        else if (currentServiceCategory === "agriculture") {
            showAgricultureDetails(currentDetailType);
        }

    }
    else if (currentServiceCategory) {

        // Refresh the subcategory list
        openService(currentServiceCategory);

    }
}

});

// =================================
// AI CHATBOT - BASIC FUNCTIONALITY
// =================================

const chatMessages = document.getElementById("chatMessages");
const userInput = document.getElementById("userMessage");
const sendButton = document.getElementById("sendButton");
const clearChatButton = document.getElementById("clearChatButton");

// Display a message in the chat window
function displayMessage(message, sender) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add(sender);

    // Preserve line breaks and spacing
    messageDiv.textContent = message;

    messageDiv.style.whiteSpace = "pre-wrap";
    messageDiv.style.lineHeight = "1.8";
    messageDiv.style.textAlign = "left";
    messageDiv.style.overflowWrap = "anywhere";

    chatMessages.appendChild(messageDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}
// Show typing indicator
function showTypingIndicator() {

    const typingDiv = document.createElement("div");

    typingDiv.classList.add("bot-message", "typing-indicator");
    typingDiv.textContent = "AI Assistant is typing...";

    chatMessages.appendChild(typingDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;

    return typingDiv;
}

// Identify the topic of the question
function identifyTopic(message) {

    const question = message.toLowerCase();

    if (/scholarship|ವಿದ್ಯಾರ್ಥಿವೇತನ|స్కాలర్.?షిప్|छात्रवृत्ति/.test(question)) {
        return "scholarship";
    }

    if (/medical|hospital|health|ಆಸ್ಪತ್ರೆ|ಆರೋಗ್ಯ|ఆసుపత్రి|వైద్య|अस्पताल|स्वास्थ्य/.test(question)) {
        return "medical";
    }

    if (/agriculture|farmer|farming|ಕೃಷಿ|ರೈತ|వ్యవసాయ|రైతు|किसान|कृषि/.test(question)) {
        return "agriculture";
    }

    if (/government scheme|scheme|ಯೋಜನೆ|ಯೋಜನೆಗಳು|పథకం|పథకాలు|योजना/.test(question)) {
        return "government";
    }

    return "general";
}


// =================================
// CONNECT CHATBOT TO FLASK BACKEND
// =================================



async function sendMessage() {

    const message = userInput.value.trim();

    if (message === "" || sendButton.disabled) {
        return;
    }

    displayMessage(message, "user-message");

    userInput.value = "";

    const language = languageSelector.value;

    // Disable Send button while processing
    sendButton.disabled = true;

    const typingIndicator = showTypingIndicator();

    try {

        const response = await fetch(`${API_BASE_URL}/chat`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message,
                language: language
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong");
        }

        typingIndicator.remove();

        displayMessage(data.reply, "bot-message");

    } catch (error) {

        console.error("Chatbot Error:", error);

        typingIndicator.remove();

        let errorMessage =
            "Something went wrong. Please try again.";

        if (error instanceof TypeError) {
            errorMessage =
                "Unable to connect to the server. Please check your connection and try again.";
        } else if (error.message) {
            errorMessage = error.message;
        }

        displayMessage(errorMessage, "bot-message");

    } finally {

        // Enable Send button again
        sendButton.disabled = false;

    }

}

 // Clear chatbot conversation

clearChatButton.addEventListener("click", function () {

    // Ask for confirmation
    const confirmClear = confirm(
        "Are you sure you want to clear the entire conversation?"
    );

    if (!confirmClear) {
        return;
    }

    // Clear conversation
    chatMessages.innerHTML = "";

    // Restore welcome message
    const welcomeMessage = document.createElement("div");

    welcomeMessage.classList.add("bot-message");
    welcomeMessage.setAttribute("data-i18n", "chatWelcome");
    welcomeMessage.textContent =
        translations[languageSelector.value].chatWelcome;

    chatMessages.appendChild(welcomeMessage);

});




// Send button click
sendButton.addEventListener("click", sendMessage);


// Send message using Enter key
userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});

// =================================
// WEBSITE SEARCH FUNCTIONALITY
// CONNECTED TO FLASK BACKEND
// =================================

const searchBox = document.getElementById("searchBox");
const searchButton = document.getElementById("searchButton");

// Create search results area
const searchResults = document.createElement("div");
searchResults.id = "searchResults";

const welcomeSection = document.querySelector(".welcome");

if (welcomeSection) {
    welcomeSection.appendChild(searchResults);
}

// Search function

async function searchWebsite() {

    const query = searchBox.value.trim();

    const language = languageSelector.value;
    const words = translations[language];

    searchResults.innerHTML = "";

    if (query.length < 2) {
        searchResults.textContent =
            words.searchPlaceholder;
        return;
    }

    const heading = document.createElement("h3");
    heading.textContent = words.searchResults;
    searchResults.appendChild(heading);

    const loading = document.createElement("p");
    loading.textContent = words.searching;
    searchResults.appendChild(loading);

    try {

        const params = new URLSearchParams({
            q: query,
            lang: language
        });

        const response = await fetch(
            `${API_BASE_URL}/api/search?${params.toString()}`
        );

        const data = await response.json();

        searchResults.innerHTML = "";
        searchResults.appendChild(heading);

        if (!response.ok) {
            throw new Error(data.message || "Search failed.");
        }

        if (!data.data || data.data.length === 0) {

            searchResults.textContent = words.noResults;
            return;
        }

        data.data.forEach(item => {
    const result = document.createElement("div");
    result.className = "service-card";

    const title = document.createElement("h3");
    title.textContent = getLocalizedText(item.name, language);

    const category = document.createElement("p");
    category.textContent = getLocalizedCategory(item.category, language);
    const description = document.createElement("p");

    const descriptionValue =
        item.details?.description ||
        item.details?.benefits ||
        "More information is available.";

    description.textContent =
        getLocalizedText(descriptionValue, language);

    const button = document.createElement("button");
    button.textContent = words.exploreButton;

    button.addEventListener("click", function() {
        const categoryMap = {
            "Scholarships": "scholarships",
            "Government Schemes": "government",
            "Medical Assistance": "medical",
            "Agriculture": "agriculture"
        };

        const englishCategory =
            getLocalizedText(item.category, "en");

        const selectedCategory = categoryMap[englishCategory];

        if (selectedCategory) {
            window.openService(selectedCategory);
        }
    });

    result.appendChild(title);
    result.appendChild(category);
    result.appendChild(description);
    result.appendChild(button);

    searchResults.appendChild(result);
});

    } catch (error) {

        console.error("Search Error:", error);

        searchResults.textContent =
            "Unable to search right now. Please try again.";

    }
}


// Search button click
if (searchButton) {
    searchButton.addEventListener("click", searchWebsite);
}

// Search using Enter key
if (searchBox) {
    searchBox.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            searchWebsite();
        }

    });
}


window.openService = function(category) {

    const lang = languageSelector.value || "en";

    const serviceData = {

        scholarships: {
            en: {
                title: "Scholarships",
                cards: [
                    ["🎓 Karnataka SSP Scholarship", "Explore scholarship assistance through Karnataka's State Scholarship Portal.", "ssp"],
                    ["🎓 National Scholarship Portal", "Find scholarships offered by Central Government departments.", "nsp"],
                    ["🎓 Sitaram Jindal Scholarship", "Financial assistance for eligible students.", "jindal"],
                    ["🎓 Post-Matric Scholarships", "Scholarships for eligible students studying after Class 10.", "postmatric"]
                ]
            },
            kn: {
                title: "ವಿದ್ಯಾರ್ಥಿವೇತನ",
                cards: [
                    ["🎓 ಕರ್ನಾಟಕ SSP ವಿದ್ಯಾರ್ಥಿವೇತನ", "ಕರ್ನಾಟಕ ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ ಮೂಲಕ ವಿದ್ಯಾರ್ಥಿವೇತನ ನೆರವು ಪಡೆಯಿರಿ.", "ssp"],
                    ["🎓 ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್", "ಕೇಂದ್ರ ಸರ್ಕಾರದ ವಿವಿಧ ಇಲಾಖೆಗಳ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ಹುಡುಕಿ.", "nsp"],
                    ["🎓 ಸೀತಾರಾಮ್ ಜಿಂದಾಲ್ ವಿದ್ಯಾರ್ಥಿವೇತನ", "ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಆರ್ಥಿಕ ನೆರವು.", "jindal"],
                    ["🎓 ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ", "10ನೇ ತರಗತಿಯ ನಂತರ ಓದುತ್ತಿರುವ ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಿದ್ಯಾರ್ಥಿವೇತನ.", "postmatric"]
                ]
            },
            te: {
                title: "స్కాలర్‌షిప్‌లు",
                cards: [
                    ["🎓 కర్ణాటక SSP స్కాలర్‌షిప్", "కర్ణాటక రాష్ట్ర స్కాలర్‌షిప్ పోర్టల్ ద్వారా విద్యార్థులకు సహాయం పొందండి.", "ssp"],
                    ["🎓 జాతీయ స్కాలర్‌షిప్ పోర్టల్", "కేంద్ర ప్రభుత్వ శాఖలు అందించే స్కాలర్‌షిప్‌లను కనుగొనండి.", "nsp"],
                    ["🎓 సీతారాం జిందాల్ స్కాలర్‌షిప్", "అర్హత కలిగిన విద్యార్థులకు ఆర్థిక సహాయం.", "jindal"],
                    ["🎓 పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్‌లు", "10వ తరగతి తర్వాత చదువుతున్న అర్హత కలిగిన విద్యార్థులకు స్కాలర్‌షిప్‌లు.", "postmatric"]
                ]
            },
            hi: {
                title: "छात्रवृत्ति",
                cards: [
                    ["🎓 कर्नाटक SSP छात्रवृत्ति", "कर्नाटक राज्य छात्रवृत्ति पोर्टल के माध्यम से सहायता प्राप्त करें।", "ssp"],
                    ["🎓 राष्ट्रीय छात्रवृत्ति पोर्टल", "केंद्र सरकार के विभिन्न विभागों की छात्रवृत्तियाँ खोजें।", "nsp"],
                    ["🎓 सीताराम जिंदल छात्रवृत्ति", "पात्र विद्यार्थियों के लिए आर्थिक सहायता।", "jindal"],
                    ["🎓 पोस्ट-मैट्रिक छात्रवृत्ति", "कक्षा 10 के बाद पढ़ने वाले पात्र विद्यार्थियों के लिए छात्रवृत्ति।", "postmatric"]
                ]
            }
        },

        government: {
            en: {
                title: "Government Schemes",
                cards: [
                    ["🏛️ PM-KISAN", "Financial assistance for eligible farmer families.", "pmkisan"],
                    ["🏛️ Ayushman Bharat", "Healthcare assistance for eligible beneficiaries.", "ayushman"],
                    ["🏛️ PM Awas Yojana", "Housing assistance for eligible households.", "awas"]
                ]
            },
            kn: {
                title: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
                cards: [
                    ["🏛️ ಪಿಎಂ-ಕಿಸಾನ್", "ಅರ್ಹ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ಆರ್ಥಿಕ ನೆರವು.", "pmkisan"],
                    ["🏛️ ಆಯುಷ್ಮಾನ್ ಭಾರತ್", "ಅರ್ಹ ಫಲಾನುಭವಿಗಳಿಗೆ ಆರೋಗ್ಯ ನೆರವು.", "ayushman"],
                    ["🏛️ ಪ್ರಧಾನ ಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆ", "ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ ವಸತಿ ನೆರವು.", "awas"]
                ]
            },
            te: {
                title: "ప్రభుత్వ పథకాలు",
                cards: [
                    ["🏛️ పీఎం-కిసాన్", "అర్హత కలిగిన రైతు కుటుంబాలకు ఆర్థిక సహాయం.", "pmkisan"],
                    ["🏛️ ఆయుష్మాన్ భారత్", "అర్హత కలిగిన లబ్ధిదారులకు ఆరోగ్య సహాయం.", "ayushman"],
                    ["🏛️ ప్రధాన మంత్రి ఆవాస్ యోజన", "అర్హత కలిగిన కుటుంబాలకు గృహ సహాయం.", "awas"]
                ]
            },
            hi: {
                title: "सरकारी योजनाएँ",
                cards: [
                    ["🏛️ पीएम-किसान", "पात्र किसान परिवारों को आर्थिक सहायता।", "pmkisan"],
                    ["🏛️ आयुष्मान भारत", "पात्र लाभार्थियों को स्वास्थ्य सहायता।", "ayushman"],
                    ["🏛️ प्रधानमंत्री आवास योजना", "पात्र परिवारों को आवास सहायता।", "awas"]
                ]
            }
        },

        medical: {
            en: {
                title: "Medical Assistance",
                cards: [
                    ["🏥 Ayushman Bharat PM-JAY", "Hospitalisation coverage for eligible families.", "pmjay"],
                    ["🏥 Karnataka Health Schemes", "Healthcare assistance through Karnataka government programmes.", "karnataka"],
                    ["🏥 Government Hospitals", "Find government healthcare facilities and medical services.", "hospitals"]
                ]
            },
            kn: {
                title: "ವೈದ್ಯಕೀಯ ಸಹಾಯ",
                cards: [
                    ["🏥 ಆಯುಷ್ಮಾನ್ ಭಾರತ್ PM-JAY", "ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆಯ ವಿಮಾ ಸೌಲಭ್ಯ.", "pmjay"],
                    ["🏥 ಕರ್ನಾಟಕ ಆರೋಗ್ಯ ಯೋಜನೆಗಳು", "ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಆರೋಗ್ಯ ಕಾರ್ಯಕ್ರಮಗಳ ಮೂಲಕ ವೈದ್ಯಕೀಯ ನೆರವು.", "karnataka"],
                    ["🏥 ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳು", "ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳು ಮತ್ತು ವೈದ್ಯಕೀಯ ಸೇವೆಗಳನ್ನು ಹುಡುಕಿ.", "hospitals"]
                ]
            },
            te: {
                title: "వైద్య సహాయం",
                cards: [
                    ["🏥 ఆయుష్మాన్ భారత్ PM-JAY", "అర్హత కలిగిన కుటుంబాలకు ఆసుపత్రి చికిత్స బీమా సౌకర్యం.", "pmjay"],
                    ["🏥 కర్ణాటక ఆరోగ్య పథకాలు", "కర్ణాటక ప్రభుత్వ ఆరోగ్య కార్యక్రమాల ద్వారా వైద్య సహాయం.", "karnataka"],
                    ["🏥 ప్రభుత్వ ఆసుపత్రులు", "ప్రభుత్వ ఆసుపత్రులు మరియు వైద్య సేవలను కనుగొనండి.", "hospitals"]
                ]
            },
            hi: {
                title: "चिकित्सा सहायता",
                cards: [
                    ["🏥 आयुष्मान भारत PM-JAY", "पात्र परिवारों को अस्पताल में इलाज का बीमा कवरेज।", "pmjay"],
                    ["🏥 कर्नाटक स्वास्थ्य योजनाएँ", "कर्नाटक सरकार की स्वास्थ्य योजनाओं के माध्यम से चिकित्सा सहायता।", "karnataka"],
                    ["🏥 सरकारी अस्पताल", "सरकारी अस्पतालों और चिकित्सा सेवाओं की जानकारी प्राप्त करें।", "hospitals"]
                ]
            }
        },

        agriculture: {
            en: {
                title: "Agriculture",
                cards: [
                    ["🌾 PM-KISAN", "Financial support for eligible farmer families.", "pmkisan"],
                    ["🌱 PM Fasal Bima Yojana", "Crop insurance against specified agricultural risks.", "fasalbima"],
                    ["🚜 Kisan Credit Card", "Credit facility for eligible farmers' agricultural expenses.", "kcc"]
                ]
            },
            kn: {
                title: "ಕೃಷಿ",
                cards: [
                    ["🌾 ಪಿಎಂ-ಕಿಸಾನ್", "ಅರ್ಹ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ಆರ್ಥಿಕ ನೆರವು.", "pmkisan"],
                    ["🌱 ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ", "ನಿರ್ದಿಷ್ಟ ಕೃಷಿ ಅಪಾಯಗಳ ವಿರುದ್ಧ ಬೆಳೆ ವಿಮೆ.", "fasalbima"],
                    ["🚜 ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್", "ರೈತರ ಕೃಷಿ ವೆಚ್ಚಗಳಿಗೆ ಸಾಲ ಸೌಲಭ್ಯ.", "kcc"]
                ]
            },
            te: {
                title: "వ్యవసాయం",
                cards: [
                    ["🌾 పీఎం-కిసాన్", "అర్హత కలిగిన రైతు కుటుంబాలకు ఆర్థిక సహాయం.", "pmkisan"],
                    ["🌱 ప్రధాన మంత్రి ఫసల్ బీమా యోజన", "నిర్దిష్ట వ్యవసాయ ప్రమాదాల నుండి పంటలకు బీమా.", "fasalbima"],
                    ["🚜 కిసాన్ క్రెడిట్ కార్డ్", "రైతుల వ్యవసాయ ఖర్చుల కోసం రుణ సౌకర్యం.", "kcc"]
                ]
            },
            hi: {
                title: "कृषि",
                cards: [
                    ["🌾 पीएम-किसान", "पात्र किसान परिवारों को आर्थिक सहायता।", "pmkisan"],
                    ["🌱 प्रधानमंत्री फसल बीमा योजना", "निर्धारित कृषि जोखिमों से फसलों की सुरक्षा के लिए बीमा।", "fasalbima"],
                    ["🚜 किसान क्रेडिट कार्ड", "किसानों के कृषि खर्चों के लिए ऋण सुविधा।", "kcc"]
                ]
            }
        }

    };

    const service = serviceData[category];
if (!service) return;

currentServiceCategory = category;
currentDetailType = null;

    const content = service[lang] || service.en;

    document.getElementById("services").style.display = "none";
    document.getElementById("serviceContent").style.display = "block";
    document.getElementById("serviceTitle").textContent = content.title;

    const details = document.getElementById("serviceDetails");
    details.innerHTML = "";

    const buttonText = {
        en: "View Details",
        kn: "ವಿವರಗಳನ್ನು ನೋಡಿ",
        te: "వివరాలు చూడండి",
        hi: "विवरण देखें"
    };


if (category === "government") {

    // Function to create a government scheme card
    function createGovernmentCard(title, description, schemeId) {

        const cardDiv = document.createElement("div");
        cardDiv.className = "scholarship-card";

        const heading = document.createElement("h3");
        heading.textContent = title;

        const descriptionText = document.createElement("p");
        descriptionText.textContent = description;

        const button = document.createElement("button");
        button.textContent = buttonText[lang] || buttonText.en;

        button.addEventListener("click", function() {
            showGovernmentDetails(schemeId);
        });

        cardDiv.appendChild(heading);
        cardDiv.appendChild(descriptionText);
        cardDiv.appendChild(button);

        details.appendChild(cardDiv);
    }

    // 1. Display all existing translated scheme cards first
    content.cards.forEach(function(card) {

        createGovernmentCard(
            card[0],
            card[1],
            card[2]
        );

    });

    // 2. Load additional schemes from the backend
    fetch(`${API_BASE_URL}/api/schemes`)
        .then(response => {

            if (!response.ok) {
                throw new Error("Unable to load government schemes.");
            }

            return response.json();
        })
        .then(result => {

            if (result.status !== "Success") {
                throw new Error("Government schemes could not be loaded.");
            }

            result.data.forEach(scheme => {

                // Avoid displaying PM-KISAN twice
                if (scheme.id.toUpperCase() === "PM_KISAN") {
                    return;
                }

                // Display additional schemes from the backend
                const lang = languageSelector.value;
const localizedScheme = scheme.translations?.[lang] || scheme;

createGovernmentCard(
    "🏛️ " + (localizedScheme.name || scheme.name),
    localizedScheme.description || scheme.description,
    scheme.id
);

            });

        })
        .catch(error => {
            console.error("Government schemes error:", error);
        });

} else {

    content.cards.forEach(function(card) {

        const cardDiv = document.createElement("div");
        cardDiv.className = "scholarship-card";

        const heading = document.createElement("h3");
        heading.textContent = card[0];

        const description = document.createElement("p");
        description.textContent = card[1];

        const button = document.createElement("button");
        button.textContent = buttonText[lang] || buttonText.en;

        button.addEventListener("click", function() {

            if (category === "scholarships") {
                showScholarshipDetails(card[2]);
            } else if (category === "medical") {
                showMedicalDetails(card[2]);
            } else if (category === "agriculture") {
                showAgricultureDetails(card[2]);
            }

        });

        cardDiv.appendChild(heading);
        cardDiv.appendChild(description);
        cardDiv.appendChild(button);

        details.appendChild(cardDiv);

    });

}


    document.getElementById("serviceContent").scrollIntoView({
        behavior: "smooth"
    });

};



window.showScholarshipDetails = function(type) {
    currentServiceCategory = "scholarships";
currentDetailType = type;

    const lang = languageSelector.value || "en";

    const scholarshipInfo = {

        ssp: {
    website: "https://ssp.postmatric.karnataka.gov.in/",
    en: {
        title: "Karnataka SSP Scholarship",
        overview: "The State Scholarship Portal (SSP) is a Government of Karnataka platform that provides access to post-matric scholarship schemes offered by different government departments.",
        benefits: "Eligible students may receive financial assistance towards tuition fees, maintenance allowance and other educational expenses. The amount and type of assistance depend on the department and scheme.",
        eligibility: "Applicants generally need to be residents of Karnataka and meet the conditions of the selected department's scholarship scheme. Eligibility may depend on community, family income, course, institution and academic performance. Check the specific scheme guidelines before applying.",
        documents: [
            "Student Aadhaar card",
            "Parent Aadhaar details, if required",
            "Caste and income certificate, if applicable",
            "SSLC registration number or student ID",
            "Previous academic marks card",
            "College admission and fee receipt",
            "Bonafide or study certificate, if required",
            "Student bank passbook details",
            "Hostel certificate, if applicable",
            "Other department-specific certificates, if required"
        ],
        steps: [
            "Open the official Karnataka SSP Post-Matric portal.",
            "Select the relevant academic year and scholarship department.",
            "Create a student account if you are a new applicant.",
            "Log in using your student account details.",
            "Check your personal, Aadhaar, caste and income information.",
            "Complete the scholarship application form.",
            "Upload or complete e-attestation of documents wherever required.",
            "Review all details carefully before submitting.",
            "Submit the application and save the acknowledgement.",
            "Log in later to check your application status."
        ]
    },
    kn: {
        title: "ಕರ್ನಾಟಕ SSP ವಿದ್ಯಾರ್ಥಿವೇತನ",
        overview: "ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (SSP) ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ವೇದಿಕೆಯಾಗಿದ್ದು, ವಿವಿಧ ಸರ್ಕಾರಿ ಇಲಾಖೆಗಳ ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆಗಳಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
        benefits: "ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳು ಬೋಧನಾ ಶುಲ್ಕ, ನಿರ್ವಹಣಾ ಭತ್ಯೆ ಮತ್ತು ಇತರ ಶೈಕ್ಷಣಿಕ ವೆಚ್ಚಗಳಿಗೆ ಆರ್ಥಿಕ ಸಹಾಯ ಪಡೆಯಬಹುದು. ಸಹಾಯದ ಮೊತ್ತ ಮತ್ತು ವಿಧವು ಇಲಾಖೆ ಹಾಗೂ ಯೋಜನೆಯ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿರುತ್ತದೆ.",
        eligibility: "ಅರ್ಜಿದಾರರು ಸಾಮಾನ್ಯವಾಗಿ ಕರ್ನಾಟಕದ ನಿವಾಸಿಗಳಾಗಿರಬೇಕು ಮತ್ತು ಆಯ್ಕೆ ಮಾಡಿದ ಇಲಾಖೆಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆಯ ಷರತ್ತುಗಳನ್ನು ಪೂರೈಸಬೇಕು. ಅರ್ಹತೆಯು ಸಮುದಾಯ, ಕುಟುಂಬದ ಆದಾಯ, ಕೋರ್ಸ್, ಶಿಕ್ಷಣ ಸಂಸ್ಥೆ ಮತ್ತು ಶೈಕ್ಷಣಿಕ ಸಾಧನೆಯನ್ನು ಅವಲಂಬಿಸಿರಬಹುದು. ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಸಂಬಂಧಿತ ಯೋಜನೆಯ ಮಾರ್ಗಸೂಚಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
        documents: [
            "ವಿದ್ಯಾರ್ಥಿಯ ಆಧಾರ್ ಕಾರ್ಡ್",
            "ಅಗತ್ಯವಿದ್ದರೆ ಪೋಷಕರ ಆಧಾರ್ ವಿವರಗಳು",
            "ಅನ್ವಯಿಸಿದರೆ ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ",
            "SSLC ನೋಂದಣಿ ಸಂಖ್ಯೆ ಅಥವಾ ವಿದ್ಯಾರ್ಥಿ ID",
            "ಹಿಂದಿನ ವರ್ಷದ ಶೈಕ್ಷಣಿಕ ಅಂಕಪಟ್ಟಿ",
            "ಕಾಲೇಜು ಪ್ರವೇಶ ಮತ್ತು ಶುಲ್ಕ ರಶೀದಿ",
            "ಅಗತ್ಯವಿದ್ದರೆ ಬೋನಫೈಡ್ ಅಥವಾ ಅಧ್ಯಯನ ಪ್ರಮಾಣಪತ್ರ",
            "ವಿದ್ಯಾರ್ಥಿಯ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ವಿವರಗಳು",
            "ಅನ್ವಯಿಸಿದರೆ ಹಾಸ್ಟೆಲ್ ಪ್ರಮಾಣಪತ್ರ",
            "ಅಗತ್ಯವಿದ್ದರೆ ಇಲಾಖೆಗೆ ಸಂಬಂಧಿಸಿದ ಇತರ ಪ್ರಮಾಣಪತ್ರಗಳು"
        ],
        steps: [
            "ಕರ್ನಾಟಕ SSP ಮೆಟ್ರಿಕ್ ನಂತರದ ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ತೆರೆಯಿರಿ.",
            "ಸಂಬಂಧಿತ ಶೈಕ್ಷಣಿಕ ವರ್ಷ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ ಇಲಾಖೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
            "ಹೊಸ ಅರ್ಜಿದಾರರಾಗಿದ್ದರೆ ವಿದ್ಯಾರ್ಥಿ ಖಾತೆಯನ್ನು ರಚಿಸಿ.",
            "ನಿಮ್ಮ ಖಾತೆಯ ವಿವರಗಳನ್ನು ಬಳಸಿ ಲಾಗಿನ್ ಮಾಡಿ.",
            "ವೈಯಕ್ತಿಕ, ಆಧಾರ್, ಜಾತಿ ಮತ್ತು ಆದಾಯ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
            "ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿ ನಮೂನೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.",
            "ಅಗತ್ಯವಿರುವ ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಇ-ಅಟೆಸ್ಟೇಶನ್ ಪೂರ್ಣಗೊಳಿಸಿ.",
            "ಸಲ್ಲಿಸುವ ಮೊದಲು ಎಲ್ಲಾ ವಿವರಗಳನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸಿ.",
            "ಅರ್ಜಿಯನ್ನು ಸಲ್ಲಿಸಿ ಮತ್ತು ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆಯನ್ನು ಉಳಿಸಿಕೊಳ್ಳಿ.",
            "ನಂತರ ಲಾಗಿನ್ ಮಾಡಿ ಅರ್ಜಿಯ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ."
        ]
    },
    te: {
        title: "కర్ణాటక SSP స్కాలర్‌షిప్",
        overview: "స్టేట్ స్కాలర్‌షిప్ పోర్టల్ (SSP) అనేది కర్ణాటక ప్రభుత్వ వేదిక. వివిధ ప్రభుత్వ శాఖలు అందించే పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్ పథకాలకు దరఖాస్తు చేసుకోవడానికి ఇది సహాయపడుతుంది.",
        benefits: "అర్హులైన విద్యార్థులు ట్యూషన్ ఫీజులు, నిర్వహణ భత్యం మరియు ఇతర విద్యా ఖర్చుల కోసం ఆర్థిక సహాయం పొందవచ్చు. సహాయం మొత్తం మరియు రకం సంబంధిత శాఖ మరియు పథకంపై ఆధారపడి ఉంటుంది.",
        eligibility: "దరఖాస్తుదారులు సాధారణంగా కర్ణాటక నివాసులై ఉండాలి మరియు ఎంపిక చేసిన శాఖ స్కాలర్‌షిప్ పథకం నిబంధనలను పాటించాలి. అర్హత కులం, కుటుంబ ఆదాయం, కోర్సు, విద్యాసంస్థ మరియు విద్యా ప్రతిభపై ఆధారపడి ఉండవచ్చు. దరఖాస్తు చేసే ముందు సంబంధిత పథకం మార్గదర్శకాలను పరిశీలించండి.",
        documents: [
            "విద్యార్థి ఆధార్ కార్డు",
            "అవసరమైతే తల్లిదండ్రుల ఆధార్ వివరాలు",
            "వర్తిస్తే కుల మరియు ఆదాయ ధృవీకరణ పత్రాలు",
            "SSLC రిజిస్ట్రేషన్ నంబర్ లేదా విద్యార్థి ID",
            "గత విద్యా సంవత్సరం మార్కుల జాబితా",
            "కళాశాల ప్రవేశ మరియు ఫీజు రసీదు",
            "అవసరమైతే బోనఫైడ్ లేదా స్టడీ సర్టిఫికేట్",
            "విద్యార్థి బ్యాంక్ పాస్‌బుక్ వివరాలు",
            "వర్తిస్తే హాస్టల్ సర్టిఫికేట్",
            "అవసరమైతే శాఖకు సంబంధించిన ఇతర ధృవీకరణ పత్రాలు"
        ],
        steps: [
            "కర్ణాటక SSP పోస్ట్-మెట్రిక్ అధికారిక పోర్టల్‌ను తెరవండి.",
            "సంబంధిత విద్యా సంవత్సరం మరియు స్కాలర్‌షిప్ శాఖను ఎంచుకోండి.",
            "కొత్త దరఖాస్తుదారులైతే విద్యార్థి ఖాతాను సృష్టించండి.",
            "మీ ఖాతా వివరాలతో లాగిన్ అవ్వండి.",
            "వ్యక్తిగత, ఆధార్, కుల మరియు ఆదాయ వివరాలను తనిఖీ చేయండి.",
            "స్కాలర్‌షిప్ దరఖాస్తు ఫారమ్‌ను పూర్తి చేయండి.",
            "అవసరమైన పత్రాలను అప్‌లోడ్ చేయండి లేదా ఇ-అటెస్టేషన్ పూర్తి చేయండి.",
            "సమర్పించే ముందు అన్ని వివరాలను జాగ్రత్తగా తనిఖీ చేయండి.",
            "దరఖాస్తును సమర్పించి అంగీకార సంఖ్యను భద్రపరచండి.",
            "తర్వాత లాగిన్ అయి దరఖాస్తు స్థితిని తనిఖీ చేయండి."
        ]
    },
    hi: {
        title: "कर्नाटक SSP छात्रवृत्ति",
        overview: "स्टेट स्कॉलरशिप पोर्टल (SSP) कर्नाटक सरकार का एक मंच है, जहाँ विभिन्न सरकारी विभागों की पोस्ट-मैट्रिक छात्रवृत्ति योजनाओं के लिए आवेदन किया जा सकता है।",
        benefits: "पात्र विद्यार्थियों को ट्यूशन फीस, रखरखाव भत्ता और अन्य शैक्षणिक खर्चों के लिए आर्थिक सहायता मिल सकती है। सहायता की राशि और प्रकार संबंधित विभाग और योजना पर निर्भर करते हैं।",
        eligibility: "आवेदकों को सामान्यतः कर्नाटक का निवासी होना चाहिए और चुनी गई विभागीय छात्रवृत्ति योजना की शर्तें पूरी करनी चाहिए। पात्रता समुदाय, पारिवारिक आय, पाठ्यक्रम, संस्थान और शैक्षणिक प्रदर्शन पर निर्भर हो सकती है। आवेदन से पहले संबंधित योजना के दिशानिर्देश देखें।",
        documents: [
            "विद्यार्थी का आधार कार्ड",
            "आवश्यक होने पर माता-पिता के आधार विवरण",
            "यदि लागू हो तो जाति और आय प्रमाण पत्र",
            "SSLC पंजीकरण संख्या या विद्यार्थी ID",
            "पिछले शैक्षणिक वर्ष की अंकसूची",
            "कॉलेज प्रवेश और फीस रसीद",
            "यदि आवश्यक हो तो बोनाफाइड या अध्ययन प्रमाण पत्र",
            "विद्यार्थी की बैंक पासबुक का विवरण",
            "यदि लागू हो तो छात्रावास प्रमाण पत्र",
            "आवश्यक होने पर विभाग से संबंधित अन्य प्रमाण पत्र"
        ],
        steps: [
            "कर्नाटक SSP पोस्ट-मैट्रिक आधिकारिक पोर्टल खोलें।",
            "संबंधित शैक्षणिक वर्ष और छात्रवृत्ति विभाग चुनें।",
            "नए आवेदक होने पर विद्यार्थी खाता बनाएँ।",
            "अपने खाते के विवरण से लॉगिन करें।",
            "व्यक्तिगत, आधार, जाति और आय संबंधी विवरण जाँचें।",
            "छात्रवृत्ति आवेदन फॉर्म पूरा करें।",
            "आवश्यक दस्तावेज अपलोड करें या ई-अटेस्टेशन पूरा करें।",
            "जमा करने से पहले सभी विवरण ध्यान से जाँचें।",
            "आवेदन जमा करें और पावती संख्या सुरक्षित रखें।",
            "बाद में लॉगिन करके आवेदन की स्थिति देखें।"
        ]
    }
},

        nsp: {
            website: "https://scholarships.gov.in/",
            en: {
                title: "National Scholarship Portal",
                overview: "A Government of India platform where students can find and apply for eligible central government scholarships.",
                benefits: "Financial assistance may cover tuition fees, maintenance allowance and other educational expenses.",
                eligibility: "Eligibility varies according to the scholarship, academic level and family income.",
                documents: ["Aadhaar or accepted identity proof", "Academic marks card", "Income certificate, if required", "Bank account details", "Institution details"]
            },
            kn: {
                title: "ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್",
                overview: "ವಿದ್ಯಾರ್ಥಿಗಳು ಕೇಂದ್ರ ಸರ್ಕಾರದ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ಹುಡುಕಲು ಮತ್ತು ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಸಹಾಯ ಮಾಡುವ ಭಾರತ ಸರ್ಕಾರದ ವೇದಿಕೆ.",
                benefits: "ಶುಲ್ಕ, ನಿರ್ವಹಣಾ ಭತ್ಯೆ ಮತ್ತು ಇತರ ಶೈಕ್ಷಣಿಕ ವೆಚ್ಚಗಳಿಗೆ ಆರ್ಥಿಕ ಸಹಾಯ ದೊರೆಯಬಹುದು.",
                eligibility: "ಅರ್ಹತೆಯು ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆ, ಶಿಕ್ಷಣದ ಹಂತ ಮತ್ತು ಕುಟುಂಬದ ಆದಾಯವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
                documents: ["ಆಧಾರ್ ಅಥವಾ ಮಾನ್ಯ ಗುರುತಿನ ಚೀಟಿ", "ಶೈಕ್ಷಣಿಕ ಅಂಕಪಟ್ಟಿ", "ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ, ಅಗತ್ಯವಿದ್ದರೆ", "ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರಗಳು", "ಶಿಕ್ಷಣ ಸಂಸ್ಥೆಯ ವಿವರಗಳು"]
            },
            te: {
                title: "జాతీయ స్కాలర్‌షిప్ పోర్టల్",
                overview: "విద్యార్థులు కేంద్ర ప్రభుత్వ స్కాలర్‌షిప్‌లను తెలుసుకుని దరఖాస్తు చేసుకోవడానికి భారత ప్రభుత్వ వేదిక.",
                benefits: "ట్యూషన్ ఫీజు, నిర్వహణ భత్యం మరియు ఇతర విద్యా ఖర్చులకు ఆర్థిక సహాయం లభించవచ్చు.",
                eligibility: "అర్హత స్కాలర్‌షిప్ పథకం, విద్యా స్థాయి మరియు కుటుంబ ఆదాయంపై ఆధారపడి ఉంటుంది.",
                documents: ["ఆధార్ లేదా గుర్తింపు పత్రం", "విద్యా మార్కుల జాబితా", "ఆదాయ ధృవీకరణ పత్రం, అవసరమైతే", "బ్యాంక్ ఖాతా వివరాలు", "విద్యాసంస్థ వివరాలు"]
            },
            hi: {
                title: "राष्ट्रीय छात्रवृत्ति पोर्टल",
                overview: "भारत सरकार का एक मंच जहाँ विद्यार्थी केंद्र सरकार की छात्रवृत्तियों की जानकारी प्राप्त कर आवेदन कर सकते हैं।",
                benefits: "ट्यूशन फीस, रखरखाव भत्ता और अन्य शैक्षणिक खर्चों के लिए आर्थिक सहायता मिल सकती है।",
                eligibility: "पात्रता छात्रवृत्ति योजना, शिक्षा के स्तर और पारिवारिक आय पर निर्भर करती है।",
                documents: ["आधार या मान्य पहचान पत्र", "शैक्षणिक अंकसूची", "आय प्रमाण पत्र, यदि आवश्यक हो", "बैंक खाते का विवरण", "संस्थान का विवरण"]
            }
        },

        jindal: {
            website: "https://app.sitaramjindalfoundation.org/Student/ApplyStudentScholarship/0",
            en: {
    title: "Sitaram Jindal Scholarship",
    overview: "A scholarship programme offered by the Sitaram Jindal Foundation to support eligible students pursuing their education.",
    benefits: "Provides financial assistance towards tuition fees and study materials. Additional accommodation support may be available for eligible hostel students. Assistance is provided according to Foundation rules.",
    eligibility: "Students studying in Class 11, Class 12, ITI, Diploma, Graduation and Post-Graduation may apply. Maximum age limit: 30 years. Annual family income limit: ₹4 lakh for salaried families and ₹2.5 lakh for others. Other conditions may apply.",
    documents: [
        "Latest examination marks card, signed and sealed by the Principal",
        "Class 10 marks card",
        "Date of birth proof, if not shown on the Class 10 marks card",
        "Government-certified family income certificate",
        "For salaried families: salary certificate from employer",
        "Student bank passbook copy",
        "Institution and admission details",
        "Hostel or disability certificates, if applicable",
        "Declaration regarding other scholarships, if required"
    ],
    steps: [
        "Open the official Sitaram Jindal Foundation application portal.",
        "Read the eligibility conditions and instructions.",
        "Register for an account or log in.",
        "Complete your personal, educational, parent and bank details.",
        "Submit the online application.",
        "Check your email for the initial acceptance or rejection update.",
        "If accepted, download and print the application and annexures.",
        "Get the required documents signed and sealed by your institution.",
        "Upload the signed documents through the My Application section.",
        "Submit for approval and follow the Foundation's instructions for verification and hard-copy submission."
    ]
},
            kn: {
    title: "ಸೀತಾರಾಮ್ ಜಿಂದಾಲ್ ವಿದ್ಯಾರ್ಥಿವೇತನ",
    overview: "ಶಿಕ್ಷಣವನ್ನು ಮುಂದುವರಿಸುವ ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸಹಾಯ ಮಾಡಲು ಸೀತಾರಾಮ್ ಜಿಂದಾಲ್ ಫೌಂಡೇಶನ್ ನೀಡುವ ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆ.",
    benefits: "ಬೋಧನಾ ಶುಲ್ಕ ಮತ್ತು ಅಧ್ಯಯನ ಸಾಮಗ್ರಿಗಳಿಗೆ ಆರ್ಥಿಕ ಸಹಾಯ ಒದಗಿಸುತ್ತದೆ. ಅರ್ಹ ಹಾಸ್ಟೆಲ್ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಸತಿ ವೆಚ್ಚದ ಹೆಚ್ಚುವರಿ ಸಹಾಯವೂ ದೊರೆಯಬಹುದು. ಸಹಾಯವು ಫೌಂಡೇಶನ್ ನಿಯಮಗಳ ಪ್ರಕಾರ ನೀಡಲಾಗುತ್ತದೆ.",
    eligibility: "11ನೇ ತರಗತಿ, 12ನೇ ತರಗತಿ, ITI, ಡಿಪ್ಲೊಮಾ, ಪದವಿ ಮತ್ತು ಸ್ನಾತಕೋತ್ತರ ವಿದ್ಯಾರ್ಥಿಗಳು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು. ಗರಿಷ್ಠ ವಯಸ್ಸು 30 ವರ್ಷಗಳು. ವಾರ್ಷಿಕ ಕುಟುಂಬ ಆದಾಯ ಮಿತಿ: ಸಂಬಳ ಪಡೆಯುವ ಕುಟುಂಬಗಳಿಗೆ ₹4 ಲಕ್ಷ ಮತ್ತು ಇತರರಿಗೆ ₹2.5 ಲಕ್ಷ. ಇತರ ಷರತ್ತುಗಳು ಅನ್ವಯಿಸಬಹುದು.",
    documents: [
        "ಪ್ರಾಂಶುಪಾಲರಿಂದ ಸಹಿ ಮತ್ತು ಮುದ್ರೆ ಹೊಂದಿರುವ ಇತ್ತೀಚಿನ ಪರೀಕ್ಷೆಯ ಅಂಕಪಟ್ಟಿ",
        "10ನೇ ತರಗತಿಯ ಅಂಕಪಟ್ಟಿ",
        "10ನೇ ತರಗತಿಯ ಅಂಕಪಟ್ಟಿಯಲ್ಲಿ ಜನ್ಮ ದಿನಾಂಕ ಇಲ್ಲದಿದ್ದರೆ ಜನ್ಮ ದಿನಾಂಕದ ದಾಖಲೆ",
        "ಸರ್ಕಾರದಿಂದ ಪ್ರಮಾಣೀಕರಿಸಿದ ಕುಟುಂಬದ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ",
        "ಸಂಬಳ ಪಡೆಯುವ ಕುಟುಂಬಗಳಿಗೆ: ಉದ್ಯೋಗದಾತರಿಂದ ವೇತನ ಪ್ರಮಾಣಪತ್ರ",
        "ವಿದ್ಯಾರ್ಥಿಯ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಪ್ರತಿ",
        "ಸಂಸ್ಥೆ ಮತ್ತು ಪ್ರವೇಶದ ವಿವರಗಳು",
        "ಅನ್ವಯಿಸಿದರೆ ಹಾಸ್ಟೆಲ್ ಅಥವಾ ಅಂಗವೈಕಲ್ಯ ಪ್ರಮಾಣಪತ್ರಗಳು",
        "ಅಗತ್ಯವಿದ್ದರೆ ಇತರ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳ ಕುರಿತು ಘೋಷಣೆ"
    ],
    steps: [
        "ಸೀತಾರಾಮ್ ಜಿಂದಾಲ್ ಫೌಂಡೇಶನ್‌ನ ಅಧಿಕೃತ ಅರ್ಜಿ ಪೋರ್ಟಲ್ ತೆರೆಯಿರಿ.",
        "ಅರ್ಹತಾ ಷರತ್ತುಗಳು ಮತ್ತು ಸೂಚನೆಗಳನ್ನು ಓದಿ.",
        "ಖಾತೆಯನ್ನು ನೋಂದಾಯಿಸಿ ಅಥವಾ ಲಾಗಿನ್ ಮಾಡಿ.",
        "ವೈಯಕ್ತಿಕ, ಶೈಕ್ಷಣಿಕ, ಪೋಷಕರ ಮತ್ತು ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.",
        "ಆನ್‌ಲೈನ್ ಅರ್ಜಿಯನ್ನು ಸಲ್ಲಿಸಿ.",
        "ಆರಂಭಿಕ ಸ್ವೀಕೃತಿ ಅಥವಾ ನಿರಾಕರಣೆಯ ಮಾಹಿತಿಗಾಗಿ ಇಮೇಲ್ ಪರಿಶೀಲಿಸಿ.",
        "ಅರ್ಜಿ ಸ್ವೀಕರಿಸಿದರೆ ಅರ್ಜಿ ನಮೂನೆ ಮತ್ತು ಅನುಬಂಧಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಮುದ್ರಿಸಿ.",
        "ಅಗತ್ಯ ದಾಖಲೆಗಳಿಗೆ ಶಿಕ್ಷಣ ಸಂಸ್ಥೆಯಿಂದ ಸಹಿ ಮತ್ತು ಮುದ್ರೆ ಪಡೆಯಿರಿ.",
        "My Application ವಿಭಾಗದ ಮೂಲಕ ಸಹಿ ಮಾಡಿದ ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
        "ಅನುಮೋದನೆಗಾಗಿ ಸಲ್ಲಿಸಿ ಮತ್ತು ಪರಿಶೀಲನೆ ಹಾಗೂ ಮುದ್ರಿತ ಪ್ರತಿಗಳ ಸಲ್ಲಿಕೆಗೆ ಫೌಂಡೇಶನ್ ಸೂಚನೆಗಳನ್ನು ಅನುಸರಿಸಿ."
    ]
},
            te: {
    title: "సీతారాం జిందాల్ స్కాలర్‌షిప్",
    overview: "విద్యను కొనసాగించే అర్హులైన విద్యార్థులకు సహాయం చేయడానికి సీతారాం జిందాల్ ఫౌండేషన్ అందించే స్కాలర్‌షిప్ పథకం.",
    benefits: "ట్యూషన్ ఫీజులు మరియు అధ్యయన సామగ్రికి ఆర్థిక సహాయం అందిస్తుంది. అర్హులైన హాస్టల్ విద్యార్థులకు వసతి ఖర్చుల కోసం అదనపు సహాయం కూడా లభించవచ్చు. సహాయం ఫౌండేషన్ నిబంధనల ప్రకారం అందించబడుతుంది.",
    eligibility: "11వ తరగతి, 12వ తరగతి, ITI, డిప్లొమా, గ్రాడ్యుయేషన్ మరియు పోస్ట్ గ్రాడ్యుయేషన్ చదువుతున్న విద్యార్థులు దరఖాస్తు చేసుకోవచ్చు. గరిష్ట వయస్సు 30 సంవత్సరాలు. వార్షిక కుటుంబ ఆదాయ పరిమితి: జీతం పొందే కుటుంబాలకు ₹4 లక్షలు, ఇతరులకు ₹2.5 లక్షలు. ఇతర నిబంధనలు కూడా వర్తించవచ్చు.",
    documents: [
        "ప్రిన్సిపాల్ సంతకం మరియు ముద్రతో కూడిన తాజా పరీక్ష మార్కుల జాబితా",
        "10వ తరగతి మార్కుల జాబితా",
        "10వ తరగతి మార్కుల జాబితాలో పుట్టిన తేదీ లేకపోతే పుట్టిన తేదీ రుజువు",
        "ప్రభుత్వం ధృవీకరించిన కుటుంబ ఆదాయ ధృవీకరణ పత్రం",
        "జీతం పొందే కుటుంబాలకు: యజమాని జారీ చేసిన జీత ధృవీకరణ పత్రం",
        "విద్యార్థి బ్యాంక్ పాస్‌బుక్ కాపీ",
        "విద్యాసంస్థ మరియు ప్రవేశ వివరాలు",
        "వర్తిస్తే హాస్టల్ లేదా వైకల్య ధృవీకరణ పత్రాలు",
        "అవసరమైతే ఇతర స్కాలర్‌షిప్‌ల గురించి ప్రకటన"
    ],
    steps: [
        "సీతారాం జిందాల్ ఫౌండేషన్ అధికారిక దరఖాస్తు పోర్టల్‌ను తెరవండి.",
        "అర్హత నిబంధనలు మరియు సూచనలను చదవండి.",
        "ఖాతాను నమోదు చేసుకోండి లేదా లాగిన్ అవ్వండి.",
        "వ్యక్తిగత, విద్యా, తల్లిదండ్రుల మరియు బ్యాంక్ వివరాలను నమోదు చేయండి.",
        "ఆన్‌లైన్ దరఖాస్తును సమర్పించండి.",
        "ప్రాథమిక ఆమోదం లేదా తిరస్కరణ సమాచారం కోసం ఇమెయిల్‌ను తనిఖీ చేయండి.",
        "దరఖాస్తు ఆమోదించబడితే, దరఖాస్తు ఫారమ్ మరియు అనుబంధాలను డౌన్‌లోడ్ చేసి ప్రింట్ చేయండి.",
        "అవసరమైన పత్రాలపై విద్యాసంస్థ నుండి సంతకం మరియు ముద్ర పొందండి.",
        "My Application విభాగం ద్వారా సంతకం చేసిన పత్రాలను అప్‌లోడ్ చేయండి.",
        "ఆమోదం కోసం సమర్పించి, ధృవీకరణ మరియు హార్డ్ కాపీ సమర్పణకు ఫౌండేషన్ సూచనలను అనుసరించండి."
    ]
},
            hi: {
    title: "सीताराम जिंदल छात्रवृत्ति",
    overview: "सीताराम जिंदल फाउंडेशन द्वारा शिक्षा जारी रखने वाले पात्र विद्यार्थियों की सहायता के लिए दी जाने वाली छात्रवृत्ति योजना।",
    benefits: "ट्यूशन फीस और अध्ययन सामग्री के लिए आर्थिक सहायता प्रदान की जाती है। पात्र छात्रावास विद्यार्थियों को आवास खर्च के लिए अतिरिक्त सहायता भी मिल सकती है। सहायता फाउंडेशन के नियमों के अनुसार दी जाती है।",
    eligibility: "कक्षा 11, कक्षा 12, ITI, डिप्लोमा, स्नातक और स्नातकोत्तर के विद्यार्थी आवेदन कर सकते हैं। अधिकतम आयु सीमा 30 वर्ष है। वार्षिक पारिवारिक आय सीमा: वेतनभोगी परिवारों के लिए ₹4 लाख और अन्य के लिए ₹2.5 लाख। अन्य शर्तें भी लागू हो सकती हैं।",
    documents: [
        "प्रधानाचार्य के हस्ताक्षर और मुहर सहित नवीनतम परीक्षा की अंकसूची",
        "कक्षा 10 की अंकसूची",
        "यदि कक्षा 10 की अंकसूची में जन्मतिथि नहीं है तो जन्मतिथि का प्रमाण",
        "सरकार द्वारा प्रमाणित पारिवारिक आय प्रमाण पत्र",
        "वेतनभोगी परिवारों के लिए: नियोक्ता द्वारा जारी वेतन प्रमाण पत्र",
        "विद्यार्थी की बैंक पासबुक की प्रति",
        "संस्थान और प्रवेश का विवरण",
        "यदि लागू हो तो छात्रावास या दिव्यांगता प्रमाण पत्र",
        "आवश्यक होने पर अन्य छात्रवृत्तियों के संबंध में घोषणा"
    ],
    steps: [
        "सीताराम जिंदल फाउंडेशन का आधिकारिक आवेदन पोर्टल खोलें।",
        "पात्रता शर्तें और निर्देश पढ़ें।",
        "खाता पंजीकृत करें या लॉगिन करें।",
        "व्यक्तिगत, शैक्षणिक, माता-पिता और बैंक संबंधी विवरण भरें।",
        "ऑनलाइन आवेदन जमा करें।",
        "प्रारंभिक स्वीकृति या अस्वीकृति की सूचना के लिए ईमेल देखें।",
        "आवेदन स्वीकार होने पर आवेदन फॉर्म और अनुलग्नक डाउनलोड करके प्रिंट करें।",
        "आवश्यक दस्तावेजों पर अपने संस्थान से हस्ताक्षर और मुहर प्राप्त करें।",
        "My Application अनुभाग के माध्यम से हस्ताक्षरित दस्तावेज अपलोड करें।",
        "अनुमोदन के लिए जमा करें और सत्यापन तथा हार्ड कॉपी जमा करने के लिए फाउंडेशन के निर्देशों का पालन करें।"
    ]
},
        },

        postmatric: {
    website: "https://ssp.postmatric.karnataka.gov.in/",
    en: {
        title: "Post-Matric Scholarship",
        overview: "Post-Matric Scholarships provide financial assistance to eligible students pursuing education after Class 10. In Karnataka, several government departments offer these scholarships through the State Scholarship Portal (SSP).",
        benefits: "Depending on the scheme, eligible students may receive tuition fee reimbursement, maintenance allowance and other educational assistance. The benefits vary by department and student eligibility.",
        eligibility: "Students studying in Class 11 and above, including PUC, ITI, Diploma, Undergraduate and Postgraduate courses, may be eligible. Applicants must satisfy the specific scheme conditions, which may include Karnataka residency, community, family income, academic performance and recognised institution requirements.",
        documents: [
            "Student Aadhaar card",
            "Caste and income certificate, if applicable",
            "SSLC or previous qualifying examination marks card",
            "Current college admission or bonafide certificate",
            "Current academic year fee receipt",
            "Student bank account details",
            "SSLC registration number",
            "College or university registration number",
            "NSP OTR number, if required by the scheme",
            "Hostel certificate, if applicable",
            "E-attestation document ID, if applicable"
        ],
        steps: [
            "Open the official Karnataka SSP Post-Matric portal.",
            "Check the scholarship scheme offered by the relevant department.",
            "Create an account or log in to the SSP portal.",
            "Enter your personal, academic and bank details.",
            "Check your eligibility and select the applicable scholarship.",
            "Upload the required documents.",
            "Complete e-attestation if required for your course or scheme.",
            "Review the application carefully and submit it.",
            "Download and save the application acknowledgement.",
            "Log in regularly to check your application status."
        ]
    },
    kn: {
        title: "ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ",
        overview: "10ನೇ ತರಗತಿಯ ನಂತರ ಶಿಕ್ಷಣ ಮುಂದುವರಿಸುವ ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನವು ಆರ್ಥಿಕ ಸಹಾಯ ಒದಗಿಸುತ್ತದೆ. ಕರ್ನಾಟಕದಲ್ಲಿ ವಿವಿಧ ಸರ್ಕಾರಿ ಇಲಾಖೆಗಳು ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (SSP) ಮೂಲಕ ಈ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ನೀಡುತ್ತವೆ.",
        benefits: "ಯೋಜನೆಯ ಆಧಾರದ ಮೇಲೆ ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳು ಬೋಧನಾ ಶುಲ್ಕ ಮರುಪಾವತಿ, ನಿರ್ವಹಣಾ ಭತ್ಯೆ ಮತ್ತು ಇತರ ಶೈಕ್ಷಣಿಕ ಸಹಾಯ ಪಡೆಯಬಹುದು. ಪ್ರಯೋಜನಗಳು ಇಲಾಖೆ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿಯ ಅರ್ಹತೆಯ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿರುತ್ತವೆ.",
        eligibility: "11ನೇ ತರಗತಿ ಮತ್ತು ಅದಕ್ಕಿಂತ ಮೇಲಿನ ಶಿಕ್ಷಣ ಪಡೆಯುತ್ತಿರುವ ವಿದ್ಯಾರ್ಥಿಗಳು, ಉದಾಹರಣೆಗೆ PUC, ITI, ಡಿಪ್ಲೊಮಾ, ಪದವಿ ಮತ್ತು ಸ್ನಾತಕೋತ್ತರ ಕೋರ್ಸ್‌ಗಳ ವಿದ್ಯಾರ್ಥಿಗಳು ಅರ್ಹರಾಗಿರಬಹುದು. ಕರ್ನಾಟಕ ನಿವಾಸ, ಸಮುದಾಯ, ಕುಟುಂಬದ ಆದಾಯ, ಶೈಕ್ಷಣಿಕ ಸಾಧನೆ ಮತ್ತು ಮಾನ್ಯತೆ ಪಡೆದ ಶಿಕ್ಷಣ ಸಂಸ್ಥೆಯಂತಹ ಷರತ್ತುಗಳು ಅನ್ವಯಿಸಬಹುದು.",
        documents: [
            "ವಿದ್ಯಾರ್ಥಿಯ ಆಧಾರ್ ಕಾರ್ಡ್",
            "ಅನ್ವಯಿಸಿದರೆ ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ",
            "SSLC ಅಥವಾ ಹಿಂದಿನ ಅರ್ಹತಾ ಪರೀಕ್ಷೆಯ ಅಂಕಪಟ್ಟಿ",
            "ಪ್ರಸ್ತುತ ಕಾಲೇಜಿನ ಪ್ರವೇಶ ಅಥವಾ ಬೋನಫೈಡ್ ಪ್ರಮಾಣಪತ್ರ",
            "ಪ್ರಸ್ತುತ ಶೈಕ್ಷಣಿಕ ವರ್ಷದ ಶುಲ್ಕ ರಶೀದಿ",
            "ವಿದ್ಯಾರ್ಥಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆಯ ವಿವರಗಳು",
            "SSLC ನೋಂದಣಿ ಸಂಖ್ಯೆ",
            "ಕಾಲೇಜು ಅಥವಾ ವಿಶ್ವವಿದ್ಯಾಲಯ ನೋಂದಣಿ ಸಂಖ್ಯೆ",
            "ಯೋಜನೆಗೆ ಅಗತ್ಯವಿದ್ದರೆ NSP OTR ಸಂಖ್ಯೆ",
            "ಅನ್ವಯಿಸಿದರೆ ಹಾಸ್ಟೆಲ್ ಪ್ರಮಾಣಪತ್ರ",
            "ಅನ್ವಯಿಸಿದರೆ ಇ-ಅಟೆಸ್ಟೇಶನ್ ದಾಖಲೆ ID"
        ],
        steps: [
            "ಕರ್ನಾಟಕ SSP ಮೆಟ್ರಿಕ್ ನಂತರದ ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ತೆರೆಯಿರಿ.",
            "ಸಂಬಂಧಿತ ಇಲಾಖೆಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
            "SSP ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಖಾತೆ ರಚಿಸಿ ಅಥವಾ ಲಾಗಿನ್ ಮಾಡಿ.",
            "ವೈಯಕ್ತಿಕ, ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.",
            "ನಿಮ್ಮ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ ಅನ್ವಯಿಸುವ ವಿದ್ಯಾರ್ಥಿವೇತನವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
            "ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
            "ನಿಮ್ಮ ಕೋರ್ಸ್ ಅಥವಾ ಯೋಜನೆಗೆ ಅಗತ್ಯವಿದ್ದರೆ ಇ-ಅಟೆಸ್ಟೇಶನ್ ಪೂರ್ಣಗೊಳಿಸಿ.",
            "ಅರ್ಜಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ಸಲ್ಲಿಸಿ.",
            "ಅರ್ಜಿಯ ಸ್ವೀಕೃತಿ ಪ್ರತಿಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಉಳಿಸಿಕೊಳ್ಳಿ.",
            "ಅರ್ಜಿಯ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಲು ನಿಯಮಿತವಾಗಿ ಲಾಗಿನ್ ಮಾಡಿ."
        ]
    },
    te: {
        title: "పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్",
        overview: "10వ తరగతి తర్వాత చదువును కొనసాగించే అర్హులైన విద్యార్థులకు పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్‌లు ఆర్థిక సహాయం అందిస్తాయి. కర్ణాటకలో వివిధ ప్రభుత్వ శాఖలు స్టేట్ స్కాలర్‌షిప్ పోర్టల్ (SSP) ద్వారా ఈ స్కాలర్‌షిప్‌లను అందిస్తాయి.",
        benefits: "పథకాన్ని బట్టి అర్హులైన విద్యార్థులు ట్యూషన్ ఫీజు రీయింబర్స్‌మెంట్, నిర్వహణ భత్యం మరియు ఇతర విద్యా సహాయం పొందవచ్చు. ప్రయోజనాలు శాఖ మరియు విద్యార్థి అర్హతపై ఆధారపడి ఉంటాయి.",
        eligibility: "11వ తరగతి మరియు అంతకంటే పై స్థాయిలలో చదువుతున్న విద్యార్థులు, ఉదాహరణకు PUC, ITI, డిప్లొమా, అండర్‌గ్రాడ్యుయేట్ మరియు పోస్ట్‌గ్రాడ్యుయేట్ విద్యార్థులు అర్హులు కావచ్చు. కర్ణాటక నివాసం, సామాజిక వర్గం, కుటుంబ ఆదాయం, విద్యా ప్రతిభ మరియు గుర్తింపు పొందిన విద్యాసంస్థ వంటి నిబంధనలు వర్తించవచ్చు.",
        documents: [
            "విద్యార్థి ఆధార్ కార్డు",
            "వర్తిస్తే కుల మరియు ఆదాయ ధృవీకరణ పత్రాలు",
            "SSLC లేదా గత అర్హత పరీక్ష మార్కుల జాబితా",
            "ప్రస్తుత కళాశాల ప్రవేశ లేదా బోనఫైడ్ సర్టిఫికేట్",
            "ప్రస్తుత విద్యా సంవత్సరపు ఫీజు రసీదు",
            "విద్యార్థి బ్యాంక్ ఖాతా వివరాలు",
            "SSLC రిజిస్ట్రేషన్ నంబర్",
            "కళాశాల లేదా విశ్వవిద్యాలయ రిజిస్ట్రేషన్ నంబర్",
            "పథకానికి అవసరమైతే NSP OTR నంబర్",
            "వర్తిస్తే హాస్టల్ సర్టిఫికేట్",
            "వర్తిస్తే ఇ-అటెస్టేషన్ డాక్యుమెంట్ ID"
        ],
        steps: [
            "కర్ణాటక SSP పోస్ట్-మెట్రిక్ అధికారిక పోర్టల్‌ను తెరవండి.",
            "సంబంధిత శాఖ అందించే స్కాలర్‌షిప్ పథకాన్ని పరిశీలించండి.",
            "SSP పోర్టల్‌లో ఖాతాను సృష్టించండి లేదా లాగిన్ అవ్వండి.",
            "వ్యక్తిగత, విద్యా మరియు బ్యాంక్ వివరాలను నమోదు చేయండి.",
            "మీ అర్హతను తనిఖీ చేసి వర్తించే స్కాలర్‌షిప్‌ను ఎంచుకోండి.",
            "అవసరమైన పత్రాలను అప్‌లోడ్ చేయండి.",
            "మీ కోర్సు లేదా పథకానికి అవసరమైతే ఇ-అటెస్టేషన్ పూర్తి చేయండి.",
            "దరఖాస్తును జాగ్రత్తగా తనిఖీ చేసి సమర్పించండి.",
            "దరఖాస్తు అంగీకార పత్రాన్ని డౌన్‌లోడ్ చేసి భద్రపరచండి.",
            "దరఖాస్తు స్థితిని తెలుసుకోవడానికి క్రమం తప్పకుండా లాగిన్ అవ్వండి."
        ]
    },
    hi: {
        title: "पोस्ट-मैट्रिक छात्रवृत्ति",
        overview: "पोस्ट-मैट्रिक छात्रवृत्तियाँ दसवीं कक्षा के बाद पढ़ाई जारी रखने वाले पात्र विद्यार्थियों को आर्थिक सहायता प्रदान करती हैं। कर्नाटक में विभिन्न सरकारी विभाग राज्य छात्रवृत्ति पोर्टल (SSP) के माध्यम से ये छात्रवृत्तियाँ प्रदान करते हैं।",
        benefits: "योजना के अनुसार पात्र विद्यार्थियों को ट्यूशन फीस की प्रतिपूर्ति, रखरखाव भत्ता और अन्य शैक्षणिक सहायता मिल सकती है। लाभ संबंधित विभाग और विद्यार्थी की पात्रता पर निर्भर करते हैं।",
        eligibility: "कक्षा 11 और उससे ऊपर पढ़ने वाले विद्यार्थी, जैसे PUC, ITI, डिप्लोमा, स्नातक और स्नातकोत्तर के विद्यार्थी पात्र हो सकते हैं। कर्नाटक निवास, समुदाय, पारिवारिक आय, शैक्षणिक प्रदर्शन और मान्यता प्राप्त संस्थान जैसी शर्तें लागू हो सकती हैं।",
        documents: [
            "विद्यार्थी का आधार कार्ड",
            "यदि लागू हो तो जाति और आय प्रमाण पत्र",
            "SSLC या पिछली योग्यता परीक्षा की अंकसूची",
            "वर्तमान कॉलेज प्रवेश या बोनाफाइड प्रमाण पत्र",
            "वर्तमान शैक्षणिक वर्ष की फीस रसीद",
            "विद्यार्थी के बैंक खाते का विवरण",
            "SSLC पंजीकरण संख्या",
            "कॉलेज या विश्वविद्यालय पंजीकरण संख्या",
            "यदि योजना में आवश्यक हो तो NSP OTR नंबर",
            "यदि लागू हो तो छात्रावास प्रमाण पत्र",
            "यदि लागू हो तो ई-अटेस्टेशन दस्तावेज़ ID"
        ],
        steps: [
            "कर्नाटक SSP पोस्ट-मैट्रिक आधिकारिक पोर्टल खोलें।",
            "संबंधित विभाग की छात्रवृत्ति योजना की जाँच करें।",
            "SSP पोर्टल पर खाता बनाएँ या लॉगिन करें।",
            "व्यक्तिगत, शैक्षणिक और बैंक विवरण भरें।",
            "अपनी पात्रता जाँचें और लागू छात्रवृत्ति चुनें।",
            "आवश्यक दस्तावेज अपलोड करें।",
            "अपने पाठ्यक्रम या योजना के लिए आवश्यक होने पर ई-अटेस्टेशन पूरा करें।",
            "आवेदन की सावधानीपूर्वक जाँच करके जमा करें।",
            "आवेदन की पावती डाउनलोड करके सुरक्षित रखें।",
            "आवेदन की स्थिति देखने के लिए नियमित रूप से लॉगिन करें।"
        ]
    }
},
    };

    const labels = {
        en: {
            overview: "Overview",
            benefits: "Benefits",
            eligibility: "Eligibility Criteria",
            documents: "Required Documents",
            process: "Application Process",
            steps: [
                "Open the official scholarship website.",
                "Read the eligibility criteria and guidelines.",
                "Register or log in using the required details.",
                "Complete the application form.",
                "Upload the required documents and submit.",
                "Save your acknowledgement and track your application."
            ],
            website: "Visit Official Website ↗",
            note: "Note: Eligibility, benefits, documents and application dates may vary. Always verify the latest details on the official website.",
            back: "← Back to Scholarships"
        },
        kn: {
            overview: "ವಿವರಗಳು",
            benefits: "ಪ್ರಯೋಜನಗಳು",
            eligibility: "ಅರ್ಹತಾ ಮಾನದಂಡಗಳು",
            documents: "ಅಗತ್ಯ ದಾಖಲೆಗಳು",
            process: "ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನ",
            steps: [
                "ಅಧಿಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ವೆಬ್‌ಸೈಟ್ ತೆರೆಯಿರಿ.",
                "ಅರ್ಹತಾ ಮಾನದಂಡಗಳು ಮತ್ತು ಮಾರ್ಗಸೂಚಿಗಳನ್ನು ಓದಿ.",
                "ಅಗತ್ಯ ವಿವರಗಳನ್ನು ಬಳಸಿ ನೋಂದಣಿ ಮಾಡಿ ಅಥವಾ ಲಾಗಿನ್ ಮಾಡಿ.",
                "ಅರ್ಜಿ ನಮೂನೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.",
                "ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಸಲ್ಲಿಸಿ.",
                "ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆಯನ್ನು ಉಳಿಸಿ ಮತ್ತು ಅರ್ಜಿಯ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ."
            ],
            website: "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಭೇಟಿ ನೀಡಿ ↗",
            note: "ಸೂಚನೆ: ಅರ್ಹತೆ, ಪ್ರಯೋಜನಗಳು, ದಾಖಲೆಗಳು ಮತ್ತು ಅರ್ಜಿ ದಿನಾಂಕಗಳು ಬದಲಾಗಬಹುದು. ಇತ್ತೀಚಿನ ಮಾಹಿತಿಗಾಗಿ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಪರಿಶೀಲಿಸಿ.",
            back: "← ವಿದ್ಯಾರ್ಥಿವೇತನಗಳಿಗೆ ಹಿಂತಿರುಗಿ"
        },
        te: {
            overview: "వివరాలు",
            benefits: "ప్రయోజనాలు",
            eligibility: "అర్హత ప్రమాణాలు",
            documents: "అవసరమైన పత్రాలు",
            process: "దరఖాస్తు విధానం",
            steps: [
                "అధికారిక స్కాలర్‌షిప్ వెబ్‌సైట్‌ను తెరవండి.",
                "అర్హత ప్రమాణాలు మరియు మార్గదర్శకాలను చదవండి.",
                "అవసరమైన వివరాలతో నమోదు చేసుకోండి లేదా లాగిన్ అవ్వండి.",
                "దరఖాస్తు ఫారమ్‌ను పూర్తి చేయండి.",
                "అవసరమైన పత్రాలను అప్‌లోడ్ చేసి సమర్పించండి.",
                "అంగీకార రసీదును భద్రపరచి దరఖాస్తు స్థితిని తెలుసుకోండి."
            ],
            website: "అధికారిక వెబ్‌సైట్‌ను సందర్శించండి ↗",
            note: "గమనిక: అర్హత, ప్రయోజనాలు, పత్రాలు మరియు దరఖాస్తు తేదీలు మారవచ్చు. తాజా వివరాల కోసం అధికారిక వెబ్‌సైట్‌ను పరిశీలించండి.",
            back: "← స్కాలర్‌షిప్‌లకు తిరిగి వెళ్లండి"
        },
        hi: {
            overview: "विवरण",
            benefits: "लाभ",
            eligibility: "पात्रता मानदंड",
            documents: "आवश्यक दस्तावेज़",
            process: "आवेदन प्रक्रिया",
            steps: [
                "आधिकारिक छात्रवृत्ति वेबसाइट खोलें।",
                "पात्रता मानदंड और दिशानिर्देश पढ़ें।",
                "आवश्यक विवरणों से पंजीकरण करें या लॉगिन करें।",
                "आवेदन फॉर्म पूरा करें।",
                "आवश्यक दस्तावेज़ अपलोड करके आवेदन जमा करें।",
                "पावती सुरक्षित रखें और आवेदन की स्थिति देखें।"
            ],
            website: "आधिकारिक वेबसाइट पर जाएँ ↗",
            note: "ध्यान दें: पात्रता, लाभ, दस्तावेज़ और आवेदन की तारीखें बदल सकती हैं। नवीनतम जानकारी के लिए आधिकारिक वेबसाइट देखें।",
            back: "← छात्रवृत्ति पर वापस जाएँ"
        }
    };

    const info = scholarshipInfo[type];

    if (!info) return;

    const selectedInfo = info[lang] || info.en;
    const text = labels[lang] || labels.en;

    document.getElementById("serviceTitle").textContent = selectedInfo.title;

    document.getElementById("serviceDetails").innerHTML = `
        <div class="scholarship-detail">

            <h3>${text.overview}</h3>
            <p>${selectedInfo.overview}</p>

            <h3>${text.benefits}</h3>
            <p>${selectedInfo.benefits}</p>

            <h3>${text.eligibility}</h3>
            <p>${selectedInfo.eligibility}</p>

            <h3>${text.documents}</h3>
            <ul>
                ${selectedInfo.documents.map(doc => `<li>${doc}</li>`).join("")}
            </ul>

            <h3>${text.process}</h3>
            <ol>
            ${(selectedInfo.steps || text.steps).map(step => `<li>${step}</li>`).join("")}
            </ol>

            <h3>${lang === "kn" ? "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್" : lang === "te" ? "అధికారిక వెబ్‌సైట్" : lang === "hi" ? "आधिकारिक वेबसाइट" : "Official Website"}</h3>

            ${getSchemeActionButtons(type, selectedInfo.title, info.website)}

            <p class="info-note">${text.note}</p>

            <button onclick="openService('scholarships')">
                ${text.back}
            </button>

        </div>
    `;
};



window.showGovernmentDetails = function(type) {
    currentServiceCategory = "government";
currentDetailType = type;

    const schemes = {

        pmkisan: {
            en: {
                title: "PM-KISAN",
                overview: "Pradhan Mantri Kisan Samman Nidhi provides income support to eligible landholding farmer families.",
                benefits: "Eligible farmer families receive ₹6,000 per year in three equal instalments through Direct Benefit Transfer.",
                eligibility: "Landholding farmer families with cultivable land, subject to the scheme's exclusion criteria.",
                documents: ["Aadhaar details", "Bank account details", "Land records", "Mobile number"],
                process: ["Visit the PM-KISAN portal.", "Select New Farmer Registration.", "Enter the required details.", "Complete verification and submit."],
                note: "Confirm the latest eligibility and requirements on the official portal.",
                back: "← Back to Government Schemes",
                website: "Visit Official Website"
            },
            kn: {
                title: "ಪಿಎಂ-ಕಿಸಾನ್",
                overview: "ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ ಅರ್ಹ ಭೂಮಿ ಹೊಂದಿರುವ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ಆರ್ಥಿಕ ನೆರವು ನೀಡುತ್ತದೆ.",
                benefits: "ಅರ್ಹ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹6,000 ಅನ್ನು ಮೂರು ಸಮಾನ ಕಂತುಗಳಲ್ಲಿ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೀಡಲಾಗುತ್ತದೆ.",
                eligibility: "ಯೋಜನೆಯ ಅನರ್ಹತಾ ನಿಯಮಗಳಿಗೆ ಒಳಪಟ್ಟು ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ರೈತ ಕುಟುಂಬಗಳು ಅರ್ಹರಾಗಿರುತ್ತಾರೆ.",
                documents: ["ಆಧಾರ್ ವಿವರಗಳು", "ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರಗಳು", "ಭೂ ದಾಖಲೆಗಳು", "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ"],
                process: ["PM-KISAN ವೆಬ್‌ಸೈಟ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.", "ಹೊಸ ರೈತ ನೋಂದಣಿ ಆಯ್ಕೆಮಾಡಿ.", "ಅಗತ್ಯ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.", "ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ."],
                note: "ಅರ್ಹತೆ ಮತ್ತು ಇತ್ತೀಚಿನ ನಿಯಮಗಳನ್ನು ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.",
                back: "← ಸರ್ಕಾರಿ ಯೋಜನೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ",
                website: "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಭೇಟಿ ನೀಡಿ"
            },
            te: {
                title: "పీఎం-కిసాన్",
                overview: "ప్రధాన మంత్రి కిసాన్ సమ్మాన్ నిధి అర్హత కలిగిన భూమి ఉన్న రైతు కుటుంబాలకు ఆర్థిక సహాయం అందిస్తుంది.",
                benefits: "అర్హత కలిగిన రైతు కుటుంబాలకు సంవత్సరానికి ₹6,000 మూడు సమాన వాయిదాల్లో నేరుగా బ్యాంక్ ఖాతాకు జమ అవుతుంది.",
                eligibility: "పథకంలోని మినహాయింపు నిబంధనలకు లోబడి సాగు భూమి కలిగిన రైతు కుటుంబాలు అర్హులు.",
                documents: ["ఆధార్ వివరాలు", "బ్యాంక్ ఖాతా వివరాలు", "భూమి రికార్డులు", "మొబైల్ నంబర్"],
                process: ["PM-KISAN వెబ్‌సైట్‌ను సందర్శించండి.", "New Farmer Registration ఎంచుకోండి.", "అవసరమైన వివరాలను నమోదు చేయండి.", "ధృవీకరణ పూర్తి చేసి దరఖాస్తు సమర్పించండి."],
                note: "అర్హత మరియు తాజా నిబంధనలను అధికారిక వెబ్‌సైట్‌లో తనిఖీ చేయండి.",
                back: "← ప్రభుత్వ పథకాలకు తిరిగి వెళ్లండి",
                website: "అధికారిక వెబ్‌సైట్‌ను సందర్శించండి"
            },
            hi: {
                title: "पीएम-किसान",
                overview: "प्रधानमंत्री किसान सम्मान निधि पात्र भूमिधारक किसान परिवारों को आर्थिक सहायता प्रदान करती है।",
                benefits: "पात्र किसान परिवारों को प्रत्यक्ष लाभ हस्तांतरण के माध्यम से प्रति वर्ष ₹6,000 तीन समान किस्तों में मिलते हैं।",
                eligibility: "योजना के अपवर्जन नियमों के अधीन खेती योग्य भूमि वाले किसान परिवार पात्र हैं।",
                documents: ["आधार विवरण", "बैंक खाता विवरण", "भूमि रिकॉर्ड", "मोबाइल नंबर"],
                process: ["PM-KISAN पोर्टल पर जाएँ।", "New Farmer Registration चुनें।", "आवश्यक विवरण भरें।", "सत्यापन पूरा करके आवेदन जमा करें।"],
                note: "पात्रता और नवीनतम नियमों की पुष्टि आधिकारिक वेबसाइट पर करें।",
                back: "← सरकारी योजनाओं पर वापस जाएँ",
                website: "आधिकारिक वेबसाइट देखें"
            }
        },

        ayushman: {
            en: {
                title: "Ayushman Bharat PM-JAY",
                overview: "A government health assurance scheme that supports eligible families with hospitalisation expenses.",
                benefits: "Eligible families can receive cashless hospitalisation coverage up to ₹5 lakh per year.",
                eligibility: "Eligibility is based on the applicable beneficiary criteria and government records.",
                documents: ["Aadhaar or accepted identity proof", "Ration card or accepted family identification", "Other documents required for verification"],
                process: ["Check your eligibility through the official beneficiary portal.", "Complete beneficiary verification.", "Find an empanelled hospital.", "Present your Ayushman identification for assistance."],
                note: "Confirm eligibility and benefits using the latest official scheme guidelines.",
                back: "← Back to Government Schemes",
                website: "Visit Official Website"
            },
            kn: {
                title: "ಆಯುಷ್ಮಾನ್ ಭಾರತ್ PM-JAY",
                overview: "ಈ ಸರ್ಕಾರಿ ಆರೋಗ್ಯ ಯೋಜನೆಯು ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ ಆಸ್ಪತ್ರೆಯ ಚಿಕಿತ್ಸಾ ವೆಚ್ಚದಲ್ಲಿ ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
                benefits: "ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹5 ಲಕ್ಷದವರೆಗೆ ನಗದುರಹಿತ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆಯ ಸೌಲಭ್ಯ ದೊರೆಯಬಹುದು.",
                eligibility: "ಅರ್ಹತೆಯು ಸರ್ಕಾರದ ದಾಖಲೆಗಳು ಮತ್ತು ಫಲಾನುಭವಿಗಳ ನಿಯಮಗಳನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
                documents: ["ಆಧಾರ್ ಅಥವಾ ಮಾನ್ಯ ಗುರುತಿನ ಚೀಟಿ", "ಪಡಿತರ ಚೀಟಿ ಅಥವಾ ಕುಟುಂಬದ ಗುರುತಿನ ದಾಖಲೆ", "ಪರಿಶೀಲನೆಗೆ ಅಗತ್ಯವಿರುವ ಇತರ ದಾಖಲೆಗಳು"],
                process: ["ಅಧಿಕೃತ ಫಲಾನುಭವಿ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ.", "ಫಲಾನುಭವಿ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ.", "ಯೋಜನೆಗೆ ನೋಂದಾಯಿತ ಆಸ್ಪತ್ರೆಯನ್ನು ಹುಡುಕಿ.", "ಸಹಾಯಕ್ಕಾಗಿ ಆಯುಷ್ಮಾನ್ ಗುರುತಿನ ದಾಖಲೆಯನ್ನು ತೋರಿಸಿ."],
                note: "ಇತ್ತೀಚಿನ ಯೋಜನೆಯ ನಿಯಮಗಳ ಪ್ರಕಾರ ಅರ್ಹತೆ ಮತ್ತು ಪ್ರಯೋಜನಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
                back: "← ಸರ್ಕಾರಿ ಯೋಜನೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ",
                website: "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಭೇಟಿ ನೀಡಿ"
            },
            te: {
                title: "ఆయుష్మాన్ భారత్ PM-JAY",
                overview: "ఈ ప్రభుత్వ ఆరోగ్య పథకం అర్హత కలిగిన కుటుంబాలకు ఆసుపత్రి చికిత్స ఖర్చులలో సహాయం చేస్తుంది.",
                benefits: "అర్హత కలిగిన కుటుంబాలకు సంవత్సరానికి ₹5 లక్షల వరకు నగదు రహిత ఆసుపత్రి చికిత్స సౌకర్యం లభించవచ్చు.",
                eligibility: "అర్హత ప్రభుత్వ రికార్డులు మరియు వర్తించే లబ్ధిదారుల ప్రమాణాలపై ఆధారపడి ఉంటుంది.",
                documents: ["ఆధార్ లేదా గుర్తింపు పత్రం", "రేషన్ కార్డు లేదా కుటుంబ గుర్తింపు పత్రం", "ధృవీకరణకు అవసరమైన ఇతర పత్రాలు"],
                process: ["అధికారిక లబ్ధిదారుల పోర్టల్‌లో అర్హతను తనిఖీ చేయండి.", "లబ్ధిదారుల ధృవీకరణ పూర్తి చేయండి.", "ఈ పథకంలో ఉన్న ఆసుపత్రిని కనుగొనండి.", "సహాయం కోసం ఆయుష్మాన్ గుర్తింపు పత్రాన్ని చూపించండి."],
                note: "తాజా అధికారిక పథక నిబంధనల ప్రకారం అర్హతను తనిఖీ చేయండి.",
                back: "← ప్రభుత్వ పథకాలకు తిరిగి వెళ్లండి",
                website: "అధికారిక వెబ్‌సైట్‌ను సందర్శించండి"
            },
            hi: {
                title: "आयुष्मान भारत PM-JAY",
                overview: "यह सरकारी स्वास्थ्य योजना पात्र परिवारों को अस्पताल में भर्ती होने के खर्चों में सहायता देती है।",
                benefits: "पात्र परिवारों को प्रति वर्ष ₹5 लाख तक का कैशलेस अस्पताल उपचार मिल सकता है।",
                eligibility: "पात्रता सरकारी रिकॉर्ड और लागू लाभार्थी मानदंडों पर निर्भर करती है।",
                documents: ["आधार या मान्य पहचान पत्र", "राशन कार्ड या परिवार पहचान दस्तावेज़", "सत्यापन के लिए आवश्यक अन्य दस्तावेज़"],
                process: ["आधिकारिक लाभार्थी पोर्टल पर पात्रता जाँचें।", "लाभार्थी सत्यापन पूरा करें।", "सूचीबद्ध अस्पताल खोजें।", "सहायता के लिए आयुष्मान पहचान पत्र दिखाएँ।"],
                note: "नवीनतम आधिकारिक योजना नियमों के अनुसार पात्रता की पुष्टि करें।",
                back: "← सरकारी योजनाओं पर वापस जाएँ",
                website: "आधिकारिक वेबसाइट देखें"
            }
        },

        awas: {
            en: {
                title: "Pradhan Mantri Awas Yojana",
                overview: "A government housing scheme intended to help eligible households obtain access to a pucca house.",
                benefits: "Eligible beneficiaries receive housing assistance according to the applicable rural or urban scheme guidelines.",
                eligibility: "Eligibility depends on the rural or urban scheme, household conditions and government verification.",
                documents: ["Identity proof", "Address details", "Income or household details, if required", "Bank account details", "Other scheme-specific documents"],
                process: ["Identify the applicable PMAY scheme.", "Check the eligibility requirements.", "Contact the relevant local authority.", "Submit the required details.", "Complete verification."],
                note: "Check whether the rural or urban scheme applies to you and confirm the latest rules.",
                back: "← Back to Government Schemes",
                website: "Visit Official Website"
            },
            kn: {
                title: "ಪ್ರಧಾನ ಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆ",
                overview: "ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ ಪಕ್ಕಾ ಮನೆ ಒದಗಿಸಲು ಸಹಾಯ ಮಾಡುವ ಸರ್ಕಾರಿ ವಸತಿ ಯೋಜನೆಯಾಗಿದೆ.",
                benefits: "ಗ್ರಾಮೀಣ ಅಥವಾ ನಗರ ಯೋಜನೆಯ ನಿಯಮಗಳ ಪ್ರಕಾರ ಅರ್ಹ ಫಲಾನುಭವಿಗಳಿಗೆ ವಸತಿ ಸಹಾಯ ದೊರೆಯುತ್ತದೆ.",
                eligibility: "ಅರ್ಹತೆಯು ಗ್ರಾಮೀಣ ಅಥವಾ ನಗರ ಯೋಜನೆ, ಕುಟುಂಬದ ಪರಿಸ್ಥಿತಿ ಮತ್ತು ಸರ್ಕಾರಿ ಪರಿಶೀಲನೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
                documents: ["ಗುರುತಿನ ಚೀಟಿ", "ವಿಳಾಸದ ವಿವರಗಳು", "ಅಗತ್ಯವಿದ್ದರೆ ಆದಾಯ ಅಥವಾ ಕುಟುಂಬದ ವಿವರಗಳು", "ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರಗಳು", "ಯೋಜನೆಗೆ ಸಂಬಂಧಿಸಿದ ಇತರ ದಾಖಲೆಗಳು"],
                process: ["ಅನ್ವಯಿಸುವ PMAY ಯೋಜನೆಯನ್ನು ಗುರುತಿಸಿ.", "ಅರ್ಹತಾ ನಿಯಮಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.", "ಸಂಬಂಧಿತ ಸ್ಥಳೀಯ ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.", "ಅಗತ್ಯ ವಿವರಗಳನ್ನು ಸಲ್ಲಿಸಿ.", "ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ."],
                note: "ನಿಮಗೆ ಗ್ರಾಮೀಣ ಅಥವಾ ನಗರ ಯೋಜನೆ ಅನ್ವಯಿಸುತ್ತದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.",
                back: "← ಸರ್ಕಾರಿ ಯೋಜನೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ",
                website: "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಭೇಟಿ ನೀಡಿ"
            },
            te: {
                title: "ప్రధాన మంత్రి ఆవాస్ యోజన",
                overview: "అర్హత కలిగిన కుటుంబాలకు పక్కా ఇల్లు పొందడంలో సహాయపడే ప్రభుత్వ గృహ పథకం.",
                benefits: "వర్తించే గ్రామీణ లేదా పట్టణ పథకం నిబంధనల ప్రకారం అర్హులకు గృహ సహాయం అందుతుంది.",
                eligibility: "అర్హత గ్రామీణ లేదా పట్టణ పథకం, కుటుంబ పరిస్థితులు మరియు ప్రభుత్వ ధృవీకరణపై ఆధారపడి ఉంటుంది.",
                documents: ["గుర్తింపు పత్రం", "చిరునామా వివరాలు", "అవసరమైతే ఆదాయం లేదా కుటుంబ వివరాలు", "బ్యాంక్ ఖాతా వివరాలు", "పథకానికి సంబంధించిన ఇతర పత్రాలు"],
                process: ["వర్తించే PMAY పథకాన్ని గుర్తించండి.", "అర్హత నిబంధనలను తనిఖీ చేయండి.", "సంబంధిత స్థానిక అధికారిని సంప్రదించండి.", "అవసరమైన వివరాలను సమర్పించండి.", "ధృవీకరణ పూర్తి చేయండి."],
                note: "మీకు గ్రామీణ లేదా పట్టణ పథకం వర్తిస్తుందో తనిఖీ చేయండి.",
                back: "← ప్రభుత్వ పథకాలకు తిరిగి వెళ్లండి",
                website: "అధికారిక వెబ్‌సైట్‌ను సందర్శించండి"
            },
            hi: {
                title: "प्रधानमंत्री आवास योजना",
                overview: "यह सरकारी आवास योजना पात्र परिवारों को पक्का घर प्राप्त करने में सहायता करती है।",
                benefits: "लागू ग्रामीण या शहरी योजना के नियमों के अनुसार पात्र लाभार्थियों को आवास सहायता मिलती है।",
                eligibility: "पात्रता ग्रामीण या शहरी योजना, परिवार की स्थिति और सरकारी सत्यापन पर निर्भर करती है।",
                documents: ["पहचान पत्र", "पते का विवरण", "आवश्यक होने पर आय या परिवार का विवरण", "बैंक खाता विवरण", "योजना से संबंधित अन्य दस्तावेज़"],
                process: ["लागू PMAY योजना की पहचान करें।", "पात्रता की शर्तें जाँचें।", "संबंधित स्थानीय अधिकारी से संपर्क करें।", "आवश्यक विवरण जमा करें।", "सत्यापन पूरा करें।"],
                note: "जाँचें कि ग्रामीण या शहरी योजना में से कौन-सी आप पर लागू होती है।",
                back: "← सरकारी योजनाओं पर वापस जाएँ",
                website: "आधिकारिक वेबसाइट देखें"
            }
        }
    };

    const lang = languageSelector.value;
        // Load details for backend-added government schemes
    if (!["pmkisan", "ayushman", "awas"].includes(type)) {

        fetch(`${API_BASE_URL}/api/schemes`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Unable to load scheme details.");
                }
                return response.json();
            })
            .then(result => {

                const scheme = result.data.find(item => item.id === type);
                // Get scheme information in the selected language


                if (!scheme) {
                    throw new Error("Scheme not found.");
                }
                const localizedScheme = scheme.translations?.[lang] || scheme;
                    const sectionTitles = {
                    en: {
                        overview: "Overview",
                        benefits: "Benefits",
                        eligibility: "Eligibility",
                        documents: "Required Documents",
                        process: "Application Process",
                        website: "Official Website",
                        back: "Back to Government Schemes"
                    },
                    kn: {
                        overview: "ಅವಲೋಕನ",
                        benefits: "ಪ್ರಯೋಜನಗಳು",
                        eligibility: "ಅರ್ಹತೆ",
                        documents: "ಅಗತ್ಯ ದಾಖಲೆಗಳು",
                        process: "ಅರ್ಜಿ ಪ್ರಕ್ರಿಯೆ",
                        website: "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್",
                        back: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ"
                    },
                    te: {
                        overview: "అవలోకనం",
                        benefits: "ప్రయోజనాలు",
                        eligibility: "అర్హత",
                        documents: "అవసరమైన పత్రాలు",
                        process: "దరఖాస్తు ప్రక్రియ",
                        website: "అధికారిక వెబ్‌సైట్",
                        back: "ప్రభుత్వ పథకాలకు తిరిగి వెళ్ళండి"
                    },
                    hi: {
                        overview: "विवरण",
                        benefits: "लाभ",
                        eligibility: "पात्रता",
                        documents: "आवश्यक दस्तावेज़",
                        process: "आवेदन प्रक्रिया",
                        website: "आधिकारिक वेबसाइट",
                        back: "सरकारी योजनाओं पर वापस जाएँ"
                    }
                };

                const labels = sectionTitles[lang] || sectionTitles.en;
                document.getElementById("serviceTitle").textContent =
    localizedScheme.name || scheme.name;
const details = document.getElementById("serviceDetails");
details.innerHTML = "";

// Use the same main layout as scholarship details
const detailContainer = document.createElement("div");
detailContainer.className = "scholarship-detail";

// Overview
const overviewHeading = document.createElement("h3");
overviewHeading.textContent = labels.overview;

const overviewText = document.createElement("p");
overviewText.textContent =
    localizedScheme.description || scheme.description;
detailContainer.appendChild(overviewHeading);
detailContainer.appendChild(overviewText);

// Benefits
const benefitsHeading = document.createElement("h3");
benefitsHeading.textContent = labels.benefits;

const benefitsText = document.createElement("p");
benefitsText.textContent =
    localizedScheme.benefits || scheme.benefits;
detailContainer.appendChild(benefitsHeading);
detailContainer.appendChild(benefitsText);

// Eligibility Criteria
const eligibilityHeading = document.createElement("h3");
eligibilityHeading.textContent = labels.eligibility;

const eligibilityText = document.createElement("p");
eligibilityText.textContent =
    localizedScheme.eligibility || scheme.eligibility;
detailContainer.appendChild(eligibilityHeading);
detailContainer.appendChild(eligibilityText);

// Required Documents
const documentsHeading = document.createElement("h3");
documentsHeading.textContent = labels.documents;

const documentsList = document.createElement("ul");

(localizedScheme.required_documents || scheme.required_documents || []).forEach(documentName => {
const item = document.createElement("li");
    item.textContent = documentName;
    documentsList.appendChild(item);
});

detailContainer.appendChild(documentsHeading);
detailContainer.appendChild(documentsList);

// Application Process
const processHeading = document.createElement("h3");
processHeading.textContent = labels.process;

const processList = document.createElement("ol");

(localizedScheme.application_process || scheme.application_process || []).forEach(step => {
        const item = document.createElement("li");
    item.textContent = step;
    processList.appendChild(item);
});

detailContainer.appendChild(processHeading);
detailContainer.appendChild(processList);

// Official Website
const websiteHeading = document.createElement("h3");
websiteHeading.textContent = labels.website;

detailContainer.appendChild(websiteHeading);

if (scheme.official_link) {
    const link = document.createElement("a");
    link.href = scheme.official_link;
    link.textContent = "Visit Official Website ↗";
    link.className = "official-link";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    detailContainer.appendChild(link);
    const recordButton = document.createElement("button");

recordButton.textContent = "Add to My Applications";
recordButton.type = "button";

recordButton.addEventListener("click", function() {
    recordExternalApplication(
        scheme.id,
        localizedScheme.name || scheme.name,
        "Government Schemes"
    );
});

detailContainer.appendChild(recordButton);
}

// Additional Information
if (localizedScheme.status_note || scheme.status_note) {
        const note = document.createElement("p");
    note.className = "info-note";
    note.textContent = scheme.status_note;
    note.textContent = localizedScheme.status_note || scheme.status_note;
    detailContainer.appendChild(note);
}

// Back Button
const backButton = document.createElement("button");
backButton.textContent = "← " + labels.back;

backButton.addEventListener("click", function() {
    openService("government");
});

detailContainer.appendChild(backButton);

details.appendChild(detailContainer);

document.getElementById("serviceContent").scrollIntoView({
    behavior: "smooth"
});

            })
            .catch(error => {
                console.error("Scheme details error:", error);
                document.getElementById("serviceDetails").textContent =
                    "Unable to load scheme details. Please try again.";
            });

        return;
    }
    const info = schemes[type]?.[lang] || schemes[type]?.en;

    if (!info) return;

    const websiteLinks = {
        pmkisan: "https://pmkisan.gov.in/",
        ayushman: "https://pmjay.gov.in/",
        awas: "https://pmay-urban.gov.in/"
    };

    document.getElementById("serviceTitle").textContent = info.title;

    document.getElementById("serviceDetails").innerHTML = `
        <div class="scholarship-detail">

            <h3>${lang === "kn" ? "ಅವಲೋಕನ" : lang === "te" ? "అవలోకనం" : lang === "hi" ? "विवरण" : "Overview"}</h3>
            <p>${info.overview}</p>

            <h3>${lang === "kn" ? "ಪ್ರಯೋಜನಗಳು" : lang === "te" ? "ప్రయోజనాలు" : lang === "hi" ? "लाभ" : "Benefits"}</h3>
            <p>${info.benefits}</p>

            <h3>${lang === "kn" ? "ಅರ್ಹತಾ ಮಾನದಂಡಗಳು" : lang === "te" ? "అర్హత ప్రమాణాలు" : lang === "hi" ? "पात्रता मानदंड" : "Eligibility Criteria"}</h3>
            <p>${info.eligibility}</p>

            <h3>${lang === "kn" ? "ಅಗತ್ಯ ದಾಖಲೆಗಳು" : lang === "te" ? "అవసరమైన పత్రాలు" : lang === "hi" ? "आवश्यक दस्तावेज़" : "Required Documents"}</h3>
            <ul>${info.documents.map(doc => `<li>${doc}</li>`).join("")}</ul>

            <h3>${lang === "kn" ? "ಅರ್ಜಿ ಪ್ರಕ್ರಿಯೆ" : lang === "te" ? "దరఖాస్తు విధానం" : lang === "hi" ? "आवेदन प्रक्रिया" : "Application Process"}</h3>
            <ol>${info.process.map(step => `<li>${step}</li>`).join("")}</ol>

            <h3>${lang === "kn" ? "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್" : lang === "te" ? "అధికారిక వెబ్‌సైట్" : lang === "hi" ? "आधिकारिक वेबसाइट" : "Official Website"}</h3>

            <p>
                <a href="${websiteLinks[type]}" target="_blank"
                   rel="noopener noreferrer" class="official-link">
                    ${info.website} ↗
                </a>
                <br><br>
                <button type="button" id="recordGovernmentApplicationButton">
                Add to My ApplicationsS
                </button>
            </p>

            <p class="info-note">${info.note}</p>

            <button onclick="openService('government')">
                ${info.back}
            </button>

                </div>
    `;

    document
        .getElementById("recordGovernmentApplicationButton")
        .addEventListener("click", function() {
            trackSchemeApplication(
    type,
    info.title,
    "Government Schemes"
);
        });
};




window.showMedicalDetails = function(type) {
    currentServiceCategory = "medical";
currentDetailType = type;

    const lang = languageSelector.value || "en";

    const medicalInfo = {

        pmjay: {
            website: "https://beneficiary.nha.gov.in/",
            en: {
                title: "Ayushman Bharat PM-JAY",
                overview: "A government health assurance scheme providing cashless hospitalisation to eligible beneficiaries.",
                benefits: "Eligible families may receive hospitalisation coverage up to ₹5 lakh per year under applicable scheme rules.",
                eligibility: "Eligibility depends on the official beneficiary database and applicable government rules.",
                process: ["Open the official beneficiary portal.", "Check your eligibility.", "Complete identity verification.", "Find an empanelled hospital.", "Contact the hospital's Ayushman help desk."]
            },
            kn: {
                title: "ಆಯುಷ್ಮಾನ್ ಭಾರತ್ PM-JAY",
                overview: "ಅರ್ಹ ಫಲಾನುಭವಿಗಳಿಗೆ ನಗದುರಹಿತ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆಯನ್ನು ಒದಗಿಸುವ ಸರ್ಕಾರಿ ಆರೋಗ್ಯ ಯೋಜನೆ.",
                benefits: "ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ ಯೋಜನೆಯ ನಿಯಮಗಳ ಪ್ರಕಾರ ವರ್ಷಕ್ಕೆ ₹5 ಲಕ್ಷದವರೆಗೆ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆಯ ಸೌಲಭ್ಯ ದೊರೆಯಬಹುದು.",
                eligibility: "ಅರ್ಹತೆಯು ಅಧಿಕೃತ ಫಲಾನುಭವಿ ದಾಖಲೆಗಳು ಮತ್ತು ಸರ್ಕಾರದ ನಿಯಮಗಳನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
                process: ["ಅಧಿಕೃತ ಫಲಾನುಭವಿ ಪೋರ್ಟಲ್ ತೆರೆಯಿರಿ.", "ನಿಮ್ಮ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.", "ಗುರುತಿನ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ.", "ಯೋಜನೆಗೆ ನೋಂದಾಯಿತ ಆಸ್ಪತ್ರೆಯನ್ನು ಹುಡುಕಿ.", "ಆಸ್ಪತ್ರೆಯ ಆಯುಷ್ಮಾನ್ ಸಹಾಯ ಕೇಂದ್ರವನ್ನು ಸಂಪರ್ಕಿಸಿ."]
            },
            te: {
                title: "ఆయుష్మాన్ భారత్ PM-JAY",
                overview: "అర్హులైన లబ్ధిదారులకు నగదు రహిత ఆసుపత్రి చికిత్సను అందించే ప్రభుత్వ ఆరోగ్య పథకం.",
                benefits: "పథకం నిబంధనల ప్రకారం అర్హులైన కుటుంబాలకు సంవత్సరానికి ₹5 లక్షల వరకు ఆసుపత్రి చికిత్స సౌకర్యం లభించవచ్చు.",
                eligibility: "అర్హత అధికారిక లబ్ధిదారుల రికార్డులు మరియు ప్రభుత్వ నిబంధనలపై ఆధారపడి ఉంటుంది.",
                process: ["అధికారిక లబ్ధిదారుల పోర్టల్‌ను తెరవండి.", "మీ అర్హతను తనిఖీ చేయండి.", "గుర్తింపు ధృవీకరణ పూర్తి చేయండి.", "ఈ పథకంలో ఉన్న ఆసుపత్రిని కనుగొనండి.", "ఆసుపత్రిలోని ఆయుష్మాన్ సహాయ కేంద్రాన్ని సంప్రదించండి."]
            },
            hi: {
                title: "आयुष्मान भारत PM-JAY",
                overview: "पात्र लाभार्थियों को कैशलेस अस्पताल उपचार प्रदान करने वाली सरकारी स्वास्थ्य योजना।",
                benefits: "योजना के नियमों के अनुसार पात्र परिवारों को प्रति वर्ष ₹5 लाख तक का अस्पताल उपचार मिल सकता है।",
                eligibility: "पात्रता आधिकारिक लाभार्थी रिकॉर्ड और सरकारी नियमों पर निर्भर करती है।",
                process: ["आधिकारिक लाभार्थी पोर्टल खोलें।", "अपनी पात्रता जाँचें।", "पहचान सत्यापन पूरा करें।", "सूचीबद्ध अस्पताल खोजें।", "अस्पताल के आयुष्मान सहायता केंद्र से संपर्क करें।"]
            }
        },

        karnataka: {
            website: "https://hfwcom.karnataka.gov.in/",
            en: {
                title: "Karnataka Health Schemes",
                overview: "Karnataka provides healthcare assistance programmes for eligible residents.",
                benefits: "Benefits vary according to the specific healthcare programme.",
                eligibility: "Eligibility depends on the selected scheme and applicable government guidelines.",
                process: ["Identify the relevant healthcare scheme.", "Check its eligibility requirements.", "Contact a government hospital or authorised help desk.", "Submit the required documents."]
            },
            kn: {
                title: "ಕರ್ನಾಟಕ ಆರೋಗ್ಯ ಯೋಜನೆಗಳು",
                overview: "ಕರ್ನಾಟಕ ಸರ್ಕಾರವು ಅರ್ಹ ನಿವಾಸಿಗಳಿಗೆ ವಿವಿಧ ಆರೋಗ್ಯ ನೆರವು ಯೋಜನೆಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ.",
                benefits: "ಆರೋಗ್ಯ ಯೋಜನೆಯ ಪ್ರಕಾರ ಪ್ರಯೋಜನಗಳು ಬದಲಾಗುತ್ತವೆ.",
                eligibility: "ಅರ್ಹತೆಯು ಆಯ್ಕೆ ಮಾಡಿದ ಯೋಜನೆ ಮತ್ತು ಸರ್ಕಾರದ ಮಾರ್ಗಸೂಚಿಗಳನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
                process: ["ಸಂಬಂಧಿತ ಆರೋಗ್ಯ ಯೋಜನೆಯನ್ನು ಗುರುತಿಸಿ.", "ಅದರ ಅರ್ಹತಾ ನಿಯಮಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.", "ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆ ಅಥವಾ ಅಧಿಕೃತ ಸಹಾಯ ಕೇಂದ್ರವನ್ನು ಸಂಪರ್ಕಿಸಿ.", "ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಿ."]
            },
            te: {
                title: "కర్ణాటక ఆరోగ్య పథకాలు",
                overview: "కర్ణాటక ప్రభుత్వం అర్హులైన నివాసితులకు వివిధ ఆరోగ్య సహాయ పథకాలను అందిస్తుంది.",
                benefits: "ఆరోగ్య పథకాన్ని బట్టి ప్రయోజనాలు మారుతాయి.",
                eligibility: "అర్హత ఎంచుకున్న పథకం మరియు ప్రభుత్వ మార్గదర్శకాలపై ఆధారపడి ఉంటుంది.",
                process: ["సంబంధిత ఆరోగ్య పథకాన్ని గుర్తించండి.", "అర్హత నిబంధనలను తనిఖీ చేయండి.", "ప్రభుత్వ ఆసుపత్రి లేదా అధికారిక సహాయ కేంద్రాన్ని సంప్రదించండి.", "అవసరమైన పత్రాలను సమర్పించండి."]
            },
            hi: {
                title: "कर्नाटक स्वास्थ्य योजनाएँ",
                overview: "कर्नाटक सरकार पात्र निवासियों के लिए विभिन्न स्वास्थ्य सहायता योजनाएँ प्रदान करती है।",
                benefits: "लाभ संबंधित स्वास्थ्य योजना के अनुसार अलग-अलग होते हैं।",
                eligibility: "पात्रता चुनी गई योजना और सरकारी दिशानिर्देशों पर निर्भर करती है।",
                process: ["संबंधित स्वास्थ्य योजना की पहचान करें।", "पात्रता की शर्तें जाँचें।", "सरकारी अस्पताल या अधिकृत सहायता केंद्र से संपर्क करें।", "आवश्यक दस्तावेज़ जमा करें।"]
            }
        },

        hospitals: {
            website: "https://hfwcom.karnataka.gov.in/",
            en: {
                title: "Government Hospitals",
                overview: "Government hospitals provide public healthcare services to citizens.",
                benefits: "Services may include consultations, emergency care, diagnostics and treatment.",
                eligibility: "Services and charges depend on the hospital and applicable government policies.",
                process: ["Contact your nearest government hospital.", "Visit the registration counter.", "Provide the required identification and medical details.", "Consult the appropriate department."]
            },
            kn: {
                title: "ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳು",
                overview: "ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳು ನಾಗರಿಕರಿಗೆ ಸಾರ್ವಜನಿಕ ಆರೋಗ್ಯ ಸೇವೆಗಳನ್ನು ಒದಗಿಸುತ್ತವೆ.",
                benefits: "ವೈದ್ಯರ ಸಲಹೆ, ತುರ್ತು ಚಿಕಿತ್ಸೆ, ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ಚಿಕಿತ್ಸೆಗಳು ಲಭ್ಯವಿರಬಹುದು.",
                eligibility: "ಸೇವೆಗಳು ಮತ್ತು ಶುಲ್ಕಗಳು ಆಸ್ಪತ್ರೆ ಹಾಗೂ ಸರ್ಕಾರದ ನಿಯಮಗಳನ್ನು ಅವಲಂಬಿಸಿರುತ್ತವೆ.",
                process: ["ನಿಮ್ಮ ಹತ್ತಿರದ ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.", "ನೋಂದಣಿ ಕೌಂಟರ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.", "ಅಗತ್ಯ ಗುರುತಿನ ಮತ್ತು ವೈದ್ಯಕೀಯ ವಿವರಗಳನ್ನು ನೀಡಿ.", "ಸಂಬಂಧಿತ ವೈದ್ಯಕೀಯ ವಿಭಾಗವನ್ನು ಸಂಪರ್ಕಿಸಿ."]
            },
            te: {
                title: "ప్రభుత్వ ఆసుపత్రులు",
                overview: "ప్రభుత్వ ఆసుపత్రులు పౌరులకు ప్రజారోగ్య సేవలను అందిస్తాయి.",
                benefits: "వైద్యుల సంప్రదింపులు, అత్యవసర చికిత్స, పరీక్షలు మరియు వైద్య సేవలు అందుబాటులో ఉండవచ్చు.",
                eligibility: "సేవలు మరియు ఛార్జీలు ఆసుపత్రి మరియు ప్రభుత్వ విధానాలపై ఆధారపడి ఉంటాయి.",
                process: ["మీకు దగ్గరలోని ప్రభుత్వ ఆసుపత్రిని సంప్రదించండి.", "రిజిస్ట్రేషన్ కౌంటర్‌ను సందర్శించండి.", "అవసరమైన గుర్తింపు మరియు వైద్య వివరాలను అందించండి.", "సంబంధిత వైద్య విభాగాన్ని సంప్రదించండి."]
            },
            hi: {
                title: "सरकारी अस्पताल",
                overview: "सरकारी अस्पताल नागरिकों को सार्वजनिक स्वास्थ्य सेवाएँ प्रदान करते हैं।",
                benefits: "डॉक्टर परामर्श, आपातकालीन देखभाल, जाँच और उपचार जैसी सेवाएँ उपलब्ध हो सकती हैं।",
                eligibility: "सेवाएँ और शुल्क अस्पताल तथा सरकारी नीतियों पर निर्भर करते हैं।",
                process: ["अपने निकटतम सरकारी अस्पताल से संपर्क करें।", "पंजीकरण काउंटर पर जाएँ।", "आवश्यक पहचान और चिकित्सा विवरण दें।", "संबंधित चिकित्सा विभाग से परामर्श लें।"]
            }
        }
    };

    const info = medicalInfo[type]?.[lang] || medicalInfo[type]?.en;

    if (!info) return;

    const labels = {
        en: ["Overview", "Benefits", "Eligibility Criteria", "How to Get Assistance", "Official Website", "Visit Official Website ↗", "Note: Verify the latest eligibility and requirements through the official portal.", "← Back to Medical Assistance"],
        kn: ["ವಿವರಗಳು", "ಪ್ರಯೋಜನಗಳು", "ಅರ್ಹತಾ ಮಾನದಂಡಗಳು", "ಸಹಾಯ ಪಡೆಯುವ ವಿಧಾನ", "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್", "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಭೇಟಿ ನೀಡಿ ↗", "ಸೂಚನೆ: ಇತ್ತೀಚಿನ ಅರ್ಹತೆ ಮತ್ತು ನಿಯಮಗಳನ್ನು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.", "← ವೈದ್ಯಕೀಯ ಸಹಾಯಕ್ಕೆ ಹಿಂತಿರುಗಿ"],
        te: ["వివరాలు", "ప్రయోజనాలు", "అర్హత ప్రమాణాలు", "సహాయం పొందే విధానం", "అధికారిక వెబ్‌సైట్", "అధికారిక వెబ్‌సైట్‌ను సందర్శించండి ↗", "గమనిక: తాజా అర్హత మరియు నిబంధనలను అధికారిక పోర్టల్‌లో తనిఖీ చేయండి.", "← వైద్య సహాయానికి తిరిగి వెళ్లండి"],
        hi: ["विवरण", "लाभ", "पात्रता मानदंड", "सहायता प्राप्त करने की प्रक्रिया", "आधिकारिक वेबसाइट", "आधिकारिक वेबसाइट पर जाएँ ↗", "ध्यान दें: नवीनतम पात्रता और नियमों की पुष्टि आधिकारिक पोर्टल पर करें।", "← चिकित्सा सहायता पर वापस जाएँ"]
    };

    const text = labels[lang] || labels.en;

    document.getElementById("serviceTitle").textContent = info.title;

    document.getElementById("serviceDetails").innerHTML = `
        <div class="scholarship-detail">
            <h3>${text[0]}</h3>
            <p>${info.overview}</p>

            <h3>${text[1]}</h3>
            <p>${info.benefits}</p>

            <h3>${text[2]}</h3>
            <p>${info.eligibility}</p>

            <h3>${text[3]}</h3>
            <ol>${info.process.map(step => `<li>${step}</li>`).join("")}</ol>

            <h3>${text[4]}</h3>
            <p><a href="${medicalInfo[type].website}" target="_blank" rel="noopener noreferrer" class="official-link">${text[5]}</a></p>

            <p class="info-note">${text[6]}</p>
            <button
    type="button"
    onclick="trackSchemeApplication(
        '${type}',
        '${info.title}',
        'Medical Assistance'
    )">
    Add to My Applications
</button>

            <button onclick="openService('medical')">${text[7]}</button>
        </div>
    `;
};





window.showAgricultureDetails = function(type) {
    currentServiceCategory = "agriculture";
currentDetailType = type;

    const lang = languageSelector.value || "en";

    const agricultureInfo = {

        pmkisan: {
            website: "https://pmkisan.gov.in/",
            en: {
                title: "PM-KISAN",
                overview: "A central government scheme providing income support to eligible landholding farmer families.",
                benefits: "Eligible farmer families receive ₹6,000 annually in three equal instalments.",
                eligibility: "Eligible landholding farmer families, subject to scheme exclusion criteria.",
                process: ["Visit the official PM-KISAN portal.", "Select New Farmer Registration.", "Enter Aadhaar and other required details.", "Complete verification.", "Submit the application."]
            },
            kn: {
                title: "ಪಿಎಂ-ಕಿಸಾನ್",
                overview: "ಅರ್ಹ ಭೂಮಿ ಹೊಂದಿರುವ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ಆರ್ಥಿಕ ನೆರವು ನೀಡುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆ.",
                benefits: "ಅರ್ಹ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹6,000 ಅನ್ನು ಮೂರು ಸಮಾನ ಕಂತುಗಳಲ್ಲಿ ನೀಡಲಾಗುತ್ತದೆ.",
                eligibility: "ಯೋಜನೆಯ ಅನರ್ಹತಾ ನಿಯಮಗಳಿಗೆ ಒಳಪಟ್ಟು ಭೂಮಿ ಹೊಂದಿರುವ ರೈತ ಕುಟುಂಬಗಳು ಅರ್ಹರಾಗಿರುತ್ತಾರೆ.",
                process: ["ಅಧಿಕೃತ PM-KISAN ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.", "ಹೊಸ ರೈತ ನೋಂದಣಿ ಆಯ್ಕೆಮಾಡಿ.", "ಆಧಾರ್ ಮತ್ತು ಇತರ ಅಗತ್ಯ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.", "ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ.", "ಅರ್ಜಿಯನ್ನು ಸಲ್ಲಿಸಿ."]
            },
            te: {
                title: "పీఎం-కిసాన్",
                overview: "అర్హత కలిగిన భూమి ఉన్న రైతు కుటుంబాలకు ఆర్థిక సహాయం అందించే కేంద్ర ప్రభుత్వ పథకం.",
                benefits: "అర్హులైన రైతు కుటుంబాలకు సంవత్సరానికి ₹6,000 మూడు సమాన వాయిదాల్లో అందుతుంది.",
                eligibility: "పథకంలోని మినహాయింపు నిబంధనలకు లోబడి భూమి కలిగిన రైతు కుటుంబాలు అర్హులు.",
                process: ["అధికారిక PM-KISAN పోర్టల్‌ను సందర్శించండి.", "New Farmer Registration ఎంచుకోండి.", "ఆధార్ మరియు ఇతర వివరాలను నమోదు చేయండి.", "ధృవీకరణ పూర్తి చేయండి.", "దరఖాస్తును సమర్పించండి."]
            },
            hi: {
                title: "पीएम-किसान",
                overview: "पात्र भूमिधारक किसान परिवारों को आर्थिक सहायता प्रदान करने वाली केंद्र सरकार की योजना।",
                benefits: "पात्र किसान परिवारों को प्रति वर्ष ₹6,000 तीन समान किस्तों में मिलते हैं।",
                eligibility: "योजना के अपवर्जन नियमों के अधीन भूमिधारक किसान परिवार पात्र हैं।",
                process: ["आधिकारिक PM-KISAN पोर्टल पर जाएँ।", "New Farmer Registration चुनें।", "आधार और अन्य आवश्यक विवरण भरें।", "सत्यापन पूरा करें।", "आवेदन जमा करें।"]
            }
        },

        fasalbima: {
            website: "https://pmfby.gov.in/",
            en: {
                title: "PM Fasal Bima Yojana",
                overview: "A crop insurance scheme designed to protect eligible farmers against specified crop losses.",
                benefits: "Provides insurance protection against covered crop losses, subject to scheme terms.",
                eligibility: "Eligibility depends on notified crops, areas, season and applicable scheme guidelines.",
                process: ["Check whether your crop and area are covered.", "Contact an authorised bank, insurance provider or CSC.", "Provide land and crop details.", "Submit the application within the applicable deadline."]
            },
            kn: {
                title: "ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ",
                overview: "ಅರ್ಹ ರೈತರ ಬೆಳೆಗಳಿಗೆ ಸಂಭವಿಸಬಹುದಾದ ನಿರ್ದಿಷ್ಟ ನಷ್ಟಗಳ ವಿರುದ್ಧ ರಕ್ಷಣೆ ನೀಡುವ ಬೆಳೆ ವಿಮಾ ಯೋಜನೆ.",
                benefits: "ಯೋಜನೆಯ ನಿಯಮಗಳ ಪ್ರಕಾರ ವಿಮಾ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ಬೆಳೆ ನಷ್ಟಗಳಿಗೆ ವಿಮಾ ರಕ್ಷಣೆ ದೊರೆಯುತ್ತದೆ.",
                eligibility: "ಅರ್ಹತೆಯು ಅಧಿಸೂಚಿತ ಬೆಳೆಗಳು, ಪ್ರದೇಶ, ಹಂಗಾಮು ಮತ್ತು ಯೋಜನೆಯ ಮಾರ್ಗಸೂಚಿಗಳನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
                process: ["ನಿಮ್ಮ ಬೆಳೆ ಮತ್ತು ಪ್ರದೇಶ ಯೋಜನೆಯ ವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆಯೇ ಪರಿಶೀಲಿಸಿ.", "ಅಧಿಕೃತ ಬ್ಯಾಂಕ್, ವಿಮಾ ಸಂಸ್ಥೆ ಅಥವಾ CSC ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.", "ಭೂಮಿ ಮತ್ತು ಬೆಳೆ ವಿವರಗಳನ್ನು ನೀಡಿ.", "ನಿಗದಿತ ಕೊನೆಯ ದಿನಾಂಕದೊಳಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ."]
            },
            te: {
                title: "ప్రధాన మంత్రి ఫసల్ బీమా యోజన",
                overview: "అర్హులైన రైతులను నిర్దిష్ట పంట నష్టాల నుండి రక్షించడానికి రూపొందించిన పంటల బీమా పథకం.",
                benefits: "పథకం నిబంధనలకు లోబడి బీమా పరిధిలోని పంట నష్టాలకు రక్షణ లభిస్తుంది.",
                eligibility: "అర్హత ప్రకటించిన పంటలు, ప్రాంతాలు, సీజన్ మరియు పథకం మార్గదర్శకాలపై ఆధారపడి ఉంటుంది.",
                process: ["మీ పంట మరియు ప్రాంతం పథకంలో ఉన్నాయో లేదో తనిఖీ చేయండి.", "అధీకృత బ్యాంకు, బీమా సంస్థ లేదా CSCని సంప్రదించండి.", "భూమి మరియు పంట వివరాలను అందించండి.", "గడువులోపు దరఖాస్తు సమర్పించండి."]
            },
            hi: {
                title: "प्रधानमंत्री फसल बीमा योजना",
                overview: "पात्र किसानों को कुछ निर्धारित फसल नुकसान से सुरक्षा देने वाली फसल बीमा योजना।",
                benefits: "योजना की शर्तों के अनुसार बीमा के अंतर्गत आने वाले फसल नुकसान पर सुरक्षा मिलती है।",
                eligibility: "पात्रता अधिसूचित फसलों, क्षेत्रों, मौसम और योजना के दिशानिर्देशों पर निर्भर करती है।",
                process: ["जाँचें कि आपकी फसल और क्षेत्र योजना के अंतर्गत आते हैं या नहीं।", "अधिकृत बैंक, बीमा कंपनी या CSC से संपर्क करें।", "भूमि और फसल का विवरण दें।", "निर्धारित समय सीमा के भीतर आवेदन जमा करें।"]
            }
        },

        kcc: {
            website: "https://fasalrin.gov.in/",
            en: {
                title: "Kisan Credit Card",
                overview: "A credit facility designed to help farmers meet agricultural and allied activity expenses.",
                benefits: "Provides eligible farmers access to short-term agricultural credit under applicable lending terms.",
                eligibility: "Eligibility depends on farming activity, land or cultivation records and lender requirements.",
                process: ["Contact a participating bank.", "Request a Kisan Credit Card application.", "Provide identity and agricultural documents.", "Complete bank verification.", "Receive the bank's decision."]
            },
            kn: {
                title: "ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್",
                overview: "ರೈತರು ಕೃಷಿ ಮತ್ತು ಸಂಬಂಧಿತ ಚಟುವಟಿಕೆಗಳ ವೆಚ್ಚಗಳನ್ನು ಪೂರೈಸಲು ಸಹಾಯ ಮಾಡುವ ಸಾಲ ಸೌಲಭ್ಯ.",
                benefits: "ಸಾಲದಾತರ ನಿಯಮಗಳ ಪ್ರಕಾರ ಅರ್ಹ ರೈತರಿಗೆ ಅಲ್ಪಾವಧಿಯ ಕೃಷಿ ಸಾಲ ದೊರೆಯಬಹುದು.",
                eligibility: "ಅರ್ಹತೆಯು ಕೃಷಿ ಚಟುವಟಿಕೆ, ಭೂಮಿ ಅಥವಾ ಸಾಗುವಳಿ ದಾಖಲೆಗಳು ಮತ್ತು ಬ್ಯಾಂಕ್ ನಿಯಮಗಳನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
                process: ["ಭಾಗವಹಿಸುವ ಬ್ಯಾಂಕ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.", "ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಅರ್ಜಿ ಪಡೆಯಿರಿ.", "ಗುರುತಿನ ಮತ್ತು ಕೃಷಿ ದಾಖಲೆಗಳನ್ನು ನೀಡಿ.", "ಬ್ಯಾಂಕ್ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ.", "ಬ್ಯಾಂಕಿನ ನಿರ್ಧಾರವನ್ನು ಪಡೆಯಿರಿ."]
            },
            te: {
                title: "కిసాన్ క్రెడిట్ కార్డ్",
                overview: "రైతులు వ్యవసాయ మరియు అనుబంధ కార్యకలాపాల ఖర్చులను నిర్వహించడానికి రూపొందించిన రుణ సౌకర్యం.",
                benefits: "రుణ నిబంధనల ప్రకారం అర్హులైన రైతులకు స్వల్పకాలిక వ్యవసాయ రుణం లభిస్తుంది.",
                eligibility: "అర్హత వ్యవసాయ కార్యకలాపాలు, భూమి లేదా సాగు రికార్డులు మరియు బ్యాంకు నిబంధనలపై ఆధారపడి ఉంటుంది.",
                process: ["పాల్గొనే బ్యాంకును సంప్రదించండి.", "కిసాన్ క్రెడిట్ కార్డు దరఖాస్తును అడగండి.", "గుర్తింపు మరియు వ్యవసాయ పత్రాలను అందించండి.", "బ్యాంకు ధృవీకరణ పూర్తి చేయండి.", "బ్యాంకు నిర్ణయాన్ని తెలుసుకోండి."]
            },
            hi: {
                title: "किसान क्रेडिट कार्ड",
                overview: "किसानों को कृषि और संबंधित गतिविधियों के खर्चों के लिए सहायता देने वाली ऋण सुविधा।",
                benefits: "लागू ऋण शर्तों के अनुसार पात्र किसानों को अल्पकालिक कृषि ऋण मिल सकता है।",
                eligibility: "पात्रता खेती की गतिविधि, भूमि या खेती के रिकॉर्ड और बैंक की आवश्यकताओं पर निर्भर करती है।",
                process: ["भाग लेने वाले बैंक से संपर्क करें।", "किसान क्रेडिट कार्ड का आवेदन माँगें।", "पहचान और कृषि संबंधी दस्तावेज़ दें।", "बैंक सत्यापन पूरा करें।", "बैंक का निर्णय प्राप्त करें।"]
            }
        }
    };

    const info = agricultureInfo[type]?.[lang] || agricultureInfo[type]?.en;

    if (!info) return;

    const labels = {
        en: ["Overview", "Benefits", "Eligibility Criteria", "Application Process", "Official Website", "Visit Official Website ↗", "Note: Verify current eligibility, benefits and deadlines using official guidelines.", "← Back to Agriculture"],
        kn: ["ವಿವರಗಳು", "ಪ್ರಯೋಜನಗಳು", "ಅರ್ಹತಾ ಮಾನದಂಡಗಳು", "ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನ", "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್", "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಭೇಟಿ ನೀಡಿ ↗", "ಸೂಚನೆ: ಪ್ರಸ್ತುತ ಅರ್ಹತೆ, ಪ್ರಯೋಜನಗಳು ಮತ್ತು ಕೊನೆಯ ದಿನಾಂಕಗಳನ್ನು ಅಧಿಕೃತ ಮಾರ್ಗಸೂಚಿಗಳಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.", "← ಕೃಷಿಗೆ ಹಿಂತಿರುಗಿ"],
        te: ["వివరాలు", "ప్రయోజనాలు", "అర్హత ప్రమాణాలు", "దరఖాస్తు విధానం", "అధికారిక వెబ్‌సైట్", "అధికారిక వెబ్‌సైట్‌ను సందర్శించండి ↗", "గమనిక: ప్రస్తుత అర్హత, ప్రయోజనాలు మరియు గడువులను అధికారిక మార్గదర్శకాలలో తనిఖీ చేయండి.", "← వ్యవసాయానికి తిరిగి వెళ్లండి"],
        hi: ["विवरण", "लाभ", "पात्रता मानदंड", "आवेदन प्रक्रिया", "आधिकारिक वेबसाइट", "आधिकारिक वेबसाइट पर जाएँ ↗", "ध्यान दें: वर्तमान पात्रता, लाभ और अंतिम तिथियों की पुष्टि आधिकारिक दिशानिर्देशों से करें।", "← कृषि पर वापस जाएँ"]
    };

    const text = labels[lang] || labels.en;

    document.getElementById("serviceTitle").textContent = info.title;

    document.getElementById("serviceDetails").innerHTML = `
        <div class="scholarship-detail">
            <h3>${text[0]}</h3>
            <p>${info.overview}</p>

            <h3>${text[1]}</h3>
            <p>${info.benefits}</p>

            <h3>${text[2]}</h3>
            <p>${info.eligibility}</p>

            <h3>${text[3]}</h3>
            <ol>${info.process.map(step => `<li>${step}</li>`).join("")}</ol>

            <h3>${text[4]}</h3>
            <p><a href="${agricultureInfo[type].website}" target="_blank" rel="noopener noreferrer" class="official-link">${text[5]}</a></p>

            <p class="info-note">${text[6]}</p>
            <button
    type="button"
    onclick="trackSchemeApplication(
        '${type}',
        '${info.title}',
        'Agriculture'
    )">
    Add to My Applications
</button>

            <button onclick="openService('agriculture')">${text[7]}</button>
        </div>
    `;
};


  window.getOfficialWebsiteLink = function(type) {

    const links = {
        pmkisan: "https://pmkisan.gov.in/",
        fasalbima: "https://pmfby.gov.in/",
        kcc: "https://fasalrin.gov.in/",

        ayushman: "https://pmjay.gov.in/",
        pmjay: "https://pmjay.gov.in/",

        awas: "https://pmay-urban.gov.in/",
        karnataka: "https://hfwcom.karnataka.gov.in/",
        hospitals: "https://hfwcom.karnataka.gov.in/"
    };

    if (type === "awas") {
        return `
            <p><strong>Official Government Portals:</strong></p>
            <a href="https://pmay-urban.gov.in/" target="_blank">
                PMAY Urban Website
            </a><br>
            <a href="https://pmayg.nic.in/" target="_blank">
                PMAY Rural Website
            </a>
        `;
    }

    return `
        <a href="${links[type]}" target="_blank" rel="noopener noreferrer"
           class="official-link">
            Visit Official Website ↗
        </a>
    `;
};

// BACK TO MAIN SERVICES
window.backToServices = function() {

    // Hide the selected service page
    document.getElementById("serviceContent").style.display = "none";

    // Show the main homepage services
    document.getElementById("services").style.display = "block";

    // Clear previously opened details
    document.getElementById("serviceTitle").textContent = "";
    document.getElementById("serviceDetails").innerHTML = "";

    // Return to services section
    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });

};

// AUTHENTICATION SYSTEM

const AUTH_API_URL = API_BASE_URL;
const authSection = document.getElementById("authSection");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const userDashboard = document.getElementById("userDashboard");
const authMessage = document.getElementById("authMessage");

// SHOW LOGIN

// SHOW LOGIN FORM
document.getElementById("showLoginButton").addEventListener("click", () => {
    authSection.style.display = "block";
    loginForm.style.display = "block";
    registerForm.style.display = "none";
    authMessage.textContent = "";

    authSection.scrollIntoView({ behavior: "smooth" });
});

// SHOW REGISTER FORM
document.getElementById("showRegisterButton").addEventListener("click", () => {
    authSection.style.display = "block";
    loginForm.style.display = "none";
    registerForm.style.display = "block";
    authMessage.textContent = "";

    authSection.scrollIntoView({ behavior: "smooth" });
});

// SWITCH TO REGISTER
document.getElementById("switchToRegister").addEventListener("click", () => {
    loginForm.style.display = "none";
    registerForm.style.display = "block";
    authMessage.textContent = "";
});

// SWITCH TO LOGIN
document.getElementById("switchToLogin").addEventListener("click", () => {
    registerForm.style.display = "none";
    loginForm.style.display = "block";
    authMessage.textContent = "";
});

// SWITCH TO ADMIN LOGIN
document.getElementById("switchToAdminLogin").addEventListener("click", function() {

    loginForm.style.display = "none";
    registerForm.style.display = "none";

    document.getElementById("adminLoginForm").style.display = "block";

    authMessage.textContent = "";
});


// BACK TO USER LOGIN
document.getElementById("backToUserLogin").addEventListener("click", function() {

    document.getElementById("adminLoginForm").style.display = "none";

    loginForm.style.display = "block";
    registerForm.style.display = "none";

    authMessage.textContent = "";
});



// LOGIN
document.getElementById("loginFormElement").addEventListener("submit", async (e) => {
    e.preventDefault();

    try {
        const response = await fetch(`${AUTH_API_URL}/api/login`, {
            method: "POST",
            credentials: "include",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                email: document.getElementById("loginEmail").value.trim(),
                password: document.getElementById("loginPassword").value
            })
        });

        const data = await response.json();
        authMessage.textContent = "";
        authMessage.textContent = data.message;
        if (response.ok) {
            await loadProfile();
        }

    } catch (error) {
        authMessage.textContent = "Unable to connect to server.";
        console.error(error);
    }
});

// ADMIN LOGIN AUTHENTICATION
document.getElementById("adminLoginFormElement").addEventListener("submit", async (e) => {

    e.preventDefault();

    try {
        const response = await fetch(`${AUTH_API_URL}/api/login`, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: document.getElementById("adminLoginEmail").value.trim(),
                password: document.getElementById("adminLoginPassword").value
            })
        });

        const data = await response.json();

        if (!response.ok) {
            authMessage.textContent = data.message || "Admin login failed.";
            return;
        }

        // Verify administrator role
        const profileResponse = await fetch(`${AUTH_API_URL}/api/profile`, {
            credentials: "include"
        });

        const profileData = await profileResponse.json();

        if (!profileResponse.ok || !profileData.user || profileData.user.role !== "admin") {

            await fetch(`${AUTH_API_URL}/api/logout`, {
                method: "POST",
                credentials: "include"
            });

            authMessage.textContent = "Access denied. Admin account required.";
            return;
        }

        // Display Admin Dashboard
        authSection.style.display = "none";
        userDashboard.style.display = "none";
        document.getElementById("adminLoginForm").style.display = "none";
        document.getElementById("adminDashboard").style.display = "block";

        await loadAdminUsers();
        await loadAdminSchemes();

        document.getElementById("adminLoginFormElement").reset();

    } catch (error) {
        console.error("Admin login error:", error);
        authMessage.textContent = "Unable to connect to server.";
    }
});


// LOAD PROFILE
async function loadProfile() {
    try {
        const response = await fetch(`${AUTH_API_URL}/api/profile`, {
            credentials: "include"
        });

        const data = await response.json();

        if (!response.ok) {
            authMessage.textContent = data.message || "Unable to load profile.";
            return;
        }

        const user = data.user;

        authSection.style.display = "none";

        // ADMIN LOGIN
        if (user.role === "admin") {
    userDashboard.style.display = "none";
    document.getElementById("adminDashboard").style.display = "block";

    await loadAdminUsers();
    await loadAdminSchemes();
    await loadAdminApplications();

    return;
}

        // NORMAL USER LOGIN
        document.getElementById("adminDashboard").style.display = "none";

        document.getElementById("profileName").textContent = user.full_name;
        document.getElementById("profileFullName").textContent = user.full_name;
        document.getElementById("profileEmail").textContent = user.email;
        document.getElementById("profilePhone").textContent = user.phone || "Not provided";
        document.getElementById("profileDistrict").textContent = user.district || "Not provided";

        userDashboard.style.display = "block";

        await loadApplications();

    } catch (error) {
        console.error("Profile error:", error);
        authMessage.textContent = "Unable to load your profile.";
    }
}

// LOAD ALL REGISTERED USERS (ADMIN ONLY)
async function loadAdminUsers() {
    const usersList = document.getElementById("adminUsersList");
    const totalUsers = document.getElementById("totalUsers");

    try {
        const response = await fetch(`${AUTH_API_URL}/api/admin/users`, {
            credentials: "include"
        });

        const data = await response.json();

        if (!response.ok) {
            usersList.innerHTML = `
                <tr>
                    <td colspan="5">${data.message || "Unable to load users."}</td>
                </tr>
            `;
            return;
        }

        totalUsers.textContent = `Total Users: ${data.total_users}`;
        // Update dashboard registered citizens statistic
document.getElementById("totalCitizensStat").textContent =
    data.total_users;

        if (data.users.length === 0) {
            usersList.innerHTML = `
                <tr><td colspan="5">No registered users found.</td></tr>
            `;
            return;
        }

        usersList.innerHTML = data.users.map(user => `
            <tr>
                <td>${user.id}</td>
                <td>${user.full_name}</td>
                <td>${user.email}</td>
                <td>${user.phone || "Not provided"}</td>
                <td>${user.district || "Not provided"}</td>
            </tr>
        `).join("");

    } catch (error) {
        console.error("Admin users error:", error);
        usersList.innerHTML = `
            <tr><td colspan="5">Unable to connect to server.</td></tr>
        `;
    }
}

// LOAD GOVERNMENT SCHEMES (ADMIN)
async function loadAdminSchemes() {
    const schemesList = document.getElementById("adminSchemesList");

    try {
        const response = await fetch(
            `${AUTH_API_URL}/api/admin/schemes`,
            { credentials: "include" }
        );

        const data = await response.json();

        if (!response.ok) {
            schemesList.textContent = data.message || "Unable to load schemes.";
            return;
        }

        schemesList.innerHTML = "";

        if (data.data.length === 0) {
            schemesList.innerHTML =
                '<tr><td colspan="4">No schemes available.</td></tr>';
            return;
        }

        data.data.forEach(scheme => {
            const row = document.createElement("tr");

            const idCell = document.createElement("td");
            idCell.textContent = scheme.id;

            const nameCell = document.createElement("td");
            nameCell.textContent = scheme.name;

            const categoryCell = document.createElement("td");
            categoryCell.textContent = scheme.category;

            const actionsCell = document.createElement("td");

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.textContent = "Edit";
            editButton.addEventListener("click", () => editScheme(scheme));

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", () =>
                deleteScheme(scheme.id)
            );

            actionsCell.append(editButton, deleteButton);
            row.append(idCell, nameCell, categoryCell, actionsCell);

            schemesList.appendChild(row);
        });

    } catch (error) {
        console.error("Admin schemes error:", error);
        schemesList.textContent = "Unable to connect to server.";
    }
}

// ADD AND UPDATE GOVERNMENT SCHEMES
document.getElementById("adminSchemeForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    const editingId = document.getElementById("editingSchemeId").value;

    const schemeData = {
        id: document.getElementById("schemeId").value.trim(),
        name: document.getElementById("schemeName").value.trim(),
        category: document.getElementById("schemeCategory").value.trim(),
        level: document.getElementById("schemeLevel").value.trim(),
        description: document.getElementById("schemeDescription").value.trim(),
        benefits: document.getElementById("schemeBenefits").value.trim(),
        eligibility: document.getElementById("schemeEligibility").value.trim(),

        required_documents: document.getElementById("schemeDocuments").value
            .split("\n").map(item => item.trim()).filter(Boolean),

        application_process: document.getElementById("schemeProcess").value
            .split("\n").map(item => item.trim()).filter(Boolean),

        official_link: document.getElementById("schemeLink").value.trim()
    };

    const url = editingId
        ? `${AUTH_API_URL}/api/admin/schemes/${encodeURIComponent(editingId)}`
        : `${AUTH_API_URL}/api/admin/schemes`;

    const method = editingId ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method: method,
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(schemeData)
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Unable to save scheme.");
            return;
        }

        alert(data.message);

        document.getElementById("adminSchemeForm").reset();
        document.getElementById("editingSchemeId").value = "";
        document.getElementById("schemeId").readOnly = false;
        document.getElementById("schemeFormTitle").textContent = "Add New Scheme";
        document.getElementById("saveSchemeButton").textContent = "Add Scheme";
        document.getElementById("cancelSchemeEdit").style.display = "none";

        await loadAdminSchemes();

    } catch (error) {
        console.error("Scheme save error:", error);
        alert("Unable to connect to the backend.");
    }
});


// EDIT GOVERNMENT SCHEME
function editScheme(scheme) {

    document.getElementById("editingSchemeId").value = scheme.id;

    document.getElementById("schemeId").value = scheme.id;
    document.getElementById("schemeId").readOnly = true;

    document.getElementById("schemeName").value = scheme.name || "";
    document.getElementById("schemeCategory").value = scheme.category || "";
    document.getElementById("schemeLevel").value = scheme.level || "";
    document.getElementById("schemeDescription").value = scheme.description || "";
    document.getElementById("schemeBenefits").value = scheme.benefits || "";
    document.getElementById("schemeEligibility").value = scheme.eligibility || "";
    document.getElementById("schemeDocuments").value =
        (scheme.required_documents || []).join("\n");
    document.getElementById("schemeProcess").value =
        (scheme.application_process || []).join("\n");
    document.getElementById("schemeLink").value = scheme.official_link || "";

    document.getElementById("schemeFormTitle").textContent = "Edit Government Scheme";
    document.getElementById("saveSchemeButton").textContent = "Update Scheme";
    document.getElementById("cancelSchemeEdit").style.display = "inline-block";

    document.getElementById("adminSchemeForm").scrollIntoView({
        behavior: "smooth"
    });
}
document.getElementById("cancelSchemeEdit").addEventListener("click", function() {

    document.getElementById("adminSchemeForm").reset();
    document.getElementById("editingSchemeId").value = "";

    document.getElementById("schemeId").readOnly = false;

    document.getElementById("schemeFormTitle").textContent = "Add New Scheme";
    document.getElementById("saveSchemeButton").textContent = "Add Scheme";

    this.style.display = "none";
});

// DELETE GOVERNMENT SCHEME
async function deleteScheme(schemeId) {

    const confirmDelete = confirm(
        `Are you sure you want to delete scheme ${schemeId}?`
    );

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(
            `${AUTH_API_URL}/api/admin/schemes/${encodeURIComponent(schemeId)}`,
            {
                method: "DELETE",
                credentials: "include"
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Unable to delete scheme.");
            return;
        }

        alert(data.message);

        await loadAdminSchemes();

    } catch (error) {
        console.error("Delete scheme error:", error);
        alert("Unable to connect to the backend.");
    }
}


// REGISTRATION
document.getElementById("registerFormElement").addEventListener("submit", async (e) => {
    e.preventDefault();

    const authMessage = document.getElementById("authMessage");

    const details = {
        full_name: document.getElementById("registerName").value.trim(),
        email: document.getElementById("registerEmail").value.trim(),
        phone: document.getElementById("registerPhone").value.trim(),
        password: document.getElementById("registerPassword").value,
        district: document.getElementById("registerDistrict").value.trim()
    };

    authMessage.textContent = "Registering...";
    authMessage.style.color = "blue";

    try {
        const response = await fetch(`${AUTH_API_URL}/api/register`, {
    method: "POST",
    credentials: "include",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(details)
});

        const data = await response.json();

        if (response.ok) {
            authMessage.textContent = "Registration successful! Please log in.";
            authMessage.style.color = "green";

            document.getElementById("registerFormElement").reset();

            document.getElementById("registerForm").style.display = "none";
            document.getElementById("loginForm").style.display = "block";

        } else {
            authMessage.textContent = data.message || "Registration failed.";
            authMessage.style.color = "red";
        }

    } catch (error) {
        authMessage.textContent = "Unable to connect to server.";
        authMessage.style.color = "red";

        console.error("Registration error:", error);
    }
});


// LOGOUT


async function handleLogout() {
    try {
        const response = await fetch(`${AUTH_API_URL}/api/logout`, {
            method: "POST",
            credentials: "include"
        });

        const data = await response.json();

        if (!response.ok) {
            authMessage.textContent = data.message || "Logout failed.";
            return;
        }

        // Hide all dashboards
        userDashboard.style.display = "none";
        document.getElementById("adminDashboard").style.display = "none";

        // Show authentication section
        authSection.style.display = "block";
        loginForm.style.display = "block";
        registerForm.style.display = "none";
        document.getElementById("adminLoginForm").style.display = "none";

        // Reset all forms
        document.getElementById("loginFormElement").reset();
        document.getElementById("adminLoginFormElement").reset();

        authMessage.textContent = "Logged out successfully.";

    } catch (error) {
        console.error("Logout error:", error);
        authMessage.textContent = "Unable to logout.";
    }
}

// User Logout
document.getElementById("logoutButton").addEventListener("click", handleLogout);

// Admin Logout
document.getElementById("adminLogoutButton").addEventListener("click", handleLogout);


// CHECK EXISTING LOGIN SESSION
loadProfile();


// LOAD USER APPLICATIONS

async function loadApplications() {
    const applicationList = document.getElementById("applicationList");

    try {
        const response = await fetch(`${AUTH_API_URL}/api/applications`, {
            credentials: "include"
        });

        const data = await response.json();

        if (!response.ok) {
            applicationList.textContent =
                data.message || "Unable to load applications.";
            return;
        }

        if (!data.applications || data.applications.length === 0) {
            applicationList.innerHTML = `
                <p class="empty-applications">
                    No application records found.
                </p>
            `;
            return;
        }

        applicationList.innerHTML = `
            <h3>My Application Records</h3>

            <div class="application-table-container">
                <table class="application-table">
                    <thead>
                        <tr>
                            <th>Application ID</th>
                            <th>Scheme Name</th>
                            <th>Category</th>
                            <th>Application Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${data.applications.map(application => {
                            const date = application.submitted_at
                                ? new Date(application.submitted_at)
                                    .toLocaleDateString("en-IN")
                                : "Not available";

                            return `
                                <tr>
                                    <td>${application.id}</td>
                                    <td>${application.scheme_name}</td>
                                    <td>${application.category || "Scholarships"}</td>
                                    <td>${date}</td>
                                    <td>
                                        <span class="application-status">
                                            ${application.status}
                                        </span>
                                    </td>
                                </tr>
                            `;
                        }).join("")}
                    </tbody>
                </table>
            </div>
        `;

    } catch (error) {
        console.error("Applications error:", error);
        applicationList.textContent =
            "Unable to connect to the server.";
    }
}

// RECORD A SCHEME FOR APPLICATION TRACKING
window.trackSchemeApplication = async function(
    schemeId,
    schemeName,
    category = "Scholarships"
) {
    try {
        const profileResponse = await fetch(`${AUTH_API_URL}/api/profile`, {
            credentials: "include"
        });

        if (!profileResponse.ok) {
            alert("Please log in to track this scheme.");
            authSection.style.display = "block";
            userDashboard.style.display = "none";
            return;
        }

        const details = {
            scheme_id: schemeId,
            scheme_name: schemeName,
            category: category,
            application_details:
                "Citizen selected this scheme for application tracking. Actual application must be completed on the official portal."
        };

        const response = await fetch(`${AUTH_API_URL}/api/applications`, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(details)
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Unable to track this scheme.");
            return;
        }

        alert("Scheme added to My Applications successfully!");

        await loadApplications();

    } catch (error) {
        console.error("Application tracking error:", error);
        alert("Unable to connect to the server.");
    }
};
// CREATE APPLY AND TRACK BUTTONS
window.getSchemeActionButtons = function(
    schemeId,
    schemeName,
    website,
    category = "Scholarships"
) {
    const lang = languageSelector.value || "en";

    const labels = {
        en: {
            apply: "Apply Now ↗",
            track: "Add to My Applications"
        },
        kn: {
            apply: "ಈಗ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ↗",
            track: "ನನ್ನ ಅರ್ಜಿಗಳಿಗೆ ಸೇರಿಸಿ"
        },
        te: {
            apply: "ఇప్పుడే దరఖాస్తు చేయండి ↗",
            track: "నా దరఖాస్తులకు జోడించండి"
        },
        hi: {
            apply: "अभी आवेदन करें ↗",
            track: "मेरे आवेदनों में जोड़ें"
        }
    };

    const text = labels[lang] || labels.en;

    return `
        <div class="scheme-action-buttons">
            <a href="${website}"
               target="_blank"
               rel="noopener noreferrer"
               class="official-link">
                ${text.apply}
            </a>

            <button type="button"
                onclick="trackSchemeApplication(
                    '${schemeId}',
                    '${schemeName.replace(/'/g, "\\'")}',
                    '${category}'
                )">
                ${text.track}
            </button>
        </div>
    `;
};

// =====================================
// RECORD APPLICATION FROM ANY CATEGORY
// =====================================

async function recordExternalApplication(schemeId, schemeName, category) {

    const confirmed = confirm(
        `Have you completed your application for ${schemeName} on the official website?`
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(`${AUTH_API_URL}/api/applications`, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                scheme_id: schemeId,
                scheme_name: schemeName,
                category: category,
                application_details: "Citizen confirmed that the application was submitted through the official website."
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Unable to record application.");
            return;
        }

        alert("Your application has been recorded successfully!");

        await loadApplications();

    } catch (error) {
        console.error("Application recording error:", error);
        alert("Unable to connect to the server.");
    }
}

// =====================================
// LOAD ALL APPLICATIONS - ADMIN
// =====================================
async function loadAdminApplications() {
    const list = document.getElementById("adminApplicationsList");
    const total = document.getElementById("totalApplications");

    if (!list || !total) return;

    try {
        const response = await fetch(
            `${AUTH_API_URL}/api/admin/applications`,
            { credentials: "include" }
        );

        const result = await response.json();

        if (!response.ok) {
            list.innerHTML = `
                <tr><td colspan="7">
                    ${result.message || "Unable to load applications."}
                </td></tr>`;
            return;
        }

        total.textContent = `Total Applications: ${result.total_applications}`;
        // Update dashboard application statistics
document.getElementById("totalApplicationsStat").textContent =
    result.total_applications;

const approvedCount = result.applications.filter(
    application => application.status === "Approved"
).length;

const pendingCount = result.applications.filter(
    application =>
        application.status === "Submitted" ||
        application.status === "Under Review"
).length;
const rejectedCount = result.applications.filter(
    application => application.status === "Rejected"
).length;

document.getElementById("rejectedApplicationsStat").textContent =
    rejectedCount;

document.getElementById("approvedApplicationsStat").textContent =
    approvedCount;

document.getElementById("pendingApplicationsStat").textContent =
    pendingCount;


// Calculate application status counts
const submittedCount = result.applications.filter(
    application => application.status === "Submitted"
).length;

const underReviewCount = result.applications.filter(
    application => application.status === "Under Review"
).length;

// Calculate chart percentages
const totalCount = result.total_applications;

const getPercentage = count =>
    totalCount > 0 ? (count / totalCount) * 100 : 0;

// Update chart bars
document.getElementById("submittedBar").style.width =
    getPercentage(submittedCount) + "%";

document.getElementById("underReviewBar").style.width =
    getPercentage(underReviewCount) + "%";

document.getElementById("approvedBar").style.width =
    getPercentage(approvedCount) + "%";

document.getElementById("rejectedBar").style.width =
    getPercentage(rejectedCount) + "%";


// Force bright chart colours
document.getElementById("submittedBar").style.setProperty(
    "background-color", "#00B7FF", "important"
);

document.getElementById("underReviewBar").style.setProperty(
    "background-color", "#FFD600", "important"
);

document.getElementById("approvedBar").style.setProperty(
    "background-color", "#00E676", "important"
);

document.getElementById("rejectedBar").style.setProperty(
    "background-color", "#FF1744", "important"
);


// Display chart counts
document.getElementById("submittedCount").textContent =
    submittedCount;

document.getElementById("underReviewCount").textContent =
    underReviewCount;

document.getElementById("approvedCount").textContent =
    approvedCount;

document.getElementById("rejectedCount").textContent =
    rejectedCount;


        if (!result.applications || result.applications.length === 0) {
            list.innerHTML = `
                <tr><td colspan="7">
                    No applications found.
                </td></tr>`;
            return;
        }

        const escapeHTML = value =>
            String(value ?? "").replace(/[&<>"']/g, char => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[char]);

        list.innerHTML = result.applications.map(application => {
            const date = application.submitted_at
                ? new Date(
                    application.submitted_at.replace(" ", "T")
                ).toLocaleString()
                : "N/A";


return `
    <tr>
        <td>${application.id}</td>
        <td>${escapeHTML(application.citizen_name || application.full_name || "Unknown")}</td>
        <td>${escapeHTML(application.email)}</td>
        <td>${escapeHTML(application.scheme_name)}</td>
        <td>${escapeHTML(application.category)}</td>
        <td>${escapeHTML(date)}</td>
        <td>
            <select id="status-${application.id}">
                ${["Submitted", "Under Review", "Approved", "Rejected"]
                    .map(status => `
                        <option value="${status}"
                            ${application.status === status ? "selected" : ""}>
                            ${status}
                        </option>
                    `).join("")}
            </select>
        </td>
        <td>
            <button type="button"
                onclick="updateApplicationStatus(${application.id})">
                Update
            </button>
        </td>
    </tr>
`;

        }).join("");

    } catch (error) {
        console.error("Admin applications error:", error);
        list.innerHTML = `
            <tr><td colspan="7">
                Unable to connect to the server.
            </td></tr>`;
    }
}

async function updateApplicationStatus(applicationId) {
    const statusElement = document.getElementById(
        `status-${applicationId}`
    );

    const newStatus = statusElement.value;

    try {
        const response = await fetch(
            `${AUTH_API_URL}/api/admin/applications/${applicationId}`,
            {
                method: "PUT",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    status: newStatus
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Unable to update status.");
            return;
        }

        alert("Application status updated successfully!");
        await loadAdminApplications();

    } catch (error) {
        console.error("Status update error:", error);
        alert("Unable to connect to the server.");
    }
}


// =====================================
// SEARCH AND FILTER ADMIN APPLICATIONS
// =====================================

function filterAdminApplications() {
    const searchInput = document.getElementById("applicationSearch");
    const categoryFilter = document.getElementById("applicationCategoryFilter");
    const statusFilter = document.getElementById("applicationStatusFilter");
    const table = document.getElementById("adminApplicationsList");

    if (!searchInput || !categoryFilter || !statusFilter || !table) return;

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value.toLowerCase();
    const selectedStatus = statusFilter.value.toLowerCase();

    const rows = table.querySelectorAll("tr");


rows.forEach(row => {
    const rowText = row.textContent.toLowerCase();

    const rowCategory = row.cells[4]
        ? row.cells[4].textContent.trim().toLowerCase()
        : "";

    const statusDropdown = row.cells[6]?.querySelector("select");

    const rowStatus = statusDropdown
        ? statusDropdown.value.trim().toLowerCase()
        : "";

    const matchesSearch = rowText.includes(searchText);

    const matchesCategory =
        selectedCategory === "" ||
        rowCategory === selectedCategory;

    const matchesStatus =
        selectedStatus === "" ||
        rowStatus === selectedStatus;

    row.style.display =
        matchesSearch && matchesCategory && matchesStatus
            ? ""
            : "none";
});

}
function getLocalizedText(value, language) {

    if (typeof value === "string") {
        return value;
    }

    if (Array.isArray(value)) {
        return value.join(", ");
    }

    if (value && typeof value === "object") {
        return value[language] || value.en ||
            Object.values(value).find(
                item => typeof item === "string"
            ) || "Information unavailable";
    }

    return "Information unavailable";
}
function getLocalizedCategory(category, language) {
    const englishCategory = getLocalizedText(category, "en");

    const categoryTranslations = {
        "Scholarships": {
            en: "Scholarships",
            kn: "ವಿದ್ಯಾರ್ಥಿವೇತನ",
            te: "స్కాలర్‌షిప్‌లు",
            hi: "छात्रवृत्तियां"
        },
        "Government Schemes": {
            en: "Government Schemes",
            kn: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
            te: "ప్రభుత్వ పథకాలు",
            hi: "सरकारी योजनाएं"
        },
        "Medical Assistance": {
            en: "Medical Assistance",
            kn: "ವೈದ್ಯಕೀಯ ನೆರವು",
            te: "వైద్య సహాయం",
            hi: "चिकित्सा सहायता"
        },
        "Agriculture": {
            en: "Agriculture",
            kn: "ಕೃಷಿ",
            te: "వ్యవసాయం",
            hi: "कृषि"
        }
    };

    return categoryTranslations[englishCategory]?.[language]
        || englishCategory;
}
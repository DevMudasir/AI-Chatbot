const chatinput = document.querySelector(".chat_input textarea")
const chatdiv = document.querySelector(".chat_input")
const chatbtn = document.querySelector(".chat_input button")
const chatsection = document.querySelector(".chats-div")
const heading = document.querySelector(".welcome-heading")
const maxHeight = 200
const MAX_CHAT_HISTORY = 10
const chatHistory = []

function addToChatHistory(role, content) {
  if (!role || !content) return
  chatHistory.push({ role, content })
  while (chatHistory.length > MAX_CHAT_HISTORY) {
    chatHistory.shift()
  }
}

// textarea resize helper (outer scope so click handler can call it)
function resizeChatTextarea() {
  if (!chatinput) return
  chatinput.style.height = '35px'
  const requiredHeight = chatinput.scrollHeight
  if (requiredHeight > maxHeight) {
    chatinput.style.height = `${maxHeight}px`
    chatinput.style.overflowY = 'auto'
  } else {
    chatinput.style.height = `${requiredHeight}px`
    chatinput.style.overflowY = 'hidden'
  }
}


// start with send button disabled
if (chatbtn) {
  chatbtn.disabled = true;
  chatbtn.style.opacity = "0.6";
  chatbtn.style.pointerEvents = "none";
}

if (chatinput) {
  chatinput.addEventListener('input', resizeChatTextarea)
  resizeChatTextarea()
}

if (chatinput && chatbtn) {
  
  // 1. 📱/💻 INPUT EVENT: Button active karne aur mobile par height barhane ke liye
  chatinput.addEventListener('input', (e) => {
    const raw = e.target.value || '';
    const trimmed = raw.trim();
    const hasText = trimmed.length > 0;
    
    // Button States Control
    if (hasText) {
      chatbtn.disabled = false;
      chatbtn.style.opacity = "1";
      chatbtn.style.pointerEvents = "auto";
    } else {
      chatbtn.disabled = true;
      chatbtn.style.opacity = "0.6";
      chatbtn.style.pointerEvents = "none";
    }

    // Mobile specific auto-resize helper
    if (window.innerWidth <= 730) {
      if (typeof resizeChatTextarea === 'function') {
        resizeChatTextarea();
      }
    }
  });

  // 2. ⌨️ KEYDOWN EVENT: Sirf PC par Enter se submit ho, mobile par block rahe
  chatinput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      if (window.innerWidth > 730) {
        if (!e.shiftKey) {
          e.preventDefault(); // Default new line roko
          const raw = chatinput.value || '';
          const promptText = raw.trim();
          if (promptText) {
            chatbtn.click(); 
          }
        }
      }
    }
  });
}



// === 2. TUMHARA UPDATED FUNCTION CHUNK ===
async function sendingprompt(message){
  if (!message) return;
  chatdiv.classList.add("bottominput") 
  heading.style.display = "none"
  chatsection.style.display = "flex"
  
  const prompt = document.createElement('div');
  prompt.classList.add("user-message")
  prompt.innerHTML = `<p>${message}</p>`
  chatsection.appendChild(prompt)
  prompt.scrollIntoView({ behavior: 'smooth', block: 'start' });
  
  addToChatHistory('user', message)

  setTimeout(() => {
    chatsection.scrollTop = chatsection.scrollHeight;
  }, 0);

  const loadingsvg = document.createElement('div')
  setTimeout(() =>{
    loadingsvg.classList.add('ai-message')
    loadingsvg.innerHTML = `<svg version="1.1" id="L4" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 100 100" enable-background="new 0 0 0 0" xml:space="preserve"><circle fill="#fff" stroke="none" cx="6" cy="50" r="6"><animate attributeName="opacity" dur="1s" values="0;1;0" repeatCount="indefinite" begin="0.1"/></circle><circle fill="#fff" stroke="none" cx="26" cy="50" r="6"><animate attributeName="opacity" dur="1s" values="0;1;0" repeatCount="indefinite" begin="0.2"/></circle><circle fill="#fff" stroke="none" cx="46" cy="50" r="6"><animate attributeName="opacity" dur="1s" values="0;1;0" repeatCount="indefinite" begin="0.3"/></circle></svg>`
    chatsection.appendChild(loadingsvg)
  }, 1000)
 
  chatinput.value = '';
  chatinput.style.height = 'auto'; 
  resizeChatTextarea();
  chatbtn.disabled = true;
  chatbtn.style.opacity = "0.6";
  chatbtn.style.pointerEvents = "none";
  chatinput.focus();

  const response = await fetch('https://ai-chatbot-production-c376.up.railway.app/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: chatHistory })
  });

  let text = '';
  
  if (!response.ok) {
    const resJson = await response.json();
    text = resJson.error || 'Something went wrong, please try again';
  } else {
    const resJson = await response.json();
    if (resJson) {
      if (typeof resJson.response === 'string') text = resJson.response;
      else if (typeof resJson === 'string') text = resJson;
      else text = JSON.stringify(resJson.response ?? resJson);
    }
  }

  addToChatHistory('assistant', text)
  loadingsvg.style.display = "none"
  
  const ai_response = document.createElement('div');
  ai_response.classList.add('ai-message');
  const aiParagraph = document.createElement('div');
  aiParagraph.classList.add('ai-text');
  
  aiParagraph.classList.add("generating");
  
  ai_response.appendChild(aiParagraph);
  chatsection.appendChild(ai_response);

  // --- Copy Button Logic (initially define only) ---
  const copybutton = document.createElement('button')
  copybutton.classList.add('copybtn')
  
  const resetCopyIcon = () => {
    copybutton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#dadada" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="copy-icon"><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /><path d="M9 9h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" /></svg>`
  }
  const showCheckIcon = () => {
    copybutton.innerHTML = `<svg  viewBox="0 0 27 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M24 24H0V0H18.4V2.4H2.4V21.6H22.4V12.8H24.8V24H24ZM4.48 11.58L6.287 9.773L11.709 15.195L25.389 1.515L27.2 3.318L11.709 18.809L4.48 11.58Z" fill="#DADADA" fill-opacity="0.8"/></svg>`
  }

  copybutton.addEventListener('click', async () => {
    const textToCopy = aiParagraph.innerText || aiParagraph.textContent || text;
    try {
      await navigator.clipboard.writeText(textToCopy);
      showCheckIcon();
      setTimeout(resetCopyIcon, 1200);
    } catch (err) {
      console.error('Clipboard copy failed', err);
    }
  })

  // --- STABLE HIGH-SPEED WORD TYPER ---
  const allWords = text.split(/(\s+)/); 
  let wordIdx = 0;
  const wordSpeed = 12; 
  let currentText = "";

  const typer = setInterval(() => {
    if (wordIdx < allWords.length) {
      currentText += allWords[wordIdx];
      
      // Live parse ho raha hai
      aiParagraph.innerHTML = marked.parse(currentText);
      wordIdx++;
      
      // MID-WAY COLORS: Har 40 words ke baad bina lag ke colors update honge
      if (wordIdx % 40 === 0 && typeof Prism !== 'undefined') {
        Prism.highlightAll();
      }
      
    } else {
      clearInterval(typer);
      
      // 1. BLINK FIX: Typing khatam hote hi class remove ho gayi
      aiParagraph.classList.remove("generating");
      
      // 2. Copy button ab append karo jab typing makhkam ho gai
      ai_response.appendChild(copybutton)
      resetCopyIcon()
      
      // 3. BUTTON FIX: Typing khatam hote hi send button ko wapas zinda kar do!
      if (chatbtn) {
        chatbtn.disabled = false;
        chatbtn.style.opacity = "1";
        chatbtn.style.pointerEvents = "auto";
      }
      
      // 4. Aakhir me final rangeen touch
      if (typeof Prism !== 'undefined') {
        Prism.highlightAll();
      }
    }
  }, wordSpeed);
}

const promptbtn = document.querySelectorAll(".prompt-btn") 
promptbtn.forEach(button =>{
   button.addEventListener('click', ()=>{
     console.log("clicked")
     const clickedprompt = button.dataset.prompt;
     localStorage.setItem("pendingprompt", clickedprompt)
     window.location.href = "chat.html"
   });
}) 

const pendingPrompt = localStorage.getItem("pendingprompt");

if (pendingPrompt) {
   sendingprompt(pendingPrompt)
   localStorage.removeItem("pendingprompt")
}

// Name box
const savebtn = document.querySelector(".savebtn")
const cancelbtn = document.querySelector(".cancelbtn")
const namebox = document.querySelector(".name-div")
const userName = document.querySelector(".username")
const welcomeheading = document.querySelector(".welcome-heading")

const savedName = localStorage.getItem("username")
if (savedName) {
  if (welcomeheading) welcomeheading.innerText = `Good to see you ${savedName}`
  if (namebox) namebox.style.display = "none"
} else {
  setTimeout(() => {
    if (namebox) namebox.style.display = "flex"
  }, 2000)
}

if (cancelbtn && namebox) {
  cancelbtn.addEventListener('click', () =>{
    namebox.style.display = "none"
  })
}

if (savebtn) {
  savebtn.addEventListener('click', ()=>{
    const name = userName ? userName.value.trim() : '';
    if (name) {
      const firstName = name.split(/\s+/)[0];
      localStorage.setItem("username", firstName);
      if (welcomeheading) welcomeheading.innerText = `Good to see you ${firstName}`;
      if (namebox) namebox.style.display = "none";
    } else {
      if (namebox) namebox.style.display = "none";
      if (welcomeheading) welcomeheading.innerText = `Good to see you`;
    }
  })
}

if (chatbtn) {
  chatbtn.addEventListener('click', () =>{
    if (chatinput) {
      chatinput.blur(); 
      chatinput.disabled = true;
      
      setTimeout(() => {
        chatinput.disabled = false;   
      }, 10);
    }

    const raw = chatinput ? chatinput.value : '';
    const promptText = raw.trim();
    if (!promptText) {
      if (chatinput) chatinput.value = '';
      if (chatinput) chatinput.style.height = 'auto';
      chatbtn.style.opacity = "0.6";
      chatbtn.style.pointerEvents = "none";
      resizeChatTextarea();
      return
    } else {
      sendingprompt(promptText)
    }
  });
}

// review form js
// 1. Web App link aur modal activation setup
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwHvcFrPUNM9TZdSNxZJ35BfZLPCnBcNnlj9jooRk54ih8EkHR7uZWo8Pq8jnEMF0yfbg/exec";

function toggleFeedbackModal(show) {
  const modal = document.getElementById("feedbackModal");
  if (!modal) return;
  modal.style.display = show ? "flex" : "none";
}

// 2. Form submission interceptor engine
const reviewForm = document.getElementById("reviewForm");
if (reviewForm) {
  reviewForm.addEventListener("submit", async (e) => {
    e.preventDefault(); // Default page reload rokne ke liye
    
    const submitBtn = reviewForm.querySelector(".btn-submit");
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerText = "Submitting... ⌛";
    }

    // Packet creation layout matching perfectly with sheet structure
    const feedbackPayload = {
      fullName: document.getElementById("fbName").value.trim(),
      overallRating: parseInt(document.getElementById("fbOverall").value) || 5,
      uiDesign: parseInt(document.getElementById("fbUi").value) || 5,
      speedPerformance: parseInt(document.getElementById("fbSpeed").value) || 5,
      laggyFeeling: document.querySelector('input[name="laggy"]:checked')?.value || "No",
      reviewMessage: document.getElementById("fbMessage").value.trim()
    };

    try {
      // API call using fetch to transmit packet
      await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors", // Required cross-origin security override for apps script
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(feedbackPayload)
      });

      alert("Review successfully shared with Muhammad Mudasir! Thank you. 🔥");
      reviewForm.reset();
      toggleFeedbackModal(false); // Close popup window safely

    } catch (error) {
      console.error("Submission crash:", error);
      alert("Something went wrong during data sync. Please try again!");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerText = "Submit Review";
      }
    }
  });
}
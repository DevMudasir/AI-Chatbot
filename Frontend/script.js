const signupBtn = document.querySelector(".sign-btns .signup")
const loginBtn = document.querySelector(".sign-btns .login")
const signupForm = document.querySelector(".signup-form.signup")
const loginForm = document.querySelector(".signup-form.login")
const signupCloseBtn = signupForm.querySelector("svg")
const loginCloseBtn = loginForm.querySelector("svg")

// Name box

const savebtn = document.querySelector(".savebtn")
const cancelbtn = document.querySelector(".cancelbtn")
const namebox = document.querySelector(".name-div")
const userName = document.querySelector(".username")
const welcomeheading = document.querySelector(".welcome-heading")

const savedName = localStorage.getItem("username")
if (savedName) {
  welcomeheading.innerText = `Good to see you ${savedName}`
  namebox.style.display = "none"
} else {
  setTimeout(() => {
    namebox.style.display = "flex"
  }, 2000)
}

cancelbtn.addEventListener('click', () =>{
    namebox.style.display = "none"
  })

  savebtn.addEventListener('click', ()=>{
    const name = userName.value.trim();
    if (name) {
      const firstName = name.split(/\s+/)[0];
      localStorage.setItem("username", firstName);
      welcomeheading.innerText = `Good to see you ${firstName}`;
      namebox.style.display = "none";
    } else {
      namebox.style.display = "none";
      welcomeheading.innerText = `Good to see you`;
    }
  })



function closeForms() {
    signupForm.classList.remove('active')
    loginForm.classList.remove('active') 
}

signupBtn.addEventListener('click', () => {
    closeForms()
    signupForm.classList.add('active')
})

loginBtn.addEventListener('click', () => {
    closeForms()
    loginForm.classList.add('active')
})

signupCloseBtn.addEventListener('click', closeForms)
loginCloseBtn.addEventListener('click', closeForms)

window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeForms()
    }
})


const chatinput = document.querySelector(".chat_input textarea")
const chatdiv = document.querySelector(".chat_input")
const chatbtn = document.querySelector(".chat_input button")
const chatsection = document.querySelector(".chats-div")
const heading = document.querySelector(".welcome-heading")

const maxHeight = 200

// textarea resize helper (outer scope so click handler can call it)
function resizeChatTextarea() {
  if (!chatinput) return
  chatinput.style.height = 'auto'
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

chatinput && chatinput.addEventListener('input', (e)=>{
    const raw = e.target.value || '';
    const trimmed = raw.trim();
    const hasText = trimmed.length > 0;
    if(hasText){
      chatbtn.disabled = false;
      chatbtn.style.opacity = "1";
      chatbtn.style.pointerEvents = "auto";
    }
    else{
      chatbtn.disabled = true;
      chatbtn.style.opacity = "0.6";
      chatbtn.style.pointerEvents = "none";
    }
  })

async function sendingprompt(message){
  if (!message) return;
  chatdiv.classList.add("bottominput") 
  heading.style.display = "none"
  chatsection.style.display = "flex"
  const prompt = document.createElement('div');
  prompt.classList.add("user-message")
  prompt.innerHTML = `<p>${message}</p>`
  chatsection.appendChild(prompt)
  /* Scroll to bottom to show latest message */
  setTimeout(() => {
    chatsection.scrollTop = chatsection.scrollHeight;
  }, 0);
const loadingsvg = document.createElement('div')
  setTimeout(() =>{
   
  loadingsvg.classList.add('ai-message')
  loadingsvg.innerHTML = `<svg version="1.1" id="L4" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
  viewBox="0 0 100 100" enable-background="new 0 0 0 0" xml:space="preserve">
  <circle fill="#fff" stroke="none" cx="6" cy="50" r="6">
    <animate
      attributeName="opacity"
      dur="1s"
      values="0;1;0"
      repeatCount="indefinite"
      begin="0.1"/>    
  </circle>
  <circle fill="#fff" stroke="none" cx="26" cy="50" r="6">
    <animate
      attributeName="opacity"
      dur="1s"
      values="0;1;0"
      repeatCount="indefinite" 
      begin="0.2"/>       
  </circle>
  <circle fill="#fff" stroke="none" cx="46" cy="50" r="6">
    <animate
      attributeName="opacity"
      dur="1s"
      values="0;1;0"
      repeatCount="indefinite" 
      begin="0.3"/>     
  </circle>
</svg>`
chatsection.appendChild(loadingsvg)
  }, 1000)
 
    
    /* Clear input and reset height, then disable send button */
  chatinput.value = '';
  chatinput.style.height = 'auto'; 
  resizeChatTextarea();
  chatbtn.disabled = true;
  chatbtn.style.opacity = "0.6";
  chatbtn.style.pointerEvents = "none";
  chatinput.focus();


  const response = await fetch('http://localhost:3000/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message }) 
  });

  if (!response.ok) {
    const err = await response.text().catch(() => 'Server error');
    // const errDiv = document.createElement('div');
    // errDiv.classList.add('ai-message');
    // errDiv.innerHTML = `<p class="ai-text">error during generate response please check try again</p>`;
    // chatsection.appendChild(errDiv);
    return;
  }

  // read JSON response fully (server returns full text)
  const resJson = await response.json();
  let text = '';
  if (resJson) {
    if (typeof resJson.response === 'string') text = resJson.response;
    else if (typeof resJson === 'string') text = resJson;
    else text = JSON.stringify(resJson.response ?? resJson);
  }
  loadingsvg.style.display = "none"
const ai_response = document.createElement('div');
  ai_response.classList.add('ai-message');
  const aiParagraph = document.createElement('div');
  aiParagraph.classList.add('ai-text');
  ai_response.appendChild(aiParagraph);
  chatsection.appendChild(ai_response);

  // --- NEW SMART TYPEWRITER WITH LIVE MARKDOWN PARSING ---
  let idx = 0;
  const speed = 6;      // ms per character (faster)
  let currentText = "";  // Yeh temporary variable text ko jorhta jayega

  const typer = setInterval(() => {
    // 1. Ek character uthao aur temporary variable me daalo
    currentText += text.charAt(idx) || ''; 
    
    // 2. LIVE PARSING: Har character par marked.parse chala kar innerHTML me daalo
    aiParagraph.innerHTML = marked.parse(currentText); 
    
    idx++;
    // chatsection.scrollTop = chatsection.scrollHeight;
    
    // 3. Jab poora text khatam ho jaye toh interval clear kar do
    if (idx >= text.length) {
      clearInterval(typer);
      chatsection.scrollTop = chatsection.scrollHeight; // Final scroll check
    }
  }, speed);

  const copybutton = document.createElement('button')
  copybutton.classList.add('copybtn')
  copybutton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#dadada" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="copy-icon">
  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  <path d="M9 9h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" />
</svg>`

  const resetCopyIcon = () => {
    copybutton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#dadada" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="copy-icon">
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      <path d="M9 9h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" />
    </svg>`
  }

  const showCheckIcon = () => {
    copybutton.innerHTML = `<svg width="24" height="24" viewBox="0 0 27 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M24 24H0V0H18.4V2.4H2.4V21.6H22.4V12.8H24.8V24H24ZM4.48 11.58L6.287 9.773L11.709 15.195L25.389 1.515L27.2 3.318L11.709 18.809L4.48 11.58Z" fill="#DADADA" fill-opacity="0.8"/>
</svg>

`
  }

  copybutton.addEventListener('click', async () => {
    const textToCopy = aiParagraph.innerText || aiParagraph.textContent || text;
    try {
      await navigator.clipboard.writeText(textToCopy);
      showCheckIcon();
      setTimeout(resetCopyIcon, 1200);
    } catch (err) {
      console.error('Clipboard copy failed', err);
      showCheckIcon();
      setTimeout(resetCopyIcon, 1200);
    }
  })

  ai_response.appendChild(copybutton)
  resetCopyIcon()
}


  const promptbtn = document.querySelectorAll(".prompt-btn") 
  promptbtn.forEach(button =>{
    button.addEventListener('click', ()=>{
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

  chatbtn.addEventListener('click', () =>{
    const raw = chatinput.value || '';
    const promptText = raw.trim();
    if (!promptText) {
      // reset height and ensure button is disabled
      chatinput.value = '';
      chatinput.style.height = 'auto';
      chatbtn.style.opacity = "0.6";
      chatbtn.style.pointerEvents = "none";
      resizeChatTextarea();
      return
    } else {
      sendingprompt(promptText)
    }
  });




  
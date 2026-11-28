const panel=document.getElementById("chatPanel"), launcher=document.getElementById("chatLauncher"), closeChat=document.getElementById("chatClose");
const messages=document.getElementById("chatMessages"), form=document.getElementById("chatForm"), input=document.getElementById("chatInput"), suggestions=document.getElementById("chatSuggestions");
function setChat(open){panel.classList.toggle("open",open);panel.setAttribute("aria-hidden",String(!open));if(open)input.focus();}
launcher.addEventListener("click",()=>setChat(!panel.classList.contains("open")));
closeChat.addEventListener("click",()=>setChat(false));
function addMessage(text,who){const row=document.createElement("div");row.className=`message ${who==="user"?"user-message":"bot-message"}`;if(who!=="user"){const av=document.createElement("div");av.className="message-avatar";av.textContent="✳";row.appendChild(av);}const bubble=document.createElement("div");bubble.className="message-bubble";bubble.textContent=text;row.appendChild(bubble);messages.appendChild(row);messages.scrollTop=messages.scrollHeight;}
async function sendQuestion(question){
  const q=question.trim();if(!q)return;
  suggestions.style.display="none";addMessage(q,"user");input.value="";input.disabled=true;
  const typing=document.createElement("div");typing.className="typing";typing.textContent="Assistant is thinking…";messages.appendChild(typing);messages.scrollTop=messages.scrollHeight;
  try{
    const response=await fetch("https://YOUR-VERCEL-PROJECT.vercel.app/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:q})});
    const data=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(data.error||"The assistant is temporarily unavailable.");
    addMessage(data.answer||"I couldn't find an answer in the CV information.","bot");
  }catch(err){addMessage(`I couldn't reach the AI service. ${err.message} Once the Vercel API is deployed, update the API URL in assets/js/chatbot.js.`,"bot");}
  finally{typing.remove();input.disabled=false;input.focus();}
}
form.addEventListener("submit",e=>{e.preventDefault();sendQuestion(input.value);});
suggestions.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>sendQuestion(b.textContent)));

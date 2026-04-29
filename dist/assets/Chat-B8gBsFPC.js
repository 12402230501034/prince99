import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{f as t,n,p as r,t as i}from"./jsx-runtime-Bak6JHSB.js";import{a,c as o,i as s,p as c,r as l,v as u}from"./firebase-Mnh1UzVo.js";import{n as d,r as f}from"./validators-hUYD_ubi.js";var p=e(r(),1),m=s(l(a),`chatHandler`);async function h(e,t=[],n=null){let r=f(e);if(!r.valid)throw Error(r.error);let i=d(e);try{return u(a).currentUser?(await m({userMessage:i,history:t.map(e=>({role:e.role,content:e.content})),userContext:n||{}})).data.reply:g(i,n)}catch(e){if(console.error(`Chat service error:`,e),e.code===`functions/unauthenticated`)throw Error(`Please sign in to use the chat.`);if(e.code===`functions/resource-exhausted`)throw Error(`You have reached your hourly message limit. Please try again later.`);if(e.code===`functions/invalid-argument`)throw Error(e.message||`Invalid message. Please try again.`);return console.warn(`Cloud Function unavailable, using demo response.`),g(i,n)}}function g(e,t=null){let n=e.toLowerCase(),r=``;if(t?.eligibilityResult){let{eligible:e,inputs:n}=t.eligibilityResult;!e&&n?.age<18?r=`Since you're ${n.age} years old, you'll be eligible to vote in ${18-n.age} year${18-n.age>1?`s`:``}. In the meantime, here's some useful information:\n\n`:e&&n?.residenceStatus===`nri`&&(r=`As an NRI voter, here's what's relevant to you:

`)}if(n.includes(`id`)||n.includes(`document`)||n.includes(`identity`))return`${r}📋 **Accepted Photo ID Documents at Polling Booth:**

• Voter ID Card (EPIC) — most preferred
• Aadhaar Card
• Passport
• Driving Licence
• PAN Card
• MNREGA Job Card
• Bank/Post Office Passbook with photo
• Smart Card issued by RGI under NPR

💡 **Tip:** Carry your Voter ID card as it's the most universally accepted document at all polling stations.`;if(n.includes(`register`)||n.includes(`registration`)||n.includes(`enroll`))return`${r}📝 **How to Register as a Voter:**

1. **Online:** Visit [nvsp.in](https://www.nvsp.in) and fill Form 6
2. **Offline:** Visit your nearest ERO (Electoral Registration Officer) office
3. **Documents needed:**
   • Age proof (birth certificate, school certificate)
   • Address proof (Aadhaar, utility bill, bank statement)
   • Passport-size photograph

⏰ **Timeline:** Registration typically takes 2-4 weeks for verification.

💡 You must be 18+ years old on the qualifying date (January 1st of the year).`;if(n.includes(`evm`)||n.includes(`machine`)||n.includes(`electronic`))return`${r}🗳️ **About Electronic Voting Machines (EVMs):**

• EVMs are standalone, battery-operated devices
• Each EVM can record up to 2,000 votes
• They are **not connected** to any network or internet
• EVMs use a one-time programmable chip that cannot be reprogrammed

**How to vote on an EVM:**
1. The presiding officer will activate the ballot unit
2. Press the blue button next to your chosen candidate
3. A beep and light confirm your vote
4. Check the VVPAT slip (displayed for 7 seconds)

✅ EVMs have been used in India since 1982 and are designed for tamper-proof voting.`;if(n.includes(`nota`)||n.includes(`none of the above`))return`${r}🚫 **About NOTA (None of the Above):**

• NOTA is always the **last option** on the EVM ballot unit
• It was introduced by the Supreme Court in September 2013
• Allows voters to reject all candidates without abstaining
• NOTA votes are counted but **do not affect** the election result
• Even if NOTA gets majority, the candidate with most votes wins

💡 Exercising NOTA is a democratic right — it sends a message to political parties about voter dissatisfaction.`;if(n.includes(`booth`)||n.includes(`polling`)||n.includes(`station`))return`${r}🏛️ **Polling Booth Procedure:**

1. **Queue up** at your designated polling station
2. **Show your ID** to the polling officer
3. **Sign/thumbprint** the register
4. **Receive ink mark** on your left index finger
5. **Enter the voting compartment** (private)
6. **Press your choice** on the EVM
7. **Verify** VVPAT slip (7 seconds)
8. **Exit** the booth

⏰ **Polling hours:** Usually 7:00 AM to 6:00 PM
📍 **Find your booth:** Visit voters.eci.gov.in

💡 If you're in the queue before 6 PM, you **will** be allowed to vote.`;if(n.includes(`eligible`)||n.includes(`age`)||n.includes(`can i vote`)){if(t?.eligibilityResult){let{eligible:e,reason:n,details:r}=t.eligibilityResult;return`Based on the eligibility check you completed earlier:\n\n${e?`✅`:`❌`} **${n}**\n\n${r}\n\nWould you like to know more about the voter registration process or what documents you'll need?`}return`To check your voter eligibility, you need to be:

• 🇮🇳 An **Indian citizen**
• 🎂 At least **18 years old** on the qualifying date (January 1st)
• 📍 A **resident** of the constituency where you want to vote

Use our **Eligibility Checker** tool for a quick check, or ask me specific questions!`}let i=t?.displayName?.split(` `)[0];return`🗳️ **${i?`Hello, ${i}! `:``}Welcome to CivicEdge!**

I can help you with:
• **Voter Registration** — How to register and required documents
• **Polling Booth** — What to expect on election day
• **EVM & VVPAT** — How electronic voting works
• **Eligibility** — Check if you can vote
• **NOTA** — Understanding the "None of the Above" option
• **Election Phases** — Timeline and important dates

Try asking me something like:
_"What documents do I need to vote?"_ or _"How do I register as a voter?"_

I'm here to make voting easy and accessible for everyone! 🇮🇳`}function _(e,t=null){let[r,i]=(0,p.useState)([]),[a,s]=(0,p.useState)(!1),[l,u]=(0,p.useState)(null),d=(0,p.useRef)(null),f=(0,p.useRef)(r);f.current=r,(0,p.useEffect)(()=>{e?.uid?m(e.uid):i([])},[e?.uid]),(0,p.useEffect)(()=>{d.current?.scrollIntoView({behavior:`smooth`})},[r]);async function m(e){try{let t=await o(e);t.length>0&&i(t.map(e=>({role:e.role,content:e.content,timestamp:e.timestamp})))}catch(e){console.error(`Error loading chat history:`,e)}}let g=(0,p.useCallback)(()=>!e&&!t?null:{displayName:e?.displayName||null,isFirstTimeVoter:t?.isFirstTimeVoter??null,eligibilityResult:t?.eligibilityResult||null},[e,t]);return{messages:r,isLoading:a,error:l,sendMessage:(0,p.useCallback)(async e=>{if(!e.trim())return;u(null);let t={role:`user`,content:e,timestamp:new Date};i(e=>[...e,t]),s(!0);try{let t={role:`model`,content:await h(e,f.current.map(e=>({role:e.role,content:e.content})),g()),timestamp:new Date};i(e=>[...e,t]),c(n.CHAT_MESSAGE_SENT,{message_length:e.length})}catch(e){u(e.message),i(e=>e.slice(0,-1))}finally{s(!1)}},[g]),clearChat:(0,p.useCallback)(()=>{i([]),u(null)},[]),messagesEndRef:d}}var v=i();function y({user:e,userData:n,onSignIn:r}){let{messages:i,isLoading:a,error:o,sendMessage:s,clearChat:c,messagesEndRef:l}=_(e,n),[u,d]=(0,p.useState)(``),[f,m]=(0,p.useState)(!1),h=(0,p.useRef)(null),g=(0,p.useRef)(null);(0,p.useEffect)(()=>{h.current?.focus();let e=window.SpeechRecognition||window.webkitSpeechRecognition;e&&(g.current=new e,g.current.continuous=!1,g.current.interimResults=!1,g.current.onresult=e=>{let t=e.results[0][0].transcript;d(t),m(!1)},g.current.onerror=e=>{console.error(`Speech recognition error:`,e.error),m(!1)},g.current.onend=()=>{m(!1)})},[]);let y=()=>{f?(g.current?.stop(),m(!1)):(g.current?.start(),m(!0))},S=e=>{e.preventDefault(),!(!u.trim()||a)&&(s(u.trim()),d(``))},C=e=>{a||s(e)};return e?(0,v.jsxs)(`div`,{className:`chat-page`,children:[(0,v.jsxs)(`div`,{className:`chat-header`,children:[(0,v.jsxs)(`div`,{className:`chat-header-info`,children:[(0,v.jsx)(`div`,{className:`chat-header-avatar`,"aria-hidden":`true`,children:`🗳️`}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`h1`,{className:`chat-header-title`,children:`CivicEdge AI`}),(0,v.jsxs)(`span`,{className:`chat-header-status`,children:[(0,v.jsx)(`span`,{className:`status-dot`,"aria-hidden":`true`}),`Online — Powered by Gemini`]})]})]}),i.length>0&&(0,v.jsx)(`button`,{className:`btn btn-ghost btn-sm`,onClick:c,"aria-label":`Clear chat history`,children:`Clear Chat`})]}),(0,v.jsxs)(`div`,{className:`chat-messages`,role:`log`,"aria-live":`polite`,"aria-label":`Chat messages`,children:[i.length===0?(0,v.jsxs)(`div`,{className:`chat-welcome animate-fadeIn`,children:[(0,v.jsx)(`div`,{className:`chat-welcome-icon`,"aria-hidden":`true`,children:`🗳️`}),(0,v.jsxs)(`h2`,{className:`chat-welcome-title`,children:[`Hello, `,e.displayName?.split(` `)[0]||`there`,`!`]}),(0,v.jsx)(`p`,{className:`chat-welcome-text`,children:`I am your AI election assistant. Ask me anything about Indian elections, voting procedures, eligibility, or documents.`}),(0,v.jsx)(`div`,{className:`chat-suggestions`,children:[`What documents do I need to vote?`,`How do I register as a voter?`,`What is NOTA?`,`How does an EVM work?`].map((e,t)=>(0,v.jsx)(`button`,{className:`chat-suggestion`,onClick:()=>C(e),id:`suggestion-${t}`,children:e},t))})]}):(0,v.jsx)(v.Fragment,{children:i.map((e,t)=>(0,v.jsxs)(`div`,{className:`chat-bubble ${e.role===`user`?`chat-bubble-user`:`chat-bubble-model`} animate-fadeInUp`,style:{animationDelay:`${t*.05}s`},children:[e.role===`model`&&(0,v.jsx)(`div`,{className:`chat-bubble-avatar`,"aria-hidden":`true`,children:`🗳️`}),(0,v.jsx)(`div`,{className:`chat-bubble-content`,children:(0,v.jsx)(`div`,{className:`chat-bubble-text`,dangerouslySetInnerHTML:{__html:x(b(e.content))}})})]},t))}),a&&(0,v.jsxs)(`div`,{className:`chat-bubble chat-bubble-model animate-fadeIn`,children:[(0,v.jsx)(`div`,{className:`chat-bubble-avatar`,"aria-hidden":`true`,children:`🗳️`}),(0,v.jsx)(`div`,{className:`chat-bubble-content`,children:(0,v.jsxs)(`div`,{className:`chat-typing`,"aria-label":`CivicEdge is typing`,children:[(0,v.jsx)(`span`,{className:`chat-typing-dot`}),(0,v.jsx)(`span`,{className:`chat-typing-dot`}),(0,v.jsx)(`span`,{className:`chat-typing-dot`})]})})]}),o&&(0,v.jsxs)(`div`,{className:`chat-error animate-fadeIn`,role:`alert`,children:[(0,v.jsx)(`span`,{"aria-hidden":`true`,children:`⚠️`}),` `,o]}),(0,v.jsx)(`div`,{ref:l})]}),(0,v.jsx)(`form`,{className:`chat-input-bar`,onSubmit:S,children:(0,v.jsxs)(`div`,{className:`chat-input-container`,children:[(0,v.jsx)(`button`,{type:`button`,className:`chat-mic-btn ${f?`listening`:``}`,onClick:y,"aria-label":f?`Stop listening`:`Start voice input`,title:`Voice input`,children:(0,v.jsx)(`span`,{"aria-hidden":`true`,children:f?`🔴`:`🎤`})}),(0,v.jsx)(`input`,{ref:h,type:`text`,className:`chat-input`,value:u,onChange:e=>d(e.target.value),placeholder:`Ask about elections, voting, registration...`,maxLength:t.MAX_MESSAGE_LENGTH,disabled:a||f,"aria-label":`Type your message`,id:`chat-input`}),(0,v.jsxs)(`span`,{className:`chat-char-count`,"aria-hidden":`true`,children:[u.length,`/`,t.MAX_MESSAGE_LENGTH]}),(0,v.jsx)(`button`,{type:`submit`,className:`chat-send-btn`,disabled:!u.trim()||a||f,"aria-label":`Send message`,id:`chat-send`,children:(0,v.jsx)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,"aria-hidden":`true`,children:(0,v.jsx)(`path`,{d:`M2.01 21L23 12 2.01 3 2 10l15 2-15 2z`,fill:`currentColor`})})})]})})]}):(0,v.jsx)(`div`,{className:`chat-auth-gate page-container animate-fadeIn`,children:(0,v.jsxs)(`div`,{className:`chat-auth-content`,children:[(0,v.jsx)(`div`,{className:`chat-auth-icon`,"aria-hidden":`true`,children:`💬`}),(0,v.jsx)(`h1`,{className:`chat-auth-title`,children:`AI Election Assistant`}),(0,v.jsx)(`p`,{className:`chat-auth-description`,children:`Sign in to chat with our AI-powered election assistant. Ask any question about voting, registration, documents, or election procedures.`}),(0,v.jsx)(`button`,{className:`btn btn-primary btn-lg`,onClick:r,id:`chat-sign-in`,children:`Sign In to Start Chatting`})]})})}function b(e){return typeof e==`string`?e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#x27;`):``}function x(e){return e.replace(/\*\*(.*?)\*\*/g,`<strong>$1</strong>`).replace(/\*(.*?)\*/g,`<em>$1</em>`).replace(/^• /gm,`<span class="bullet">•</span> `).replace(/^- /gm,`<span class="bullet">•</span> `).replace(/\n/g,`<br/>`)}export{y as default};
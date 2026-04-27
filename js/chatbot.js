/**
 * Ask CineAR Chatbot Logic
 * Frontend-only demo with predefined Q&A and keyword matching.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Chatbot HTML Injection
    const chatbotHTML = `
        <div class="chatbot-container">
            <div id="chatbot-launcher" class="chatbot-launcher">
                <svg viewBox="0 0 24 24"><path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M12,6A6,6 0 0,1 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6M12,8A4,4 0 0,0 8,12A4,4 0 0,0 12,16A4,4 0 0,0 16,12A4,4 0 0,0 12,8Z"/></svg>
            </div>
            
            <div id="chatbot-panel" class="chatbot-panel">
                <div class="chat-header">
                    <div class="chat-header-info">
                        <div class="chat-header-icon">
                            <svg viewBox="0 0 24 24"><path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M12,6A6,6 0 0,1 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6M12,8A4,4 0 0,0 8,12A4,4 0 0,0 12,16A4,4 0 0,0 16,12A4,4 0 0,0 12,8Z"/></svg>
                        </div>
                        <div class="chat-header-title">
                            <h4>Ask CineAR</h4>
                            <span>AI Assistant Online</span>
                        </div>
                    </div>
                    <button id="close-chat" class="close-chat">&times;</button>
                </div>
                
                <div id="chat-messages" class="chat-messages">
                    <div class="message bot">
                        Hi, I’m Ask CineAR. I can explain the project, research components, technologies, evaluation, and documents.
                        <div class="quick-questions">
                            <button class="quick-btn" data-question="What is CineAR?">What is CineAR?</button>
                            <button class="quick-btn" data-question="What are the 3 components?">What are the 3 components?</button>
                            <button class="quick-btn" data-question="What technologies are used?">What technologies are used?</button>
                            <button class="quick-btn" data-question="How does the system work?">How does the system work?</button>
                            <button class="quick-btn" data-question="What is Dassanayake B.A.’s component?">What is Dassanayake B.A.’s component?</button>
                            <button class="quick-btn" data-question="How was testing done?">How was testing done?</button>
                            <button class="quick-btn" data-question="Who are the team members?">Who are the team members?</button>
                            <button class="quick-btn" data-question="What documents are available?">What documents are available?</button>
                        </div>
                    </div>
                </div>

                <div id="typing-indicator" class="typing">
                    <span></span><span></span><span></span>
                </div>
                
                <div class="chat-input-area">
                    <input type="text" id="chat-input" placeholder="Type a question...">
                    <button id="send-chat" class="send-btn">
                        <svg viewBox="0 0 24 24"><path d="M2,21L23,12L2,3V10L17,12L2,14V21Z"/></svg>
                    </button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', chatbotHTML);

    // 2. Variables
    const launcher = document.getElementById('chatbot-launcher');
    const panel = document.getElementById('chatbot-panel');
    const closeBtn = document.getElementById('close-chat');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-chat');
    const messagesContainer = document.getElementById('chat-messages');
    const typingIndicator = document.getElementById('typing-indicator');
    const CHAT_ENDPOINT = 'https://qvgr7l2s-8000.asse.devtunnels.ms/chat';

    // 3. Functions
    const toggleChat = () => panel.classList.toggle('active');

    const formatBotText = (text) => {
        if (!text) return '';
        const escaped = text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
        const bolded = escaped.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
        return bolded.replace(/\r?\n/g, '<br>');
    };

    const addMessage = (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}`;
        if (sender === 'bot') {
            msgDiv.innerHTML = formatBotText(text);
        } else {
            msgDiv.innerText = text;
        }
        messagesContainer.appendChild(msgDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    };

    const handleUserMessage = () => {
        const text = chatInput.value.trim();
        if (!text) return;

        addMessage(text, 'user');
        chatInput.value = '';

        typingIndicator.style.display = 'flex';
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        fetch(CHAT_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ question: text })
        })
            .then(async res => {
                const contentType = res.headers.get('content-type') || '';
                const bodyText = await res.text();

                let reply = bodyText;
                if (contentType.includes('application/json')) {
                    try {
                        const json = JSON.parse(bodyText);
                        reply = json.answer || json.response || json.reply || JSON.stringify(json);
                    } catch (parseError) {
                        reply = bodyText;
                    }
                }

                typingIndicator.style.display = 'none';
                addMessage(reply, 'bot');
            })
            .catch(err => {
                console.error('Chat API Error:', err);
                typingIndicator.style.display = 'none';
                addMessage("Ask CineAR is temporarily unavailable. Please try again later.", 'bot');
            });
    };

    // 4. Event Listeners
    launcher.addEventListener('click', toggleChat);
    closeBtn.addEventListener('click', toggleChat);

    sendBtn.addEventListener('click', handleUserMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleUserMessage();
    });

    // Handle Quick Buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('quick-btn')) {
            const question = e.target.getAttribute('data-question');
            chatInput.value = question;
            handleUserMessage();
        }
    });
});

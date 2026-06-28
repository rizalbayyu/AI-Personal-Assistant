document.addEventListener('DOMContentLoaded', () => {
  const chatForm = document.getElementById('chat-form');
  const userInput = document.getElementById('user-input');
  const chatBox = document.getElementById('chat-box');
  const modelSelect = document.getElementById('model-select');

  // Store the conversation history for context
  let conversationHistory = [];

  // Helper function to create and append message elements
  function appendMessage(role, text) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', role); // Add classes for styling (e.g., .message.user, .message.model)
    
    if (role === 'model') {
      messageDiv.innerHTML = marked.parse(text);
    } else {
      messageDiv.textContent = text;
    }

    chatBox.appendChild(messageDiv);
    
    // Auto-scroll to the bottom
    chatBox.scrollTop = chatBox.scrollHeight;
    
    return messageDiv;
  }

  chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const text = userInput.value.trim();
    if (!text) return;

    // 1. Add the user's message to the chat box
    appendMessage('user', text);
    userInput.value = '';

    // 2. Add to conversation history
    conversationHistory.push({ role: 'user', text: text });

    // 3. Show a temporary "Thinking..." bot message
    const thinkingIndicator = appendMessage('model', 'Thinking...');

    try {
      const selectedModel = modelSelect.value;
      const provider = selectedModel.includes('claude') ? 'claude' : 'gemini';

      // 4. Send the user's message as a POST request to /api/chat
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          conversation: conversationHistory,
          model: selectedModel,
          provider: provider
        })
      });

      if (!response.ok) {
        throw new Error('Server responded with an error.');
      }

      const data = await response.json();

      // 5. Replace the "Thinking..." message with the AI's reply
      if (data && data.result) {
        thinkingIndicator.innerHTML = marked.parse(data.result);
        // Add model's response to history
        conversationHistory.push({ role: 'model', text: data.result });
      } else {
        thinkingIndicator.textContent = 'Sorry, no response received.';
      }
    } catch (error) {
      console.error('Error during chat API call:', error);
      // 6. If an error occurs, show "Failed to get response from server."
      thinkingIndicator.textContent = 'Failed to get response from server.';
    }
  });
});

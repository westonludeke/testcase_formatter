// Get DOM elements
const inputArea = document.getElementById('input-area');
const outputArea = document.getElementById('output-area');
const processBtn = document.getElementById('process-btn');
const copyBtn = document.getElementById('copy-btn');
const clearBtn = document.getElementById('clear-btn');

// Process button click handler
processBtn.addEventListener('click', async () => {
    const input = inputArea.value.trim();
    
    if (!input) {
        outputArea.value = '';
        return;
    }
    
    // Disable button and show loading state
    processBtn.disabled = true;
    processBtn.textContent = 'Processing...';
    
    try {
        const response = await fetch('/api/transform', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ input }),
        });
        
        if (!response.ok) {
            throw new Error('Failed to transform test cases');
        }
        
        const data = await response.json();
        outputArea.value = data.output;
    } catch (error) {
        console.error('Error:', error);
        outputArea.value = 'Error: Failed to process test cases. Please try again.';
    } finally {
        // Re-enable button
        processBtn.disabled = false;
        processBtn.textContent = 'Process';
    }
});

// Copy button click handler
copyBtn.addEventListener('click', async () => {
    const output = outputArea.value;
    
    if (!output) {
        return;
    }
    
    try {
        await navigator.clipboard.writeText(output);
        
        // Visual feedback
        const originalText = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        copyBtn.style.backgroundColor = '#218838';
        
        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.style.backgroundColor = '';
        }, 2000);
    } catch (err) {
        console.error('Failed to copy text:', err);
        // Fallback for older browsers
        outputArea.select();
        document.execCommand('copy');
    }
});

// Clear button click handler
clearBtn.addEventListener('click', () => {
    inputArea.value = '';
    outputArea.value = '';
    inputArea.focus();
});


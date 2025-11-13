const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Transformation function
function transformTestCases(input) {
    if (!input || !input.trim()) {
        return '';
    }
    
    const lines = input.split('\n');
    const transformedLines = [];
    
    for (let line of lines) {
        // Skip empty lines
        if (!line.trim()) {
            transformedLines.push('');
            continue;
        }
        
        // Try Python format: test.assert_equals(function(args), expected)
        const pythonMatch = line.match(/test\.assert_equals\s*\((.*?),\s*(.*?)\)/);
        if (pythonMatch) {
            const functionCall = pythonMatch[1].trim();
            const expected = pythonMatch[2].trim();
            const transformed = `print(${functionCall} == ${expected})`;
            transformedLines.push(transformed);
            continue;
        }
        
        // Try JavaScript format: Test.assertApproxEquals(calculate.evaluate('127'), 127);
        const jsMatch = line.match(/Test\.assertApproxEquals\s*\((.*?),\s*(.*?)\)\s*;?/);
        if (jsMatch) {
            const functionCall = jsMatch[1].trim();
            const expected = jsMatch[2].trim();
            // Remove trailing semicolon from expected if present
            const cleanExpected = expected.replace(/;?\s*$/, '');
            const transformed = `console.log(${functionCall}); // ${cleanExpected});`;
            transformedLines.push(transformed);
            continue;
        }
        
        // If no match, keep the original line
        transformedLines.push(line);
    }
    
    // Join lines and remove leading spaces from each line
    const result = transformedLines.map(line => line.replace(/^\s+/, '')).join('\n');
    
    return result;
}

// API endpoint for processing test cases
app.post('/api/transform', (req, res) => {
    try {
        const { input } = req.body;
        
        if (!input) {
            return res.status(400).json({ error: 'Input is required' });
        }
        
        const transformed = transformTestCases(input);
        
        res.json({ output: transformed });
    } catch (error) {
        console.error('Error transforming test cases:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


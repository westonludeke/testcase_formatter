# CodeWars Test Case Formatter

A full-stack web application that transforms Codewars test cases into a format suitable for local testing.

## Features

- **Python Test Case Transformation**: Converts `test.assert_equals()` format to `print()` statements
- **JavaScript Test Case Transformation**: Converts `Test.assertApproxEquals()` format to `console.log()` statements
- **Copy to Clipboard**: One-click copy functionality for transformed test cases
- **Clean Interface**: Modern, responsive UI with gradient design

## Local Development

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:3000`

## Deployment to Railway

### Step 1: Prepare Your Repository

1. Initialize a git repository (if not already done):
```bash
git init
git add .
git commit -m "Initial commit"
```

2. Push to GitHub:
```bash
git remote add origin <your-github-repo-url>
git push -u origin main
```

### Step 2: Deploy to Railway

1. Go to [Railway](https://railway.app) and sign in
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Choose your repository
5. Railway will automatically detect the Node.js application and deploy it

### Step 3: Configure Environment Variables (if needed)

Railway will automatically:
- Detect the Node.js runtime
- Install dependencies from `package.json`
- Start the application using the `start` script
- Assign a port via the `PORT` environment variable

The application will be available at the Railway-provided URL.

## Usage

1. Paste your Codewars test cases into the input area
2. Click the "Process" button to transform them
3. Review the transformed output
4. Click "Copy" to copy the transformed test cases to your clipboard
5. Paste into your local `.py` or `.js` file for testing

## Example Transformations

### Python Format
**Input:**
```
test.assert_equals(double_char("String"),"SSttrriinngg")
test.assert_equals(double_char("Hello World"),"HHeelllloo  WWoorrlldd")
```

**Output:**
```
print(double_char("String") == "SSttrriinngg")
print(double_char("Hello World") == "HHeelllloo  WWoorrlldd")
```

### JavaScript Format
**Input:**
```
Test.assertApproxEquals(calculate.evaluate('127'), 127);
Test.assertApproxEquals(calculate.evaluate('2 + 3'), 5);
```

**Output:**
```
console.log(calculate.evaluate('127')); // 127);
console.log(calculate.evaluate('2 + 3')); // 5);
```

## Technology Stack

- **Backend**: Node.js with Express
- **Frontend**: HTML, CSS, JavaScript
- **Deployment**: Railway

## License

MIT


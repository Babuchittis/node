// This file uses:

// Global Objects: __dirname
// Standard Module: fs
// Custom Module: exports a function to retrieve tasks

const fs = require('fs');
const path = require('path');
// Build complete file path using global object __dirname
const filePath = path.join(__dirname, 'data.json');

function getTasks() {
  try {
    // Read the file synchronously
    const data = fs.readFileSync(filePath, 'utf8');
    // Parse the JSON data and return it
    return JSON.parse(data);
  } catch (err) {
    // If there's an error (e.g., file doesn't exist), return an empty array
    console.error('Error reading tasks:', err);
    return [];
  }
}

// Export the getTasks function for use in other modules
module.exports = getTasks;

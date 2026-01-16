
const fs = require('fs');
const content = fs.readFileSync('/home/tharun-varshan-s/organ-donation-system-tharun/frontend/src/components/AdminDashboard.jsx', 'utf8');

// Find all JSX tags starting with uppercase letter
const tags = content.match(/<([A-Z][a-zA-Z0-9]*)/g) || [];
const components = [...new Set(tags.map(t => t.slice(1)))];

// Find all imports
const imports = [];
const importMatches = content.match(/import\s+{([^}]+)}\s+from\s+['"]([^'"]+)['"]/g) || [];
importMatches.forEach(m => {
    const parts = m.match(/import\s+{([^}]+)}\s+from\s+['"]([^'"]+)['"]/);
    if (parts) {
        const namedImports = parts[1].split(',').map(i => i.trim().split(/\s+as\s+/)[0]);
        imports.push(...namedImports);
    }
});

const definedComponents = content.match(/const\s+([A-Z][a-zA-Z0-9]*)\s*=/g) || [];
const localComponents = definedComponents.map(c => c.match(/const\s+([A-Z][a-zA-Z0-9]*)/)[1]);

const missing = components.filter(c => !imports.includes(c) && !localComponents.includes(c) && c !== 'Icon' && c !== 'AdminDashboard');

console.log('Components used:', components);
console.log('Imports found:', imports);
console.log('Local components:', localComponents);
console.log('MISSING:', missing);

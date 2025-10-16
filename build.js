const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Simple minification functions (in production, you'd use proper minifiers)
function minifyCSS(css) {
    return css
        .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
        .replace(/\s+/g, ' ') // Collapse whitespace
        .replace(/;\s*/g, ';') // Remove spaces after semicolons
        .replace(/:\s+/g, ':') // Remove spaces after colons
        .replace(/\s*{\s*/g, '{') // Clean around braces
        .replace(/;\s*}/g, '}') // Remove trailing semicolons before closing braces
        .trim();
}

function minifyJS(js) {
    return js
        .replace(/\/\*[\s\S]*?\*\//g, '') // Remove block comments
        .replace(/\/\/.*$/gm, '') // Remove line comments
        .replace(/\s+/g, ' ') // Collapse whitespace
        .replace(/\s*([=+\-*\/<>!&|{}[\]();,:])\s*/g, '$1') // Clean around operators
        .trim();
}

function buildCSS() {
    const cssFiles = [
        'src/core/reset.css',
        'src/core/base.css',
        'src/core/typography.css',
        'src/core/animation-gpu.css',
        'src/components/navbar.css',
        'src/components/button.css',
        'src/components/card.css',
        'src/components/hero.css',
        'src/components/section.css',
        'src/components/utilities.css',
        'src/themes/default.css'
    ];

    let combinedCSS = '';
    
    cssFiles.forEach(file => {
        if (fs.existsSync(file)) {
            combinedCSS += fs.readFileSync(file, 'utf8') + '\n';
        }
    });

    const minified = minifyCSS(combinedCSS);
    
    // Ensure build directory exists
    if (!fs.existsSync('build')) {
        fs.mkdirSync('build', { recursive: true });
    }
    
    fs.writeFileSync('build/magic-ui.min.css', minified);
    console.log('✅ CSS built: build/magic-ui.min.css');
}

function buildJS() {
    const jsFiles = [
        'js/scroll-control.js',
        'js/auto-selector.js',
        'js/magic-api.js'
    ];

    let combinedJS = '';
    
    jsFiles.forEach(file => {
        if (fs.existsSync(file)) {
            combinedJS += fs.readFileSync(file, 'utf8') + '\n';
        }
    });

    const minified = minifyJS(combinedJS);
    fs.writeFileSync('build/magic-ui.min.js', minified);
    console.log('✅ JS built: build/magic-ui.min.js');
}

function createDemo() {
    const demoHTML = `<!DOCTYPE html>
<html lang="en" data-theme="default">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Magic UI Framework Demo</title>
    <link rel="stylesheet" href="../build/magic-ui.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>
    <!-- Navbar -->
    <nav class="navbar">
        <div class="navbar-brand">MagicUI</div>
        <ul class="navbar-menu">
            <li><a href="#home">Home</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#demo">Demo</a></li>
        </ul>
    </nav>

    <!-- Hero Section -->
    <section class="hero" id="home">
        <div class="hero-content">
            <h1>Magic UI Framework</h1>
            <p>GPU-optimized liquid design with auto-selector and theme system. Build beautiful interfaces faster.</p>
            <button class="magic-btn">Get Started</button>
            <button class="magic-btn" onclick="MagicUI.setTheme('neon')">Neon Theme</button>
            <button class="magic-btn" onclick="MagicUI.setTheme('light-gray')">Light Theme</button>
            <button class="magic-btn" onclick="MagicUI.setTheme('default')">Default</button>
        </div>
    </section>

    <!-- Features Section -->
    <section class="section bg-accent" id="features">
        <h2 class="section-title">Features</h2>
        <div class="card-grid">
            <div class="liquid-card">
                <div class="feature-icon">⚡</div>
                <h3>GPU Accelerated</h3>
                <p>Hardware-optimized animations and transitions for buttery smooth performance.</p>
            </div>
            <div class="liquid-card">
                <div class="feature-icon">🎨</div>
                <h3>Auto Theming</h3>
                <p>Dynamic theme system with built-in neon and light gray variants.</p>
            </div>
            <div class="liquid-card">
                <div class="feature-icon">🔗</div>
                <h3>Auto Selector</h3>
                <p>Automatically maps existing classes to Magic UI components.</p>
            </div>
        </div>
    </section>

    <!-- Demo Section -->
    <section class="section" id="demo">
        <h2 class="section-title">Live Demo</h2>
        <div class="card-grid">
            <div class="card">
                <h3>Auto-mapped Card</h3>
                <p>This card automatically gets Magic UI styles through auto-selector.</p>
                <button class="btn">Auto-mapped Button</button>
            </div>
            <div class="panel">
                <h3>Auto-mapped Panel</h3>
                <p>This panel is automatically styled through class detection.</p>
                <input type="text" class="field" placeholder="Auto-styled input">
            </div>
        </div>
    </section>

    <script src="../build/magic-ui.min.js"></script>
    <script>
        // Demo of API usage
        setTimeout(() => {
            MagicUI.updateRoot('--orange', '#FF6B00');
        }, 3000);
    </script>
</body>
</html>`;

    if (!fs.existsSync('demo')) {
        fs.mkdirSync('demo', { recursive: true });
    }
    
    fs.writeFileSync('demo/index.html', demoHTML);
    console.log('✅ Demo created: demo/index.html');
}

function createZip() {
    // This would use the archiver package in a real scenario
    console.log('📦 ZIP creation would use archiver package');
    console.log('   Run: npm install archiver');
}

// Main build process
console.log('🚀 Building Magic UI Framework v1.0.0...');

buildCSS();
buildJS();
createDemo();

if (process.argv.includes('--zip')) {
    createZip();
}

console.log('🎉 Magic UI Framework build complete!');

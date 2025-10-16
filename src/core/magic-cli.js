#!/usr/bin/env node

import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

class MagicThemeEngine {
  constructor(tokensPath) {
    this.tokens = JSON.parse(readFileSync(tokensPath, 'utf8'));
  }

  generateCSSTheme(themeName = 'default') {
    const { colors, typography, motion, shapes } = this.tokens.magic;
    
    return `/* Magic UI Theme: ${themeName} */
:root {
  /* Colors */
  ${this.generateColorVariables(colors)}
  
  /* Typography */
  ${this.generateTypographyVariables(typography)}
  
  /* Motion */
  ${this.generateMotionVariables(motion)}
  
  /* Shapes */
  ${this.generateShapeVariables(shapes)}
}`;
  }

  generateColorVariables(colors) {
    let css = '';
    Object.entries(colors).forEach(([category, shades]) => {
      Object.entries(shades).forEach(([shade, value]) => {
        css += `  --magic-${category}-${shade}: ${value};\n`;
      });
    });
    return css;
  }

  generateAndroidTheme() {
    const { colors } = this.tokens.magic;
    let xml = `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n`;
    
    Object.entries(colors.primary).forEach(([shade, value]) => {
      xml += `  <color name="magic_primary_${shade}">${value}</color>\n`;
    });
    
    xml += `</resources>`;
    return xml;
  }

  generateSwiftUITheme() {
    const { colors } = this.tokens.magic;
    let swift = `import SwiftUI\n\npublic extension Color {\n`;
    
    Object.entries(colors.primary).forEach(([shade, value]) => {
      const colorName = `magicPrimary${shade.toUpperCase()}`;
      swift += `  static let ${colorName} = Color(hex: "${value}")\n`;
    });
    
    swift += `}\n\npublic extension UIColor {\n`;
    Object.entries(colors.primary).forEach(([shade, value]) => {
      const colorName = `magicPrimary${shade.toUpperCase()}`;
      swift += `  static let ${colorName} = UIColor(hex: "${value}")\n`;
    });
    
    swift += `}`;
    return swift;
  }
}

// CLI Implementation
const engine = new MagicThemeEngine('./magic.tokens.json');
const outputDir = './dist';

mkdirSync(outputDir, { recursive: true });

writeFileSync(join(outputDir, 'theme.css'), engine.generateCSSTheme());
writeFileSync(join(outputDir, 'colors.xml'), engine.generateAndroidTheme());
writeFileSync(join(outputDir, 'MagicTheme.swift'), engine.generateSwiftUITheme());

console.log('🎨 Magic UI themes generated successfully!');

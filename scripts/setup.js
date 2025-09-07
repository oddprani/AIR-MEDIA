#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Global News Platform...\n');

// Check if package.json exists
if (!fs.existsSync('package.json')) {
  console.error('❌ package.json not found. Please run this script from the project root.');
  process.exit(1);
}

try {
  // Install dependencies
  console.log('📦 Installing dependencies...');
  execSync('npm install', { stdio: 'inherit' });
  
  // Generate Prisma client
  console.log('\n🗄️  Setting up database...');
  execSync('npx prisma generate', { stdio: 'inherit' });
  
  // Check if .env.local exists
  if (!fs.existsSync('.env.local')) {
    console.log('\n⚠️  .env.local not found. Please create it with your API keys:');
    console.log('   Copy env.example to .env.local and fill in your API keys');
    console.log('   - NEWS_API_KEY: Get from https://newsapi.org/');
    console.log('   - OPENAI_API_KEY: Get from https://platform.openai.com/');
    console.log('   - DATABASE_URL: Your PostgreSQL connection string');
  }
  
  console.log('\n✅ Setup complete!');
  console.log('\nNext steps:');
  console.log('1. Create .env.local with your API keys');
  console.log('2. Set up your PostgreSQL database');
  console.log('3. Run: npx prisma db push');
  console.log('4. Run: npm run dev');
  console.log('\n🌍 Happy coding!');
  
} catch (error) {
  console.error('\n❌ Setup failed:', error.message);
  process.exit(1);
} 
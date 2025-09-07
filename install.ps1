Write-Host "Installing dependencies for Global News Platform..." -ForegroundColor Green
Write-Host ""

Write-Host "Installing npm packages..." -ForegroundColor Yellow
npm install

Write-Host ""
Write-Host "Generating Prisma client..." -ForegroundColor Yellow
npx prisma generate

Write-Host ""
Write-Host "Setup complete! Next steps:" -ForegroundColor Green
Write-Host "1. Create .env.local with your API keys:" -ForegroundColor White
Write-Host "   GOOGLE_AI_API_KEY=AIzaSyCNc32Nrw_m5XPvc_vdWvznEhIGDFFV1ks" -ForegroundColor Cyan
Write-Host "   NEWS_API_KEY=your_news_api_key_here" -ForegroundColor White
Write-Host "   DATABASE_URL=your_postgresql_connection_string" -ForegroundColor White
Write-Host "2. Set up your PostgreSQL database" -ForegroundColor White
Write-Host "3. Run: npx prisma db push" -ForegroundColor White
Write-Host "4. Run: npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "🌍 Happy coding with Gemini AI!" -ForegroundColor Green
Write-Host ""
Write-Host "Press any key to exit..." -ForegroundColor Cyan
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown") 
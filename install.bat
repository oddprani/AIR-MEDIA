@echo off
echo Installing dependencies for Global News Platform...
echo.

echo Installing npm packages...
npm install

echo.
echo Generating Prisma client...
npx prisma generate

echo.
echo Setup complete! Next steps:
echo 1. Create .env.local with your API keys:
echo    GOOGLE_AI_API_KEY=AIzaSyCNc32Nrw_m5XPvc_vdWvznEhIGDFFV1ks
echo    NEWS_API_KEY=your_news_api_key_here
echo    DATABASE_URL=your_postgresql_connection_string
echo 2. Set up your PostgreSQL database
echo 3. Run: npx prisma db push
echo 4. Run: npm run dev
echo.
echo Happy coding with Gemini AI!
echo.
echo Press any key to exit...
pause >nul 
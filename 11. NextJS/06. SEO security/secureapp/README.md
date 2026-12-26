# Production Build

- npm run dev: Starts Development Server
- npm run build: Geberates Production Build (Optimized)
- npm run start: Starts Prodcution Server
- npm run lint: Checks Code Quality

```bash
npx tsc --noEmit
#  this checks typescript types without generating JS files

npm run lint
#  fix any reported errors

npm install
#  Check Dependencies

npm run build
# Generate Production build
#  you can see .next folder where all optimized files stored.

npm run start
# check output in browser
```
# Deploy Application on Vercel

- npm install -g vercel
- vercel login
- login complete from broswer and again back here to cli
- run command: vercel
- it will ask you to give project name: select enter it will take default value
- go with default value and check the deployed link
- your next js application will be deployed.

## Environment Variables

- .env -> Default Environment Variables
- .env.local -> Local Development Configurations
- .env.development -> Development Specific Configuration
- .env.production -> Production Specific Configuration
- .env.test -> Testing Specific Configuration
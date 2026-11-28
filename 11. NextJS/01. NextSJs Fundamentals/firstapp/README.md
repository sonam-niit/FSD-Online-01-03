# Create Next JS Application

```bash
node -v
npm -v
npx -v
# verify above all

npx create-next-app@latest firstapp --typescript
#  this will create next app

cd firstapp
npm run dev
```
- check in browser:  http://localhost:3000
## Implement CSS

```bash
npm install tailwindcss @tailwindcss/postcss postcss
```

- create file postcss.config.mjs and add below code

```mjs
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

- open globals.css and include this line
- @import "tailwindcss";
- - just apply the tailwinf and post css classes and check the output
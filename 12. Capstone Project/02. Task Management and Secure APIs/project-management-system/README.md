## Getting Started

```bash
npx create-next-app@latest project-management-system --typescript
cd project-management-system

npm i mongoose jose bcryptjs
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.


## Generate Secret

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Create .env.local file 

```.env
MONGODB_URI=mongodb://127.0.0.1:27017/project-manager
AUTH_SECRET=5bafddec3c31f543c6a56376a7acb6cc39d71b844c82578caf5e06415d7b860d
```

## Test Login Register URL from Postman

- http://localhost:3000/api/auth/login
  - pass email and password
- http://localhost:3000/api/auth/register
  - name, email and password

## Create Project After Login

- http://localhost:3000/api/projects

```json
{
    "name":"Todo APP",
    "description": "Simple Task Management App"
}
```

## Check Task after Project Creation

- http://localhost:3000//api/tasks?project=6b38f9e3bf9ef82f1eb7539d
- project Id you can take it from MongoDB Database
- see wether any task created or not under that project

## Logout Method POST

- http://localhost:3000/api/auth/logout (you can see cookies removed from POSTMAN)
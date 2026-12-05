# Working with Authentication Stratergies

1. Create Next Js App
2. create folder named types at root folder
3. create file named auth.ts

```ts
export type AuthStrategy =
  | "credentials"
  | "google"
  | "passkey";
```

4. Edit page.tsx and import type
5. check if your tsconfig have this configuration

```config
 "paths": {
      "@/*": ["./*"]
    }
```

6. Edit page.tsx as shown
7. run app: npm run dev
8. check the output.


# Better-AUth Implementation

- npm install better-auth
- create folder structure as shown here

![Folder Structure](./images/folder-structure.png)

- also create .env file at root location
- lib folder is also at same level of app folder
- all other files and folders are under app folder.

- go to env file and add the code as given

## Better AUth Implemenation using SQlite 

```bash
npm install better-sqlite3
npm install -D @types/better-sqlite3
```

- Create under dashboard create fall back content
- page.tsx and dashboard-content.tsx
- add all codes, login, dashboard, auth.ts, auth-client.ts
- also include GOOGLE values in .env and then try to run
- check localhost:3000/dashboard
- you can see fallback content and later on you will be redirected to login page


## If wants to implement MongoDB Adapter

- npm install mongodb @better-auth/mongo-adapter
- create mongodb.ts file under lib folder


## For Google Authentication

- go to google cloud console (free one not billing)
- you can see button for select Project
- click on it and then do create new Project
- name: NextJS Auth Demo
- create Project

- select Newly created Project
- click on Google Auth Platform
- Configure
- App Name: NextJS Auth Demo -> next
- Audienece: Enternal (testing purpose)
- Developer Details: You Email
- save

- Select Client -> Create New Client
- Select Type: Web Application
- NextJS Auth Client
- enter Authorized JS origin: http://localhost:3000
- Authorized Redirect URL: http://localhost:3000/api/auth/callback/google

- create
- you will get ClientID and Secret
- Download JSOn and copy those values and ADD in your .env file

- Run the application
- localhost:3000/dashboard
- then you will be redirected Login
- then select your Gmail Account COntinue by verifying things and then login
- you will be redirected to Dashboard
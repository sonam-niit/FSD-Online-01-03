## Implement CRUD operation using MONGODB and NextJS

- create .env file where very important add environment variable for MONGODB_URI
- You can use local or MONGODB ATLAS URI

```env
MONGODB_URI=mongodb://localhost:27017/next_js_crud
```

- here next_js_crud is name of database
- create lib folder -> db.ts (DB connection)
- create folder models -> User.ts
- create actions -> userActionsCRUD.ts (Logic of CRUD operations)
- create registration -> page.tsx (ADD New User)
- create users -> page.tsx (View ALL)

- Access in Browser: http://localhost:3000/registration
- View All: http://localhost:3000/users

- for edit create folder under users
- edit
- under edit create [id] -> page.tsx
- check edit functionality
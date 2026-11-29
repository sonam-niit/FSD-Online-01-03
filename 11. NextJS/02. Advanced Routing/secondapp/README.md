# Dynamic Routes

## Single Dynamic Segment [id]
- app/products/[id]/page.tsx
- usually access: products/1, products/200

## Multiple Dynamic Segments
- /blog/technology/next.js
- /blog/technology/react
- /blog/technology/startup
- app/blog/[category]/[slug]/page.tsx

# Parrellel Routes

- used to manage complex code of single page
- like I want to show activities, Notifications and  analytics in Admin Dashboard
- create group (admin)
    - dashboard folder
      - @activities -> page.tsx
      - @notification -> page.tsx
      - @analytics -> page.tsx
      - layout.tsx (for creating layout of Dashboard)
      - page.tsx (loading default page content)
- access localhost:3000/dashboard
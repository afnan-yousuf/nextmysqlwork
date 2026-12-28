This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```
# .env
DATABASE_URL="mysql://root:@localhost:3306/cmb2"

# for Prisma
npm install @prisma/client@7
npm install -D prisma@7
npx prisma init --datasource-provider mysql
npm install @prisma/adapter-mariadb mariadb

npx prisma orm init

npx prisma generate

npm run dev
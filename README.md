 Taskflow Starter


এটা আমাদের Taskflow project-এর starter pack: Express 5, TypeScript আর Bun দিয়ে সাজানো একটা পরিষ্কার server। এখনো এতে database বা Drizzle নেই। পুরো Mission 4 জুড়ে আমরা এই project-টাই একটু একটু করে বড় করব।

## এতে কী আছে

- Express 5 server, `GET /` এ একটা root route
- `src/config/env.ts`: `.env` থেকে `PORT` পড়ে
- TypeScript (`tsconfig.json`) আর `tsx` দিয়ে dev server
- `.env.example` আর `.gitignore`

## চালানোর ধাপ

Bun না থাকলে আগে [bun.sh](https://bun.sh) থেকে install করুন, তারপর `bun --version` দিয়ে দেখে নিন।

```bash
git clone https://github.com/Ashikur123del/Back_End-Module_Pattern.git 
cd L2B8-taskflow-starter
cp .env.example .env        # Windows PowerShell-এ: Copy-Item .env.example .env
bun install
bun run dev
```

Browser-এ <http://localhost:9000> খুললে এই JSON দেখতে পাবেন:

```json
{ "success": true, "message": "This is root route", "author": "PH" }
```


# Samiul.tech — আপডেটেড সোর্স কোড গাইড

## সর্বশেষ পরিবর্তন
- Full Stack Developer পরিচয় ব্যানার, About, প্রোফাইল, কাজের টাইমলাইন এবং ফুটারে বসানো হয়েছে।
- উপরে Samiul.tech লেখার বদলে বর্তমান SK আইকন এবং About, Journey, Projects, Contact লিংক আছে।
- নম্বরসহ filename-style section label, সার্ভিস কার্ডের filename, নিচের editor status, code/coffee/heart লেখা এবং Back to top সরানো হয়েছে।
- About শিরোনাম: Thoughtful design. Reliable development.
- আগের সব প্রকৃত প্রজেক্ট, ব্লগ, সোশ্যাল লিংক, রেজিউমে ও টাইমলাইন রাখা হয়েছে।
- ব্যানারের “main icon” বলতে বড় portrait বোঝানো হয়েছে কি না নিশ্চিত নয়; তাই portrait রাখা হয়েছে। অন্য অতিরিক্ত banner code label ও scroll hint সরানো হয়েছে।
- ডেস্কটপ, 390px ও 320px ফোন, দুই থিম, লিংক, প্রজেক্টের বিস্তারিত এবং ৭টি স্বয়ংক্রিয় টেস্ট পাস করেছে।

## প্রজেক্ট চালানোর নিয়ম
1. ZIP ফাইলটি extract করুন।
2. টার্মিনালে extract করা ফোল্ডারে যান।
3. `bun install` চালান।
4. `bun run dev` চালান।
5. টার্মিনালে দেখানো local address ব্রাউজারে খুলুন।

## কোডের গুরুত্বপূর্ণ ফাইল — সিরিয়ালভাবে
01. `package.json` — প্রজেক্টের dependencies এবং run/build/test commands।
02. `src/routes/index.tsx` — হোমপেজ, নতুন টেক্সট নেভিগেশন, ব্যানার এবং সব সেকশন।
03. `src/styles.css` — light/dark colors, layout, responsive design, animation এবং নেভিগেশনের style।
04. `src/data/portfolio.ts` — প্রকৃত projects, services, blog posts এবং contact information।
05. `src/components/contact-form.tsx` — মেসেজ ফর্ম ও EmailJS delivery logic।
06. `src/components/ui/timeline-01.tsx` — education ও experience timeline।
07. `src/components/ui/dock.tsx` — ডেস্কটপের বাম পাশের এবং ফোনের নিচের animated dock।
08. `src/components/ui/blur-text.tsx` — heading-এর word-by-word entrance।
09. `src/components/ui/count-up.tsx` — statistics-এর count-up animation।
10. `src/lib/theme.ts` — browser preference ও manual light/dark theme logic।
11. `src/routes/__root.tsx` — মূল layout, fonts এবং সাধারণ metadata।
12. `src/assets/` — portrait, leaves background ও resume PDF-এর asset pointers।
13. `public/` — favicon ও robots.txt।
14. `src/test/` — routing, contact-form validation ও theme tests।
15. `vite.config.ts`, `vitest.config.ts`, `tsconfig.json` — development, test ও TypeScript configuration।

## পরীক্ষা
- `bun run test` — সব automated test চালায়।
- `bun run build` — production build তৈরি করে।

## জানা অপেক্ষমাণ বিষয়
মেসেজ ফর্মের কোড included আছে। বাস্তবে মেসেজ পাঠানোর জন্য owner-কে EmailJS account-এ Gmail আবার connect করতে হবে; আগের test-এ `Gmail_API: Invalid grant` error এসেছিল।

## গুরুত্বপূর্ণ নোট
এটি বর্তমান TanStack Start প্রজেক্টের সম্পূর্ণ সোর্স; আগের React App.jsx প্রজেক্টে সরাসরি প্রতিস্থাপনের ফাইল নয়। src/assets-এর JSON ফাইলে ছবি ও রেজিউমের অনলাইন ঠিকানা রয়েছে; এগুলো লোড করতে ইন্টারনেট লাগবে। নতুন কোনো প্যাকেজ এই আপডেটে ইনস্টল করা হয়নি।

STRANGER TEXT — শুরু করার নির্দেশনা

এই প্রজেক্টে আছে:
- অ্যাকাউন্ট/লগইন ছাড়া র‍্যান্ডম ১-টু-১ টেক্সট চ্যাট
- Start Chatting, Next এবং চ্যাট বন্ধ
- ছবি, অডিও, ভিডিও বা কল নেই

নিজের কম্পিউটারে চালাতে:
1. Node.js ইনস্টল করুন: https://nodejs.org/
2. এই ফোল্ডারে Terminal/Command Prompt খুলুন।
3. চালান: npm install
4. চালান: npm start
5. ব্রাউজারে খুলুন: http://localhost:3000

অন্য মানুষের সঙ্গে ইন্টারনেটে চ্যাট চালাতে:
- এই Node.js প্রজেক্টটি HTTPS সমর্থিত Node hosting-এ deploy করতে হবে।
- তারপর hosting-এর দেওয়া public URL সবাইকে দিতে হবে।
- শুধু নিজের ফোনে localhost খুললে অন্য মানুষ যুক্ত হবে না।

গুরুত্বপূর্ণ সীমাবদ্ধতা:
- এটি একটি প্রাথমিক starter project, Play Store-ready APK নয়।
- সার্ভার restart হলে waiting queue ও চলমান chat শেষ হবে।
- কোনো অ্যাকাউন্ট নেই; তাই পরিচয় যাচাই করা হয় না।
- production-এ ব্যবহারের আগে rate limit, abuse reporting/blocking, moderation,
  privacy notice, age-safety এবং নিরাপদ deployment যোগ করা উচিত।
- অপরিচিত কাউকে ফোন নম্বর, ঠিকানা, পাসওয়ার্ড বা ব্যক্তিগত তথ্য দেবেন না।

Render-এ deploy করার সময়:
Build Command: npm install
Start Command: npm start
Service Type: Web Service

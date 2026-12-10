// আপনার ব্যক্তিগত তথ্য: নাম, ইমেইল, WhatsApp ইত্যাদি এই ফাইলে বদলান

export const profile = {
  name: "Md Asadullah",
  role: "Full-Stack Web Developer",
  specialty: "AI-Assisted SEO, AEO & GEO",
  email: "mdasadullahbarishal20@gmail.com",
  // WhatsApp নাম্বার (দেশের কোড সহ, + বা স্পেস ছাড়া) — wa.me লিংকের জন্য
  whatsappNumber: "8801750018068",
  // পেজে দেখানোর জন্য সুন্দর ফরম্যাট
  whatsappDisplay: "+880 1750-018068",
  whatsappUsername: "@bizvely",
  location: "Barishal, Bangladesh",
  portfolio: "asadullah.bizvely.com",
  // Contact সেকশনের তথ্য: নিজের সময় অনুযায়ী বদলাতে পারেন
  workingHours: "Sat–Thu · 10:00 AM – 8:00 PM",
  responseTime: "Replies within 1 business day",
  intro: "I design, build and improve practical web products — from SaaS platforms and healthcare portals to business websites and e-commerce experiences. I work across frontend, backend, databases and deployment, with a strong focus on usability, performance and security fundamentals.",
};

// ক্লিক করলে সরাসরি WhatsApp চ্যাট খুলবে, আগে থেকে একটি মেসেজ লেখা থাকবে
export const whatsappLink = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
  "Hi Asadullah, I saw your portfolio and would like to talk."
)}`;

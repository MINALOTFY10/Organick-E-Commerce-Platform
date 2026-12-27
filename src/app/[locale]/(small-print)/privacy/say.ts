import type { SmallPrintPage } from "../_parts/small-print";

/** What the shop knows about a visitor. Every line is true for the code of today: change it together with a cookie, a helper or a field. */
export const PRIVACY: SmallPrintPage = {
  title: { en: "Privacy", ar: "الخصوصية" },
  about: {
    en: "What Organick keeps about you, for how long, who helps us, and how to have it deleted.",
    ar: "أورجانيك بيحتفظ بإيه عنك، ولحد إمتى، ومين بيساعدنا، وإزاي تمسح بياناتك.",
  },
  parts: [
    {
      heading: { en: "First of all", ar: "قبل أي حاجة" },
      texts: [
        {
          en: "This shop is a demo. It is a portfolio project, not a real shop: nobody brings the food, and nobody takes your money.",
          ar: "المحل ده تجربة. ده مشروع لعرض شغلنا، مش محل حقيقي: محدش هيوصل الأكل، ومحدش هياخد منك فلوس.",
        },
        {
          en: "So please do not give it your real address or phone number. Invented ones work just as well. Only the email must be real, because we send you a link.",
          ar: "فياريت ما تكتبش عنوانك ولا رقمك الحقيقي. أي عنوان ورقم من خيالك هينفعوا. الإيميل بس لازم يكون حقيقي، عشان بنبعتلك عليه لينك.",
        },
      ],
    },
    {
      heading: { en: "What we keep", ar: "بنحتفظ بإيه" },
      texts: [
        {
          en: "Your account: your name, your email, and your password in a form that nobody can read, not even we.",
          ar: "حسابك: اسمك وإيميلك، والباسورد بشكل محدش يقدر يقراه، ولا حتى إحنا.",
        },
        {
          en: "What you do with it: addresses with their phone numbers, orders, and the food that you like. An order keeps its own copy of the address.",
          ar: "اللي بتعمله بيه: العناوين وأرقام تليفوناتها، والطلبات، والأكل اللي بتحبه. وكل طلب بيحتفظ بنسخة من العنوان.",
        },
        {
          en: "What you write: your opinions about the food, which everyone can read with your name on them, and messages to us, which only we read.",
          ar: "اللي بتكتبه: رأيك في الأكل، والناس كلها تقدر تقراه وعليه اسمك، ورسايلك لينا، ودي محدش بيقراها غيرنا.",
        },
      ],
    },
    {
      heading: { en: "In your browser", ar: "على جهازك" },
      texts: [
        {
          en: "Small notes, called cookies, that the shop needs to work: who is signed in (it ends after 30 days at the latest), what is in your basket (30 days), and your language, if you changed it (one year).",
          ar: "ملاحظات صغيرة اسمها كوكيز، المحل محتاجها عشان يشتغل: مين اللي داخل بحسابه (بتخلص بعد ٣٠ يوم بالكتير)، وإيه اللي في سلتك (٣٠ يوم)، ولغتك لو غيرتها (سنة).",
        },
        {
          en: "The open tab also remembers your basket and your area until you close it.",
          ar: "والصفحة المفتوحة بتفتكر سلتك ومنطقتك لحد ما تقفلها.",
        },
        {
          en: "There are no ads here, and nothing that follows you or counts what you do.",
          ar: "مفيش إعلانات هنا، ومفيش حاجة بتمشي وراك أو بتعد بتعمل إيه.",
        },
      ],
    },
    {
      heading: { en: "Who helps us", ar: "مين بيساعدنا" },
      texts: [
        {
          en: "Vercel runs the shop on its computers, Neon keeps the data, and Mailjet sends the emails. The photos come from Cloudinary and Unsplash.",
          ar: "Vercel بتشغل المحل على أجهزتها، وNeon بتحفظ البيانات، وMailjet بتبعت الإيميلات. والصور جاية من Cloudinary وUnsplash.",
        },
        {
          en: "As with every website, the computers that send you the pages and the photos see the internet address of your device. We sell nothing about you, and give it to nobody else.",
          ar: "وزي أي موقع، الأجهزة اللي بتبعتلك الصفحات والصور بتشوف عنوان جهازك على الإنترنت. إحنا مش بنبيع أي حاجة عنك، ومش بنديها لحد تاني.",
        },
      ],
    },
    {
      heading: { en: "Change it or delete it", ar: "غيّرها أو امسحها" },
      texts: [
        {
          en: "You change your name, your password and your addresses yourself, in your account.",
          ar: "اسمك والباسورد والعناوين بتغيرهم بنفسك من حسابك.",
        },
        {
          en: "Do you want to see everything that we have about you, or should we delete it? Write to us, with the email of your account. Until then we keep it for as long as this demo runs.",
          ar: "عايز تشوف كل اللي عندنا عنك، أو عايزنا نمسحه؟ اكتبلنا بإيميل حسابك. ولحد وقتها بنحتفظ بيه طول ما التجربة دي شغالة.",
        },
      ],
    },
  ],
};

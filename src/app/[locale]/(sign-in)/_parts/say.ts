/** The words of the pages before a customer is signed in. */
import type { Text } from "@/lib/shop/lang";

export const TITLE = {
  login: { en: "Welcome back", ar: "أهلاً تاني" },
  register: { en: "Come on in", ar: "اتفضل ادخل" },
  inbox: { en: "Look in your mail", ar: "بص في إيميلك" },
  confirm: { en: "One press left", ar: "فاضل ضغطة" },
  password: { en: "New password", ar: "باسورد جديد" },
} satisfies Record<string, Text>;

export const SAY = {
  name: { en: "Your name", ar: "اسمك" },
  email: { en: "Email", ar: "الإيميل" },
  password: { en: "Password", ar: "الباسورد" },
  newPassword: { en: "New password", ar: "الباسورد الجديد" },
  passwordHint: { en: "8 letters or more, with a capital letter, a small letter and a number", ar: "٨ حروف إنجليزي أو أكتر، فيهم حرف كبير وحرف صغير ورقم" },
  needName: { en: "Write your name", ar: "اكتب اسمك" },
  needEmail: { en: "Write your email, for example mona@mail.com", ar: "اكتب إيميلك، زي mona@mail.com" },
  needPassword: { en: "Write your password", ar: "اكتب الباسورد" },
  signIn: { en: "Sign in", ar: "ادخل" },
  forgot: { en: "I forgot my password", ar: "نسيت الباسورد" },
  isNew: { en: "I am new here", ar: "أنا جديد هنا" },
  isKnown: { en: "I have an account", ar: "عندي حساب" },
  register: { en: "Make my account", ar: "اعمل حسابي" },
  inboxText: { en: "We sent you a link. Open it, and your account is ready. Is it not there? Look in the spam folder, or let us send it again.", ar: "بعتنالك لينك. افتحه وحسابك هيبقى جاهز. مش لاقيه؟ بص في الـ spam، أو نبعته تاني." },
  sendAgain: { en: "Send it again", ar: "ابعته تاني" },
  sent: { en: "It is on its way", ar: "في السكة" },
  sentText: { en: "If this email needs a link, it arrives in a few minutes.", ar: "لو الإيميل ده محتاج لينك، هيوصل في خلال دقايق." },
  confirmText: { en: "Press the button, and your account is ready.", ar: "دوس على الزرار وحسابك هيبقى جاهز." },
  confirm: { en: "This is my email", ar: "ده إيميلي" },
  confirmed: { en: "Your account is ready", ar: "حسابك جاهز" },
  confirmedText: { en: "Sign in, and your basket comes with you.", ar: "ادخل، وسلتك هتيجي معاك." },
  forgotText: { en: "Write your email, and we send you a link to make a new password.", ar: "اكتب إيميلك ونبعتلك لينك تعمل بيه باسورد جديد." },
  sendLink: { en: "Send me a link", ar: "ابعتلي لينك" },
  save: { en: "Save it", ar: "احفظه" },
  saved: { en: "Your new password works", ar: "الباسورد الجديد شغال" },
  savedText: { en: "You can sign in with it now.", ar: "تقدر تدخل بيه دلوقتي." },
  newLink: { en: "Get a new link", ar: "هات لينك جديد" },
} satisfies Record<string, Text>;

export const REFUSED = {
  login: { title: { en: "That is not right", ar: "فيه حاجة غلط" }, text: { en: "The email or the password does not fit. Try again.", ar: "الإيميل أو الباسورد مش مظبوط. جرّب تاني." }, signedOut: false },
  form: { title: { en: "We cannot take this", ar: "مش هينفع كده" }, text: { en: "Look at your answers again.", ar: "بص على إجاباتك تاني." } },
  link: { title: { en: "This link does not work any more", ar: "اللينك ده مبقاش شغال" }, text: { en: "It is too old, or somebody used it before.", ar: "قديم، أو حد استعمله قبل كده." } },
} as const;

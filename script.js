/* ==========================================================================
   Nabza — نبذة
   كل حاجة بتشتغل من غير أي مكتبات: Supabase REST مباشرة.
   ========================================================================== */

/* ======================== إعدادات سوبابيز =========================
   ★ حط القيمتين بتوعك هنا وبس. ★
   بتلاقيهم في سوبابيز: Project Settings → API
   - Project URL  →  SUPABASE_URL   (شكله: https://xxxxx.supabase.co)
   - anon public  →  SUPABASE_KEY   (المفتاح الطويل اللي بيبدأ بـ eyJ أو sb_publishable_)
   سيبه فاضي كده، والموقع هيشتغل في "وضع تجريبي" بالداتا المحلية.
   ================================================================== */
const CONFIG = {
  SUPABASE_URL: "https://segmqjlepjhyklghkcdv.supabase.co",
  SUPABASE_KEY: "sb_publishable_-7-kMOgmazWDWAJea2HaJw_8fSTG3u9"
};
/* ===================== نهاية إعدادات سوبابيز ====================== */

const SB_URL = (CONFIG.SUPABASE_URL || "").replace(/\/+$/, "");
const SB_KEY = (CONFIG.SUPABASE_KEY || "");
const DEMO = !/^https?:\/\//.test(SB_URL) || !SB_KEY || /PASTE_/.test(SB_KEY);

/* ---------- ترجمة ---------- */
const I18N = {
  ar: {
    "brand": "نبذة",
    "nav.how": "إزاي بيشتغل",
    "nav.login": "دخول",
    "nav.app": "لوحتي",
    "nav.mine": "صفحتي",
    "hero.chip": "مجاني في البداية",
    "hero.title": "صفحتك الشخصية… في لينك واحد",
    "hero.sub": "سجّل، اكتب خبراتك ومهاراتك، وخد صفحة جاهزة تبعتها لأي حد. تعدّلها وقت ما تحب.",
    "hero.start": "ابدأ دلوقتي — مجانًا",
    "hero.see": "شوف صفحة كمثال",
    "hero.p1": "لينك واحد بدل ما تبعت CV كل شوية",
    "hero.p2": "تعدّل بياناتك في أي وقت من الموبايل",
    "hero.p3": "تقدر تفتح قسم آراء الناس فيك وتوافق على اللي يظهر",
    "how.title": "بيشتغل في ٣ خطوات",
    "how.s1": "سجّل بإيميلك",
    "how.s1b": "إيميل وباسورد وخلاص. الاسم اللي هتختاره هو لينك صفحتك.",
    "how.s2": "املا بياناتك",
    "how.s2b": "اسمك، شغلك، خبراتك، مهاراتك، وصورتك. كله من لوحة واحدة.",
    "how.s3": "ابعت اللينك",
    "how.s3b": "صفحتك بتظهر لأي حد معاه اللينك، وتفضل تحت إيدك تعدّلها.",
    "auth.signup": "حساب جديد",
    "auth.login": "دخول",
    "auth.email": "الإيميل",
    "auth.password": "الباسورد",
    "auth.username": "اسم اللينك",
    "auth.usernameHint": "حروف إنجليزي صغيرة وأرقام وشرطة، من ٣ لـ ٢٠ حرف. لينك صفحتك هيبقى: p.html?u=اسمك",
    "auth.fullName": "اسمك",
    "auth.create": "اعمل الحساب",
    "auth.enter": "ادخل",
    "auth.working": "لحظة…",
    "auth.checking": "بيتحقق…",
    "auth.haveAccount": "عندك حساب؟",
    "auth.noAccount": "لسه مفيش حساب؟",
    "auth.welcome": "أهلاً بيك تاني 👋",
    "auth.created": "تمام! الحساب اتعمل ✅",
    "auth.badLogin": "الإيميل أو الباسورد غلط.",
    "auth.badEmail": "اكتب إيميل صح.",
    "auth.shortPass": "الباسورد لازم ٨ حروف على الأقل.",
    "auth.taken": "الاسم ده محجوز، جرّب غيره.",
    "auth.confirmEmail": "بعتنالك إيميل تأكيد. افتحه وبعدين ادخل.",
    "auth.err": "حصلت مشكلة، جرّب تاني.",
    "auth.needName": "اكتب اسمك.",
    "auth.needUsername": "اكتب اسم اللينك (حروف إنجليزي وأرقام).",
    "auth.badUsername": "اسم اللينك: حروف إنجليزي صغيرة وأرقام وشرطة بس، من ٣ لـ ٢٠ حرف.",
    "demo.banner": "وضع تجريبي: الداتا بتتخزن على الجهاز بس. لما تحط بيانات سوبابيز في script.js هيشتغل بجد.",
    "app.title": "لوحة التحكم",
    "app.sub": "كل حاجة هنا بتتحدّث على صفحتك على طول.",
    "app.saved": "اتحفظ ✅",
    "app.saving": "بيحفظ…",
    "app.save": "احفظ",
    "app.logout": "خروج",
    "app.view": "شوف صفحتي",
    "app.copy": "انسخ اللينك",
    "app.copied": "اللينك اتنسخ ✅",
    "app.pane.basic": "بياناتي",
    "app.pane.exp": "الخبرات",
    "app.pane.edu": "التعليم",
    "app.pane.skills": "المهارات",
    "app.pane.tests": "الآراء",
    "app.pane.link": "اللينك",
    "app.fullName": "الاسم",
    "app.jobTitle": "المسمى الوظيفي",
    "app.tagline": "جملة تعريفية قصيرة",
    "app.taglinePh": "مثال: مهندس مدني بحب أحوّل الأفكار لمشاريع",
    "app.about": "نبذة عنك",
    "app.aboutPh": "اكتب ٣–٤ سطور عنك: إنت مين، وبتعمل إيه، وإيه اللي بيميزك.",
    "app.phone": "رقم الموبايل",
    "app.phoneHint": "هيظهر على صفحتك زرار اتصال وواتساب. سيبه فاضي لو مش عايزه.",
    "app.location": "المدينة",
    "app.photo": "صورتك",
    "app.photoHint": "صورة مربعة أفضل حاجة (JPG أو PNG، أقل من ٢ ميجا).",
    "app.choosePhoto": "اختار صورة",
    "app.uploading": "بترفع…",
    "app.uploaded": "الصورة اترفعت ✅",
    "app.uploadErr": "معرفتش أرفع الصورة، جرّب صورة أصغر.",
    "app.exp.title": "المسمى الوظيفي",
    "app.exp.company": "الشركة / المكان",
    "app.exp.from": "من سنة",
    "app.exp.to": "لسنة (أو اكتب: الآن)",
    "app.exp.points": "إنجازاتك (كل سطر نقطة)",
    "app.addExp": "+ ضيف خبرة",
    "app.edu.degree": "المؤهل / التخصص",
    "app.edu.school": "الجامعة / المدرسة",
    "app.edu.year": "سنة التخرج",
    "app.addEdu": "+ ضيف مؤهل",
    "app.skill.title": "المهارة",
    "app.skill.body": "سطر توضيحي (اختياري)",
    "app.addSkill": "+ ضيف مهارة",
    "app.remove": "امسح",
    "app.testsOn": "خلي الزوار يسيبوا رأي فيك",
    "app.testsOnHint": "لو قفلتها، القسم كله هيختفي من صفحتك.",
    "app.testsPending": "مستنية موافقتك",
    "app.testsApproved": "منشورة",
    "app.approve": "انشر",
    "app.hide": "شيلها",
    "app.delete": "امسح",
    "app.noTests": "لسه مفيش آراء. لما حد يكتب، هتلاقيه هنا تستنى موافقتك.",
    "app.confirmDelete": "متأكد إنك عايز تمسح؟",
    "app.paneHint": "التغييرات بتتحفظ لما تدوس احفظ.",
    "p.about": "نبذة",
    "p.exp": "الخبرات",
    "p.edu": "التعليم",
    "p.skills": "المهارات",
    "p.contact": "تواصل",
    "p.tests": "آراء وأصدقاء",
    "p.call": "اتصال",
    "p.whatsapp": "واتساب",
    "p.share": "انسخ اللينك",
    "p.openChat": "افتح المحادثة",
    "p.notFound": "الصفحة مش موجودة",
    "p.notFoundBody": "يمكن اللينك غلط، أو صاحب الصفحة قفلها.",
    "p.home": "روح للرئيسية",
    "p.empty": "لسه مفيش حاجة مكتوبة هنا.",
    "p.owner": "دي صفحتك — تقدر تعدّلها من لوحتك.",
    "p.edit": "عدّل صفحتي",
    "t.title": "سيب رأيك",
    "t.intro": "كلمة من زميل أو صاحب بتفرق. اكتب رأيك، وصاحب الصفحة هو اللي يوافق على نشره.",
    "t.name": "اسمك",
    "t.role": "إنت مين؟ (اختياري)",
    "t.rolePh": "مثال: زميل في الشغل",
    "t.body": "رأيك",
    "t.bodyPh": "اكتب رأيك هنا…",
    "t.send": "ابعت",
    "t.sending": "بيتبعت…",
    "t.ok": "وصل! هيظهر بعد موافقة صاحب الصفحة.",
    "t.errFill": "اكتب اسمك ورأيك.",
    "t.err": "حصلت مشكلة، جرّب تاني.",
    "t.empty": "لسه مفيش آراء. كن أول واحد.",
    "t.closed": "صاحب الصفحة قافل قسم الآراء دلوقتي.",
    "username_reserved": "الاسم ده محجوز، جرّب اسم تاني.",
    "app.uploadType": "الملف لازم يكون صورة (JPG أو PNG).",
    "app.loadErr": "مقدرناش نحمّل بياناتك",
    "app.loadErrHint": "الصفحة مفتوحة بس البيانات مش وصلت. جرّب تحديث الصفحة، ولو فضلت المشكلة اخرج وادخل تاني.",
    "app.retry": "حدّث الصفحة",
    "app.pane.reports": "البلاغات",
    "notice.tests": "عندك {n} رأي مستني موافقتك",
    "notice.reports": "عندك {n} بلاغ محتاج مراجعة",
    "notice.review": "راجع الآراء",
    "notice.open": "افتح البلاغات",
    "app.reportsHint": "بلاغات الزوار عن الصفحات. راجعها وقرر تخفي الصفحة أو تتجاهلها.",
    "rep.empty": "مفيش بلاغات مفتوحة.",
    "rep.err": "حصلت مشكلة، جرّب تاني.",
    "rep.impersonation": "انتحال شخصية",
    "rep.abuse": "محتوى مسيء",
    "rep.fake": "صفحة مزيفة",
    "rep.other": "بلاغ تاني",
    "rep.hide": "اخفي الصفحة",
    "rep.dismiss": "تجاهل",
    "rep.hidden": "الصفحة مخفية",
    "report.cta": "بلّغ عن الصفحة",
    "report.hint": "لو الصفحة دي بتنتحل شخصية حد أو فيها محتوى مسيء، قولّنا وهنراجعها.",
    "report.reason": "السبب",
    "report.r1": "انتحال شخصية",
    "report.r2": "محتوى مسيء",
    "report.r3": "معلومات مضللة أو صفحة مزيفة",
    "report.r4": "حاجة تانية",
    "report.details": "تفاصيل (اختياري)",
    "report.send": "ابعت البلاغ",
    "report.sending": "بنبعت…",
    "report.ok": "وصل البلاغ، شكرًا. هنراجع الصفحة.",
    "report.err": "مقدرناش نبعت البلاغ، جرّب تاني.",
    "report.limit": "في بلاغات كتير على الصفحة دي دلوقتي، جرّب بعد شوية.",
    "app.showPhone": "خلي رقم موبايلك يظهر",
    "app.showPhoneHint": "لو قفلتها، زرار الاتصال هيختفي من صفحتك.",
    "app.published": "الصفحة منشورة على النت",
    "app.publishedHint": "لو قفلتها، لينك صفحتك هيقف لحد ما ترجع تفتحها.",
    "footer.made": "ميدو محمد",
    "footer.rights": "صفحتك الشخصية في لينك واحد",
    "toast.err": "حصلت مشكلة، جرّب تاني."
  },
  en: {
    "brand": "Nabza",
    "nav.how": "How it works",
    "nav.login": "Log in",
    "nav.app": "Dashboard",
    "nav.mine": "My page",
    "hero.chip": "Free to start",
    "hero.title": "Your personal page, in one link",
    "hero.sub": "Sign up, add your experience and skills, and get a page you can send to anyone. Edit it whenever you like.",
    "hero.start": "Start now — it's free",
    "hero.see": "See an example",
    "hero.p1": "One link instead of sending a CV every time",
    "hero.p2": "Edit your details any time from your phone",
    "hero.p3": "Open a testimonials section and approve what shows",
    "how.title": "Three steps",
    "how.s1": "Sign up with your email",
    "how.s1b": "Email and password. The name you pick becomes your page link.",
    "how.s2": "Fill in your details",
    "how.s2b": "Name, job, experience, skills and photo, all from one dashboard.",
    "how.s3": "Send the link",
    "how.s3b": "Anyone with the link can see your page, and you keep editing it.",
    "auth.signup": "Sign up",
    "auth.login": "Log in",
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.username": "Your link name",
    "auth.usernameHint": "Lowercase English letters, numbers and dashes, 3–20 characters. Your page will be p.html?u=yourname",
    "auth.fullName": "Your name",
    "auth.create": "Create account",
    "auth.enter": "Log in",
    "auth.working": "One moment…",
    "auth.checking": "Checking…",
    "auth.haveAccount": "Already have an account?",
    "auth.noAccount": "New here?",
    "auth.welcome": "Welcome back",
    "auth.created": "Account created",
    "auth.badLogin": "Wrong email or password.",
    "auth.badEmail": "Enter a valid email.",
    "auth.shortPass": "Password must be at least 8 characters.",
    "auth.taken": "That name is taken, try another.",
    "auth.confirmEmail": "Check your email to confirm, then log in.",
    "auth.err": "Something went wrong, please try again.",
    "auth.needName": "Enter your name.",
    "auth.needUsername": "Enter your link name.",
    "auth.badUsername": "Link name: lowercase letters, numbers and dashes only, 3–20 characters.",
    "demo.banner": "Demo mode: data is stored on this device only. Add your Supabase keys in script.js to go live.",
    "app.title": "Dashboard",
    "app.sub": "Everything here updates your page immediately.",
    "app.saved": "Saved",
    "app.saving": "Saving…",
    "app.save": "Save",
    "app.logout": "Log out",
    "app.view": "View my page",
    "app.copy": "Copy link",
    "app.copied": "Link copied",
    "app.pane.basic": "My details",
    "app.pane.exp": "Experience",
    "app.pane.edu": "Education",
    "app.pane.skills": "Skills",
    "app.pane.tests": "Testimonials",
    "app.pane.link": "Link",
    "app.fullName": "Name",
    "app.jobTitle": "Job title",
    "app.tagline": "Short tagline",
    "app.taglinePh": "e.g. Civil engineer who loves turning ideas into projects",
    "app.about": "About you",
    "app.aboutPh": "A few lines: who you are, what you do, what makes you different.",
    "app.phone": "Phone",
    "app.phoneHint": "Shows call and WhatsApp buttons on your page. Leave empty to hide it.",
    "app.location": "City",
    "app.photo": "Your photo",
    "app.photoHint": "Square works best (JPG or PNG, under 2 MB).",
    "app.choosePhoto": "Choose photo",
    "app.uploading": "Uploading…",
    "app.uploaded": "Photo uploaded",
    "app.uploadErr": "Upload failed, try a smaller image.",
    "app.exp.title": "Job title",
    "app.exp.company": "Company / place",
    "app.exp.from": "From",
    "app.exp.to": "To (or: now)",
    "app.exp.points": "Highlights (one per line)",
    "app.addExp": "+ Add experience",
    "app.edu.degree": "Degree / field",
    "app.edu.school": "University / school",
    "app.edu.year": "Graduation year",
    "app.addEdu": "+ Add education",
    "app.skill.title": "Skill",
    "app.skill.body": "One line about it (optional)",
    "app.addSkill": "+ Add skill",
    "app.remove": "Remove",
    "app.testsOn": "Let visitors leave a testimonial",
    "app.testsOnHint": "When off, the whole section disappears from your page.",
    "app.testsPending": "Waiting for you",
    "app.testsApproved": "Published",
    "app.approve": "Publish",
    "app.hide": "Hide",
    "app.delete": "Delete",
    "app.noTests": "No testimonials yet. When someone writes one it lands here for your approval.",
    "app.confirmDelete": "Delete this?",
    "app.paneHint": "Changes save when you press Save.",
    "p.about": "About",
    "p.exp": "Experience",
    "p.edu": "Education",
    "p.skills": "Skills",
    "p.contact": "Contact",
    "p.tests": "Friends & colleagues",
    "p.call": "Call",
    "p.whatsapp": "WhatsApp",
    "p.share": "Copy link",
    "p.openChat": "Open chat",
    "p.notFound": "Page not found",
    "p.notFoundBody": "The link may be wrong, or the owner took the page down.",
    "p.home": "Go home",
    "p.empty": "Nothing written here yet.",
    "p.owner": "This is your page — edit it from your dashboard.",
    "p.edit": "Edit my page",
    "t.title": "Leave a testimonial",
    "t.intro": "A word from a colleague means a lot. Write it here; the owner approves what gets published.",
    "t.name": "Your name",
    "t.role": "Who are you? (optional)",
    "t.rolePh": "e.g. colleague at work",
    "t.body": "Your testimonial",
    "t.bodyPh": "Write it here…",
    "t.send": "Send",
    "t.sending": "Sending…",
    "t.ok": "Sent! It shows once the owner approves it.",
    "t.errFill": "Enter your name and testimonial.",
    "t.err": "Something went wrong, please try again.",
    "t.empty": "No testimonials yet. Be the first.",
    "t.closed": "The owner has testimonials turned off.",
    "username_reserved": "That link name is reserved, try another one.",
    "app.uploadType": "The file must be an image (JPG or PNG).",
    "app.loadErr": "Could not load your data",
    "app.loadErrHint": "The page is open but your data did not arrive. Try refreshing, and if it keeps happening sign out and in again.",
    "app.retry": "Refresh",
    "app.pane.reports": "Reports",
    "notice.tests": "You have {n} testimonial(s) waiting for approval",
    "notice.reports": "You have {n} report(s) to review",
    "notice.review": "Review",
    "notice.open": "Open reports",
    "app.reportsHint": "Visitor reports about pages. Review and hide the page or dismiss.",
    "rep.empty": "No open reports.",
    "rep.err": "Something went wrong, try again.",
    "rep.impersonation": "Impersonation",
    "rep.abuse": "Abusive content",
    "rep.fake": "Fake page",
    "rep.other": "Other",
    "rep.hide": "Hide page",
    "rep.dismiss": "Dismiss",
    "rep.hidden": "Hidden",
    "report.cta": "Report this page",
    "report.hint": "If this page impersonates someone or has abusive content, tell us and we will review it.",
    "report.reason": "Reason",
    "report.r1": "Impersonation",
    "report.r2": "Abusive content",
    "report.r3": "Misleading or fake page",
    "report.r4": "Something else",
    "report.details": "Details (optional)",
    "report.send": "Send report",
    "report.sending": "Sending…",
    "report.ok": "Report received, thank you. We will review the page.",
    "report.err": "Could not send the report, try again.",
    "report.limit": "Too many reports on this page right now, try later.",
    "app.showPhone": "Show your phone number",
    "app.showPhoneHint": "Turn it off and the call button disappears from your page.",
    "app.published": "Page is live on the web",
    "app.publishedHint": "Turn it off and your link stops working until you turn it back on.",
    "footer.made": "Medo Mohamed",
    "footer.rights": "Your personal page, in one link",
    "toast.err": "Something went wrong, please try again."
  }
};

/* ---------- لغة وثيم ---------- */
const LS_LANG = "nabza-lang", LS_THEME = "nabza-theme", LS_SESSION = "nabza-session";

function curLang(){ return document.documentElement.getAttribute("lang") || "ar"; }
function dict(){ return I18N[curLang()] || I18N.ar; }
function t(key){ const d = dict(); return d[key] || (I18N.ar[key] || key); }

function setLang(lang){
  localStorage.setItem(LS_LANG, lang);
  const d = document.documentElement;
  d.setAttribute("lang", lang);
  d.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  applyTexts();
  const btn = document.getElementById("langBtn");
  if (btn) btn.textContent = lang === "ar" ? "EN" : "ع";
  document.dispatchEvent(new CustomEvent("nabza:lang"));
}
function setTheme(theme){
  localStorage.setItem(LS_THEME, theme);
  document.documentElement.setAttribute("data-theme", theme);
}
function applyTexts(){
  document.querySelectorAll("[data-i18n]").forEach(function(el){
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(function(el){
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
  });
  const tb = document.querySelector("title[data-i18n]");
  if (tb) document.title = t(tb.getAttribute("data-i18n"));
}

/* ---------- أدوات صغيرة ---------- */
function $(sel, root){ return (root || document).querySelector(sel); }
function $$(sel, root){ return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
function esc(s){
  return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){
    return ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[c];
  });
}
function initials(name){
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "؟";
  return parts.slice(0, 2).map(function(p){ return p.charAt(0); }).join("");
}
function toast(msg, bad){
  let box = $(".toast");
  if (!box){ box = document.createElement("div"); box.className = "toast"; box.innerHTML = "<span></span>"; document.body.appendChild(box); }
  box.classList.toggle("bad", !!bad);
  $("span", box).textContent = msg;
  box.classList.add("show");
  clearTimeout(box._t);
  box._t = setTimeout(function(){ box.classList.remove("show"); }, 2600);
}
function pageName(){
  const p = location.pathname.split("/").pop();
  return p || "index.html";
}
function profileUrl(username){
  return new URL("p.html?u=" + encodeURIComponent(username || ""), location.href).href;
}
function validUsername(u){ return /^[a-z0-9][a-z0-9-]{2,19}$/.test(u); }
function validEmail(e){ return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e); }
function digitsOnly(s){ return String(s || "").replace(/[^0-9+]/g, ""); }
function fmtDate(iso){
  try {
    return new Date(iso).toLocaleDateString(curLang() === "ar" ? "ar-EG" : "en-GB", { year:"numeric", month:"long", day:"numeric" });
  } catch(e){ return ""; }
}
function copyText(text){
  if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
  const ta = document.createElement("textarea");
  ta.value = text; document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); } catch(e){}
  document.body.removeChild(ta);
  return Promise.resolve();
}

/* ==========================================================================
   الوضع التجريبي (من غير سوبابيز): كل حاجة بتتخزن في المتصفح
   ========================================================================== */
const DEMO_KEY = "nabza-demo-v2";

function demoSeed(){
  const now = Date.now();
  const owner = {
    id: "demo-user-1",
    email: "demo@nabza.app",
    password: "123456",
    username: "mostafa"
  };
  const profile = {
    id: owner.id,
    username: "mostafa",
    account_type: "person",
    full_name: "مصطفى أيمن",
    job_title: "أمين مخزن",
    tagline: "خبرة في المخازن والجرد وأنظمة SAP",
    about: "أمين مخزن عندي خبرة في إدارة المخازن، واستلام وصرف البضائع والخامات، وتنظيم المخزن وأعمال الجرد وتسجيل حركة المخزون. بشتغل يوميًا على نظام SAP وبرامج Excel وWord، وبحب الشغل المنظم والالتزام بالمواعيد.",
    phone: "01012345678",
    location: "بنها، القليوبية",
    avatar_url: "",
    experience: [
      { title: "أمين مخزن", company: "مصنع الجيوشي", from: "2024", to: "الآن", points: "استلام وصرف البضائع والخامات وتسجيلها على النظام.\nتنظيم المخزن وأعمال الجرد الدوري وتسوية الأرصدة.\nمتابعة حركة المخزون وتسجيل البيانات على SAP وExcel." },
      { title: "مساعد مخزن", company: "شركة النيل للتجارة", from: "2023", to: "2024", points: "ترتيب الأصناف وترقيمها.\nمتابعة أذون الصرف والإضافة." }
    ],
    education: [
      { degree: "كلية التربية الاجتماعية", school: "جامعة بنها", year: "2022" }
    ],
    skills: [
      { title: "أعمال المخازن", body: "استلام وصرف، تنظيم المخزن، الجرد، وتسجيل حركة المخزون." },
      { title: "الأنظمة والبرامج", body: "نظام SAP، وبرامج Excel وWord." },
      { title: "الجرد والمتابعة", body: "الجرد الدوري، متابعة الأرصدة، وضبط الفروقات." }
    ],
    testimonials_enabled: true,
    published: true,
    created_at: new Date(now - 86400000 * 40).toISOString(),
    updated_at: new Date(now).toISOString()
  };
  return {
    users: [owner],
    profiles: [profile],
    testimonials: [
      { id: "t1", profile_id: owner.id, author_name: "أحمد سعيد", author_title: "مدير المخازن — مصنع الجيوشي", body: "مصطفى من أكتر الناس اللي اشتغلت معاهم التزامًا. الجرد معاه بيخلص في وقته والأرصدة دايمًا مضبوطة.", approved: true, created_at: new Date(now - 86400000 * 12).toISOString() },
      { id: "t2", profile_id: owner.id, author_name: "منى عبد الرحمن", author_title: "زميلة في الشغل", body: "هادي ومحترم وبيتعلم بسرعة. أي حد يشتغل معاه هيرتاح.", approved: true, created_at: new Date(now - 86400000 * 5).toISOString() },
      { id: "t3", profile_id: owner.id, author_name: "كريم فتحي", author_title: "صاحب شركة", body: "تعاملت معاه في شغل المخزن أكتر من مرة، ودايمًا بيسلّم في الميعاد.", approved: false, created_at: new Date(now - 3600000 * 6).toISOString() }
    ]
  };
}
function demoDb(){
  try {
    const raw = localStorage.getItem(DEMO_KEY);
    if (raw) return JSON.parse(raw);
  } catch(e){}
  const seed = demoSeed();
  localStorage.setItem(DEMO_KEY, JSON.stringify(seed));
  return seed;
}
function demoSave(db){ localStorage.setItem(DEMO_KEY, JSON.stringify(db)); }
function demoUid(){ return "demo-" + Math.random().toString(36).slice(2, 10); }
function emptyProfile(id, username, fullName, email){
  return {
    id: id, username: username, account_type: "person",
    full_name: fullName || "", job_title: "", tagline: "", about: "",
    phone: "", location: "", avatar_url: "",
    experience: [], education: [], skills: [],
    testimonials_enabled: false, published: true,
    email: email || "",
    created_at: new Date().toISOString(), updated_at: new Date().toISOString()
  };
}

/* ==========================================================================
   الـ API: واحد للوضع التجريبي وواحد لسوبابيز
   ========================================================================== */
const API = {
  session(){
    try { return JSON.parse(localStorage.getItem(LS_SESSION) || "null"); } catch(e){ return null; }
  },
  setSession(s){ if (s) localStorage.setItem(LS_SESSION, JSON.stringify(s)); else localStorage.removeItem(LS_SESSION); },
  user(){ const s = this.session(); return s && s.user ? s.user : null; },
  token(){ const s = this.session(); return s && s.access_token ? s.access_token : null; },
  isLoggedIn(){ return !!(this.user() && (DEMO || this.token())); },
  signOut(){ this.setSession(null); },
  async refresh(){
    if (DEMO) return false;
    const s = this.session();
    if (!s || !s.refresh_token) return false;
    try {
      const r = await fetch(SB_URL + "/auth/v1/token?grant_type=refresh_token", {
        method: "POST",
        headers: { apikey: SB_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: s.refresh_token })
      });
      if (!r.ok){ this.setSession(null); return false; }
      const b = await r.json().catch(function(){ return {}; });
      if (!b.access_token){ this.setSession(null); return false; }
      this.setSession({
        access_token: b.access_token,
        refresh_token: b.refresh_token || s.refresh_token,
        expires_at: Date.now() + (b.expires_in || 3600) * 1000,
        user: b.user || s.user
      });
      return true;
    } catch(e){ return false; }
  },
  async currentUser(){
    if (DEMO) return this.user();
    const tk = this.token();
    if (!tk) return null;
    const r = await fetch(SB_URL + "/auth/v1/user", { headers: { apikey: SB_KEY, Authorization: "Bearer " + tk } });
    if (!r.ok) { this.setSession(null); return null; }
    return r.json();
  }
};

/* ---------- تسجيل ودخول ---------- */
API.signUp = async function(email, password, username, fullName){
  if (DEMO){
    const db = demoDb();
    if (db.users.some(function(u){ return u.email === email.toLowerCase(); })) throw new Error("auth.err");
    if (db.profiles.some(function(p){ return p.username === username; })) throw new Error("auth.taken");
    const id = demoUid();
    db.users.push({ id: id, email: email.toLowerCase(), password: password, username: username });
    const prof = emptyProfile(id, username, fullName, email.toLowerCase());
    db.profiles.push(prof);
    demoSave(db);
    this.setSession({ access_token: "demo-token", user: { id: id, email: email.toLowerCase() } });
    return { ok: true, needsConfirm: false };
  }
  const r = await fetch(SB_URL + "/auth/v1/signup", {
    method: "POST",
    headers: { apikey: SB_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ email: email, password: password, data: { username: username, full_name: fullName, account_type: "person" } })
  });
  const body = await r.json().catch(function(){ return {}; });
  if (!r.ok){
    const msg = (body.msg || body.message || body.error_description || body.error || "").toLowerCase();
    if (msg.indexOf("already") > -1) throw new Error("auth.err");
    if (msg.indexOf("username") > -1 || msg.indexOf("duplicate") > -1) throw new Error("auth.taken");
    throw new Error("auth.err");
  }
  if (body.access_token && body.user){
    this.setSession({ access_token: body.access_token, refresh_token: body.refresh_token, expires_at: Date.now() + (body.expires_in || 3600) * 1000, user: body.user });
    try { await this.rpc("create_profile", { p_username: username, p_full_name: fullName, p_account_type: "person" }); } catch(e){}
    return { ok: true, needsConfirm: false };
  }
  return { ok: true, needsConfirm: true };
};

API.signIn = async function(email, password){
  if (DEMO){
    const db = demoDb();
    const u = db.users.find(function(x){ return x.email === email.toLowerCase() && x.password === password; });
    if (!u) throw new Error("auth.badLogin");
    this.setSession({ access_token: "demo-token", user: { id: u.id, email: u.email } });
    return { ok: true };
  }
  const r = await fetch(SB_URL + "/auth/v1/token?grant_type=password", {
    method: "POST",
    headers: { apikey: SB_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ email: email, password: password })
  });
  const body = await r.json().catch(function(){ return {}; });
  if (!r.ok) throw new Error("auth.badLogin");
  this.setSession({ access_token: body.access_token, refresh_token: body.refresh_token, expires_at: Date.now() + (body.expires_in || 3600) * 1000, user: body.user });
  return { ok: true };
};

/* ---------- نداء RPC ---------- */
const SAFE_ERR = ["bad_username","username_taken","bad_avatar","too_big","bad_name","bad_body",
  "not_found","no_profile","closed","too_many","rate_limited","too_many_pending","not_authenticated",
  "username_reserved"];

API.rpc = async function(name, params, retried){
  params = params || {};
  if (DEMO) return demoRpc(name, params, this.user());
  const headers = { apikey: SB_KEY, "Content-Type": "application/json" };
  const tk = this.token();
  if (tk) headers.Authorization = "Bearer " + tk;
  const r = await fetch(SB_URL + "/rest/v1/rpc/" + name, {
    method: "POST",
    headers: headers,
    body: JSON.stringify(params)
  });
  if (!r.ok){
    const body = await r.json().catch(function(){ return {}; });
    const raw = String(body.message || "");
    if (r.status === 401 && !retried && await this.refresh()){
      return this.rpc(name, params, true);
    }
    if (r.status === 401){ this.setSession(null); }
    const err = new Error(SAFE_ERR.indexOf(raw) > -1 ? raw : "rpc");
    err.status = r.status;
    console.warn("[nabza] rpc " + name + ":", raw || r.status);
    throw err;
  }
  if (r.status === 204) return null;
  return r.json();
};

/* ---------- رفع الصورة ---------- */
API.uploadAvatar = async function(file, userId){
  if (DEMO){
    return await new Promise(function(resolve, reject){
      const fr = new FileReader();
      fr.onload = function(){ resolve(fr.result); };
      fr.onerror = function(){ reject(new Error("upload")); };
      fr.readAsDataURL(file);
    });
  }
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const path = userId + "/avatar-" + Date.now() + "." + ext;
  const headers = {
    apikey: SB_KEY,
    "Content-Type": file.type || "image/jpeg",
    "x-upsert": "true",
    "cache-control": "3600"
  };
  if (this.token()) headers.Authorization = "Bearer " + this.token();
  const r = await fetch(SB_URL + "/storage/v1/object/avatars/" + path, {
    method: "POST",
    headers: headers,
    body: file
  });
  if (!r.ok) throw new Error("upload");
  return SB_URL + "/storage/v1/object/public/avatars/" + path;
};

/* ==========================================================================
   الوضع التجريبي: نفس دوال السيرفر
   ========================================================================== */
function demoRpc(name, p, user){
  const db = demoDb();
  const uid = user ? user.id : null;
  const mine = function(){ return db.profiles.find(function(x){ return x.id === uid; }); };
  const pub = function(prof){
    if (!prof) return null;
    return {
      username: prof.username, full_name: prof.full_name, job_title: prof.job_title,
      tagline: prof.tagline, about: prof.about, phone: prof.phone, location: prof.location,
      avatar_url: prof.avatar_url, experience: prof.experience || [],
      education: prof.education || [], skills: prof.skills || [],
      testimonials_enabled: !!prof.testimonials_enabled,
      created_at: prof.created_at
    };
  };
  switch (name){
    case "username_available":
      return !db.profiles.some(function(x){ return x.username === String(p.p_username || "").toLowerCase(); });
    case "create_profile": {
      if (!uid) throw new Error("auth");
      let prof = mine();
      if (!prof){
        prof = emptyProfile(uid, p.p_username, p.p_full_name, user.email);
        db.profiles.push(prof); demoSave(db);
      }
      return pub(prof);
    }
    case "get_my_profile": {
      const prof = mine();
      return prof ? Object.assign({}, prof) : null;
    }
    case "save_profile": {
      const prof = mine();
      if (!prof) throw new Error("auth");
      if (p.p_username && p.p_username !== prof.username){
        if (!validUsername(p.p_username)) throw new Error("bad_username");
        if (db.profiles.some(function(x){ return x.username === p.p_username && x.id !== uid; })) throw new Error("taken");
        prof.username = p.p_username;
      }
      ["full_name","job_title","tagline","about","phone","location","avatar_url"].forEach(function(k){
        if (p["p_" + k] !== undefined) prof[k] = p["p_" + k];
      });
      if (p.p_experience !== undefined) prof.experience = p.p_experience || [];
      if (p.p_education !== undefined) prof.education = p.p_education || [];
      if (p.p_skills !== undefined) prof.skills = p.p_skills || [];
      if (p.p_testimonials_enabled !== undefined) prof.testimonials_enabled = !!p.p_testimonials_enabled;
      prof.updated_at = new Date().toISOString();
      demoSave(db);
      return Object.assign({}, prof);
    }
    case "get_public_profile": {
      const prof = db.profiles.find(function(x){ return x.username === String(p.p_username || "").toLowerCase(); });
      if (!prof || !prof.published) return null;
      const list = db.testimonials.filter(function(x){ return x.profile_id === prof.id && x.approved; })
        .sort(function(a, b){ return new Date(b.created_at) - new Date(a.created_at); })
        .map(function(x){ return { id: x.id, author_name: x.author_name, author_title: x.author_title, body: x.body, created_at: x.created_at }; });
      return { profile: pub(prof), testimonials: list, owner: uid === prof.id };
    }
    case "submit_testimonial": {
      const prof = db.profiles.find(function(x){ return x.username === String(p.p_username || "").toLowerCase(); });
      if (!prof || !prof.published || !prof.testimonials_enabled) throw new Error("closed");
      const row = {
        id: "t" + Math.random().toString(36).slice(2, 9), profile_id: prof.id,
        author_name: String(p.p_author_name || "").slice(0, 60),
        author_title: String(p.p_author_title || "").slice(0, 80),
        body: String(p.p_body || "").slice(0, 800),
        approved: false, created_at: new Date().toISOString()
      };
      db.testimonials.push(row); demoSave(db);
      return { ok: true };
    }
    case "list_my_testimonials": {
      const prof = mine();
      if (!prof) return [];
      return db.testimonials.filter(function(x){ return x.profile_id === prof.id; })
        .sort(function(a, b){ return new Date(b.created_at) - new Date(a.created_at); });
    }
    case "set_testimonial_approved": {
      const prof = mine();
      const row = db.testimonials.find(function(x){ return x.id === p.p_id; });
      if (!prof || !row || row.profile_id !== prof.id) throw new Error("denied");
      row.approved = !!p.p_approved; demoSave(db);
      return { ok: true };
    }
    case "delete_testimonial": {
      const prof = mine();
      const row = db.testimonials.find(function(x){ return x.id === p.p_id; });
      if (!prof || !row || row.profile_id !== prof.id) throw new Error("denied");
      db.testimonials = db.testimonials.filter(function(x){ return x.id !== p.p_id; });
      demoSave(db);
      return { ok: true };
    }
    default:
      throw new Error("unknown rpc: " + name);
  }
}

/* ==========================================================================
   أزرار اللغة والثيم + شريط الوضع التجريبي
   ========================================================================== */
function initChrome(){
  const langBtn = document.getElementById("langBtn");
  if (langBtn){
    langBtn.textContent = curLang() === "ar" ? "EN" : "ع";
    langBtn.addEventListener("click", function(){ setLang(curLang() === "ar" ? "en" : "ar"); });
  }
  const themeBtn = document.getElementById("themeBtn");
  if (themeBtn){
    themeBtn.addEventListener("click", function(){
      setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }
  $$("[data-demo-only]").forEach(function(el){ el.classList.toggle("hidden", !DEMO); });
  if (DEMO){
    const host = document.querySelector("[data-demo-banner]");
    if (host){
      host.innerHTML = '<div class="demo-banner" data-i18n="demo.banner">' + esc(t("demo.banner")) + "</div>";
    }
  }
  applyTexts();
}

/* ==========================================================================
   الصفحة الرئيسية: تسجيل / دخول
   ========================================================================== */
function initLanding(){
  const form = document.getElementById("authForm");
  if (!form) return;

  const tabs = $$(".tabs button");
  const signupFields = $$("[data-only=signup]");
  const note = document.getElementById("authNote");
  const submit = document.getElementById("authSubmit");
  const swap = document.getElementById("authSwap");
  let mode = "signup";

  function setMode(m){
    mode = m;
    tabs.forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-mode") === m); });
    signupFields.forEach(function(el){ el.classList.toggle("hidden", m !== "signup"); });
    submit.textContent = m === "signup" ? t("auth.create") : t("auth.enter");
    if (swap) swap.textContent = m === "signup" ? t("auth.haveAccount") : t("auth.noAccount");
    note.textContent = "";
    note.className = "form-note";
  }
  tabs.forEach(function(b){ b.addEventListener("click", function(){ setMode(b.getAttribute("data-mode")); }); });
  $$('a[data-auth="login"]').forEach(function(a){ a.addEventListener("click", function(){ setMode("login"); }); });
  if (swap) swap.addEventListener("click", function(){ setMode(mode === "signup" ? "login" : "signup"); });

  if (API.isLoggedIn()){
    const box = document.getElementById("authCard");
    if (box){
      box.innerHTML = '<div class="form-grid">' +
        '<p class="lead">' + esc(t("auth.welcome")) + "</p>" +
        '<a class="btn btn-primary btn-block" href="app.html">' + esc(t("nav.app")) + "</a>" +
        '<button type="button" class="btn btn-ghost btn-block" id="landLogout">' + esc(t("app.logout")) + "</button></div>";
      document.getElementById("landLogout").addEventListener("click", function(){
        API.signOut(); location.reload();
      });
      return;
    }
  }

  setMode("signup");

  form.addEventListener("submit", async function(e){
    e.preventDefault();
    const email = (document.getElementById("authEmail").value || "").trim();
    const pass = document.getElementById("authPass").value || "";
    const uname = (document.getElementById("authUser").value || "").trim().toLowerCase();
    const fname = (document.getElementById("authName").value || "").trim();

    function bad(msg){ note.textContent = msg; note.className = "form-note err"; }
    if (!validEmail(email)) return bad(t("auth.badEmail"));
    if (pass.length < 8) return bad(t("auth.shortPass"));
    if (mode === "signup"){
      if (!fname) return bad(t("auth.needName"));
      if (!uname) return bad(t("auth.needUsername"));
      if (!validUsername(uname)) return bad(t("auth.badUsername"));
    }

    submit.disabled = true;
    note.textContent = t("auth.working");
    note.className = "form-note";

    try {
      if (mode === "signup"){
        const taken = await API.rpc("username_available", { p_username: uname });
        if (taken === false) { note.textContent = t("auth.taken"); note.className = "form-note err"; submit.disabled = false; return; }
        const res = await API.signUp(email, pass, uname, fname);
        if (res.needsConfirm){
          note.textContent = t("auth.confirmEmail");
          note.className = "form-note ok";
          submit.disabled = false;
          setMode("login");
          return;
        }
      } else {
        await API.signIn(email, pass);
      }
      location.href = "app.html";
    } catch (err){
      const key = err && err.message && I18N.ar[err.message] ? err.message : "auth.err";
      note.textContent = t(key);
      note.className = "form-note err";
      submit.disabled = false;
    }
  });
}

/* ==========================================================================
   لوحة التحكم
   ========================================================================== */
const APP = { profile: null };

function initApp(){
  const root = document.getElementById("dash");
  if (!root) return;
  if (!API.isLoggedIn() && DEMO && new URLSearchParams(location.search).has("demo")){
    API.setSession({ access_token: "demo-token", user: { id: "demo-user-1", email: "demo@nabza.app" } });
  }
  if (!API.isLoggedIn()){ location.replace("index.html"); return; }

  document.getElementById("logoutBtn").addEventListener("click", function(){
    API.signOut(); location.href = "index.html";
  });

  loadProfile();
}

async function loadProfile(){
  try {
    let p = await API.rpc("get_my_profile", {});
    if (!p){
      const s = API.session();
      const uname = (s && s.user && s.user.user_metadata && s.user.user_metadata.username) || "";
      if (uname) p = await API.rpc("create_profile", { p_username: uname, p_full_name: "", p_account_type: "person" });
    }
    if (!p){ API.signOut(); location.replace("index.html"); return; }
    if (!Array.isArray(p.experience)) p.experience = [];
    if (!Array.isArray(p.education)) p.education = [];
    if (!Array.isArray(p.skills)) p.skills = [];
    APP.profile = p;
    renderBrandAvatar(p.avatar_url);
    renderProfile();
    loadReports();
    loadTests();
  } catch (e){
    if (!API.isLoggedIn()){ location.replace("index.html"); return; }
    const root = document.getElementById("dash");
    if (root){
      root.innerHTML = '<div class="card center-note"><h2>' + esc(t("app.loadErr")) + "</h2>" +
        '<p class="lead">' + esc(t("app.loadErrHint")) + "</p>" +
        '<button type="button" class="btn btn-primary" id="retryLoad">' + esc(t("app.retry")) + "</button></div>";
      const r = document.getElementById("retryLoad");
      if (r) r.addEventListener("click", function(){ location.reload(); });
    } else {
      toast(t("toast.err"), true);
    }
  }
}

function val(sel, root){ const el = $(sel, root); return el ? el.value : ""; }

function renderProfile(){
  const p = APP.profile;
  $("#fFullName").value = p.full_name || "";
  $("#fJobTitle").value = p.job_title || "";
  $("#fTagline").value = p.tagline || "";
  $("#fAbout").value = p.about || "";
  $("#fPhone").value = p.phone || "";
  $("#fLocation").value = p.location || "";
  $("#fUsername").value = p.username || "";
  const head = document.getElementById("dashName");
  if (head) head.textContent = p.full_name || p.username || "";
  renderAvatar();
  renderExp();
  renderEdu();
  renderSkills();
  renderTestsToggle();
  renderLink();
}

function renderAvatar(){
  const box = document.getElementById("avatarPreview");
  if (!box) return;
  const url = APP.profile.avatar_url;
  box.innerHTML = url ? '<img src="' + esc(url) + '" alt="">' : esc(initials(APP.profile.full_name || APP.profile.username));
}

/* لوجو الهيدر: صورة صاحب الحساب لو موجودة، وإلا حرف «ن» */
function renderBrandAvatar(url){
  const marks = document.querySelectorAll(".brand-mark");
  for (let i = 0; i < marks.length; i++){
    const el = marks[i];
    if (url){
      el.innerHTML = '<img src="' + esc(url) + '" alt="">';
      el.classList.add("has-photo");
    } else {
      el.textContent = "ن";
      el.classList.remove("has-photo");
    }
  }
}

/* ---------- خبرات / تعليم / مهارات ---------- */
function renderExp(){
  const list = document.getElementById("expList");
  const items = APP.profile.experience || [];
  list.innerHTML = items.length ? "" : '<div class="rep-empty">' + esc(t("app.addExp")) + "</div>";
  items.forEach(function(it, i){
    const el = document.createElement("div");
    el.className = "rep-item";
    el.innerHTML =
      '<div class="rep-item-head"><strong>' + esc(t("app.pane.exp")) + " " + (i + 1) + "</strong>" +
      '<button type="button" class="btn btn-danger btn-sm" data-del> ' + esc(t("app.remove")) + "</button></div>" +
      '<div class="field-row">' +
        '<div class="field"><label>' + esc(t("app.exp.title")) + '</label><input data-k="title" value="' + esc(it.title || "") + '"></div>' +
        '<div class="field"><label>' + esc(t("app.exp.company")) + '</label><input data-k="company" value="' + esc(it.company || "") + '"></div>' +
      "</div>" +
      '<div class="field-row">' +
        '<div class="field"><label>' + esc(t("app.exp.from")) + '</label><input data-k="from" value="' + esc(it.from || "") + '"></div>' +
        '<div class="field"><label>' + esc(t("app.exp.to")) + '</label><input data-k="to" value="' + esc(it.to || "") + '"></div>' +
      "</div>" +
      '<div class="field"><label>' + esc(t("app.exp.points")) + '</label><textarea data-k="points">' + esc(it.points || "") + "</textarea></div>";
    el.querySelector("[data-del]").addEventListener("click", function(){
      readForm(); APP.profile.experience.splice(i, 1); renderExp();
    });
    list.appendChild(el);
  });
}

function renderEdu(){
  const list = document.getElementById("eduList");
  const items = APP.profile.education || [];
  list.innerHTML = items.length ? "" : '<div class="rep-empty">' + esc(t("app.addEdu")) + "</div>";
  items.forEach(function(it, i){
    const el = document.createElement("div");
    el.className = "rep-item";
    el.innerHTML =
      '<div class="rep-item-head"><strong>' + esc(t("app.pane.edu")) + " " + (i + 1) + "</strong>" +
      '<button type="button" class="btn btn-danger btn-sm" data-del>' + esc(t("app.remove")) + "</button></div>" +
      '<div class="field"><label>' + esc(t("app.edu.degree")) + '</label><input data-k="degree" value="' + esc(it.degree || "") + '"></div>' +
      '<div class="field-row">' +
        '<div class="field"><label>' + esc(t("app.edu.school")) + '</label><input data-k="school" value="' + esc(it.school || "") + '"></div>' +
        '<div class="field"><label>' + esc(t("app.edu.year")) + '</label><input data-k="year" value="' + esc(it.year || "") + '"></div>' +
      "</div>";
    el.querySelector("[data-del]").addEventListener("click", function(){
      readForm(); APP.profile.education.splice(i, 1); renderEdu();
    });
    list.appendChild(el);
  });
}

function renderSkills(){
  const list = document.getElementById("skillsList");
  const items = APP.profile.skills || [];
  list.innerHTML = items.length ? "" : '<div class="rep-empty">' + esc(t("app.addSkill")) + "</div>";
  items.forEach(function(it, i){
    const el = document.createElement("div");
    el.className = "rep-item";
    el.innerHTML =
      '<div class="rep-item-head"><strong>' + esc(t("app.pane.skills")) + " " + (i + 1) + "</strong>" +
      '<button type="button" class="btn btn-danger btn-sm" data-del>' + esc(t("app.remove")) + "</button></div>" +
      '<div class="field"><label>' + esc(t("app.skill.title")) + '</label><input data-k="title" value="' + esc(it.title || "") + '"></div>' +
      '<div class="field"><label>' + esc(t("app.skill.body")) + '</label><input data-k="body" value="' + esc(it.body || "") + '"></div>';
    el.querySelector("[data-del]").addEventListener("click", function(){
      readForm(); APP.profile.skills.splice(i, 1); renderSkills();
    });
    list.appendChild(el);
  });
}

function readForm(){
  const p = APP.profile;
  p.full_name = val("#fFullName").trim();
  p.job_title = val("#fJobTitle").trim();
  p.tagline = val("#fTagline").trim();
  p.about = val("#fAbout").trim();
  p.phone = val("#fPhone").trim();
  p.location = val("#fLocation").trim();
  p.username = val("#fUsername").trim().toLowerCase();
  p.experience = $$("#expList .rep-item").map(function(el){
    return {
      title: val('[data-k="title"]', el).trim(), company: val('[data-k="company"]', el).trim(),
      from: val('[data-k="from"]', el).trim(), to: val('[data-k="to"]', el).trim(),
      points: val('[data-k="points"]', el)
    };
  }).filter(function(x){ return x.title || x.company; });
  p.education = $$("#eduList .rep-item").map(function(el){
    return { degree: val('[data-k="degree"]', el).trim(), school: val('[data-k="school"]', el).trim(), year: val('[data-k="year"]', el).trim() };
  }).filter(function(x){ return x.degree || x.school; });
  p.skills = $$("#skillsList .rep-item").map(function(el){
    return { title: val('[data-k="title"]', el).trim(), body: val('[data-k="body"]', el).trim() };
  }).filter(function(x){ return x.title; });
}

async function saveProfile(silent){
  readForm();
  const p = APP.profile;
  const note = document.getElementById("saveNote");
  if (!validUsername(p.username)){
    note.textContent = t("auth.badUsername");
    note.className = "form-note err";
    return false;
  }
  const btn = document.getElementById("saveBtn");
  if (!silent){ btn.disabled = true; note.textContent = t("app.saving"); note.className = "form-note"; }
  try {
    const params = {
      p_username: p.username, p_full_name: p.full_name, p_job_title: p.job_title,
      p_tagline: p.tagline, p_about: p.about, p_phone: p.phone, p_location: p.location,
      p_avatar_url: p.avatar_url || "", p_experience: p.experience, p_education: p.education,
      p_skills: p.skills, p_testimonials_enabled: !!p.testimonials_enabled
    };
    /* الإعدادات دي بتتبعت بس لو الداتابيز بترجّعها (بعد تحديث الأمان) */
    if (p.show_phone !== undefined) params.p_show_phone = !!p.show_phone;
    if (p.published !== undefined) params.p_published = p.published !== false;
    const saved = await API.rpc("save_profile", params);
    if (saved && saved.username) p.username = saved.username;
    note.textContent = t("app.saved");
    note.className = "form-note ok";
    if (!silent) toast(t("app.saved"));
    renderLink();
    renderAvatar();
    const head = document.getElementById("dashName");
    if (head) head.textContent = p.full_name || p.username;
    return true;
  } catch (err){
    const taken = err && err.message === "taken";
    note.textContent = t(taken ? "auth.taken" : "toast.err");
    note.className = "form-note err";
    if (silent) toast(t(taken ? "auth.taken" : "toast.err"), true);
    return false;
  } finally {
    if (!silent) btn.disabled = false;
  }
}

/* ---------- ربط أزرار لوحة التحكم ---------- */
function wireApp(){
  const save = document.getElementById("saveBtn");
  if (!save) return;

  save.addEventListener("click", function(){ saveProfile(false); });

  document.getElementById("addExp").addEventListener("click", function(){
    readForm(); APP.profile.experience.push({ title:"", company:"", from:"", to:"", points:"" }); renderExp();
  });
  document.getElementById("addEdu").addEventListener("click", function(){
    readForm(); APP.profile.education.push({ degree:"", school:"", year:"" }); renderEdu();
  });
  document.getElementById("addSkill").addEventListener("click", function(){
    readForm(); APP.profile.skills.push({ title:"", body:"" }); renderSkills();
  });

  const photo = document.getElementById("avatarInput");
  photo.addEventListener("change", async function(){
    const file = photo.files && photo.files[0];
    if (!file) return;
    const note = document.getElementById("photoNote");
    if (!file.type || file.type.indexOf("image/") !== 0){
      note.textContent = t("app.uploadType"); note.className = "form-note err"; return;
    }
    if (file.size > 2 * 1024 * 1024){ note.textContent = t("app.uploadErr"); note.className = "form-note err"; return; }
    note.textContent = t("app.uploading"); note.className = "form-note";
    try {
      const user = API.user();
      const url = await API.uploadAvatar(file, user.id);
      APP.profile.avatar_url = url;
      renderAvatar();
      renderBrandAvatar(url);
      await saveProfile(true);
      note.textContent = t("app.uploaded"); note.className = "form-note ok";
    } catch (e){
      note.textContent = t("app.uploadErr"); note.className = "form-note err";
    }
  });

  const copy = document.getElementById("copyLink");
  copy.addEventListener("click", function(){
    copyText(profileUrl(APP.profile.username)).then(function(){ toast(t("app.copied")); });
  });

  const toggle = document.getElementById("tToggle");
  toggle.addEventListener("click", function(){
    APP.profile.testimonials_enabled = !APP.profile.testimonials_enabled;
    toggle.setAttribute("aria-checked", APP.profile.testimonials_enabled ? "true" : "false");
    saveProfile(true);
  });

  const phT = document.getElementById("phoneToggle");
  if (phT) phT.addEventListener("click", function(){
    APP.profile.show_phone = !APP.profile.show_phone;
    phT.setAttribute("aria-checked", APP.profile.show_phone ? "true" : "false");
    saveProfile(true);
  });

  const pbT = document.getElementById("pubToggle");
  if (pbT) pbT.addEventListener("click", function(){
    APP.profile.published = APP.profile.published === false;
    pbT.setAttribute("aria-checked", APP.profile.published === false ? "false" : "true");
    saveProfile(true);
  });

  $$(".side a").forEach(function(a){
    a.addEventListener("click", function(){
      $$(".side a").forEach(function(x){ x.classList.remove("active"); });
      a.classList.add("active");
    });
  });

  document.addEventListener("nabza:lang", function(){
    if (!APP.profile) return;
    renderExp(); renderEdu(); renderSkills(); renderLink();
    loadTests();
  });
}

function renderLink(){
  const code = document.getElementById("myLink");
  if (!code || !APP.profile) return;
  const url = profileUrl(APP.profile.username);
  code.textContent = url;
  ["viewLink", "viewLink2"].forEach(function(id){
    const v = document.getElementById(id);
    if (v) v.href = url;
  });
}

async function loadReports(){
  const nav = document.getElementById("navReports");
  const list = document.getElementById("repList");
  if (!nav || !list) return;
  if (!APP.profile || !APP.profile.is_admin){ nav.classList.add("hidden"); return; }
  nav.classList.remove("hidden");
  list.innerHTML = '<div class="skeleton"></div>';
  try {
    const rows = await API.rpc("list_reports", {});
    renderReports(Array.isArray(rows) ? rows : []);
  } catch (e){
    list.innerHTML = '<div class="rep-empty">' + esc(t("rep.err")) + "</div>";
  }
}

function renderReports(rows){
  const list = document.getElementById("repList");
  if (!list) return;
  NOTICE.reports = rows.length;
  renderNotice();
  if (!rows.length){
    list.innerHTML = '<div class="rep-empty">' + esc(t("rep.empty")) + "</div>";
    return;
  }
  list.innerHTML = "";
  rows.forEach(function(r){
    const el = document.createElement("div");
    el.className = "rep-item";
    const when = r.created_at ? new Date(r.created_at).toLocaleDateString("ar-EG") : "";
    el.innerHTML =
      '<div class="t-head"><strong>' + esc(r.username || "") + "</strong>" +
      '<span class="t-badge">' + esc(t("rep." + r.reason) || r.reason) + "</span></div>" +
      '<div class="t-body">' + esc(r.details || "") + "</div>" +
      '<div class="t-meta">' + esc(when) + (r.published ? "" : " · " + esc(t("rep.hidden"))) + "</div>" +
      '<div class="t-actions">' +
        '<button type="button" class="btn btn-ghost btn-sm" data-act="unpublish">' + esc(t("rep.hide")) + "</button>" +
        '<button type="button" class="btn btn-ghost btn-sm" data-act="dismiss">' + esc(t("rep.dismiss")) + "</button>" +
      "</div>";
    el.querySelectorAll("button[data-act]").forEach(function(b){
      b.addEventListener("click", async function(){
        b.disabled = true;
        try {
          await API.rpc("resolve_report", { p_id: r.id, p_action: b.getAttribute("data-act") });
          el.remove();
          if (!list.children.length) list.innerHTML = '<div class="rep-empty">' + esc(t("rep.empty")) + "</div>";
          NOTICE.reports = list.querySelectorAll(".rep-item").length;
          renderNotice();
        } catch (e){
          if (e && e.message === "not_found"){
            el.remove();
            if (!list.children.length) list.innerHTML = '<div class="rep-empty">' + esc(t("rep.empty")) + "</div>";
          } else {
            b.disabled = false;
            toast(t("rep.err"), true);
          }
        }
      });
    });
    list.appendChild(el);
  });
}


/* ---------- تنبيه أعلى اللوحة: آراء مستنية / بلاغات ---------- */
const NOTICE = { tests: 0, reports: 0 };

function renderNotice(){
  const box = document.getElementById("dashNotice");
  if (!box) return;
  const parts = [];
  if (NOTICE.tests > 0){
    parts.push('<span>' + esc(t("notice.tests").replace("{n}", NOTICE.tests)) + "</span>" +
      '<button type="button" data-goto="pane-tests">' + esc(t("notice.review")) + "</button>");
  }
  if (NOTICE.reports > 0){
    parts.push('<span>' + esc(t("notice.reports").replace("{n}", NOTICE.reports)) + "</span>" +
      '<button type="button" data-goto="pane-reports">' + esc(t("notice.open")) + "</button>");
  }
  if (!parts.length){ box.classList.add("hidden"); box.innerHTML = ""; return; }
  box.classList.remove("hidden");
  box.innerHTML = parts.join("");
  box.querySelectorAll("button[data-goto]").forEach(function(b){
    b.addEventListener("click", function(){
      const id = b.getAttribute("data-goto");
      const pane = document.getElementById(id);
      if (pane) pane.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function renderTestsToggle(){
  const toggle = document.getElementById("tToggle");
  if (!toggle || !APP.profile) return;
  toggle.setAttribute("aria-checked", APP.profile.testimonials_enabled ? "true" : "false");
  const ph = document.getElementById("phoneToggle");
  if (ph) ph.setAttribute("aria-checked", APP.profile.show_phone === false ? "false" : "true");
  const pb = document.getElementById("pubToggle");
  if (pb) pb.setAttribute("aria-checked", APP.profile.published === false ? "false" : "true");
}

async function loadTests(){
  const list = document.getElementById("tList");
  if (!list) return;
  list.innerHTML = '<div class="skeleton"></div>';
  try {
    const rows = await API.rpc("list_my_testimonials", {});
    renderTests(Array.isArray(rows) ? rows : []);
  } catch (e){
    list.innerHTML = "";
  }
}

function renderTests(rows){
  const list = document.getElementById("tList");
  if (!list) return;
  NOTICE.tests = rows.filter(function(r){ return !r.approved; }).length;
  renderNotice();
  if (!rows.length){
    list.innerHTML = '<div class="rep-empty">' + esc(t("app.noTests")) + "</div>";
    return;
  }
  list.innerHTML = "";
  rows.forEach(function(row){
    const card = document.createElement("div");
    card.className = "t-card";
    card.innerHTML =
      '<div class="t-head"><strong>' + esc(row.author_name || "—") + "</strong>" +
      (row.author_title ? '<span class="muted">' + esc(row.author_title) + "</span>" : "") +
      '<span class="chip ' + (row.approved ? "" : "warn") + ' plain">' + esc(row.approved ? t("app.testsApproved") : t("app.testsPending")) + "</span></div>" +
      '<div class="t-body">' + esc(row.body || "") + "</div>" +
      '<div class="t-actions">' +
        (row.approved ? '<button type="button" class="btn btn-ghost btn-sm" data-hide>' + esc(t("app.hide")) + "</button>"
                      : '<button type="button" class="btn btn-primary btn-sm" data-approve>' + esc(t("app.approve")) + "</button>") +
        '<button type="button" class="btn btn-danger btn-sm" data-del>' + esc(t("app.delete")) + "</button>" +
      "</div>";
    const act = async function(name, params){
      try { await API.rpc(name, params); loadTests(); }
      catch (e){ toast(t("toast.err"), true); }
    };
    const ap = card.querySelector("[data-approve]");
    if (ap) ap.addEventListener("click", function(){ act("set_testimonial_approved", { p_id: row.id, p_approved: true }); });
    const hd = card.querySelector("[data-hide]");
    if (hd) hd.addEventListener("click", function(){ act("set_testimonial_approved", { p_id: row.id, p_approved: false }); });
    card.querySelector("[data-del]").addEventListener("click", function(){
      if (window.confirm(t("app.confirmDelete"))) act("delete_testimonial", { p_id: row.id });
    });
    list.appendChild(card);
  });
}

/* ==========================================================================
   الصفحة العامة p.html?u=username
   ========================================================================== */
function initPublic(){
  const root = document.getElementById("pub");
  if (!root) return;
  const u = (new URLSearchParams(location.search).get("u") || "").trim().toLowerCase();
  if (!u){ showNotFound(); return; }
  wireReport(u);
  loadPublic(u);
}

/* ---------- بلّغ عن الصفحة ---------- */
function wireReport(username){
  const btn = document.getElementById("reportSend");
  if (!btn) return;
  const note = document.getElementById("reportNote");
  btn.addEventListener("click", async function(){
    const reason = (document.getElementById("reportReason") || {}).value || "other";
    const details = (document.getElementById("reportDetails") || {}).value || "";
    btn.disabled = true;
    note.textContent = t("report.sending");
    note.className = "form-note";
    try {
      await API.rpc("submit_report", { p_username: username, p_reason: reason, p_details: details });
      note.textContent = t("report.ok");
      note.className = "form-note ok";
      document.getElementById("reportDetails").value = "";
    } catch (e){
      note.textContent = e && e.message === "rate_limited" ? t("report.limit") : t("report.err");
      note.className = "form-note err";
    } finally {
      btn.disabled = false;
    }
  });
}

function showNotFound(){
  const nf = document.getElementById("pubNotFound");
  const body = document.getElementById("pubBody");
  if (nf) nf.classList.remove("hidden");
  if (body) body.classList.add("hidden");
}

async function loadPublic(username){
  try {
    const data = await API.rpc("get_public_profile", { p_username: username });
    if (!data || !data.profile){ showNotFound(); return; }
    renderPublic(data.profile, data.testimonials || [], !!data.owner);
  } catch (e){
    showNotFound();
  }
}

function renderPublic(p, tests, isOwner){
  const fullName = p.full_name || p.username;
  document.title = fullName + (p.job_title ? " | " + p.job_title : "");
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", (p.tagline || p.about || fullName).slice(0, 150));

  const av = document.getElementById("pubAvatar");
  if (av){
    av.innerHTML = p.avatar_url ? '<img src="' + esc(p.avatar_url) + '" alt="' + esc(fullName) + '">' : esc(initials(fullName));
    if (!p.avatar_url) av.classList.add("letter");
  }
  const h1 = document.getElementById("pubName");
  if (h1) h1.textContent = fullName;
  const role = document.getElementById("pubRole");
  if (role){ role.textContent = p.job_title || ""; role.classList.toggle("hidden", !p.job_title); }
  const tag = document.getElementById("pubTagline");
  if (tag){ tag.textContent = p.tagline || ""; tag.classList.toggle("hidden", !p.tagline); }

  const place = document.getElementById("pubPlace");
  if (place){ place.textContent = p.location || ""; place.closest("div").classList.toggle("hidden", !p.location); }

  const ownerNote = document.getElementById("pubOwnerNote");
  if (ownerNote) ownerNote.classList.toggle("hidden", !isOwner);

  /* نبذة */
  const aboutSec = document.getElementById("secAbout");
  if (aboutSec){
    const body = document.getElementById("pubAbout");
    body.textContent = p.about || "";
    aboutSec.classList.toggle("hidden", !p.about);
    const navA = document.querySelector('.nav a[href="#about"]');
    if (navA) navA.classList.toggle("hidden", !p.about);
  }

  /* خبرات */
  const expSec = document.getElementById("secExp");
  const expWrap = document.getElementById("pubExp");
  const exps = (p.experience || []).filter(function(x){ return x && (x.title || x.company); });
  if (expSec){
    expSec.classList.toggle("hidden", !exps.length);
    const navA = document.querySelector('.nav a[href="#experience"]');
    if (navA) navA.classList.toggle("hidden", !exps.length);
  }
  if (expWrap){
    expWrap.innerHTML = exps.map(function(x){
      const pts = String(x.points || "").split("\n").map(function(s){ return s.trim(); }).filter(Boolean);
      return '<div class="job"><div class="job-head"><div><h3>' + esc(x.title || "") + "</h3>" +
        (x.company ? '<div class="company">' + esc(x.company) + "</div>" : "") + "</div>" +
        ((x.from || x.to) ? '<span class="when">' + esc([x.from, x.to].filter(Boolean).join(" — ")) + "</span>" : "") +
        "</div>" +
        (pts.length ? '<ul class="points">' + pts.map(function(pt){ return "<li>" + esc(pt) + "</li>"; }).join("") + "</ul>" : "") +
        "</div>";
    }).join("");
  }

  /* تعليم */
  const eduSec = document.getElementById("secEdu");
  const eduWrap = document.getElementById("pubEdu");
  const edus = (p.education || []).filter(function(x){ return x && (x.degree || x.school); });
  if (eduSec){
    eduSec.classList.toggle("hidden", !edus.length);
    const navA = document.querySelector('.nav a[href="#education"]');
    if (navA) navA.classList.toggle("hidden", !edus.length);
  }
  if (eduWrap){
    eduWrap.innerHTML = edus.map(function(x){
      return '<div class="edu"><div class="edu-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg></div>' +
        "<div><h3>" + esc(x.degree || "") + "</h3>" +
        '<div class="muted">' + esc([x.school, x.year].filter(Boolean).join(" — ")) + "</div></div></div>";
    }).join("");
  }

  /* مهارات */
  const skillsSec = document.getElementById("secSkills");
  const skillsWrap = document.getElementById("pubSkills");
  const skills = (p.skills || []).filter(function(x){ return x && x.title; });
  if (skillsSec){
    skillsSec.classList.toggle("hidden", !skills.length);
    const navA = document.querySelector('.nav a[href="#skills"]');
    if (navA) navA.classList.toggle("hidden", !skills.length);
  }
  if (skillsWrap){
    skillsWrap.innerHTML = skills.map(function(x){
      return '<div class="skill"><h3>' + esc(x.title) + "</h3>" + (x.body ? "<p>" + esc(x.body) + "</p>" : "") + "</div>";
    }).join("");
  }

  /* تواصل */
  const contactSec = document.getElementById("secContact");
  const contactWrap = document.getElementById("pubContact");
  const phone = digitsOnly(p.phone || "");
  if (contactSec){
    contactSec.classList.toggle("hidden", !phone);
    const navA = document.querySelector('.nav a[href="#contact"]');
    if (navA) navA.classList.toggle("hidden", !phone);
  }
  if (contactWrap){
    const wa = phone.replace(/^\+/, "").replace(/^0/, "20");
    contactWrap.innerHTML = phone ? (
      '<a class="contact-card" href="tel:' + esc(phone) + '">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>' +
        '<span class="cc-label">' + esc(t("p.call")) + '</span><span class="cc-value">' + esc(phone) + "</span></a>" +
      '<a class="contact-card" href="https://wa.me/' + esc(wa) + '" target="_blank" rel="noopener">' +
        '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.6-.7c.1-.2.1-.3 0-.5l-.7-1.6c-.1-.2-.2-.2-.4-.2h-.5c-.2 0-.5.1-.7.4-.3.3-.8 1-.8 2s.8 2.1 1 2.3c.1.2 1.6 2.5 3.9 3.4 1.5.6 2 .6 2.4.5.5-.1 1.4-.6 1.6-1.1s.2-1 .2-1.1z"/></svg>' +
        '<span class="cc-label">' + esc(t("p.whatsapp")) + '</span><span class="cc-value">' + esc(t("p.openChat")) + "</span></a>"
    ) : "";
  }

  /* الآراء */
  const testsSec = document.getElementById("secTests");
  if (testsSec){
    testsSec.classList.toggle("hidden", !p.testimonials_enabled);
    const navA = document.querySelector('.nav a[href="#testimonials"]');
    if (navA) navA.classList.toggle("hidden", !p.testimonials_enabled);
  }
  if (p.testimonials_enabled) renderPublicTests(p.username, tests, isOwner);

  /* زرار نسخ اللينك */
  const copyBtn = document.getElementById("pubCopy");
  if (copyBtn){
    copyBtn.addEventListener("click", function(){ copyText(location.href).then(function(){ toast(t("app.copied")); }); });
  }
}

function renderPublicTests(username, tests, isOwner){
  const list = document.getElementById("testsList");
  const empty = document.getElementById("testsEmpty");
  if (list){
    if (!tests.length){
      list.innerHTML = "";
      if (empty) empty.classList.remove("hidden");
    } else {
      if (empty) empty.classList.add("hidden");
      list.innerHTML = tests.map(function(x){
        return '<div class="guest-card"><div class="guest-head">' +
          '<div class="guest-avatar">' + esc(initials(x.author_name || "؟")) + "</div>" +
          '<div class="guest-meta"><strong>' + esc(x.author_name || "") + "</strong>" +
          '<span class="guest-date">' + esc([x.author_title, fmtDate(x.created_at)].filter(Boolean).join(" · ")) + "</span></div></div>" +
          '<div class="guest-text">' + esc(x.body || "") + "</div></div>";
      }).join("");
    }
  }

  const form = document.getElementById("testsForm");
  if (!form) return;
  if (isOwner){ form.classList.add("hidden"); return; }
  form.addEventListener("submit", async function(e){
    e.preventDefault();
    const name = val("#tName").trim();
    const role = val("#tRole").trim();
    const body = val("#tBody").trim();
    const note = document.getElementById("tNote");
    if (!name || !body){ note.textContent = t("t.errFill"); note.className = "form-note err"; return; }
    const btn = document.getElementById("tSubmit");
    btn.disabled = true; note.textContent = t("t.sending"); note.className = "form-note";
    try {
      await API.rpc("submit_testimonial", { p_username: username, p_author_name: name, p_author_title: role, p_body: body });
      form.reset();
      note.textContent = t("t.ok"); note.className = "form-note ok";
    } catch (err){
      note.textContent = t("t.err"); note.className = "form-note err";
    } finally { btn.disabled = false; }
  });
}

/* ---------- تشغيل ---------- */
document.addEventListener("DOMContentLoaded", function(){
  initChrome();
  initLanding();
  if (document.getElementById("dash")){ initApp(); wireApp(); }
  initPublic();
});

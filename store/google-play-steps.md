# خطوات رفع إيلاف على جوجل بلاي

معرّف التطبيق: `app.ilaf.quran` (ما ينفعش يتغير بعد أول رفع)

## 1. مفتاح الرفع (مرة واحدة، من الكمبيوتر)
1. في GitHub افتح المستودع، وبعدين **Settings**، **Secrets and variables**، **Actions**، **New repository secret**.
2. الاسم `KEYSTORE_PASSWORD`، والقيمة كلمة سر تختارها انت (8 حروف أو أكتر). اكتبها في مكان آمن، ومحدش يعرفها غيرك.
3. افتح **Actions**، واختار **Make upload key (once)**، ودوس **Run workflow**.
4. لما يخلص، نزّل الملف **ilaf-upload-key** من آخر الصفحة (بيتمسح بعد يوم). جواه ملفين:
   - `ilaf-upload.jks`: احتفظ بنسخة منه في مكان آمن (جوجل درايف مثلا).
   - `KEYSTORE_B64.txt`: افتحه وانسخ كل اللي فيه.
5. اعمل سر جديد اسمه `KEYSTORE_B64` والصق فيه النص اللي نسخته.
6. افتح **Actions**، واختار **Build Android app**، ودوس **Run workflow**. لما يخلص نزّل **ilaf-google-play**، جواه `app-release.aab`، ده الملف اللي بيترفع على جوجل بلاي.

## 2. حساب المطوّر
- اعمل حساب على play.google.com/console، نوعه **Personal**، والرسوم 25 دولار مرة واحدة، وبيطلب إثبات شخصية.
- الحسابات الشخصية الجديدة لازم تعمل **اختبار مغلق** الأول: 12 شخص على الأقل يفضلوا مشتركين 14 يوم ورا بعض، وبعدها تقدر تطلب النشر للكل. أهلك وصحابك ينفعوا يكونوا المختبرين.

## 3. إنشاء التطبيق في Play Console
- **Create app**: الاسم `إيلاف: قرآن وصلاة`، اللغة الأساسية العربية، App، Free.
- **Main store listing**: انسخ من `store/listing.md`، وارفع الصور من فولدر `store/`، وضيف الترجمة الإنجليزي.
- **Testing > Closed testing**: اعمل إصدار وارفع `app-release.aab`، وضيف إيميلات المختبرين.
- وافق على **Play App Signing** لما يسألك (جوجل بتحفظ مفتاح التوقيع النهائي، ومفتاحك ده للرفع بس).

## 4. إجابات صفحة App content
- **Privacy policy:** https://waledafify49-beep.github.io/sabeel/privacy.html
- **Ads:** No, my app does not contain ads.
- **App access:** All functionality is available without special access.
- **Content rating** (الاستبيان): التصنيف Reference, News, or Educational. كل الأسئلة No: مفيش عنف ولا محتوى جنسي ولا ألفاظ ولا مخدرات ولا قمار، ومفيش تواصل بين المستخدمين، ومفيش مشاركة للموقع، ومفيش شراء جوه التطبيق. المتوقع: مناسب لكل الأعمار.
- **Target audience:** اختار كل الأعمار بما فيها الأطفال، لأن فيه قسم أدعية للأطفال. التطبيق مفيهوش إعلانات ولا بيجمع بيانات، فبيوافق شروط تطبيقات العيلة.
- **Data safety:**
  - Does your app collect or share any of the required user data types? **No**
  - كل البيانات (المدينة، الأسماء، الختمة، التسجيلات) بتتحفظ على الجهاز بس.
  - التلاوة بتيجي من cdn.islamic.network زي فتح أي موقع، ومفيش بيانات شخصية بتتبعت.
- **Exact alarms** (لو سألك): التطبيق بيستخدم المنبّه الدقيق عشان تنبيهات مواقيت الصلاة في وقتها بالظبط، والمستخدم هو اللي بيفعّلها.
- **Government app:** No. **Financial features:** None. **Health:** None. **News app:** No.
- **Contact details:** إيميل للتواصل بيظهر للناس في صفحة المتجر، واكتبه كمان في آخر سياسة الخصوصية.

## 5. بعد الـ14 يوم
- **Publishing overview > Apply for production**، وجاوب أسئلة الاختبار، وبعد الموافقة ارفع نفس الإصدار للـ Production.
- بعد النشر حط رابط التطبيق في `APP_URL` في أول `www/app.js`.

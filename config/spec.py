from fields import *
use_repo("tw-tuhfa")
KEYS = {"tuhfa-hero": "f093269b-b259-5171-a374-2c36c2ff4616", "tuhfa-smart-products": "e63d01bf-9778-5f2b-9e2f-e9352a33211c", "tuhfa-countdown": "ff51ac99-0f78-53a6-83e0-1f013462bceb",
        "tuhfa-numbers": "f9615bf5-b129-54f1-8b20-f05703f5b8ef", "tuhfa-compare": "4e689d49-808c-5e57-8252-f33c6f46cb58", "tuhfa-reviews": "814aea00-cde3-5838-b7ef-d77919dbd6dc",
        "tuhfa-categories": "3145be20-1fbf-57b6-ad94-ebc200cffe8b"}
SLIDES = [{"image": media("hero-luxury.jpg"), "eyebrow": "مجموعة حصرية", "title": "فخامة تليق بك", "text": "قطع مختارة بعناية لمن يقدّر التفاصيل", "button": "تسوّق الآن", "link": ""},
          {"image": media("hero-fashion.jpg"), "eyebrow": "وصل حديثاً", "title": "أناقة كل يوم", "text": "تشكيلة الموسم الجديدة متوفرة الآن", "button": "اكتشف الجديد", "link": ""},
          {"image": media("gifts.jpg"), "eyebrow": "هدايا", "title": "هدية تبقى في الذاكرة", "text": "تغليف فاخر وبطاقة إهداء مجاناً", "button": "اختر هديتك", "link": ""}]
hero = dict(title="تُحفة · سلايدر سينمائي", icon="sicon-image-carousel", name="tuhfa-hero", fields=[
    COLL("slides", "الشرائح", [IMG("image", "الصورة (يفضّل 1920×900)"), IMG("image_m", "صورة الجوال (اختياري)"), T("eyebrow", "السطر العلوي", "", mx=40), T("title", "العنوان", "عنوان الشريحة", mx=80),
         TA("text", "الوصف", "", mx=200), T("button", "نص الزر", "تسوّق الآن", mx=30), URL("link", "رابط الزر")], SLIDES, mx=8, item="شريحة"),
    RADIO("effect", "حركة الانتقال", [("zoom", "تقريب سينمائي"), ("fade", "تلاشي"), ("slide", "انزلاق")]), NUM("height", "الارتفاع (% من الشاشة)", 80, 40, 100),
    NUM("seconds", "مدة كل شريحة (ثانية)", 6, 3, 15), NUM("overlay", "تعتيم الصورة (%)", 40, 0, 85),
    RADIO("align", "مكان النص", [("start", "بداية الشاشة"), ("center", "في المنتصف"), ("end", "نهاية الشاشة")]),
    SW("progress", "شريط تقدّم الشرائح", True), SW("arrows", "أسهم التنقل", True), SW("pause_hover", "إيقاف مؤقت عند المرور", True)] + DESIGN(anim="fade"))
smartp = dict(title="تُحفة · منتجات بشارات ذكية", icon="sicon-star", name="tuhfa-smart-products", fields=HEAD("مختارات تُحفة", "منتجات تستحق انتباهك", "شارات تلقائية من بيانات متجرك: خصم، آخر القطع، الأعلى تقييماً، الأوفر") + SRC("best_selling", 8, 24) + [
    SW("b_discount", "شارة نسبة الخصم", True), SW("b_low", "شارة «آخر القطع» عند قلة الكمية", True), INT("low_qty", "تعتبر الكمية قليلة عند أقل من", 5),
    SW("b_top", "شارة «الأعلى تقييماً»", True), SW("b_value", "شارة «الأوفر» لأكبر توفير", True),
    RADIO("layout", "التخطيط", [("grid", "شبكة"), ("rail", "شريط بالسحب")]), T("button", "زر عرض الكل (اختياري)", "عرض الكل", mx=30), URL("link", "رابط عرض الكل")] + DESIGN(theme="ivory"))
cd = dict(title="تُحفة · عرض بعدّاد", icon="sicon-timer", name="tuhfa-countdown", fields=HEAD("عرض لفترة محدودة", "خصم 20٪ على المختارات", "استخدم الكود قبل انتهاء الوقت") + [
    RADIO("mode", "نوع العدّاد", [("midnight", "ينتهي منتصف الليل (يتجدد يومياً)"), ("date", "تاريخ ووقت محدد"), ("hours", "مدة لكل زائر من أول زيارة")]),
    T("end", "تاريخ الانتهاء (للنوع «تاريخ محدد») بصيغة 2026-12-31 23:59", "", ml=False, mx=20, ph="2026-12-31 23:59"), NUM("hours", "المدة لكل زائر (ساعة)", 24, 1, 168),
    T("coupon", "كود الخصم من كوبونات سلة (اختياري)", ml=False, mx=30, ph="SALE20"), IMG("image", "الصورة", media("gifts.jpg")),
    T("button", "نص الزر", "تسوّق العرض", mx=30), URL("link", "رابط الزر"), RADIO("style", "شكل العدّاد", [("boxes", "مربعات"), ("ring", "دوائر"), ("minimal", "بسيط")]),
    SW("hide_after", "إخفاء العنصر بعد انتهاء العرض", True), T("ended", "نص بعد الانتهاء (إذا لم يُخفَ)", "انتهى العرض، ترقّب العروض القادمة", mx=80)] + DESIGN(theme="midnight"))
NUMS = [{"icon": ICONV("user"), "value": 12000, "prefix": "+", "suffix": "", "label": "عميل سعيد"}, {"icon": ICONV("box"), "value": 450, "prefix": "+", "suffix": "", "label": "منتج مختار"},
        {"icon": ICONV("star"), "value": 49, "prefix": "", "suffix": "/5", "label": "متوسط التقييم", "decimals": 1}, {"icon": ICONV("truck"), "value": 24, "prefix": "", "suffix": " ساعة", "label": "متوسط التوصيل"}]
for n in NUMS: n.setdefault("decimals", 0)
numbers = dict(title="تُحفة · أرقام حيّة", icon="sicon-chart-up", name="tuhfa-numbers", fields=HEAD("بالأرقام", "ثقة تُبنى كل يوم", "أرقام متجرنا (عدّلها لتطابق أرقام متجرك الفعلية)") + [
    COLL("items", "الأرقام", [ICON("icon", "الأيقونة", "star"), INT("value", "الرقم", 100), INT("decimals", "عدد الخانات العشرية (49 مع 1 = 4.9)", 0), T("prefix", "قبل الرقم", "", ml=False, mx=4), T("suffix", "بعد الرقم", "", mx=10), T("label", "الوصف", "وصف الرقم", mx=40)], NUMS, mx=6, item="رقم"),
    RADIO("style", "الشكل", [("cards", "بطاقات"), ("inline", "سطر واحد بفواصل"), ("big", "أرقام كبيرة")]), NUM("duration", "مدة العدّ (ثانية)", 2, 1, 6)] + DESIGN())
compare = dict(title="تُحفة · مقارنة ذكية", icon="sicon-swap-horizontal", name="tuhfa-compare", fields=HEAD("قارن واختر", "أيّها يناسبك؟", "مقارنة سريعة ورشّحنا لك الأفضل قيمة") + [
    PROD("products", "المنتجات للمقارنة (2–4، فارغ = تلقائي)", mx=4), RADIO("auto_source", "🤖 المصدر التلقائي", SOURCES, "top-rated"), NUM("limit", "عدد المنتجات التلقائية", 3, 2, 4),
    SW("r_price", "صف السعر", True), SW("r_saving", "صف التوفير", True), SW("r_rating", "صف التقييم", True), SW("r_stock", "صف التوفر", True),
    T("pick_label", "شارة الترشيح", "الاختيار الذكي", mx=30), RADIO("pick_by", "الترشيح حسب", [("value", "أفضل قيمة (تقييم مقابل سعر)"), ("rating", "الأعلى تقييماً"), ("price", "الأقل سعراً")])] + DESIGN())
REV = [{"name": "نورة", "city": "الرياض", "text": "التغليف فخم والجودة أحسن من المتوقع، وصلني الطلب بسرعة.", "stars": 5}, {"name": "عبدالله", "city": "جدة", "text": "تعامل راقي وخدمة عملاء متعاونة جداً، أكيد بأطلب مرة ثانية.", "stars": 5},
       {"name": "سارة", "city": "الدمام", "text": "الهدية عجبت أختي كثير، شكراً على بطاقة الإهداء.", "stars": 5}, {"name": "فهد", "city": "مكة", "text": "منتجات أصلية وأسعار مناسبة، والتوصيل كان في وقته.", "stars": 4}]
reviews = dict(title="تُحفة · آراء العملاء", icon="sicon-chat-bubbles", name="tuhfa-reviews", fields=HEAD("آراء عملائنا", "كلامهم يكفي", "") + [
    COLL("reviews", "الآراء (استبدلها بآراء عملائك الحقيقية)", [T("name", "الاسم", "عميل", mx=30), T("city", "المدينة (اختياري)", "", mx=30), TA("text", "الرأي", "رأي العميل", mx=240), NUM("stars", "النجوم", 5, 1, 5)], REV, mx=12, item="رأي"),
    SW("summary", "متوسط التقييم الحقيقي من تقييمات منتجاتك", True),
    COLL("badges", "شارات الثقة", [ICON("icon", "الأيقونة", "shield"), T("label", "النص", "شارة", mx=30)], [{"icon": ICONV("shield"), "label": "منتجات أصلية"}, {"icon": ICONV("lock"), "label": "دفع آمن"}, {"icon": ICONV("truck"), "label": "توصيل سريع"}], mx=4, item="شارة"),
    RADIO("layout", "التخطيط", [("marquee", "شريط متحرك"), ("grid", "شبكة"), ("slider", "سحب")])] + DESIGN(theme="dark"))
TILES = [{"image": media("cat-abaya.jpg"), "title": "العبايات", "sub": "تصاميم الموسم", "link": ""}, {"image": media("cat-perfume.jpg"), "title": "العطور", "sub": "روائح تدوم", "link": ""},
         {"image": media("cat-accessories.jpg"), "title": "الإكسسوارات", "sub": "لمسة تكمّل إطلالتك", "link": ""}, {"image": media("cat-care.jpg"), "title": "العناية", "sub": "عناية يومية فاخرة", "link": ""},
         {"image": media("gifts.jpg"), "title": "الهدايا", "sub": "جاهزة للإهداء", "link": ""}]
cats = dict(title="تُحفة · أقسام تحريرية", icon="sicon-layout-grid", name="tuhfa-categories", fields=HEAD("تسوّق حسب القسم", "اكتشف عالم تُحفة", "") + [
    COLL("tiles", "الأقسام", [IMG("image", "الصورة"), T("title", "الاسم", "قسم جديد", mx=40), T("sub", "وصف قصير (اختياري)", "", mx=60), URL("link", "رابط القسم")], TILES, mx=8, item="قسم"),
    RADIO("layout", "التخطيط", [("mosaic", "فسيفساء غير متماثلة"), ("grid", "شبكة متساوية"), ("rail", "شريط بالسحب")]), NUM("tile_h", "ارتفاع البطاقة (px)", 260, 160, 480),
    RADIO("text_pos", "مكان النص", [("bottom", "أسفل الصورة"), ("center", "وسط الصورة")]), SW("arrow", "سهم «تسوّق» عند المرور", True)] + DESIGN())
build("tw-tuhfa", {"ar": "تُحفة — عناصر فاخرة ذكية", "en": "Tuhfa — Smart Luxury Components"},
      {"ar": "7 عناصر فاخرة لأي ثيم: سلايدر سينمائي، منتجات بشارات ذكية تلقائية، عرض بعدّاد يومي أو بتاريخ أو لكل زائر مع كوبون، أرقام حيّة، مقارنة منتجات مع ترشيح أفضل قيمة، آراء العملاء مع متوسط التقييم الحقيقي، وأقسام تحريرية. كل النصوص والصور قابلة للتعديل.",
       "en": "7 luxury components for any theme: cinematic slider, smart auto-badged products, daily/date/per-visitor countdown offer with coupon, animated numbers, product comparison with best-value pick, reviews with the real average rating, and editorial categories. Everything is editable."},
      [hero, smartp, cd, numbers, compare, reviews, cats], repo="tw-tuhfa", keys=KEYS, tpl="1b8a4e06-fc83-5fd6-be01-5a5609e8425c")

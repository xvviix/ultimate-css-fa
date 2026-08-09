window.chaptersData = {
    'ch1': {
        badge: 'فصل ۱',
        title: 'مقدمه و سینتکس CSS',
        desc: 'به دنیای رنگ‌ها و استایل‌ها خوش آمدید! در این درس می‌آموزیم CSS چیست و چگونه با HTML ارتباط برقرار می‌کند.',
        content: `
            <div class="lesson-card">
                <h2>زبان CSS چیست؟</h2>
                <p>کلمه <span class="en-text">CSS</span> مخفف <strong>Cascading Style Sheets</strong> است. اگر HTML را اسکلت یک ساختمان در نظر بگیریم، CSS رنگ آمیزی، دکوراسیون و نمای زیبای آن ساختمان است.</p>
                
                <div class="edu-box edu-info">
                    <span class="edu-icon">📌</span>
                    <div class="edu-content">
                        <span class="edu-title">آناتومی یک دستور CSS</span>
                        هر دستور CSS از دو بخش اصلی تشکیل شده است:<br>
                        ۱. <strong>انتخاب‌گر (Selector):</strong> می‌گوید کدام عنصر HTML را می‌خواهیم تغییر دهیم (مثلاً h1).<br>
                        ۲. <strong>بلوک اعلان (Declaration Block):</strong> داخل آکولاد <code>{}</code> نوشته می‌شود و شامل ویژگی‌ها (Properties) و مقادیر (Values) است.
                    </div>
                </div>

                <div class="live-editor" style="margin-top: 30px;">
                    <div class="le-header">
                        <div class="le-tabs">
                            <button class="le-tab active" data-target="css">style.css</button>
                            <button class="le-tab" data-target="html">index.html</button>
                        </div>
                        <div class="le-actions">
                            <button class="le-btn primary le-run"><span class="btn-icon">▶</span> اجرا</button>
                            <button class="le-btn le-reset"><span class="btn-icon">↺</span> ریست</button>
                        </div>
                    </div>
                    <div class="le-body">
                        <div class="le-code">
                            <!-- CSS Editor -->
                            <div class="le-editor-wrapper active" id="css-editor">
                                <pre class="le-highlight css-hl" aria-hidden="true"></pre>
<textarea class="le-textarea css-code" spellcheck="false">
/* انتخاب‌گر ما تگ h1 است */
h1 {
  color: #ec4899; /* ویژگی: رنگ | مقدار: صورتی */
  text-align: center;
  font-size: 32px;
}

p {
  color: #94a3b8;
  line-height: 2;
}
</textarea>
                            </div>
                            <!-- HTML Editor -->
                            <div class="le-editor-wrapper" id="html-editor" style="display:none;">
                                <pre class="le-highlight html-hl" aria-hidden="true"></pre>
<textarea class="le-textarea html-code" spellcheck="false">
<h1>سلام دنیای استایل‌ها! 🎨</h1>
<p>این متن با استفاده از کدهای CSS که در تب کناری نوشته‌اید استایل‌دهی شده است. می‌توانید بین تب‌های CSS و HTML جابجا شوید و کدها را تغییر دهید.</p>
</textarea>
                            </div>
                        </div>
                        <div class="le-preview"><iframe class="le-iframe" sandbox="allow-scripts allow-modals"></iframe></div>
                    </div>
                </div>
            </div>
        `
    },

    'ch2': {
        badge: 'فصل ۲',
        title: 'انتخاب‌گرها (Selectors)',
        desc: 'چگونه به مرورگر بگوییم دقیقاً کدام عنصر در صفحه را می‌خواهیم استایل بدهیم؟ این کار با انتخاب‌گرها انجام می‌شود.',
        content: `
            <div class="lesson-card">
                <h2>انواع انتخاب‌گرهای پایه</h2>
                <ul style="margin-right: 20px; line-height: 2.2; margin-top: 15px;">
                    <li><strong style="color: var(--primary);">انتخاب‌گر نوع (Type):</strong> مستقیماً نام تگ را می‌نویسیم (مثلاً <code>p</code> یا <code>button</code>). تمام عناصر از آن نوع تغییر می‌کنند.</li>
                    <li><strong style="color: var(--primary);">انتخاب‌گر کلاس (Class):</strong> با یک نقطه <code>.</code> شروع می‌شود (مثلاً <code>.card</code>). بسیار پرکاربرد است و می‌تواند به چندین عنصر داده شود.</li>
                    <li><strong style="color: var(--primary);">انتخاب‌گر آیدی (ID):</strong> با هشتگ <code>#</code> شروع می‌شود (مثلاً <code>#header</code>). آیدی باید در کل صفحه یکتا باشد!</li>
                    <li><strong style="color: var(--primary);">انتخاب‌گر همه‌کاره (Universal):</strong> با ستاره <code>*</code> نوشته می‌شود و روی تمام عناصر صفحه اعمال می‌گردد.</li>
                </ul>

                <div class="live-editor" style="margin-top: 30px;">
                    <div class="le-header">
                        <div class="le-tabs">
                            <button class="le-tab active" data-target="css">style.css</button>
                            <button class="le-tab" data-target="html">index.html</button>
                        </div>
                        <div class="le-actions">
                            <button class="le-btn primary le-run"><span class="btn-icon">▶</span> اجرا</button>
                            <button class="le-btn le-reset"><span class="btn-icon">↺</span> ریست</button>
                        </div>
                    </div>
                    <div class="le-body">
                        <div class="le-code">
                            <div class="le-editor-wrapper active" id="css-editor">
                                <pre class="le-highlight css-hl" aria-hidden="true"></pre>
<textarea class="le-textarea css-code" spellcheck="false">
/* 1. Universal Selector */
* {
  font-family: tahoma;
}

/* 2. Type Selector */
h2 {
  color: #3b82f6;
}

/* 3. Class Selector (شروع با نقطه) */
.highlight {
  background-color: #fef08a;
  padding: 5px;
  border-radius: 4px;
  color: #854d0e;
}

/* 4. ID Selector (شروع با هشتگ) */
#special-btn {
  background-color: #10b981;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
}
</textarea>
                            </div>
                            <div class="le-editor-wrapper" id="html-editor" style="display:none;">
                                <pre class="le-highlight html-hl" aria-hidden="true"></pre>
<textarea class="le-textarea html-code" spellcheck="false">
<h2>آموزش انتخاب‌گرها</h2>

<p>این یک پاراگراف معمولی است که فونت آن توسط انتخابگر ستاره تنظیم شده است.</p>

<p class="highlight">این پاراگراف کلاس highlight دارد و زرد رنگ است!</p>
<p class="highlight">کلاس‌ها می‌توانند چند بار تکرار شوند.</p>

<button id="special-btn">دکمه ویژه (آیدی)</button>
</textarea>
                            </div>
                        </div>
                        <div class="le-preview"><iframe class="le-iframe" sandbox="allow-scripts allow-modals"></iframe></div>
                    </div>
                </div>
            </div>
        `
    },
    'ch3': {
        badge: 'فصل ۳',
        title: 'دنیای رنگ‌ها',
        desc: 'رنگ‌ها قدرتمندترین ابزار بصری شما هستند. در CSS روش‌های مختلفی برای تعریف رنگ وجود دارد که هرکدام کاربرد خود را دارند.',
        content: `
            <div class="lesson-card">
                <h2>روش‌های مقداردهی رنگ</h2>
                <ul style="margin-right: 20px; line-height: 2.2; margin-top: 15px;">
                    <li><strong style="color: var(--primary);">نام رنگ (Keywords):</strong> ساده‌ترین روش. مثل <code>red</code>, <code>blue</code>, <code>tomato</code>. (حدود ۱۴۰ رنگ نام‌گذاری شده وجود دارد).</li>
                    <li><strong style="color: var(--primary);">کد هگزادسیمال (HEX):</strong> با هشتگ شروع می‌شود. مثل <code>#ff0000</code>. پرکاربردترین روش در دنیای طراحی است.</li>
                    <li><strong style="color: var(--primary);">سیستم RGB:</strong> ترکیب نورهای قرمز، سبز و آبی. مثل <code>rgb(255, 0, 0)</code>. با اضافه کردن A (Alpha) می‌توان به آن شفافیت داد: <code>rgba(255,0,0, 0.5)</code>.</li>
                    <li><strong style="color: var(--primary);">سیستم HSL:</strong> مدرن‌ترین روش. بر اساس رنگ (Hue)، اشباع (Saturation) و روشنایی (Lightness). مثل <code>hsl(0, 100%, 50%)</code>.</li>
                </ul>

                <div class="edu-box edu-pro">
                    <span class="edu-icon">💡</span>
                    <div class="edu-content">
                        <span class="edu-title">رنگِ شفاف (Transparent)</span>
                        کلمه کلیدی <code>transparent</code> یک رنگ کاملاً بی‌رنگ ایجاد می‌کند. مثل یک شیشه شفاف. بسیار در طراحی دکمه‌ها کاربرد دارد.
                    </div>
                </div>

                <div class="live-editor" style="margin-top: 30px;">
                    <div class="le-header">
                        <div class="le-tabs">
                            <button class="le-tab active" data-target="css">style.css</button>
                            <button class="le-tab" data-target="html">index.html</button>
                        </div>
                        <div class="le-actions">
                            <button class="le-btn primary le-run"><span class="btn-icon">▶</span> اجرا</button>
                            <button class="le-btn le-reset"><span class="btn-icon">↺</span> ریست</button>
                        </div>
                    </div>
                    <div class="le-body">
                        <div class="le-code">
                            <div class="le-editor-wrapper active" id="css-editor">
                                <pre class="le-highlight css-hl" aria-hidden="true"></pre>
<textarea class="le-textarea css-code" spellcheck="false">
/* رنگ با نام (ساده) */
.box1 {
  background-color: tomato;
  color: white;
}

/* رنگ با هگزادسیمال (پرکاربردترین) */
.box2 {
  background-color: #3b82f6; 
  color: #ffffff;
}

/* رنگ با RGB و شفافیت (آلفا) */
.box3 {
  background-color: rgba(16, 185, 129, 0.5); /* 50% شفافیت */
  color: rgb(0, 0, 0); /* مشکی خالص */
}
</textarea>
                            </div>
                            <div class="le-editor-wrapper" id="html-editor" style="display:none;">
                                <pre class="le-highlight html-hl" aria-hidden="true"></pre>
<textarea class="le-textarea html-code" spellcheck="false">
<!-- ساختارهای جعبه‌ای برای تست رنگ‌ها -->
<style>
  div { padding: 20px; margin: 10px; border-radius: 8px; font-weight: bold; text-align: center; }
  body { background-color: #f1f5f9; }
</style>

<div class="box1">من رنگ Tomato هستم!</div>
<div class="box2">من رنگ HEX آبی هستم!</div>
<div class="box3">من رنگ سبز با ۵۰٪ شفافیت هستم!</div>
</textarea>
                            </div>
                        </div>
                        <div class="le-preview"><iframe class="le-iframe" sandbox="allow-scripts allow-modals"></iframe></div>
                    </div>
                </div>
            </div>
        `
    },
    'ch4': {
        badge: 'فصل ۴',
        title: 'تایپوگرافی و متن',
        desc: 'متن‌ها بدنه اصلی سایت شما را تشکیل می‌دهند. استایل‌دهی صحیح به متون، سایت شما را از یک سند خشک به یک اثر هنری خوانا تبدیل می‌کند.',
        content: `
            <div class="lesson-card">
                <h2>ویژگی‌های کلیدی متن</h2>
                <ul style="margin-right: 20px; line-height: 2.2; margin-top: 15px;">
                    <li><code style="color: var(--primary);">font-family</code>: نوع فونت را تعیین می‌کند (مثل Arial یا Tahoma). همیشه چند فونت پشتیبان بنویسید!</li>
                    <li><code style="color: var(--primary);">font-size</code>: اندازه متن. واحدها می‌توانند <code>px</code>, <code>em</code> یا <code>rem</code> باشند.</li>
                    <li><code style="color: var(--primary);">font-weight</code>: ضخامت فونت. از 100 (بسیار نازک) تا 900 (بسیار ضخیم). <code>bold</code> برابر 700 است.</li>
                    <li><code style="color: var(--primary);">text-align</code>: ترازبندی متن (راست، چپ، وسط یا justify).</li>
                    <li><code style="color: var(--primary);">text-decoration</code>: خط‌کشیدن زیر متن ('underline') یا حذف خط زیر لینک‌ها ('none').</li>
                    <li><code style="color: var(--primary);">line-height</code>: فاصله بین خطوط. برای خوانایی متن‌های طولانی بسیار حیاتی است. معمولاً 1.5 یا 1.8 عالی است.</li>
                </ul>

                <div class="live-editor" style="margin-top: 30px;">
                    <div class="le-header">
                        <div class="le-tabs">
                            <button class="le-tab active" data-target="css">style.css</button>
                            <button class="le-tab" data-target="html">index.html</button>
                        </div>
                        <div class="le-actions">
                            <button class="le-btn primary le-run"><span class="btn-icon">▶</span> اجرا</button>
                            <button class="le-btn le-reset"><span class="btn-icon">↺</span> ریست</button>
                        </div>
                    </div>
                    <div class="le-body">
                        <div class="le-code">
                            <div class="le-editor-wrapper active" id="css-editor">
                                <pre class="le-highlight css-hl" aria-hidden="true"></pre>
<textarea class="le-textarea css-code" spellcheck="false">
/* استایل تیتر اصلی */
.blog-title {
  font-family: 'Segoe UI', Tahoma, sans-serif;
  font-size: 28px;
  font-weight: 800;
  text-align: center;
  color: #1e293b;
  text-decoration: underline;
  text-decoration-color: #3b82f6;
}

/* استایل متن مقاله */
.blog-content {
  font-family: Arial, sans-serif;
  font-size: 16px;
  line-height: 1.8; /* فاصله خطوط استاندارد */
  color: #475569;
  text-align: justify; /* هم‌ترازی دوطرفه */
}
</textarea>
                            </div>
                            <div class="le-editor-wrapper" id="html-editor" style="display:none;">
                                <pre class="le-highlight html-hl" aria-hidden="true"></pre>
<textarea class="le-textarea html-code" spellcheck="false">
<h1 class="blog-title">مقاله‌ای درباره زیبایی‌شناسی متون</h1>

<p class="blog-content">
در طراحی رابط کاربری، تایپوگرافی نقش بسیار پررنگی ایفا می‌کند. 
اگر متون شما فاصله خطوط (line-height) مناسبی نداشته باشند، 
چشم کاربر به سرعت خسته می‌شود. همچنین انتخاب فونت خوانا 
می‌تواند جذابیت بصری سایت را دوچندان کند.
</p>
</textarea>
                            </div>
                        </div>
                        <div class="le-preview"><iframe class="le-iframe" sandbox="allow-scripts allow-modals"></iframe></div>
                    </div>
                </div>
            </div>
        `
    },

    'ch5': {
        badge: 'فصل ۵',
        title: 'مدل جعبه‌ای (Box Model)',
        desc: 'مهم‌ترین، حیاتی‌ترین و بنیادی‌ترین مفهوم در تمام زبان CSS! اگر Box Model را درک نکنید، هرگز نمی‌توانید سایت‌های حرفه‌ای طراحی کنید.',
        content: `
            <div class="lesson-card">
                <h2>همه چیز در وب یک جعبه (مستطیل) است!</h2>
                <p>مرورگرها تمام تگ‌های HTML (حتی دایره‌ها و متون) را به شکل یک جعبه مستطیلی می‌بینند. هر جعبه از ۴ لایه پیازی تشکیل شده است (از داخل به بیرون):</p>
                
                <ul style="margin-right: 20px; line-height: 2.2; margin-top: 15px;">
                    <li><strong style="color: #3b82f6;">۱. محتوا (Content):</strong> قلب جعبه! جایی که متن یا عکس شما قرار می‌گیرد (کنترل با <code>width</code> و <code>height</code>).</li>
                    <li><strong style="color: #10b981;">۲. لایه محافظ (Padding):</strong> فاصله <strong>درون جعبه</strong>. فاصله‌ی بین محتوا تا مرز یا دیوار جعبه است. (پدینگ مثل پنبه‌های داخل کارتن شکستنی است).</li>
                    <li><strong style="color: #f59e0b;">۳. حاشیه/دیوار (Border):</strong> خط مرزی دور جعبه است که می‌تواند ضخامت، رنگ و استایل داشته باشد.</li>
                    <li><strong style="color: #ec4899;">۴. فاصله بیرونی (Margin):</strong> فاصله <strong>بیرون جعبه</strong>. برای هل دادن و فاصله انداختن بین این جعبه و جعبه‌های همسایه‌اش استفاده می‌شود.</li>
                </ul>

                <div class="edu-box edu-info">
                    <span class="edu-icon">📌</span>
                    <div class="edu-content">
                        <span class="edu-title">فرمول محاسبه اندازه واقعی</span>
                        اگر به عنصری <code>width: 200px</code> و <code>padding: 20px</code> بدهید، عرض واقعی آن روی صفحه <strong>۲۴۰ پیکسل</strong> خواهد شد! (200 + 20 چپ + 20 راست). این موضوع باعث به هم ریختگی قالب سایت می‌شود.
                    </div>
                </div>

                <div class="edu-box edu-pro">
                    <span class="edu-icon">🚀</span>
                    <div class="edu-content">
                        <span class="edu-title">راه‌حل طلایی: box-sizing</span>
                        تمام برنامه‌نویسان وب برای حل مشکل بالا، کد <code>* { box-sizing: border-box; }</code> را در ابتدای پروژه‌های خود می‌نویسند. این کد به مرورگر می‌گوید "پدینگ و بوردر را <strong>به سمت داخل</strong> عنصر حساب کن، نه بیرون!"
                    </div>
                </div>

                <div class="live-editor" style="margin-top: 30px;">
                    <div class="le-header">
                        <div class="le-tabs">
                            <button class="le-tab active" data-target="css">style.css</button>
                            <button class="le-tab" data-target="html">index.html</button>
                        </div>
                        <div class="le-actions">
                            <button class="le-btn primary le-run"><span class="btn-icon">▶</span> اجرا</button>
                            <button class="le-btn le-reset"><span class="btn-icon">↺</span> ریست</button>
                        </div>
                    </div>
                    <div class="le-body">
                        <div class="le-code">
                            <div class="le-editor-wrapper active" id="css-editor">
                                <pre class="le-highlight css-hl" aria-hidden="true"></pre>
<textarea class="le-textarea css-code" spellcheck="false">
.my-box {
  width: 250px;
  background-color: #3b82f6;
  color: white;
  
  /* فاصله داخلی: متن را از لبه‌ها دور می‌کند */
  padding: 30px;
  
  /* مرز: یک دیوار 5 پیکسلی خط‌چین دور جعبه */
  border: 5px dashed #f59e0b;
  
  /* فاصله بیرونی: جعبه را از بالا و چپ هل می‌دهد */
  margin-top: 40px;
  margin-right: 50px;
}
</textarea>
                            </div>
                            <div class="le-editor-wrapper" id="html-editor" style="display:none;">
                                <pre class="le-highlight html-hl" aria-hidden="true"></pre>
<textarea class="le-textarea html-code" spellcheck="false">
<div style="border:1px solid #cbd5e1; height: 300px;">
  <!-- جعبه اصلی ما اینجاست -->
  <div class="my-box">
    من یک جعبه هستم! 📦
  </div>
</div>
</textarea>
                            </div>
                        </div>
                        <div class="le-preview"><iframe class="le-iframe" sandbox="allow-scripts allow-modals"></iframe></div>
                    </div>
                </div>

                <div class="quiz-container" data-correct="1" data-explanation="درست است! Padding فضای خالی بین محتوا (مثلاً متن) و دیوارِ دور جعبه (Border) را ایجاد می‌کند. درحالی که Margin جعبه را از بقیه عناصرِ بیرون هل می‌دهد.">
                    <div class="quiz-header">
                        <span class="quiz-icon">🧠</span>
                        <div class="quiz-title">آزمون شماره ۱</div>
                    </div>
                    <div class="quiz-question">کدام ویژگی در مدل جعبه‌ای (Box Model)، مسئول ایجاد فاصله بین محتوای داخل عنصر و حاشیه (Border) آن است؟</div>
                    <div class="quiz-options">
                        <div class="quiz-option">
                            Margin (حاشیه بیرونی)
                            <div class="quiz-radio"></div>
                        </div>
                        <div class="quiz-option">
                            Padding (فاصله داخلی)
                            <div class="quiz-radio"></div>
                        </div>
                        <div class="quiz-option">
                            Outline (خط دور)
                            <div class="quiz-radio"></div>
                        </div>
                        <div class="quiz-option">
                            Line-height (فاصله خطوط)
                            <div class="quiz-radio"></div>
                        </div>
                    </div>
                    <div class="quiz-submit-wrapper">
                        <button class="btn-quiz-submit">بررسی پاسخ</button>
                    </div>
                    <div class="quiz-feedback"></div>
                </div>

            </div>
        `
    },
    'ch6': {
        badge: 'فصل ۶',
        title: 'ویژگی Display',
        desc: 'ویژگی display رفتار پایه هر عنصر را در صفحه مشخص می‌کند. اینکه عناصر کنار هم قرار بگیرند یا روی هم بیفتند؟',
        content: `
            <div class="lesson-card">
                <h2>Block در برابر Inline</h2>
                <p>در CSS عناصر به طور پیش‌فرض دو رفتار اصلی دارند:</p>
                <ul style="margin-right: 20px; line-height: 2.2; margin-top: 15px;">
                    <li><strong style="color: var(--primary);">block:</strong> عنصر تمام عرض صفحه را اشغال می‌کند و عنصر بعدی را به خط پایین می‌فرستد (مثل <code>&lt;h1&gt;</code> و <code>&lt;div&gt;</code>).</li>
                    <li><strong style="color: var(--primary);">inline:</strong> عنصر فقط به اندازه محتوایش جا می‌گیرد و به خط بعد نمی‌رود (مثل <code>&lt;span&gt;</code> و <code>&lt;a&gt;</code>). نکته مهم: روی عناصر اینلاین نمی‌توان عرض (width) و ارتفاع (height) تنظیم کرد!</li>
                    <li><strong style="color: var(--primary);">inline-block:</strong> ترکیبی از هر دو! مثل عناصر اینلاین کنار هم قرار می‌گیرند، اما مثل عناصر بلاک می‌توان به آن‌ها طول، عرض و Margin داد (بهترین گزینه برای ساخت دکمه‌ها).</li>
                    <li><strong style="color: var(--danger);">none:</strong> عنصر کاملاً از صفحه محو می‌شود و فضایی هم اشغال نمی‌کند.</li>
                </ul>

                <div class="live-editor" style="margin-top: 30px;">
                    <div class="le-header">
                        <div class="le-tabs">
                            <button class="le-tab active" data-target="css">style.css</button>
                            <button class="le-tab" data-target="html">index.html</button>
                        </div>
                        <div class="le-actions">
                            <button class="le-btn primary le-run"><span class="btn-icon">▶</span> اجرا</button>
                            <button class="le-btn le-reset"><span class="btn-icon">↺</span> ریست</button>
                        </div>
                    </div>
                    <div class="le-body">
                        <div class="le-code">
                            <div class="le-editor-wrapper active" id="css-editor">
                                <pre class="le-highlight css-hl" aria-hidden="true"></pre>
<textarea class="le-textarea css-code" spellcheck="false">
/* 1. عنصر Block */
.box-block {
  display: block;
  background-color: #ec4899;
  color: white;
  padding: 10px;
  margin-bottom: 10px;
}

/* 2. عنصر Inline */
.box-inline {
  display: inline;
  background-color: #3b82f6;
  color: white;
  padding: 10px;
  /* در حالت inline عرض و ارتفاع کار نمی‌کند! */
  width: 200px; 
}

/* 3. عنصر Inline-Block */
.box-inline-block {
  display: inline-block;
  background-color: #10b981;
  color: white;
  padding: 10px;
  /* اینجا عرض و ارتفاع اعمال می‌شود */
  width: 150px; 
  text-align: center;
}
</textarea>
                            </div>
                            <div class="le-editor-wrapper" id="html-editor" style="display:none;">
                                <pre class="le-highlight html-hl" aria-hidden="true"></pre>
<textarea class="le-textarea html-code" spellcheck="false">
<div class="box-block">من یک باکس Block هستم. کل خط مال منه!</div>
<div class="box-block">من باکس Block دوم هستم. رفتم خط بعد!</div>

<br><br>

<div class="box-inline">من Inline هستم</div>
<div class="box-inline">من هم کنارش می‌شینم</div>

<br><br><br>

<div class="box-inline-block">دکمه اول</div>
<div class="box-inline-block">دکمه دوم</div>
</textarea>
                            </div>
                        </div>
                        <div class="le-preview"><iframe class="le-iframe" sandbox="allow-scripts allow-modals"></iframe></div>
                    </div>
                </div>
            </div>
        `
    },
    'ch7': {
        badge: 'فصل ۷',
        title: 'انقلاب Flexbox',
        desc: 'فلکس‌باکس (Flexbox) بزرگترین انقلاب در چیدمان وب بود. با این ابزار می‌توانید عناصر را به راحتی در یک سطر یا ستون تراز کنید، وسط‌چین کنید و فاصله‌ها را به صورت اتوماتیک تقسیم نمایید.',
        content: `
            <div class="lesson-card">
                <h2>چیدمان منعطف (یک بُعدی)</h2>
                <p>وقتی به یک ظرف نگهدارنده ویژگی <code>display: flex</code> می‌دهیم، تمام عناصر فرزندش تبدیل به <strong>آیتم‌های فلکس</strong> می‌شوند و روی یک خط قرار می‌گیرند. حالا می‌توانیم با قدرت آن‌ها را کنترل کنیم:</p>
                <ul style="margin-right: 20px; line-height: 2.2; margin-top: 15px;">
                    <li><code style="color: var(--primary);">justify-content</code>: چینش عناصر را در محور اصلی (معمولاً افقی) کنترل می‌کند. (مثل <code>center</code>، <code>space-between</code>، <code>space-evenly</code>).</li>
                    <li><code style="color: var(--primary);">align-items</code>: چینش عناصر را در محور فرعی (عمودی) کنترل می‌کند. (برای وسط‌چین کردن عمودی از <code>center</code> استفاده می‌شود).</li>
                    <li><code style="color: var(--primary);">flex-direction</code>: جهت چیدمان را از سطری (row) به ستونی (column) تغییر می‌دهد.</li>
                    <li><code style="color: var(--primary);">gap</code>: یک ویژگی جادویی برای ایجاد فاصله بین آیتم‌ها (بدون نیاز به margin).</li>
                </ul>

                <div class="edu-box edu-pro">
                    <span class="edu-icon">💡</span>
                    <div class="edu-content">
                        <span class="edu-title">راز وسط‌چین کردن مطلق!</span>
                        قبل از فلکس‌باکس، وسط‌چین کردن یک دکمه در وسط صفحه کار سختی بود. الان فقط به پدر آن ۳ خط کد می‌دهیم:<br>
                        <code>display: flex;</code><br>
                        <code>justify-content: center;</code><br>
                        <code>align-items: center;</code>
                    </div>
                </div>

                <div class="live-editor" style="margin-top: 30px;">
                    <div class="le-header">
                        <div class="le-tabs">
                            <button class="le-tab active" data-target="css">style.css</button>
                            <button class="le-tab" data-target="html">index.html</button>
                        </div>
                        <div class="le-actions">
                            <button class="le-btn primary le-run"><span class="btn-icon">▶</span> اجرا</button>
                            <button class="le-btn le-reset"><span class="btn-icon">↺</span> ریست</button>
                        </div>
                    </div>
                    <div class="le-body">
                        <div class="le-code">
                            <div class="le-editor-wrapper active" id="css-editor">
                                <pre class="le-highlight css-hl" aria-hidden="true"></pre>
<textarea class="le-textarea css-code" spellcheck="false">
/* ظرف نگهدارنده (Parent) */
.container {
  display: flex;
  
  /* پخش کردن فاصله‌ها بین عناصر */
  justify-content: space-between;
  
  /* وسط‌چین کردن از لحاظ عمودی */
  align-items: center;
  
  /* در صورت کمبود جا، عناصر به خط بعد بروند */
  flex-wrap: wrap;
  
  background-color: #f1f5f9;
  height: 200px;
  padding: 20px;
  border-radius: 8px;
}

/* آیتم‌های داخل (Children) */
.item {
  background-color: #8b5cf6;
  color: white;
  padding: 20px 40px;
  font-size: 20px;
  border-radius: 8px;
  font-weight: bold;
}
</textarea>
                            </div>
                            <div class="le-editor-wrapper" id="html-editor" style="display:none;">
                                <pre class="le-highlight html-hl" aria-hidden="true"></pre>
<textarea class="le-textarea html-code" spellcheck="false">
<!-- سعی کنید justify-content را در CSS به center تغییر دهید! -->
<div class="container">
  <div class="item">۱</div>
  <div class="item">۲</div>
  <div class="item">۳</div>
</div>
</textarea>
                            </div>
                        </div>
                        <div class="le-preview"><iframe class="le-iframe" sandbox="allow-scripts allow-modals"></iframe></div>
                    </div>
                </div>
            </div>
        `
    },
    'ch8': {
        badge: 'فصل ۸',
        title: 'قدرت CSS Grid',
        desc: 'فلکس‌باکس برای یک بُعد عالی است (ردیف یا ستون)، اما برای ساختن قالب‌ها و گالری‌های دو بُعدی (ردیف و ستون به صورت همزمان)، Grid پادشاه بی‌رقیب است.',
        content: `
            <div class="lesson-card">
                <h2>چیدمان شبکه‌ای (دو بُعدی)</h2>
                <p>با ویژگی <code>display: grid</code> می‌توانید به راحتی ساختار ستونی پیچیده بسازید، دقیقاً شبیه خانه‌های شطرنج.</p>
                <ul style="margin-right: 20px; line-height: 2.2; margin-top: 15px;">
                    <li><code style="color: var(--primary);">grid-template-columns</code>: تعداد و عرض ستون‌ها را مشخص می‌کند.</li>
                    <li><code style="color: var(--primary);">grid-template-rows</code>: ارتفاع ردیف‌ها را مشخص می‌کند.</li>
                    <li><strong style="color: var(--success);">واحد فرکشن (fr):</strong> واحد جادویی Grid است. <code>1fr</code> یعنی یک قسمت از فضای خالی باقی‌مانده. اگر بنویسید <code>1fr 1fr 1fr</code> سه ستون هم‌اندازه و ریسپانسیو خواهید داشت!</li>
                </ul>

                <div class="live-editor" style="margin-top: 30px;">
                    <div class="le-header">
                        <div class="le-tabs">
                            <button class="le-tab active" data-target="css">style.css</button>
                            <button class="le-tab" data-target="html">index.html</button>
                        </div>
                        <div class="le-actions">
                            <button class="le-btn primary le-run"><span class="btn-icon">▶</span> اجرا</button>
                            <button class="le-btn le-reset"><span class="btn-icon">↺</span> ریست</button>
                        </div>
                    </div>
                    <div class="le-body">
                        <div class="le-code">
                            <div class="le-editor-wrapper active" id="css-editor">
                                <pre class="le-highlight css-hl" aria-hidden="true"></pre>
<textarea class="le-textarea css-code" spellcheck="false">
.grid-layout {
  display: grid;
  /* ایجاد ۳ ستون هم‌اندازه */
  grid-template-columns: 1fr 1fr 1fr;
  
  /* فاصله بین سلول‌ها */
  gap: 15px;
}

.box {
  background-color: #3b82f6;
  color: white;
  padding: 30px;
  text-align: center;
  font-size: 24px;
  font-weight: bold;
  border-radius: 8px;
}

/* آیتم اول دو ستون فضا می‌گیرد! */
.box-large {
  grid-column: span 2;
  background-color: #ec4899;
}
</textarea>
                            </div>
                            <div class="le-editor-wrapper" id="html-editor" style="display:none;">
                                <pre class="le-highlight html-hl" aria-hidden="true"></pre>
<textarea class="le-textarea html-code" spellcheck="false">
<div class="grid-layout">
  <div class="box box-large">1 (دو ستون عرض)</div>
  <div class="box">2</div>
  <div class="box">3</div>
  <div class="box">4</div>
  <div class="box">5</div>
</div>
</textarea>
                            </div>
                        </div>
                        <div class="le-preview"><iframe class="le-iframe" sandbox="allow-scripts allow-modals"></iframe></div>
                    </div>
                </div>
            </div>
        `
    },

    'ch10': {
        badge: 'فصل ۱۰',
        title: 'گرافیک: سایه‌ها و گردی',
        desc: 'طراحی مدرن وب به شدت وابسته به سایه‌های نرم، گوشه‌های گرد و پس‌زمینه‌های جذاب است. با این ۳ ویژگی، سایت خود را از حالت دهه ۹۰ خارج کنید!',
        content: `
            <div class="lesson-card">
                <h2>زیبایی‌شناسی در CSS</h2>
                <ul style="margin-right: 20px; line-height: 2.2; margin-top: 15px;">
                    <li><code style="color: var(--primary);">border-radius</code>: گوشه‌های مستطیل‌ها را گرد می‌کند. اگر 50% بدهید، دایره کامل می‌شود!</li>
                    <li><code style="color: var(--primary);">box-shadow</code>: سایه ایجاد می‌کند. به ترتیب: جابجایی افقی، جابجایی عمودی، میزان محوشدگی (Blur)، و رنگ سایه.</li>
                    <li><code style="color: var(--primary);">linear-gradient</code>: برای ساخت پس‌زمینه‌هایی که از یک رنگ شروع و در رنگ دیگر محو می‌شوند.</li>
                </ul>

                <div class="live-editor" style="margin-top: 30px;">
                    <div class="le-header">
                        <div class="le-tabs">
                            <button class="le-tab active" data-target="css">style.css</button>
                            <button class="le-tab" data-target="html">index.html</button>
                        </div>
                        <div class="le-actions">
                            <button class="le-btn primary le-run"><span class="btn-icon">▶</span> اجرا</button>
                            <button class="le-btn le-reset"><span class="btn-icon">↺</span> ریست</button>
                        </div>
                    </div>
                    <div class="le-body">
                        <div class="le-code">
                            <div class="le-editor-wrapper active" id="css-editor">
                                <pre class="le-highlight css-hl" aria-hidden="true"></pre>
<textarea class="le-textarea css-code" spellcheck="false">
.modern-card {
  width: 200px;
  height: 200px;
  margin: 20px auto;
  
  /* 1. گرد کردن گوشه ها */
  border-radius: 20px;
  
  /* 2. گرادیانت رنگی برای پس‌زمینه */
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  
  /* 3. سایه نرم برای ایجاد عمق 3D */
  box-shadow: 0 20px 25px -5px rgba(59, 130, 246, 0.4);
  
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  font-family: tahoma;
  font-weight: bold;
}
</textarea>
                            </div>
                            <div class="le-editor-wrapper" id="html-editor" style="display:none;">
                                <pre class="le-highlight html-hl" aria-hidden="true"></pre>
<textarea class="le-textarea html-code" spellcheck="false">
<div class="modern-card">
  زیبایی CSS مدرن ✨
</div>
</textarea>
                            </div>
                        </div>
                        <div class="le-preview"><iframe class="le-iframe" sandbox="allow-scripts allow-modals"></iframe></div>
                    </div>
                </div>
            </div>
        `
    },
    'ch11': {
        badge: 'فصل ۱۱',
        title: 'انیمیشن و ترانزیشن',
        desc: 'صفحات وب نباید بی‌روح باشند. با افزودن حرکت به اِلِمان‌ها (هنگام هاور شدن موس یا لود صفحه) کاربر را میخکوب کنید.',
        content: `
            <div class="lesson-card">
                <h2>ترانزیشن (Transition) چیست؟</h2>
                <p>تغییر نرم بین دو حالت. مثلاً وقتی کاربر موس را روی دکمه می‌برد، رنگ آن در عرض ۰.۳ ثانیه تغییر کند نه به صورت ناگهانی.</p>
                <p><strong>ترانسفورم (Transform):</strong> برای جابجایی (translate)، چرخش (rotate) و تغییر اندازه (scale) استفاده می‌شود و از کارت گرافیک کمک می‌گیرد تا لگ نزند!</p>

                <div class="edu-box edu-info">
                    <span class="edu-icon">📌</span>
                    <div class="edu-content">
                        <span class="edu-title">انیمیشن Keyframes</span>
                        اگر بخواهید یک عنصر به صورت بی‌نهایت حرکت کند (مثل چرخش آیکون لودینگ)، باید از <code>@keyframes</code> استفاده کنید تا دقیقاً بگویید در درصدِ ۰ کجاست و در ۱۰۰ کجا.
                    </div>
                </div>

                <div class="live-editor" style="margin-top: 30px;">
                    <div class="le-header">
                        <div class="le-tabs">
                            <button class="le-tab active" data-target="css">style.css</button>
                            <button class="le-tab" data-target="html">index.html</button>
                        </div>
                        <div class="le-actions">
                            <button class="le-btn primary le-run"><span class="btn-icon">▶</span> اجرا</button>
                            <button class="le-btn le-reset"><span class="btn-icon">↺</span> ریست</button>
                        </div>
                    </div>
                    <div class="le-body">
                        <div class="le-code">
                            <div class="le-editor-wrapper active" id="css-editor">
                                <pre class="le-highlight css-hl" aria-hidden="true"></pre>
<textarea class="le-textarea css-code" spellcheck="false">
.animate-btn {
  background-color: #ec4899;
  color: white;
  padding: 15px 30px;
  border: none;
  border-radius: 8px;
  font-size: 18px;
  cursor: pointer;
  
  /* اینجا به مرورگر میگوییم هر تغییری رخ داد در 0.3 ثانیه نرم انجام بده */
  transition: all 0.3s ease;
}

/* حالت هاور (وقتی موس روی دکمه است) */
.animate-btn:hover {
  background-color: #be185d;
  /* کمی دکمه را بزرگتر میکنیم و سایه میدهیم */
  transform: scale(1.1) translateY(-5px);
  box-shadow: 0 10px 15px rgba(236, 72, 153, 0.4);
}
</textarea>
                            </div>
                            <div class="le-editor-wrapper" id="html-editor" style="display:none;">
                                <pre class="le-highlight html-hl" aria-hidden="true"></pre>
<textarea class="le-textarea html-code" spellcheck="false">
<div style="text-align: center; margin-top: 50px;">
  <!-- موس خود را روی دکمه ببرید -->
  <button class="animate-btn">موس را بیار روی من!</button>
</div>
</textarea>
                            </div>
                        </div>
                        <div class="le-preview"><iframe class="le-iframe" sandbox="allow-scripts allow-modals"></iframe></div>
                    </div>
                </div>
            </div>
        `
    },
    'ch12': {
        badge: 'فصل ۱۲',
        title: 'طراحی ریسپانسیو',
        desc: 'بیش از ۶۰ درصد کاربران از موبایل استفاده می‌کنند! طراحی ریسپانسیو یعنی سایت ما خودش را با اندازه صفحه نمایش دستگاه (موبایل، تبلت، لپ‌تاپ) تطبیق دهد.',
        content: `
            <div class="lesson-card">
                <h2>جادوی @media</h2>
                <p>مدیا کوئری‌ها (Media Queries) مانند دستورات If (شرطی) در CSS هستند. شما به مرورگر می‌گویید: "اگر عرض صفحه از 768 پیکسل کمتر شد، این استایل‌های جدید را اعمال کن".</p>
                
                <div class="live-editor" style="margin-top: 30px;">
                    <div class="le-header">
                        <div class="le-tabs">
                            <button class="le-tab active" data-target="css">style.css</button>
                            <button class="le-tab" data-target="html">index.html</button>
                        </div>
                        <div class="le-actions">
                            <button class="le-btn primary le-run"><span class="btn-icon">▶</span> اجرا</button>
                            <button class="le-btn le-reset"><span class="btn-icon">↺</span> ریست</button>
                        </div>
                    </div>
                    <div class="le-body">
                        <div class="le-code">
                            <div class="le-editor-wrapper active" id="css-editor">
                                <pre class="le-highlight css-hl" aria-hidden="true"></pre>
<textarea class="le-textarea css-code" spellcheck="false">
.responsive-box {
  background-color: #3b82f6;
  color: white;
  padding: 40px;
  text-align: center;
  font-family: tahoma;
  font-size: 30px;
}

/* اگر عرض صفحه کمتر از 500 پیکسل بود (مثل موبایل) */
@media (max-width: 500px) {
  .responsive-box {
    background-color: #10b981; /* سبز می‌شود */
    font-size: 16px; /* فونت کوچک می‌شود */
  }
}
</textarea>
                            </div>
                            <div class="le-editor-wrapper" id="html-editor" style="display:none;">
                                <pre class="le-highlight html-hl" aria-hidden="true"></pre>
<textarea class="le-textarea html-code" spellcheck="false">
<!-- برای تست: عرض قاب سفید (Iframe) را کوچک و بزرگ کنید! -->
<!-- در این پلتفرم شما نمیتوانید قاب را دستی کوچک کنید، اما میتوانید از حالت Inspect مرورگر استفاده کنید -->
<div class="responsive-box">
  اگر صفحه کوچک شود من سبز می‌شوم!
</div>
</textarea>
                            </div>
                        </div>
                        <div class="le-preview"><iframe class="le-iframe" sandbox="allow-scripts allow-modals"></iframe></div>
                    </div>
                </div>
            </div>
        `
    },
    'ch-cert': {
        badge: 'فاز نهایی',
        title: 'دریافت گواهینامه 🎓',
        desc: 'تبریک! شما به پایان دوره Ultimate CSS Mastery رسیدید.',
        content: `
            <div class="lesson-card" id="certContainer">
                <div style="text-align:center; padding: 40px;">
                    <div class="loading-spinner" style="margin: 0 auto;"></div>
                    <p style="margin-top:15px;">در حال بررسی وضعیت پیشرفت شما...</p>
                </div>
            </div>
        `
    }
};


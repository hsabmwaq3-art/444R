// ========== Page Generator for SEO - Creates 2000+ Pages ==========
// This script generates individual HTML pages for each emirate, region, and service

const fs = require('fs');
const path = require('path');

// Import data from script.js (or redefine here)
const emiratesData = {
    dubai: {
        name: 'دبي',
        icon: '🏙️',
        description: 'خدمات ونش وسطحة السيارات في دبي - متوفرة 24/7 في جميع مناطق الإمارة',
        regions: [
            'دبي مارينا', 'الجميرا', 'بر دبي', 'ديرة', 'البرشاء', 'القرهود',
            'الكرامة', 'الممزر', 'الراشدية', 'ند الشبا', 'أم سقيم', 'الصفا',
            'الوصل', 'الخليج التجاري', 'داون تاون دبي', 'دبي لاند', 'مردف',
            'المزهر', 'الورقاء', 'الخوانيج', 'ند الحمر', 'القصيص', 'الطوار',
            'مدينة دبي الرياضية', 'مجمع دبي للاستثمار', 'جبل علي', 'الجداف',
            'القوز', 'الخليج التجاري', 'زعبيل', 'ديسكفري جاردنز', 'الفرجان',
            'دبي هيلز', 'المرابع العربية', 'رانشيس', 'جميرا بارك', 'سيليكون أواسيس',
            'دبي فيستيفال سيتي', 'دبي سيليكون أواسيس', 'إعمار سكوير'
        ]
    },
    abudhabi: {
        name: 'أبوظبي',
        icon: '🕌',
        description: 'خدمات ونش وسطحة السيارات في أبوظبي - تغطية شاملة لجميع المناطق',
        regions: [
            'المركزية', 'المشرف', 'الخالدية', 'الزاهية', 'المرور', 'الكرامة',
            'النادي السياحي', 'الروضة', 'الشهامة', 'الشمخة', 'بني ياس',
            'مدينة محمد بن زايد', 'مدينة خليفة', 'مصفح', 'المفرق', 'الوثبة',
            'السمحة', 'الرحبة', 'شخبوط سيتي', 'الريف', 'المصفح الصناعية',
            'جزيرة الريم', 'جزيرة السعديات', 'جزيرة ياس', 'الشاطئ', 'الباهية',
            'الظفرة', 'الغربية', 'العين', 'ليوا', 'مدينة زايد', 'السلع',
            'غياتي', 'حميم', 'الماهي', 'الختم', 'الوقن', 'الهير'
        ]
    },
    sharjah: {
        name: 'الشارقة',
        icon: '📚',
        description: 'خدمات ونش وسطحة السيارات في الشارقة - سريعة وموثوقة',
        regions: [
            'المجاز', 'النهدة', 'الغبيبة', 'الطي', 'المريجة', 'الرقة',
            'الممزر', 'السيوح', 'الرمثاء', 'الخان', 'الجزات', 'سمنان',
            'مويلح', 'المنطقة الصناعية', 'الصجعة', 'الذيد', 'كلباء', 'خورفكان',
            'دبا الحصن', 'الحمرية', 'المنطقة الحرة', 'الفيحاء', 'القاسمية',
            'البطائح', 'الرفيعة', 'أم الطرفة', 'الحيرة', 'المشرف', 'الناصرية',
            'الصناعية الخامسة عشر', 'الياش', 'الساحل', 'حلوان', 'ورسان'
        ]
    },
    ajman: {
        name: 'عجمان',
        icon: '🏖️',
        description: 'خدمات ونش وسطحة السيارات في عجمان - خدمة محترفة',
        regions: [
            'النعيمية', 'الجرف', 'الروضة', 'الرميلة', 'الزهراء', 'الحميدية',
            'الراشدية', 'المويهات', 'الحليو', 'المنطقة الصناعية', 'مصفوت',
            'المنامة', 'الجرف الصناعية', 'العوير', 'الكورنيش', 'المنطقة الحرة',
            'الياسمين', 'الواحة', 'أبراج النهار', 'أبراج اللؤلؤ', 'أبراج العالية',
            'أبراج الخور', 'أبراج الروضة', 'المدينة الجامعية', 'منطقة الشارع الشرقي'
        ]
    },
    rak: {
        name: 'رأس الخيمة',
        icon: '⛰️',
        description: 'خدمات ونش وسطحة السيارات في رأس الخيمة - تغطية كاملة',
        regions: [
            'الرمس', 'المعمورة', 'النخيل', 'القصر', 'الحمرانية', 'الظيت',
            'دفن الخور', 'شعم', 'خت', 'الجزيرة الحمراء', 'الضبية', 'حويلات',
            'وادي غليلة', 'وادي القور', 'خور خوير', 'الجزيرة', 'العريبي',
            'المطاف', 'الهديبة', 'الغيل', 'السير', 'الحديبة', 'فلج المعلا',
            'المنطقة الصناعية', 'الطويين', 'دغداغة', 'الغليلة', 'مزيرع'
        ]
    },
    fujairah: {
        name: 'الفجيرة',
        icon: '🏔️',
        description: 'خدمات ونش وسطحة السيارات في الفجيرة - متوفرة دائماً',
        regions: [
            'المركزية', 'الفصيل', 'الحيل', 'القريا', 'دبا', 'مربح',
            'مسافي', 'القريين', 'البدية', 'ميناء الفجيرة', 'المنطقة الحرة',
            'سكمكم', 'وادي حام', 'الطيبة', 'ضدنا', 'الشريعة', 'الحبابة',
            'الحلاة', 'مدافع', 'العقة', 'الشوكة', 'وادي الحلو', 'البثنة',
            'العيينة', 'الفرفار', 'الطوين', 'السجاعة'
        ]
    },
    uaq: {
        name: 'أم القيوين',
        icon: '🏝️',
        description: 'خدمات ونش وسطحة السيارات في أم القيوين - سريعة وفعالة',
        regions: [
            'المركزية', 'الراشدية', 'الروضة', 'الدرر', 'فلج المعلا',
            'الكرامة', 'البريرات', 'السلمة', 'المنطقة الصناعية', 'فلج المعلا القديمة',
            'الحميرة', 'الزراعية', 'الريفة', 'أم خشيم', 'فلاحة'
        ]
    }
};

const servicesData = [
    { 
        id: 'winch', 
        name: 'ونش سيارات', 
        description: 'خدمة ونش سريعة وآمنة لنقل سيارتك إلى أي مكان',
        keywords: ['ونش', 'رافعة سيارات', 'سحب سيارات', 'نقل سيارة معطلة']
    },
    { 
        id: 'flatbed', 
        name: 'سطحة طوارئ', 
        description: 'سطحة متاحة 24/7 لحالات الطوارئ والأعطال',
        keywords: ['سطحة', 'طوارئ', 'نقل سريع', 'سطحة 24 ساعة']
    },
    { 
        id: 'battery', 
        name: 'بطارية سيارة', 
        description: 'تبديل وشحن بطاريات السيارات في الموقع',
        keywords: ['بطارية', 'شحن بطارية', 'تبديل بطارية', 'بطارية فارغة']
    },
    { 
        id: 'unlock', 
        name: 'فتح سيارات', 
        description: 'فتح السيارات المقفلة بدون مفتاح بشكل احترافي',
        keywords: ['فتح سيارة', 'مفتاح ضائع', 'سيارة مقفلة', 'فتح أبواب']
    },
    { 
        id: 'fuel', 
        name: 'توصيل وقود', 
        description: 'خدمة توصيل الوقود إلى موقعك في حالة نفاذه',
        keywords: ['وقود', 'بنزين', 'ديزل', 'وقود منتهي', 'توصيل بنزين']
    },
    { 
        id: 'repair', 
        name: 'صيانة طارئة', 
        description: 'إصلاحات سريعة على الطريق للأعطال البسيطة',
        keywords: ['صيانة', 'إصلاح', 'عطل', 'صيانة طريق', 'ميكانيكي']
    },
    { 
        id: 'tire', 
        name: 'تبديل إطارات', 
        description: 'خدمة تبديل الإطارات المثقوبة في الموقع',
        keywords: ['إطار', 'كفر', 'بنشر', 'إطار مثقوب', 'تبديل كفر']
    },
    { 
        id: 'transport', 
        name: 'نقل سيارات', 
        description: 'نقل السيارات بين الإمارات والمدن بأمان',
        keywords: ['نقل', 'توصيل', 'شحن سيارات', 'نقل بين الإمارات']
    }
];

// ========== HTML Template Generator ==========
function generatePageHTML(pageData) {
    const { title, description, keywords, emirate, region, service, content } = pageData;
    
    return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${description}">
    <meta name="keywords" content="${keywords}">
    <meta name="author" content="خدمات السيارات الإمارات">
    <meta name="robots" content="index, follow">
    
    <!-- Open Graph Meta Tags -->
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="ar_AE">
    
    <!-- Schema.org Markup -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "AutoRepair",
      "name": "${title}",
      "description": "${description}",
      "telephone": "0501696721",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "AE",
        "addressRegion": "${emirate || 'UAE'}"
      },
      "areaServed": "${region || emirate || 'الإمارات'}",
      "priceRange": "$$"
    }
    </script>
    
    <title>${title}</title>
    <link rel="stylesheet" href="/styles.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;900&display=swap" rel="stylesheet">
</head>
<body>
    <!-- Header -->
    <header class="header">
        <div class="top-bar">
            <div class="container">
                <div class="contact-info">
                    <a href="tel:0501696721" class="phone">
                        <i class="fas fa-phone"></i> 0501696721
                    </a>
                    <a href="https://wa.me/971501696721" target="_blank" class="whatsapp">
                        <i class="fab fa-whatsapp"></i> واتساب
                    </a>
                    <span class="working-hours">
                        <i class="fas fa-clock"></i> نعمل 24/7
                    </span>
                </div>
            </div>
        </div>
        
        <nav class="navbar">
            <div class="container">
                <div class="logo">
                    <h1><a href="/" style="color: inherit;">🚗 خدمات السيارات الإمارات</a></h1>
                </div>
                <ul class="nav-menu">
                    <li><a href="/">الرئيسية</a></li>
                    <li><a href="/#services">خدماتنا</a></li>
                    <li><a href="/#emirates">الإمارات</a></li>
                    <li><a href="/#contact">اتصل بنا</a></li>
                </ul>
            </div>
        </nav>
    </header>

    <!-- Content -->
    <main style="min-height: 60vh; padding: 60px 0;">
        <div class="container">
            ${content}
        </div>
    </main>

    <!-- CTA Section -->
    <section class="cta">
        <div class="container">
            <h2>اتصل بنا الآن للحصول على الخدمة</h2>
            <p>فريقنا متاح على مدار الساعة في ${region || emirate || 'جميع الإمارات'}</p>
            <div class="cta-buttons">
                <a href="tel:0501696721" class="btn btn-primary btn-lg">
                    <i class="fas fa-phone"></i> اتصل: 0501696721
                </a>
                <a href="https://wa.me/971501696721" target="_blank" class="btn btn-whatsapp btn-lg">
                    <i class="fab fa-whatsapp"></i> تواصل عبر واتساب
                </a>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-col">
                    <h4>خدمات السيارات الإمارات</h4>
                    <p>شركة رائدة في خدمات ونش وسطحة السيارات في جميع أنحاء الإمارات. متاح 24/7.</p>
                </div>
                <div class="footer-col">
                    <h4>اتصل بنا</h4>
                    <ul>
                        <li><a href="tel:0501696721"><i class="fas fa-phone"></i> 0501696721</a></li>
                        <li><a href="https://wa.me/971501696721"><i class="fab fa-whatsapp"></i> واتساب</a></li>
                    </ul>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2025 خدمات السيارات الإمارات. جميع الحقوق محفوظة.</p>
            </div>
        </div>
    </footer>

    <!-- Floating Buttons -->
    <a href="https://wa.me/971501696721" target="_blank" class="floating-whatsapp">
        <i class="fab fa-whatsapp"></i>
    </a>
    <a href="tel:0501696721" class="floating-call">
        <i class="fas fa-phone"></i>
    </a>
</body>
</html>`;
}

// ========== Content Generators ==========
function generateEmiratePageContent(emirateKey, emirateData) {
    const regions = emirateData.regions.map(region => 
        `<li><a href="/${emirateKey}/${encodeURIComponent(region)}/">${region}</a></li>`
    ).join('');
    
    return `
        <h1>${emirateData.icon} خدمات ونش وسطحة السيارات في ${emirateData.name}</h1>
        <p class="section-subtitle">${emirateData.description}</p>
        
        <section style="margin: 40px 0;">
            <h2>خدماتنا في ${emirateData.name}</h2>
            <div class="services-grid">
                ${servicesData.map(service => `
                    <div class="service-card">
                        <h3>${service.name}</h3>
                        <p>${service.description}</p>
                    </div>
                `).join('')}
            </div>
        </section>
        
        <section style="margin: 40px 0;">
            <h2>المناطق التي نخدمها في ${emirateData.name}</h2>
            <ul class="regions-list" style="columns: 3; column-gap: 20px;">
                ${regions}
            </ul>
        </section>
        
        <section style="margin: 40px 0;">
            <h2>لماذا نحن الأفضل في ${emirateData.name}؟</h2>
            <ul>
                <li>خدمة سريعة - نصل في أقل من 30 دقيقة</li>
                <li>متاح 24/7 - في أي وقت تحتاجنا</li>
                <li>فريق محترف - خبرة تزيد عن 10 سنوات</li>
                <li>أسعار منافسة - أفضل الأسعار في ${emirateData.name}</li>
                <li>معدات حديثة - أحدث سطحات الونش</li>
            </ul>
        </section>
    `;
}

function generateRegionPageContent(emirateKey, emirateData, region) {
    const serviceLinks = servicesData.map(service =>
        `<li><a href="/${emirateKey}/${encodeURIComponent(region)}/${service.id}.html">${service.name} في ${region}</a></li>`
    ).join('');
    
    return `
        <h1>خدمات السيارات في ${region}, ${emirateData.name}</h1>
        <p class="section-subtitle">خدمة ونش وسطحة متاحة 24/7 في منطقة ${region}</p>
        
        <section style="margin: 40px 0;">
            <h2>خدماتنا في ${region}</h2>
            <ul class="services-list">
                ${serviceLinks}
            </ul>
        </section>
        
        <section style="margin: 40px 0;">
            <h2>معلومات عن خدماتنا في ${region}</h2>
            <p>نوفر خدمات ونش وسطحة السيارات في ${region}, ${emirateData.name} على مدار 24 ساعة طوال أيام الأسبوع. فريقنا المحترف جاهز للوصول إليك في أسرع وقت ممكن.</p>
            
            <h3>الخدمات المتوفرة:</h3>
            <ul>
                ${servicesData.map(service => `<li>${service.name}</li>`).join('')}
            </ul>
            
            <h3>مميزات خدماتنا في ${region}:</h3>
            <ul>
                <li>استجابة سريعة - خلال 20-30 دقيقة</li>
                <li>تغطية شاملة لجميع أنحاء ${region}</li>
                <li>أسعار شفافة بدون رسوم خفية</li>
                <li>فنيون مدربون على أعلى مستوى</li>
                <li>خدمة عملاء ممتازة</li>
            </ul>
        </section>
    `;
}

function generateServicePageContent(emirateKey, emirateData, region, service) {
    return `
        <h1>${service.name} في ${region}, ${emirateData.name}</h1>
        <p class="section-subtitle">${service.description}</p>
        
        <section style="margin: 40px 0;">
            <h2>عن خدمة ${service.name}</h2>
            <p>نقدم خدمة ${service.name} في ${region}, ${emirateData.name} بأعلى جودة وأسرع وقت استجابة. فريقنا متخصص في ${service.name} ومجهز بأحدث المعدات.</p>
            
            <h3>لماذا تختار خدمتنا؟</h3>
            <ul>
                <li>متخصصون في ${service.name}</li>
                <li>متاحون 24 ساعة في ${region}</li>
                <li>معدات حديثة ومتطورة</li>
                <li>أسعار تنافسية</li>
                <li>خبرة واسعة في ${emirateData.name}</li>
            </ul>
            
            <h3>كيف نعمل؟</h3>
            <ol>
                <li>اتصل بنا على 0501696721 أو واتساب</li>
                <li>نحدد موقعك في ${region}</li>
                <li>نرسل الفريق المتخصص في ${service.name}</li>
                <li>نقدم الخدمة بسرعة واحترافية</li>
            </ol>
            
            <h3>الكلمات المفتاحية:</h3>
            <p>${service.keywords.join(' • ')}</p>
        </section>
    `;
}

// ========== Main Generator Function ==========
function generateAllPages() {
    let pagesCreated = 0;
    const outputDir = path.join(__dirname, 'pages');
    
    // Create base directory
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }
    
    console.log('🚀 بدء توليد الصفحات...\n');
    
    Object.keys(emiratesData).forEach(emirateKey => {
        const emirate = emiratesData[emirateKey];
        const emirateDir = path.join(outputDir, emirateKey);
        
        // Create emirate directory
        if (!fs.existsSync(emirateDir)) {
            fs.mkdirSync(emirateDir, { recursive: true });
        }
        
        // Generate emirate main page
        const emiratePageData = {
            title: `خدمات السيارات في ${emirate.name} | ونش وسطحة 24 ساعة | 0501696721`,
            description: emirate.description,
            keywords: `ونش ${emirate.name}, سطحة ${emirate.name}, خدمات سيارات ${emirate.name}, نقل سيارات ${emirate.name}`,
            emirate: emirate.name,
            content: generateEmiratePageContent(emirateKey, emirate)
        };
        
        const emirateHTML = generatePageHTML(emiratePageData);
        fs.writeFileSync(path.join(emirateDir, 'index.html'), emirateHTML);
        pagesCreated++;
        
        console.log(`✅ ${emirate.name}: صفحة رئيسية`);
        
        // Generate region pages
        emirate.regions.forEach(region => {
            const regionDir = path.join(emirateDir, region);
            
            if (!fs.existsSync(regionDir)) {
                fs.mkdirSync(regionDir, { recursive: true });
            }
            
            // Region main page
            const regionPageData = {
                title: `خدمات السيارات في ${region}, ${emirate.name} | اتصل: 0501696721`,
                description: `خدمات ونش وسطحة السيارات في ${region}, ${emirate.name}. متاح 24/7. خدمة سريعة وموثوقة.`,
                keywords: `ونش ${region}, سطحة ${region}, خدمات سيارات ${region}, ${emirate.name}`,
                emirate: emirate.name,
                region: region,
                content: generateRegionPageContent(emirateKey, emirate, region)
            };
            
            const regionHTML = generatePageHTML(regionPageData);
            fs.writeFileSync(path.join(regionDir, 'index.html'), regionHTML);
            pagesCreated++;
            
            // Generate service pages for each region
            servicesData.forEach(service => {
                const servicePageData = {
                    title: `${service.name} في ${region}, ${emirate.name} | 0501696721`,
                    description: `${service.description} في ${region}, ${emirate.name}. ${service.keywords.join(', ')}. اتصل الآن!`,
                    keywords: `${service.name} ${region}, ${service.keywords.join(', ')}, ${emirate.name}`,
                    emirate: emirate.name,
                    region: region,
                    service: service.name,
                    content: generateServicePageContent(emirateKey, emirate, region, service)
                };
                
                const serviceHTML = generatePageHTML(servicePageData);
                fs.writeFileSync(path.join(regionDir, `${service.id}.html`), serviceHTML);
                pagesCreated++;
            });
        });
        
        console.log(`   ├─ ${emirate.regions.length} منطقة`);
        console.log(`   └─ ${emirate.regions.length * servicesData.length} صفحة خدمة\n`);
    });
    
    console.log('━'.repeat(50));
    console.log(`✨ تم إنشاء ${pagesCreated} صفحة بنجاح!`);
    console.log(`📁 الملفات في: ${outputDir}`);
    console.log('━'.repeat(50));
    
    return pagesCreated;
}

// ========== Generate Sitemap ==========
function generateSitemap() {
    let sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n';
    sitemap += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
    
    // Homepage
    sitemap += '  <url>\n';
    sitemap += '    <loc>https://yourdomain.com/</loc>\n';
    sitemap += '    <lastmod>' + new Date().toISOString().split('T')[0] + '</lastmod>\n';
    sitemap += '    <priority>1.0</priority>\n';
    sitemap += '  </url>\n';
    
    Object.keys(emiratesData).forEach(emirateKey => {
        const emirate = emiratesData[emirateKey];
        
        // Emirate page
        sitemap += '  <url>\n';
        sitemap += `    <loc>https://yourdomain.com/${emirateKey}/</loc>\n`;
        sitemap += '    <priority>0.9</priority>\n';
        sitemap += '  </url>\n';
        
        emirate.regions.forEach(region => {
            // Region page
            sitemap += '  <url>\n';
            sitemap += `    <loc>https://yourdomain.com/${emirateKey}/${encodeURIComponent(region)}/</loc>\n`;
            sitemap += '    <priority>0.8</priority>\n';
            sitemap += '  </url>\n';
            
            // Service pages
            servicesData.forEach(service => {
                sitemap += '  <url>\n';
                sitemap += `    <loc>https://yourdomain.com/${emirateKey}/${encodeURIComponent(region)}/${service.id}.html</loc>\n`;
                sitemap += '    <priority>0.7</priority>\n';
                sitemap += '  </url>\n';
            });
        });
    });
    
    sitemap += '</urlset>';
    
    fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), sitemap);
    console.log('✅ تم إنشاء ملف sitemap.xml');
}

// ========== Run Generator ==========
if (require.main === module) {
    console.log('═'.repeat(50));
    console.log('     مولد صفحات خدمات السيارات الإمارات');
    console.log('═'.repeat(50));
    console.log('\n');
    
    const totalPages = generateAllPages();
    generateSitemap();
    
    console.log('\n✨ العملية اكتملت بنجاح!');
    console.log(`📊 إجمالي الصفحات: ${totalPages}`);
    console.log('🗺️  ملف Sitemap جاهز');
    console.log('\n💡 الخطوات التالية:');
    console.log('   1. ارفع المجلد pages إلى السيرفر');
    console.log('   2. ارفع ملف sitemap.xml');
    console.log('   3. سجل الموقع في Google Search Console');
    console.log('   4. أضف ملف robots.txt');
}

module.exports = {
    generateAllPages,
    generateSitemap,
    emiratesData,
    servicesData
};

// ========== Data Structures ==========

// Emirates data with regions
const emiratesData = {
    dubai: {
        name: 'دبي',
        icon: '🏙️',
        description: 'خدمات ونش وسطحة السيارات في دبي - متوفرة 24/7 في جميع مناطق الإمارة',
        services: ['ونش دبي', 'سطحة دبي', 'نقل سيارات', 'خدمة طوارئ'],
        regions: [
            'دبي مارينا', 'الجميرا', 'بر دبي', 'ديرة', 'البرشاء', 'القرهود',
            'الكرامة', 'الممزر', 'الراشدية', 'ند الشبا', 'أم سقيم', 'الصفا',
            'الوصل', 'الخليج التجاري', 'داون تاون دبي', 'دبي لاند', 'مردف',
            'المزهر', 'الورقاء', 'الخوانيج', 'ند الحمر', 'القصيص', 'الطوار',
            'مدينة دبي الرياضية', 'مجمع دبي للاستثمار', 'جبل علي', 'الجداف',
            'القوز', 'الخليج التجاري', 'زعبيل', 'ديسكفري جاردنز', 'الفرجان',
            'دبي هيلز', 'المرابع العربية', 'رانشيس', 'جميرا بارك', 'سيليكون أواسيس',
            'دبي فيستيفال سيتي', 'دبي سيليكون أواسيس', 'إعمار سكوير', 'الخليج التجاري'
        ]
    },
    abudhabi: {
        name: 'أبوظبي',
        icon: '🕌',
        description: 'خدمات ونش وسطحة السيارات في أبوظبي - تغطية شاملة لجميع المناطق',
        services: ['ونش أبوظبي', 'سطحة أبوظبي', 'نقل سيارات', 'خدمات طريق'],
        regions: [
            'المركزية', 'المشرف', 'الخالدية', 'الزاهية', 'المرور', 'الكرامة',
            'النادي السياحي', 'الروضة', 'الشهامة', 'الشمخة', 'بني ياس',
            'مدينة محمد بن زايد', 'مدينة خليفة', 'مصفح', 'المفرق', 'الوثبة',
            'السمحة', 'الرحبة', 'شخبوط سيتي', 'الريف', 'المصفح الصناعية',
            'جزيرة الريم', 'جزيرة السعديات', 'جزيرة ياس', 'الشاطئ', 'الباهية',
            'الظفرة', 'الغربية', 'العين', 'ليوا', 'مدينة زايد', 'السلع',
            'غياتي', 'حميم', 'الماهي', 'الختم', 'الوقن', 'الهير', 'نهل'
        ]
    },
    sharjah: {
        name: 'الشارقة',
        icon: '📚',
        description: 'خدمات ونش وسطحة السيارات في الشارقة - سريعة وموثوقة على مدار الساعة',
        services: ['ونش الشارقة', 'سطحة الشارقة', 'نقل سيارات', 'خدمة سريعة'],
        regions: [
            'المجاز', 'النهدة', 'الغبيبة', 'الطي', 'المريجة', 'الرقة',
            'الممزر', 'السيوح', 'الرمثاء', 'الخان', 'الجزات', 'سمنان',
            'مويلح', 'المنطقة الصناعية', 'الصجعة', 'الذيد', 'كلباء', 'خورفكان',
            'دبا الحصن', 'الحمرية', 'المنطقة الحرة', 'الفيحاء', 'القاسمية',
            'البطائح', 'الرفيعة', 'أم الطرفة', 'الحيرة', 'المشرف', 'الناصرية',
            'الصناعية الخامسة عشر', 'الياش', 'الساحل', 'حلوان', 'ورسان',
            'الشوامخ', 'البستان', 'السيوح الصناعية', 'المنطقة الصناعية 18'
        ]
    },
    ajman: {
        name: 'عجمان',
        icon: '🏖️',
        description: 'خدمات ونش وسطحة السيارات في عجمان - خدمة محترفة بأسعار منافسة',
        services: ['ونش عجمان', 'سطحة عجمان', 'نقل سيارات', 'خدمة 24 ساعة'],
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
        description: 'خدمات ونش وسطحة السيارات في رأس الخيمة - تغطية كاملة للإمارة',
        services: ['ونش رأس الخيمة', 'سطحة رأس الخيمة', 'نقل سيارات', 'خدمة طوارئ'],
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
        description: 'خدمات ونش وسطحة السيارات في الفجيرة - متوفرة في جميع المناطق',
        services: ['ونش الفجيرة', 'سطحة الفجيرة', 'نقل سيارات', 'خدمة على مدار الساعة'],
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
        services: ['ونش أم القيوين', 'سطحة أم القيوين', 'نقل سيارات', 'خدمة متميزة'],
        regions: [
            'المركزية', 'الراشدية', 'الروضة', 'الدرر', 'فلج المعلا',
            'الكرامة', 'البريرات', 'السلمة', 'المنطقة الصناعية', 'فلج المعلا القديمة',
            'الحميرة', 'الزراعية', 'الريفة', 'أم خشيم', 'فلاحة'
        ]
    }
};

// Services data for page generation
const servicesData = [
    { id: 'winch', name: 'ونش سيارات', icon: 'fa-truck-pickup', keywords: ['ونش', 'رافعة', 'سحب سيارات'] },
    { id: 'flatbed', name: 'سطحة طوارئ', icon: 'fa-car-crash', keywords: ['سطحة', 'طوارئ', 'نقل سريع'] },
    { id: 'battery', name: 'بطارية سيارة', icon: 'fa-battery-full', keywords: ['بطارية', 'شحن', 'تبديل بطارية'] },
    { id: 'unlock', name: 'فتح سيارات', icon: 'fa-key', keywords: ['فتح سيارة', 'مفتاح', 'قفل'] },
    { id: 'fuel', name: 'توصيل وقود', icon: 'fa-gas-pump', keywords: ['وقود', 'بنزين', 'ديزل'] },
    { id: 'repair', name: 'صيانة طارئة', icon: 'fa-wrench', keywords: ['صيانة', 'إصلاح', 'عطل'] },
    { id: 'tire', name: 'تبديل إطارات', icon: 'fa-tire', keywords: ['إطار', 'كفر', 'بنشر'] },
    { id: 'transport', name: 'نقل سيارات', icon: 'fa-car', keywords: ['نقل', 'توصيل', 'شحن سيارات'] }
];

// ========== Initialize Page ==========
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initSmoothScrolling();
    initEmiratesGrid();
    initRegionsTabs();
    initArticles();
    initContactForm();
    initScrollAnimations();
    generatePageLinks();
});

// ========== Mobile Menu ==========
function initMobileMenu() {
    const toggle = document.getElementById('mobileMenuToggle');
    const menu = document.getElementById('navMenu');
    
    if (toggle && menu) {
        toggle.addEventListener('click', function() {
            menu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const links = menu.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('active');
            });
        });
    }
}

// ========== Smooth Scrolling ==========
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                const offsetTop = target.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========== Emirates Grid ==========
function initEmiratesGrid() {
    const grid = document.getElementById('emiratesGrid');
    if (!grid) return;

    let html = '';
    
    Object.keys(emiratesData).forEach(key => {
        const emirate = emiratesData[key];
        html += `
            <div class="emirate-card" onclick="navigateToEmirate('${key}')">
                <div class="emirate-image">
                    ${emirate.icon}
                </div>
                <div class="emirate-content">
                    <h3>${emirate.name}</h3>
                    <p>${emirate.description}</p>
                    <ul>
                        ${emirate.services.map(service => `
                            <li><i class="fas fa-check-circle"></i> ${service}</li>
                        `).join('')}
                    </ul>
                    <a href="#" class="btn btn-primary" style="width: 100%; margin-top: 10px;">
                        <i class="fas fa-phone"></i> اتصل الآن
                    </a>
                </div>
            </div>
        `;
    });
    
    grid.innerHTML = html;
}

// ========== Regions Tabs ==========
function initRegionsTabs() {
    const tabs = document.querySelectorAll('.region-tab');
    const content = document.getElementById('regionsContent');
    
    if (!content) return;

    // Show Dubai regions by default
    showRegions('dubai');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            const emirate = this.getAttribute('data-emirate');
            showRegions(emirate);
        });
    });
}

function showRegions(emirateKey) {
    const content = document.getElementById('regionsContent');
    const emirate = emiratesData[emirateKey];
    
    if (!emirate) return;

    let html = `
        <h3 style="margin-bottom: 25px; color: var(--primary-color);">
            ${emirate.icon} المناطق في ${emirate.name}
        </h3>
        <div class="regions-list">
            ${emirate.regions.map(region => `
                <div class="region-item" onclick="navigateToRegion('${emirateKey}', '${region}')">
                    <i class="fas fa-map-marker-alt"></i>
                    ${region}
                </div>
            `).join('')}
        </div>
    `;
    
    content.innerHTML = html;
}

// ========== Articles Generator ==========
function initArticles() {
    const grid = document.getElementById('articlesGrid');
    if (!grid) return;

    const articles = [
        {
            title: 'دليل شامل لخدمات الونش في دبي',
            emirate: 'دبي',
            icon: '📝',
            excerpt: 'كل ما تحتاج معرفته عن خدمات الونش والسطحة في دبي، الأسعار، المناطق المغطاة، وكيفية الحصول على الخدمة بسرعة.',
            date: '2025-11-15'
        },
        {
            title: 'أفضل خدمات السطحة في أبوظبي',
            emirate: 'أبوظبي',
            icon: '🚗',
            excerpt: 'مراجعة شاملة لخدمات السطحة في أبوظبي، ما يميز خدماتنا، والمناطق التي نغطيها في الإمارة.',
            date: '2025-11-14'
        },
        {
            title: 'نصائح للتعامل مع أعطال السيارات في الطريق',
            emirate: 'الشارقة',
            icon: '💡',
            excerpt: 'نصائح مهمة وإرشادات للسائقين حول كيفية التعامل مع أعطال السيارة المفاجئة على الطرق.',
            date: '2025-11-13'
        },
        {
            title: 'خدمات الطوارئ للسيارات في عجمان',
            emirate: 'عجمان',
            icon: '🚨',
            excerpt: 'خدمات الطوارئ المتاحة في عجمان على مدار 24 ساعة، وكيف نساعدك في الحصول على المساعدة السريعة.',
            date: '2025-11-12'
        },
        {
            title: 'دليل مناطق رأس الخيمة لخدمات السيارات',
            emirate: 'رأس الخيمة',
            icon: '🗺️',
            excerpt: 'استعراض شامل للمناطق في رأس الخيمة التي تغطيها خدماتنا وأوقات الاستجابة في كل منطقة.',
            date: '2025-11-11'
        },
        {
            title: 'خدمات نقل السيارات بين الإمارات',
            emirate: 'الإمارات',
            icon: '🚛',
            excerpt: 'كيفية نقل سيارتك بأمان بين الإمارات المختلفة، الأسعار، والإجراءات المطلوبة.',
            date: '2025-11-10'
        }
    ];

    let html = '';
    
    articles.forEach(article => {
        html += `
            <div class="article-card">
                <div class="article-image">
                    ${article.icon}
                </div>
                <div class="article-content">
                    <h3>${article.title}</h3>
                    <div class="article-meta">
                        <i class="fas fa-calendar"></i> ${article.date}
                        <span style="margin: 0 10px;">|</span>
                        <i class="fas fa-map-marker-alt"></i> ${article.emirate}
                    </div>
                    <p>${article.excerpt}</p>
                    <a href="#" class="article-link">
                        اقرأ المزيد <i class="fas fa-arrow-left"></i>
                    </a>
                </div>
            </div>
        `;
    });
    
    grid.innerHTML = html;
}

// ========== Contact Form ==========
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(form);
        
        // Show success message
        alert('شكراً لتواصلك معنا! سنتصل بك قريباً.');
        
        // Redirect to WhatsApp
        const phone = '971501696721';
        const message = 'مرحباً، أود الاستفسار عن خدماتكم';
        window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
        
        form.reset();
    });
}

// ========== Scroll Animations ==========
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Animate cards on scroll
    const cards = document.querySelectorAll('.service-card, .emirate-card, .article-card, .why-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
}

// ========== Navigation Functions ==========
function navigateToEmirate(emirateKey) {
    // In a real implementation, this would navigate to a dedicated page
    // For now, we'll scroll to regions and show the emirate's regions
    const regionsSection = document.getElementById('regions');
    if (regionsSection) {
        regionsSection.scrollIntoView({ behavior: 'smooth' });
        
        // Activate the corresponding tab
        setTimeout(() => {
            const tab = document.querySelector(`[data-emirate="${emirateKey}"]`);
            if (tab) tab.click();
        }, 500);
    }
}

function navigateToRegion(emirateKey, region) {
    // Show alert with information
    const emirate = emiratesData[emirateKey];
    alert(`خدمات السيارات في ${region}, ${emirate.name}\n\nاتصل الآن: 0501696721\nأو تواصل عبر واتساب`);
    
    // In a real implementation, this would navigate to a dedicated page
    console.log(`Navigate to: ${emirate.name} - ${region}`);
}

// ========== Page Generator for SEO ==========
function generatePageLinks() {
    // This function demonstrates how to generate links for 2000+ pages
    // In a real implementation, you would create actual HTML files or use server-side routing
    
    const pageTypes = [
        'خدمات-ونش',
        'سطحة-سيارات',
        'نقل-سيارات',
        'بطارية-سيارة',
        'فتح-سيارات',
        'توصيل-وقود',
        'صيانة-طارئة',
        'تبديل-إطارات'
    ];

    console.log('=== نظام توليد الصفحات للـ SEO ===');
    console.log('عدد الإمارات:', Object.keys(emiratesData).length);
    
    let totalPages = 0;
    
    Object.keys(emiratesData).forEach(emirateKey => {
        const emirate = emiratesData[emirateKey];
        const regionCount = emirate.regions.length;
        const serviceCount = pageTypes.length;
        
        // For each emirate: main page + regions pages + service pages
        const emiratePages = 1 + regionCount + (regionCount * serviceCount);
        totalPages += emiratePages;
        
        console.log(`${emirate.name}: ${emiratePages} صفحة`);
        console.log(`  - صفحة رئيسية: 1`);
        console.log(`  - صفحات المناطق: ${regionCount}`);
        console.log(`  - صفحات الخدمات بالمناطق: ${regionCount * serviceCount}`);
    });
    
    console.log('\nإجمالي الصفحات المولدة:', totalPages);
    console.log('='.repeat(40));
}

// ========== Generate Static Pages (for actual implementation) ==========
function generateStaticPages() {
    const pages = [];
    
    Object.keys(emiratesData).forEach(emirateKey => {
        const emirate = emiratesData[emirateKey];
        
        // Main emirate page
        pages.push({
            url: `/${emirateKey}/index.html`,
            title: `خدمات السيارات في ${emirate.name} | ونش وسطحة 24 ساعة`,
            description: emirate.description,
            keywords: `ونش ${emirate.name}, سطحة ${emirate.name}, خدمات سيارات ${emirate.name}`
        });
        
        // Region pages
        emirate.regions.forEach(region => {
            pages.push({
                url: `/${emirateKey}/${encodeURIComponent(region)}/index.html`,
                title: `خدمات السيارات في ${region}, ${emirate.name} | 0501696721`,
                description: `خدمات ونش وسطحة السيارات في ${region}, ${emirate.name}. اتصل الآن للحصول على خدمة سريعة وموثوقة.`,
                keywords: `ونش ${region}, سطحة ${region}, خدمات سيارات ${region}, ${emirate.name}`
            });
            
            // Service pages for each region
            servicesData.forEach(service => {
                pages.push({
                    url: `/${emirateKey}/${encodeURIComponent(region)}/${service.id}.html`,
                    title: `${service.name} في ${region}, ${emirate.name} | اتصل: 0501696721`,
                    description: `خدمة ${service.name} في ${region}, ${emirate.name}. متوفرة 24/7. ${service.keywords.join(', ')}`,
                    keywords: `${service.name} ${region}, ${service.keywords.join(' ')}, ${emirate.name}`
                });
            });
        });
    });
    
    return pages;
}

// ========== SEO Helper Functions ==========
function createSitemap() {
    const pages = generateStaticPages();
    let sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n';
    sitemap += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
    
    pages.forEach(page => {
        sitemap += '  <url>\n';
        sitemap += `    <loc>https://yourdomain.com${page.url}</loc>\n`;
        sitemap += `    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>\n`;
        sitemap += '    <changefreq>weekly</changefreq>\n';
        sitemap += '    <priority>0.8</priority>\n';
        sitemap += '  </url>\n';
    });
    
    sitemap += '</urlset>';
    return sitemap;
}

function generateMetaTags(page) {
    return `
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${page.description}">
    <meta name="keywords" content="${page.keywords}">
    <meta name="robots" content="index, follow">
    <meta property="og:title" content="${page.title}">
    <meta property="og:description" content="${page.description}">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://yourdomain.com${page.url}">
    <title>${page.title}</title>
    `;
}

// ========== Active Navigation ==========
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ========== Console Information ==========
console.log('%c🚗 خدمات السيارات الإمارات', 'font-size: 20px; font-weight: bold; color: #1e40af;');
console.log('%cللتواصل: 0501696721', 'font-size: 14px; color: #10b981;');
console.log('%cواتساب: https://wa.me/971501696721', 'font-size: 14px; color: #25d366;');

// Log page generation info
const allPages = generateStaticPages();
console.log(`\n📄 إجمالي الصفحات المولدة: ${allPages.length}`);
console.log('✅ النظام جاهز لتحسين محركات البحث (SEO)');

// ========== Export for page generation (if using build system) ==========
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        emiratesData,
        servicesData,
        generateStaticPages,
        createSitemap,
        generateMetaTags
    };
}

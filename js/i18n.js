// 다국어 지원 시스템
const i18n = {
    currentLang: 'ko',
    
    translations: {
        ko: {
            'hero.title': 'Natural Cosmetic<br>Organic Premium,<br>Areum By Lim',
            'hero.subtitle': '유기농 프리미엄 원료로 만든 자연주의 코스메틱',
            'hero.cta': '제품 보기',
            'brand.title': 'Brand Story',
            'brand.intro': '자연에서 순수함을 찾는 아름바이림입니다.',
            'brand.text1': '나이가 들수록 우리의 피부는 화학성분을 거부합니다.<br>자연성분은 피부의 자극을 줄이고 순수한 피부를 만들수 있습니다.',
            'brand.text2': '인위적이지 않던 어린아이의 피부처럼<br>아름바이림과 함께 순수했던 시절로 돌아가기를 바랍니다.',
            'products.title': 'PRODUCT',
            'products.filter.all': 'ALL',
            'products.filter.eyeCream': 'Eye Cream',
            'products.filter.moisturizer': 'Moisturizer',
            'products.filter.set': 'Set',
            'products.view': 'VIEW MORE',
            'products.soldout': '품절',
            'footer.about.title': 'About Areum By Lim',
            'footer.about.text': '자연 성분의 프리미엄 K-뷰티 스킨케어로 건강하고 빛나는 피부를 만들어보세요.',
            'footer.contact.title': 'Contact',
            'footer.contact.email': '이메일: info@areumbylim.com',
            'footer.follow.title': 'Follow Us'
        },
        en: {
            'hero.title': 'Natural Cosmetic<br>Organic Premium,<br>Areum By Lim',
            'hero.subtitle': 'Organic premium ingredients crafted into natural cosmetics',
            'hero.cta': 'VIEW PRODUCTS',
            'brand.title': 'Brand Story',
            'brand.intro': 'Areum By Lim finds purity in nature.',
            'brand.text1': 'As we age, our skin rejects chemical ingredients.<br>Natural ingredients reduce skin irritation and create pure skin.',
            'brand.text2': 'Like the innocent skin of a child,<br>we hope to return to those pure days with Areum By Lim.',
            'products.title': 'PRODUCT',
            'products.filter.all': 'ALL',
            'products.filter.eyeCream': 'Eye Cream',
            'products.filter.moisturizer': 'Moisturizer',
            'products.filter.set': 'Set',
            'products.view': 'VIEW MORE',
            'products.soldout': 'Sold Out',
            'footer.about.title': 'About Areum By Lim',
            'footer.about.text': 'Premium K-Beauty skincare with natural ingredients for healthy, radiant skin.',
            'footer.contact.title': 'Contact',
            'footer.contact.email': 'Email: info@areumbylim.com',
            'footer.follow.title': 'Follow Us'
        },
        zh: {
            'hero.title': '天然化妆品<br>有机精华,<br>Areum By Lim',
            'hero.subtitle': '有机精华原料打造的自然主义化妆品',
            'hero.cta': '查看产品',
            'brand.title': '品牌故事',
            'brand.intro': 'Areum By Lim在自然中寻找纯净。',
            'brand.text1': '随着年龄的增长，我们的皮肤拒绝化学成分。<br>天然成分减少皮肤刺激，创造纯净肌肤。',
            'brand.text2': '如同孩童纯真的肌肤，<br>我们希望与Areum By Lim一起回到那些纯净的时光。',
            'products.title': '产品',
            'products.filter.all': '全部',
            'products.filter.eyeCream': '眼霜',
            'products.filter.moisturizer': '保湿霜',
            'products.filter.set': '套装',
            'products.view': '查看更多',
            'products.soldout': '售罄',
            'footer.about.title': '关于 Areum By Lim',
            'footer.about.text': '采用天然成分的优质K-Beauty护肤，打造健康光彩的肌肤。',
            'footer.contact.title': '联系方式',
            'footer.contact.email': '邮箱: info@areumbylim.com',
            'footer.follow.title': '关注我们'
        },
        ja: {
            'hero.title': 'ナチュラルコスメ<br>オーガニックプレミアム,<br>Areum By Lim',
            'hero.subtitle': 'オーガニックプレミアム原料で作られたナチュラリストコスメ',
            'hero.cta': '商品を見る',
            'brand.title': 'ブランドストーリー',
            'brand.intro': '自然から純粋さを見つけるAreum By Limです。',
            'brand.text1': '年を重ねるほど、私たちの肌は化学成分を拒否します。<br>天然成分は肌の刺激を減らし、純粋な肌を作ることができます。',
            'brand.text2': '人工的ではない子供の肌のように、<br>Areum By Limと共に純粋だった頃に戻りたいと思います。',
            'products.title': 'PRODUCT',
            'products.filter.all': 'ALL',
            'products.filter.eyeCream': 'アイクリーム',
            'products.filter.moisturizer': 'モイスチャライザー',
            'products.filter.set': 'セット',
            'products.view': '詳しく見る',
            'products.soldout': '売り切れ',
            'footer.about.title': 'Areum By Limについて',
            'footer.about.text': '天然成分を使用したプレミアムK-Beautyスキンケアで、健康的で輝く肌を作ります。',
            'footer.contact.title': 'お問い合わせ',
            'footer.contact.email': 'メール: info@areumbylim.com',
            'footer.follow.title': 'フォローする'
        }
    },
    
    init: function() {
        // 저장된 언어 설정 확인
        const savedLang = localStorage.getItem('preferredLanguage');
        if (savedLang && this.translations[savedLang]) {
            this.currentLang = savedLang;
        }
        
        // 브라우저 언어 감지
        if (!savedLang) {
            const browserLang = navigator.language.split('-')[0];
            if (this.translations[browserLang]) {
                this.currentLang = browserLang;
            }
        }
        
        this.updateLanguage();
        this.setupLanguageSwitcher();
    },
    
    updateLanguage: function() {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.translations[this.currentLang][key];
            
            if (translation) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.value = translation;
                } else if (element.hasAttribute('data-i18n-html')) {
                    element.innerHTML = translation;
                } else {
                    element.textContent = translation;
                    if (translation.includes('<br>')) {
                        element.innerHTML = translation;
                    }
                }
            }
        });
        
        // 언어 선택기 업데이트
        const langNames = {
            'ko': '한국어',
            'en': 'English',
            'zh': '中文',
            'ja': '日本語'
        };
        
        const currentLangElement = document.querySelector('.current-lang');
        if (currentLangElement) {
            currentLangElement.textContent = langNames[this.currentLang] || '한국어';
        }
        
        // HTML lang 속성 업데이트
        document.documentElement.lang = this.currentLang;
        
        // 로컬 스토리지에 저장
        localStorage.setItem('preferredLanguage', this.currentLang);
    },
    
    setLanguage: function(lang) {
        if (this.translations[lang]) {
            this.currentLang = lang;
            this.updateLanguage();
        }
    },
    
    setupLanguageSwitcher: function() {
        const langLinks = document.querySelectorAll('.language-menu a');
        langLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const lang = link.getAttribute('data-lang');
                if (lang) {
                    this.setLanguage(lang);
                }
            });
        });
    }
};

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', () => {
    i18n.init();
});


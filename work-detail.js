// Work data
const worksData = {
    '1': {
        title: 'CHAT TIDDY',
        category: 'App Design',
        image: 'images/1.png',
        overview: 'CHAT TIDDY是一款面向儿童的教育类移动应用，通过可爱的虚拟宠物形象和互动式学习内容，激发孩子的学习兴趣。',
        concept: '设计理念围绕"寓教于乐"展开，采用明亮活泼的色彩方案和友好的界面元素，创造出一个既有趣又有教育意义的学习环境。应用通过游戏化的方式，让孩子在轻松愉快的氛围中学习知识。'
    },
    '2': {
        title: '分贝通',
        category: 'CB一体企业管理平台APP、SAAS设计',
        date: '2026-02-20',
        image: 'images/分贝通.png',
        galleryImage: 'images/2.png',
        overview: '分贝通是商旅、费控、支付一体化的企业支出管理平台，通过"软件+支付"模式，实现一个平台管理企业全部费用支出。V5.0项目以打入国际化为目标，优化费控报销操作流程，提高使用效率。',
        concept: '设计理念围绕"国际化简约"展开，采用橙色为主色调，配合简洁的界面布局，创造出专业、高效的企业级产品体验。通过智能操作替代人工操作，从结构、视觉等多方面达到国际化水准。'
    },
    '3': {
        title: '小步',
        category: 'App Design',
        date: '2026-03-05',
        image: 'images/3.png',
        overview: '小步是一款面向儿童的教育类移动应用，通过可爱的虚拟宠物形象和互动式学习内容，激发孩子的学习兴趣。',
        concept: '设计理念围绕"寓教于乐"展开，采用明亮活泼的色彩方案和友好的界面元素，创造出一个既有趣又有教育意义的学习环境。'
    },
    '4': {
        title: 'WEB3 DESIGN',
        category: 'Coin-box App设计',
        date: '2026-01-30',
        image: 'images/web3.png',
        galleryImage: 'images/22.png',
        overview: 'Coin-box是一款Web3多链资产交易与管理App，涵盖链上资产交易、代币筛选推荐及投资组合管理等核心功能模块。',
        concept: '设计理念围绕"Web3金融科技"展开，采用现代简约的设计风格，配合渐变色彩和清晰的数据可视化，创造出一个专业、安全的数字资产管理体验。'
    },
    '5': {
        title: '其他设计',
        category: '学习机、iPad、APP Design等',
        date: '2026-02-10',
        image: 'images/44.png',
        galleryImage: 'images/5.png',
        bottomImage: 'images/51talkdesign.png',
        secondBottomImage: 'images/3月27日(4).gif',
        thirdBottomImage: 'images/其他设计.png',
        fourthBottomImage: 'images/4月8日 (2)_1.gif',
        overview: '其他设计项目涵盖各类设计作品，展示多元化的设计风格和创意表达。',
        concept: '设计理念围绕"创意无限"展开，采用多样化的色彩方案和独特的界面元素，创造出充满个性和创意的视觉体验。'
    },
    '6': {
        title: '视觉设计',
        category: 'Graphic Design',
        date: '2026-03-15',
        image: 'images/6.png',
        overview: '2025年度学习报告以情感回忆录方式引起用户共鸣，采用IP形象增强品牌认知。',
        concept: '设计理念围绕"成长时光机"展开，采用温馨梦幻的色彩方案和可爱的兔子IP形象，创造出一个既有情感温度又能促进社交传播的年度报告设计。'
    }
};

// Get work ID from URL
function getWorkId() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id') || '1';
}

// Load work details
function loadWorkDetails() {
    const workId = getWorkId();
    const work = worksData[workId] || worksData['1'];
    
    document.getElementById('work-title').textContent = work.title;
    document.getElementById('work-category').textContent = work.category;
    document.getElementById('work-date').textContent = work.date || '';
    document.getElementById('work-banner').querySelector('img').src = work.image;
    document.getElementById('work-banner').querySelector('img').alt = work.title;
    
    // Load gallery image if available
    const gallery = document.getElementById('work-gallery');
    if (work.galleryImage) {
        gallery.style.display = 'block';
        gallery.querySelector('img').src = work.galleryImage;
        gallery.querySelector('img').alt = `${work.title} Gallery`;
    } else {
        gallery.style.display = 'none';
    }
    
    // Load bottom image if available
    const bottomImageContainer = document.getElementById('work-bottom-image');
    if (work.bottomImage) {
        bottomImageContainer.style.display = 'block';
        bottomImageContainer.querySelector('img').src = work.bottomImage;
        bottomImageContainer.querySelector('img').alt = `${work.title} Bottom`;
    } else {
        bottomImageContainer.style.display = 'none';
    }
    
    // Load second bottom image if available
    const secondBottomImageContainer = document.getElementById('work-second-bottom-image');
    if (work.secondBottomImage) {
        secondBottomImageContainer.style.display = 'block';
        secondBottomImageContainer.querySelector('img').src = work.secondBottomImage;
        secondBottomImageContainer.querySelector('img').alt = `${work.title} Second Bottom`;
    } else {
        secondBottomImageContainer.style.display = 'none';
    }
    
    document.getElementById('work-overview').textContent = work.overview;
    document.getElementById('work-concept').textContent = work.concept;
    
    // Load third bottom image if available
    const thirdBottomImageContainer = document.getElementById('work-third-bottom-image');
    if (thirdBottomImageContainer && work.thirdBottomImage) {
        thirdBottomImageContainer.style.display = 'block';
        thirdBottomImageContainer.querySelector('img').src = work.thirdBottomImage;
        thirdBottomImageContainer.querySelector('img').alt = `${work.title} Third Bottom`;
    } else if (thirdBottomImageContainer) {
        thirdBottomImageContainer.style.display = 'none';
    }
    
    // Load fourth bottom image if available
    const fourthBottomImageContainer = document.getElementById('work-fourth-bottom-image');
    if (fourthBottomImageContainer && work.fourthBottomImage) {
        fourthBottomImageContainer.style.display = 'block';
        fourthBottomImageContainer.querySelector('img').src = work.fourthBottomImage;
        fourthBottomImageContainer.querySelector('img').alt = `${work.title} Fourth Bottom`;
    } else if (fourthBottomImageContainer) {
        fourthBottomImageContainer.style.display = 'none';
    }
    
    // Update page title
    document.title = `${work.title} | Bauhaus Style`;
}

// Load work details on page load
window.addEventListener('DOMContentLoaded', loadWorkDetails);

// Add ripple effect and other interactions
window.addEventListener('DOMContentLoaded', function() {
    // Ripple effect for clickable elements
    function createRipple(event) {
        const element = event.currentTarget;
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        const existingRipple = element.querySelector('.ripple');
        if (existingRipple) {
            existingRipple.remove();
        }
        
        element.appendChild(ripple);
    }
    
    // Add ripple effect to all clickable elements
    document.querySelectorAll('.nav-link, .back-link, .logo').forEach(element => {
        element.addEventListener('click', createRipple);
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.backgroundColor = 'var(--secondary-color)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
});
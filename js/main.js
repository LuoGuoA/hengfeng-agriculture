// 恒丰农业官网 - 主脚本

// 移动端菜单切换
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });

        // 点击导航链接后关闭菜单
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // 导航栏滚动效果
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 15px rgba(0,0,0,0.1)';
        }
        
        lastScroll = currentScroll;
    });

    // 表单提交处理
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const formData = new FormData(contactForm);
            const name = contactForm.querySelector('input[type="text"]').value;
            const phone = contactForm.querySelector('input[type="tel"]').value;
            
            // 模拟提交成功
            formMessage.style.display = 'block';
            formMessage.style.background = '#d4edda';
            formMessage.style.color = '#155724';
            formMessage.style.border = '1px solid #c3e6cb';
            formMessage.innerHTML = '✅ 感谢您的留言！我们会尽快与您联系。<br>姓名：' + name + '<br>电话：' + phone;
            
            // 重置表单
            contactForm.reset();
            
            // 3秒后隐藏消息
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        });
    }

    // 平滑滚动（用于产品页面的锚点链接）
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 产品分类切换（产品页面）
    const productTabs = document.querySelectorAll('.product-tab');
    productTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // 移除所有active类
            productTabs.forEach(t => t.classList.remove('active'));
            // 添加active类到当前点击的标签
            this.classList.add('active');
            
            // 这里可以添加显示对应产品列表的逻辑
            const category = this.getAttribute('data-category');
            console.log('切换到产品分类：' + category);
        });
    });

    // 数字动画效果
    function animateNumbers() {
        const numbers = document.querySelectorAll('.animate-number');
        numbers.forEach(num => {
            const target = parseInt(num.getAttribute('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                num.textContent = Math.floor(current);
            }, 16);
        });
    }

    // 滚动时触发动画
    let animated = false;
    window.addEventListener('scroll', function() {
        if (!animated) {
            const statsSection = document.querySelector('.stats');
            if (statsSection) {
                const rect = statsSection.getBoundingClientRect();
                if (rect.top < window.innerHeight) {
                    animateNumbers();
                    animated = true;
                }
            }
        }
    });

    // 页面加载完成后的初始化
    console.log('恒丰农业官网已加载完成！');
    console.log('当前页面：' + document.title);
});

// 页面可见性变化时的处理
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        console.log('页面隐藏');
    } else {
        console.log('页面重新显示');
    }
});

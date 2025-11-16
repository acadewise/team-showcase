document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 5px 30px rgba(0,0,0,0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        }
    });
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
    
    document.querySelectorAll('.team-card, .leader-card, .culture-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
    
    document.querySelectorAll('.team-card').forEach(card => {
        card.addEventListener('click', function() {
            const name = this.querySelector('h3').textContent;
            const role = this.querySelector('.role').textContent;
            console.log(`Clicked on ${name} - ${role}`);
        });
    });
    
    const statusBadges = document.querySelectorAll('.status-badge');
    setInterval(() => {
        statusBadges.forEach(badge => {
            if (badge.classList.contains('online')) {
                badge.style.opacity = badge.style.opacity === '0.5' ? '1' : '0.5';
            }
        });
    }, 1000);
    
    document.querySelectorAll('.skill').forEach(skill => {
        skill.addEventListener('mouseenter', function() {
            this.style.background = 'linear-gradient(135deg, var(--primary), var(--secondary))';
            this.style.color = 'white';
        });
        skill.addEventListener('mouseleave', function() {
            this.style.background = 'var(--light)';
            this.style.color = 'var(--dark)';
        });
    });
});

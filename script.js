
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));
        const headerOffset = 120;

        const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    });
});

    // Product hover animations
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-15px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });


    // 3D Medkit -- click to reveal item info
    document.querySelectorAll('.kit-item').forEach(function(el) {
        el.addEventListener('click', function() {
    
    // Remove active state from all items
    document.querySelectorAll('.kit-item').forEach(function(i) {
        i.classList.remove('active');
    });

    // Mark this item active (triggers gold background)
    this.classList.add('active');

    // Animate the info panel
    var panel = document.getElementById('kitPanel');
    panel.classList.remove('popped');
    void panel.offsetWidth; // force reflow
    panel.classList.add('popped');

    // Populate info panel from data attributes
    document.getElementById('kitIcon').textContent = this.dataset.icon;
    document.getElementById('kitName').textContent = this.dataset.name;
    document.getElementById('kitDesc').textContent = this.dataset.desc;

    // Show desc, hide hint
    document.getElementById('kitDesc').style.display = 'block';
    document.getElementById('kitHint').style.display = 'none';
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const header = document.querySelector('.dt-header');
    const mobileToggle = document.querySelector('.dt-mobile-toggle');
    const nav = document.querySelector('.dt-nav');
    const dropdownItems = document.querySelectorAll('.dt-nav__item--has-dropdown');
    const dropdownLinks = document.querySelectorAll('.dt-nav__item--has-dropdown > .dt-nav__link');

    // Handle scroll for header background
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            header.classList.add('dt-header--scrolled');
            header.classList.remove('dt-header--transparent');
        } else {
            header.classList.remove('dt-header--scrolled');
            header.classList.add('dt-header--transparent');
        }
    });

    // Mobile menu toggle
    mobileToggle.addEventListener('click', function (e) {
        e.stopPropagation();
        nav.classList.toggle('active');
        this.classList.toggle('active');
        header.classList.toggle('dt-header--scrolled');
		//document.getElementById("nav_ul").classList.toggle("dt-nav__mobile");
    });

    // Mobile dropdown toggle
    dropdownLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const parent = this.parentElement;
                parent.classList.toggle('active');
                
                // Close other dropdowns when opening a new one
                dropdownItems.forEach(item => {
                    if (item !== parent) {
                        item.classList.remove('active');
                    }
                });
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
        if (!nav.contains(e.target) ){
            nav.classList.remove('active');
            mobileToggle.classList.remove('active');
            dropdownItems.forEach(item => {
                item.classList.remove('active');
            });
        }
    });
});


function handleViewportChange(e) {
    if (e.matches) {
        
        document.getElementById("nav_ul").classList.add("dt-nav__mobile");
		document.getElementById("nav_ul").classList.remove("dt-nav__list");
    } else {
        
        document.getElementById("nav_ul").classList.add("dt-nav__list");
		document.getElementById("nav_ul").classList.remove("dt-nav__mobile");
    }
}


const mediaQuery = window.matchMedia("(max-width: 768px)");

handleViewportChange(mediaQuery);

mediaQuery.addEventListener("change", handleViewportChange);

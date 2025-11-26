// ==================== Data Tools ==================== 
const listTools = [
    {
        id: 1,
        gambar: "assets/tools/vscode.png",
        nama: "Visual Studio Code",
        ket: "Code Editor"
    },
    {
        id: 5,
        gambar: "assets/tools/bootstrap.png",
        nama: "Bootstrap",
        ket: "Framework"
    },
    {
        id: 8,
        gambar: "assets/tools/github.png",
        nama: "Github",
        ket: "Repository"
    },
    {
        id: 10,
        gambar: "assets/tools/canva.png",
        nama: "Canva",
        ket: "Design App"
    },
    {
        id: 11,
        gambar: "assets/tools/figma.png",
        nama: "Figma",
        ket: "Design App"
    },
    {
        id: 12,
        gambar: "assets/tools/cc.png",
        nama: "Capcut",
        ket: "Video Editor"
    },
    {
        id: 13,
        gambar: "assets/tools/dc.png",
        nama: "Discord",
        ket: "Communication"
    },
    {
        id: 14,
        gambar: "assets/tools/gpt.png",
        nama: "ChatGPT",
        ket: "AI Tool"
    },
    {
        id: 15,
        gambar: "assets/tools/lk.png",
        nama: "Looker Studio",
        ket: "Dashboard Analytics"
    },
    {
        id: 16,
        gambar: "assets/tools/pc.png",
        nama: "PicsArt",
        ket: "Photo Editor"
    }
];

// ==================== Data Projects ====================
const listProjects = [
    {
        id: 1,
        gambar: "assets/proyek/project 1.png",
        nama: "Dashboard Analytics - Bagian Operasional",
        deskripsi: "Dashboard untuk monitoring operasional perusahaan secara real-time",
        tags: ["Looker Studio"]
    },
    {
        id: 2,
        gambar: "assets/proyek/project 2.png",
        nama: "Dashboard Analytics - Bagian Penjualan Team",
        deskripsi: "Dashboard analytics dengan visualisasi data real-time",
        tags: ["Looker Studio"]
    },
    {
        id: 3,
        gambar: "assets/proyek/project 3.png",
        nama: "Dashboard Analytics - Bagian KPI All Team",
        deskripsi: "Dashboard untuk monitoring KPI semua tim secara real-time",
        tags: ["Looker Studio"]
    },
    {
        id: 4,
        gambar: "assets/proyek/project 4.jpg",
        nama: "Sosial Media Penjualan",
        deskripsi: "Platform media sosial untuk penjualan dan promosi produk",
        tags: ["Shopee"]
    },
    {
        id: 5,
        gambar: "assets/proyek/project 5.jpg",
        nama: "Archieve Barang Impor",
        deskripsi: "Sistem arsip digital untuk manajemen data barang impor",
        tags: ["Line", "PicsArt"]
    },
    {
        id: 6,
        gambar: "assets/proyek/project 6.jpg",
        nama: "Archieve Kepuasan Pelanggan",
        deskripsi: "Sistem arsip digital untuk manajemen data kepuasan pelanggan",
        tags: ["Line"]
    }
];

// ==================== Initialize Skills Grid ====================
function initSkillsGrid() {
    const skillsGrid = document.getElementById('skillsGrid');
    
    skillsGrid.innerHTML = listTools.map(tool => `
        <div class="skill-card fade-in">
            <div class="skill-image">
                <img src="${tool.gambar}" alt="${tool.nama}" onerror="this.style.display='none'">
            </div>
            <h3>${tool.nama}</h3>
            <p>${tool.ket}</p>
        </div>
    `).join('');
}

// ==================== Initialize Projects Grid ====================
function initProjectsGrid() {
    const projectsGrid = document.getElementById('projectsGrid');
    
    projectsGrid.innerHTML = listProjects.map(project => `
        <div class="project-card fade-in">
            <div class="project-image">
                <img src="${project.gambar}" alt="${project.nama}" onerror="this.parentElement.style.background='linear-gradient(135deg, #6366f1, #8b5cf6)'">
            </div>
            <div class="project-content">
                <h3>${project.nama}</h3>
                <p>${project.deskripsi}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

// ==================== Navigation Active Link ==================== 
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// ==================== Smooth Scroll for Nav Links ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ==================== Hamburger Menu ====================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });

    // Close menu when link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.style.display = 'none';
        });
    });
}

// ==================== Contact Form ====================
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Terima kasih! Pesan Anda telah terkirim. Saya akan segera menghubungi Anda.');
        contactForm.reset();
    });
}

// ==================== Scroll Animation ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.skill-card, .project-card, .stat-item').forEach(card => {
        observer.observe(card);
    });
});

// ==================== Initialize on Page Load ====================
document.addEventListener('DOMContentLoaded', () => {
    initSkillsGrid();
    initProjectsGrid();
    setupNavigation();
});

// ==================== Responsive Menu Toggle ====================
window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navMenu) {
        navMenu.style.display = 'flex';
    }
});

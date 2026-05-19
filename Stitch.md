<!-- Pet Profile -->
<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Pet Profile - Cooper</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-secondary-fixed": "#171d1b",
                        "error-container": "#ffdad6",
                        "inverse-surface": "#2f3130",
                        "surface-container-lowest": "#ffffff",
                        "status-accent": "#EBA700",
                        "on-primary-container": "#959494",
                        "surface": "#faf9f8",
                        "surface-bright": "#faf9f8",
                        "on-tertiary-fixed": "#1d1c17",
                        "on-surface-variant": "#444748",
                        "tertiary-fixed-dim": "#cac6be",
                        "primary": "#181919",
                        "on-tertiary-container": "#98948d",
                        "surface-container-high": "#e9e8e7",
                        "on-error-container": "#93000a",
                        "surface-tint": "#5f5e5e",
                        "secondary": "#5a605d",
                        "secondary-fixed-dim": "#c2c8c5",
                        "on-tertiary-fixed-variant": "#494741",
                        "on-primary-fixed": "#1b1c1c",
                        "primary-fixed": "#e4e2e1",
                        "surface-dim": "#dadad9",
                        "on-primary": "#ffffff",
                        "on-surface": "#1a1c1c",
                        "on-secondary-fixed-variant": "#424846",
                        "secondary-container": "#dce1de",
                        "tertiary": "#1a1914",
                        "outline": "#747878",
                        "primary-container": "#2d2d2d",
                        "inverse-on-surface": "#f1f0f0",
                        "surface-variant": "#e3e2e1",
                        "surface-container-low": "#f4f3f2",
                        "on-error": "#ffffff",
                        "on-primary-fixed-variant": "#474747",
                        "on-tertiary": "#ffffff",
                        "outline-variant": "#c4c7c7",
                        "surface-sage": "#E8EDEA",
                        "tertiary-container": "#2f2d28",
                        "on-secondary": "#ffffff",
                        "background": "#faf9f8",
                        "on-secondary-container": "#5e6462",
                        "inverse-primary": "#c8c6c6",
                        "sand-dark": "#DAD3B4",
                        "surface-container-highest": "#e3e2e1",
                        "on-background": "#1a1c1c",
                        "secondary-fixed": "#dfe4e1",
                        "surface-container": "#eeeeed",
                        "tertiary-fixed": "#e7e2da",
                        "primary-fixed-dim": "#c8c6c6",
                        "error": "#ba1a1a"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "unit": "4px",
                        "bento-gap": "12px",
                        "margin-desktop": "40px",
                        "margin-mobile": "20px",
                        "gutter": "16px"
                    },
                    "fontFamily": {
                        "headline-lg-mobile": ["Hanken Grotesk"],
                        "label-sm": ["Hanken Grotesk"],
                        "body-lg": ["Hanken Grotesk"],
                        "headline-md": ["Hanken Grotesk"],
                        "body-md": ["Hanken Grotesk"],
                        "headline-lg": ["Hanken Grotesk"],
                        "label-md": ["Hanken Grotesk"],
                        "display-lg": ["Hanken Grotesk"]
                    },
                    "fontSize": {
                        "headline-lg-mobile": ["28px", {"lineHeight": "34px", "letterSpacing": "0.01em", "fontWeight": "600"}],
                        "label-sm": ["12px", {"lineHeight": "16px", "letterSpacing": "0.03em", "fontWeight": "500"}],
                        "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                        "headline-md": ["24px", {"lineHeight": "32px", "letterSpacing": "0.01em", "fontWeight": "500"}],
                        "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                        "headline-lg": ["32px", {"lineHeight": "40px", "letterSpacing": "0.01em", "fontWeight": "600"}],
                        "label-md": ["14px", {"lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600"}],
                        "display-lg": ["48px", {"lineHeight": "56px", "letterSpacing": "0.02em", "fontWeight": "600"}]
                    }
                },
            },
        }
    </script>
<style>
        body {
            background-color: #faf9f8;
            font-family: 'Hanken Grotesk', sans-serif;
            -webkit-font-smoothing: antialiased;
        }
        .superellipse {
            border-radius: 24px;
        }
        .glass {
            background: rgba(245, 240, 232, 0.6);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
        }
        .depth-container {
            position: relative;
            overflow: hidden;
            height: 70vh;
        }
        .depth-name {
            position: absolute;
            bottom: 10%;
            left: 5%;
            z-index: 10;
            color: white;
            opacity: 0.9;
        }
        .depth-subject {
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            z-index: 20;
            mask-image: linear-gradient(to top, black 80%, transparent 100%);
        }
        .pet-mask {
            /* This mimics the "tucked behind" effect by having a duplicate cutout or clever z-indexing */
            z-index: 5;
        }
        .chart-path {
            stroke-dasharray: 1000;
            stroke-dashoffset: 1000;
            animation: dash 3s ease-in-out forwards;
        }
        @keyframes dash {
            to { stroke-dashoffset: 0; }
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-surface text-on-surface selection:bg-surface-sage">
<!-- Top Navigation Anchor -->
<header class="flex justify-between items-center w-full px-margin-mobile h-[64px] bg-surface/80 backdrop-blur-xl fixed top-0 z-50">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded-full overflow-hidden bg-surface-variant">
<img alt="Pet profile picture" data-alt="A professional, high-resolution close-up portrait of a golden retriever dog with soft, intelligent eyes and a friendly expression. The dog is positioned in a modern, brightly lit interior with soft cream and sage accents. The lighting is high-key and cinematic, creating a premium and warm atmosphere consistent with a luxury pet care application." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzFZy5viOpZWseRgXrwmI2JYlhbKLkAQRV721Gy8SpxDK4j-NGJcm_xRXHrQ_9UG96SHlgSIy63vVjNAsYHRPovuXhQv4lvQFMh7eFEgi6quvJqQvM6ZR2mIEzYJijzeRAX2lSX2Oh0krtjqfsjRoOc8xQr7CyVioEtDXWZuiCz2RPXz4gK1ZKdzrWiIr0cK3Q8pgF51oZe3Lv9CcS3_rjSSoqgSmQNcTYFfZ1fSa05Z_XZUBvj2CweXy4bqlHSZavWZypylqyrMQw"/>
</div>
<span class="font-headline-md text-headline-md font-semibold tracking-tight text-primary">Kindred Pet</span>
</div>
<button class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant/50 transition-colors">
<span class="material-symbols-outlined text-primary">notifications</span>
</button>
</header>
<main class="pb-24 pt-[64px]">
<!-- Hero Section: Apple Contact Poster Style -->
<section class="relative w-full h-[751px] md:h-[795px] overflow-hidden bg-primary-container">
<!-- Background Image (Base) -->
<img alt="Cooper Hero" class="absolute inset-0 w-full h-full object-cover opacity-60" data-alt="A magnificent full-body portrait of a golden retriever named Cooper, sitting majestically against a minimalist, studio-lit background of soft cream and warm sand tones. The lighting is soft and directional, highlighting the textures of his golden fur. The overall composition is editorial and high-end, resembling a luxury fashion portrait with plenty of negative space for text." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5TbXcnp0a-2Pc_4JO2YgS1C2GyA4_-AjSEANEJEqryEtyUAhUnF0rtKZbm8Udow2SL3B-mJRNmJ8fR9jjB4Io2LrfDjL1LU1vulz9Do4zlPmOTcahFFb4tlG3-BNEV64bUoJW0EfVpzUbsCpGfGsauRe2nZsPYNE20A1kHFi0wdjaaNyiq2Z_hsMHr9U9B-hpc1pwc7MZm-qPVARMQGT-s1jn0jDl139pAZftErEcNKkQo06IJAbAgk8I5uLUIackNyGHqK9Q_M3b"/>
<!-- Depth Typography (Name behind head) -->
<div class="absolute inset-0 flex flex-col justify-end p-margin-mobile md:p-margin-desktop z-10">
<h1 class="font-display-lg text-display-lg text-white/90 translate-y-8 md:translate-y-12 select-none">
                    Cooper
                </h1>
</div>
<!-- Front Layer Image (Cutout for depth) -->
<img alt="Cooper Cutout" class="absolute inset-0 w-full h-full object-cover z-20 pointer-events-none" data-alt="Detailed portrait of a Golden Retriever with a soft, blurred background. The subject is perfectly centered with sharp focus on the eyes and muzzle, creating a professional studio look. The lighting follows a soft-box style, casting gentle shadows that define the musculature and fur detail, fitting a premium brand aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgK69W9Pn8Yr73V329xTbih4rjXiH7qOYsynskQilQQ8g2fyRdfJnLXmXuao8p7a9Rw18KGiuZwjygKnoboSL1yQnh-OygL8tlxx0GqS45hywbBqhghHt1knRTuSB58cWwVib8nxfgmhYPne85HFa9kC-9p7mB2WY0NLZQCfX3xyJdk4ROyQma6jf6i1wG01bjKc2pLMwnn36oq9_a4NlUJuCqMDa3Lp48rY5-3MiggjLcPIQ9cw5UA7VJ_waqWW-AyEWsjw93RNha" style="mask-image: radial-gradient(circle at 50% 50%, black 50%, transparent 100%);"/>
<!-- Bottom Gradient Fade -->
<div class="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-surface via-surface/40 to-transparent z-30"></div>
</section>
<!-- Quick Stats Bento Row -->
<section class="px-margin-mobile md:px-margin-desktop -mt-16 relative z-40 grid grid-cols-3 gap-bento-gap">
<div class="glass superellipse p-5 flex flex-col items-center justify-center text-center">
<span class="font-label-sm text-label-sm text-on-surface-variant mb-1">Weight</span>
<span class="font-headline-md text-headline-md text-primary">32kg</span>
<span class="material-symbols-outlined text-on-tertiary-container mt-2 opacity-40">scale</span>
</div>
<div class="glass superellipse p-5 flex flex-col items-center justify-center text-center">
<span class="font-label-sm text-label-sm text-on-surface-variant mb-1">Next Vet</span>
<span class="font-headline-md text-headline-md text-primary">Oct 28</span>
<span class="material-symbols-outlined text-on-tertiary-container mt-2 opacity-40">calendar_today</span>
</div>
<div class="glass superellipse p-5 flex flex-col items-center justify-center text-center">
<span class="font-label-sm text-label-sm text-on-surface-variant mb-1">Age</span>
<span class="font-headline-md text-headline-md text-primary">2y</span>
<span class="material-symbols-outlined text-on-tertiary-container mt-2 opacity-40">cake</span>
</div>
</section>
<!-- Health Trends Section -->
<section class="mt-12 px-margin-mobile md:px-margin-desktop">
<div class="flex justify-between items-end mb-6">
<div>
<h2 class="font-headline-lg text-headline-lg text-primary">Weight Progress</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Cooper is maintaining a healthy trend</p>
</div>
<div class="flex gap-2">
<span class="px-3 py-1 bg-surface-sage rounded-full font-label-sm text-label-sm text-on-secondary-container">6 Months</span>
</div>
</div>
<div class="w-full h-64 bg-surface-container-low superellipse p-8 relative overflow-hidden">
<!-- SVG Chart -->
<svg class="w-full h-full overflow-visible" preserveaspectratio="none" viewbox="0 0 400 100">
<!-- Grid Lines -->
<line class="text-outline-variant/30" stroke="currentColor" stroke-width="0.5" x1="0" x2="400" y1="20" y2="20"></line>
<line class="text-outline-variant/30" stroke="currentColor" stroke-width="0.5" x1="0" x2="400" y1="50" y2="50"></line>
<line class="text-outline-variant/30" stroke="currentColor" stroke-width="0.5" x1="0" x2="400" y1="80" y2="80"></line>
<!-- Gradient for Area -->
<defs>
<lineargradient id="chartGradient" x1="0%" x2="0%" y1="0%" y2="100%">
<stop offset="0%" stop-color="#5a605d" stop-opacity="0.1"></stop>
<stop offset="100%" stop-color="#5a605d" stop-opacity="0"></stop>
</lineargradient>
</defs>
<!-- Path Area -->
<path d="M 0 80 Q 50 75, 100 85 T 200 65 T 300 55 T 400 45 V 100 H 0 Z" fill="url(#chartGradient)"></path>
<!-- Line Path -->
<path class="chart-path" d="M 0 80 Q 50 75, 100 85 T 200 65 T 300 55 T 400 45" fill="none" stroke="#5a605d" stroke-linecap="round" stroke-width="3"></path>
<!-- Points -->
<circle cx="400" cy="45" fill="#181919" r="4"></circle>
</svg>
<!-- Chart Labels -->
<div class="flex justify-between mt-4">
<span class="font-label-sm text-label-sm text-on-surface-variant/50">MAY</span>
<span class="font-label-sm text-label-sm text-on-surface-variant/50">JUN</span>
<span class="font-label-sm text-label-sm text-on-surface-variant/50">JUL</span>
<span class="font-label-sm text-label-sm text-on-surface-variant/50">AUG</span>
<span class="font-label-sm text-label-sm text-on-surface-variant/50">SEP</span>
<span class="font-label-sm text-label-sm text-primary font-bold">OCT</span>
</div>
</div>
</section>
<!-- Milestones Section -->
<section class="mt-12 px-margin-mobile md:px-margin-desktop mb-12">
<h2 class="font-headline-lg text-headline-lg text-primary mb-6">Upcoming Milestones</h2>
<div class="grid grid-cols-1 md:grid-cols-2 gap-gutter">
<!-- Milestone Card 1 -->
<div class="bg-surface-container-high superellipse p-6 flex items-center justify-between group hover:bg-secondary-container transition-all duration-300 cursor-pointer">
<div class="flex items-center gap-4">
<div class="w-14 h-14 rounded-full bg-white flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[28px]">medical_services</span>
</div>
<div>
<h3 class="font-headline-md text-headline-md text-primary">Annual Exam</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Scheduled with Dr. Aris</p>
</div>
</div>
<div class="text-right">
<span class="font-label-md text-label-md text-primary block">OCT 28</span>
<span class="font-label-sm text-label-sm text-on-tertiary-container">10:30 AM</span>
</div>
</div>
<!-- Milestone Card 2 -->
<div class="bg-surface-container-high superellipse p-6 flex items-center justify-between group hover:bg-secondary-container transition-all duration-300 cursor-pointer">
<div class="flex items-center gap-4">
<div class="w-14 h-14 rounded-full bg-white flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-[28px]">content_cut</span>
</div>
<div>
<h3 class="font-headline-md text-headline-md text-primary">Grooming</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Full wash &amp; trim</p>
</div>
</div>
<div class="text-right">
<span class="font-label-md text-label-md text-primary block">NOV 12</span>
<span class="font-label-sm text-label-sm text-on-tertiary-container">2:00 PM</span>
</div>
</div>
</div>
</section>
<!-- Profile Bio Bento Segment -->
<section class="px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-3 gap-bento-gap">
<div class="md:col-span-2 bg-surface-sage superellipse p-8">
<h3 class="font-headline-md text-headline-md text-primary mb-4">About Cooper</h3>
<p class="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    Cooper is a high-energy Golden Retriever who loves morning trail runs and afternoon swims. He has a gentle temperament and is currently training for advanced agility courses.
                </p>
</div>
<div class="bg-sand-dark/20 superellipse p-8 flex flex-col justify-center">
<span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Primary Breed</span>
<span class="font-headline-lg text-headline-lg text-primary">Golden Retriever</span>
<hr class="my-4 border-outline-variant/30"/>
<span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Microchip ID</span>
<span class="font-body-md text-body-md text-primary">#985112000452</span>
</div>
</section>
</main>
<!-- Bottom Navigation Shell -->
<nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 bg-surface/90 backdrop-blur-xl z-50">
<a class="flex flex-col items-center justify-center text-on-surface-variant px-5 py-2 hover:bg-surface-variant/30 rounded-full transition-all" href="#">
<span class="material-symbols-outlined">home</span>
<span class="font-label-sm text-label-sm">Home</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant px-5 py-2 hover:bg-surface-variant/30 rounded-full transition-all" href="#">
<span class="material-symbols-outlined">rebase_edit</span>
<span class="font-label-sm text-label-sm">Health</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant px-5 py-2 hover:bg-surface-variant/30 rounded-full transition-all" href="#">
<span class="material-symbols-outlined">explore</span>
<span class="font-label-sm text-label-sm">Explore</span>
</a>
<!-- Active Tab: Profile -->
<a class="flex flex-col items-center justify-center bg-primary text-on-primary rounded-[20px] px-5 py-2 scale-90 transition-transform duration-200" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">person</span>
<span class="font-label-sm text-label-sm">Profile</span>
</a>
</nav>
<!-- Micro-interaction: Smooth Scroll & Parallax logic -->
<script>
        window.addEventListener('scroll', () => {
            const scroll = window.scrollY;
            const hero = document.querySelector('section.relative.w-full.h-\\[85vh\\]');
            const name = hero.querySelector('h1');
            
            // Subtle parallax for the name
            if(name) {
                name.style.transform = `translateY(${8 + scroll * 0.1}px)`;
            }
        });

        // Initialize any necessary interactions
        document.addEventListener('DOMContentLoaded', () => {
            console.log('Profile loaded with soft precision aesthetics.');
        });
    </script>
</body></html>

<!-- Explore -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<style>
        body {
            font-family: 'Hanken Grotesk', sans-serif;
            -webkit-font-smoothing: antialiased;
        }
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .glass-card {
            background: rgba(255, 255, 255, 0.4);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
        }
        .superellipse {
            border-radius: 24px;
        }
        /* Custom scrollbar suppression */
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-secondary-fixed": "#171d1b",
                        "error-container": "#ffdad6",
                        "inverse-surface": "#2f3130",
                        "surface-container-lowest": "#ffffff",
                        "status-accent": "#EBA700",
                        "on-primary-container": "#959494",
                        "surface": "#faf9f8",
                        "surface-bright": "#faf9f8",
                        "on-tertiary-fixed": "#1d1c17",
                        "on-surface-variant": "#444748",
                        "tertiary-fixed-dim": "#cac6be",
                        "primary": "#181919",
                        "on-tertiary-container": "#98948d",
                        "surface-container-high": "#e9e8e7",
                        "on-error-container": "#93000a",
                        "surface-tint": "#5f5e5e",
                        "secondary": "#5a605d",
                        "secondary-fixed-dim": "#c2c8c5",
                        "on-tertiary-fixed-variant": "#494741",
                        "on-primary-fixed": "#1b1c1c",
                        "primary-fixed": "#e4e2e1",
                        "surface-dim": "#dadad9",
                        "on-primary": "#ffffff",
                        "on-surface": "#1a1c1c",
                        "on-secondary-fixed-variant": "#424846",
                        "secondary-container": "#dce1de",
                        "tertiary": "#1a1914",
                        "outline": "#747878",
                        "primary-container": "#2d2d2d",
                        "inverse-on-surface": "#f1f0f0",
                        "surface-variant": "#e3e2e1",
                        "surface-container-low": "#f4f3f2",
                        "on-error": "#ffffff",
                        "on-primary-fixed-variant": "#474747",
                        "on-tertiary": "#ffffff",
                        "outline-variant": "#c4c7c7",
                        "surface-sage": "#E8EDEA",
                        "tertiary-container": "#2f2d28",
                        "on-secondary": "#ffffff",
                        "background": "#faf9f8",
                        "on-secondary-container": "#5e6462",
                        "inverse-primary": "#c8c6c6",
                        "sand-dark": "#DAD3B4",
                        "surface-container-highest": "#e3e2e1",
                        "on-background": "#1a1c1c",
                        "secondary-fixed": "#dfe4e1",
                        "surface-container": "#eeeeed",
                        "tertiary-fixed": "#e7e2da",
                        "primary-fixed-dim": "#c8c6c6",
                        "error": "#ba1a1a"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "unit": "4px",
                        "bento-gap": "12px",
                        "margin-desktop": "40px",
                        "margin-mobile": "20px",
                        "gutter": "16px"
                    },
                    "fontFamily": {
                        "headline-lg-mobile": ["Hanken Grotesk"],
                        "label-sm": ["Hanken Grotesk"],
                        "body-lg": ["Hanken Grotesk"],
                        "headline-md": ["Hanken Grotesk"],
                        "body-md": ["Hanken Grotesk"],
                        "headline-lg": ["Hanken Grotesk"],
                        "label-md": ["Hanken Grotesk"],
                        "display-lg": ["Hanken Grotesk"]
                    },
                    "fontSize": {
                        "headline-lg-mobile": ["28px", {"lineHeight": "34px", "letterSpacing": "0.01em", "fontWeight": "600"}],
                        "label-sm": ["12px", {"lineHeight": "16px", "letterSpacing": "0.03em", "fontWeight": "500"}],
                        "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                        "headline-md": ["24px", {"lineHeight": "32px", "letterSpacing": "0.01em", "fontWeight": "500"}],
                        "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                        "headline-lg": ["32px", {"lineHeight": "40px", "letterSpacing": "0.01em", "fontWeight": "600"}],
                        "label-md": ["14px", {"lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600"}],
                        "display-lg": ["48px", {"lineHeight": "56px", "letterSpacing": "0.02em", "fontWeight": "600"}]
                    }
                }
            }
        }
    </script>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background text-on-surface min-h-screen pb-32">
<!-- Top Navigation Anchor -->
<header class="bg-surface/80 backdrop-blur-xl fixed top-0 w-full z-50 flex justify-between items-center px-margin-mobile h-[64px] transition-all duration-300">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full overflow-hidden bg-surface-variant">
<img alt="Pet profile" class="w-full h-full object-cover" data-alt="A high-resolution, close-up portrait of a charming beagle dog with expressive brown eyes, looking directly at the camera. The lighting is soft and natural, emphasizing the texture of its fur against a clean, minimalist off-white background. The aesthetic is premium and intimate, reflecting a high-end pet care brand's visual identity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuKs-dp5vKfwFkmBOO-ISpCXKPHi78VMSEtyIDcQ8BWE31mXvWQYbmDLuevxnCC4lU6kknQT398IjtQ2u-I_S4iYk-gyVHgIo3mTGQI2yTg_J0sLyud8FbBhQi32OaOypffBGCLEfv_y5bE29SK2X53NS7QR4dI-Txe-Iklhgul9D82RTHuMvrcyiL0fX6LNChCb7J63ue-C0Ja0ezhsXOoFK_nMtqKzZGH41jOnEcRSxK9qC3slgHryOhG8Gu0oHljAKihvVIn3dw"/>
</div>
<span class="font-headline-md text-headline-md font-semibold tracking-tight text-primary">Kindred Pet</span>
</div>
<button class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant/50 transition-colors active:scale-95">
<span class="material-symbols-outlined text-on-surface">notifications</span>
</button>
</header>
<main class="pt-24 px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
<!-- Hero Search -->
<section class="mb-8">
<h1 class="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary mb-6">Discover the best<br/>for your companion</h1>
<div class="relative group">
<div class="absolute inset-y-0 left-5 flex items-center pointer-events-none">
<span class="material-symbols-outlined text-outline">search</span>
</div>
<input class="w-full h-[52px] bg-surface-container-low border-none superellipse pl-14 pr-6 focus:ring-2 focus:ring-primary/10 transition-all duration-300 font-body-md placeholder:text-outline/60" placeholder="Search pet-friendly spots..." type="text"/>
</div>
</section>
<!-- Categories Horizontal Scroll -->
<section class="mb-12">
<div class="flex items-center justify-between mb-6">
<h2 class="font-label-md text-label-md uppercase tracking-widest text-outline">Categories</h2>
</div>
<div class="flex gap-4 overflow-x-auto no-scrollbar pb-2 -mx-margin-mobile px-margin-mobile md:mx-0 md:px-0">
<button class="flex flex-col items-center gap-3 shrink-0 group">
<div class="w-16 h-16 rounded-full bg-surface-sage flex items-center justify-center transition-transform group-hover:scale-105 group-active:scale-95">
<span class="material-symbols-outlined text-primary text-[28px]">medical_services</span>
</div>
<span class="font-label-sm text-label-sm text-on-surface">Vets</span>
</button>
<button class="flex flex-col items-center gap-3 shrink-0 group">
<div class="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center transition-transform group-hover:scale-105 group-active:scale-95">
<span class="material-symbols-outlined text-primary text-[28px]">content_cut</span>
</div>
<span class="font-label-sm text-label-sm text-on-surface">Groomers</span>
</button>
<button class="flex flex-col items-center gap-3 shrink-0 group">
<div class="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center transition-transform group-hover:scale-105 group-active:scale-95">
<span class="material-symbols-outlined text-primary text-[28px]">park</span>
</div>
<span class="font-label-sm text-label-sm text-on-surface">Parks</span>
</button>
<button class="flex flex-col items-center gap-3 shrink-0 group">
<div class="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center transition-transform group-hover:scale-105 group-active:scale-95">
<span class="material-symbols-outlined text-primary text-[28px]">sports_and_outdoors</span>
</div>
<span class="font-label-sm text-label-sm text-on-surface">Training</span>
</button>
<button class="flex flex-col items-center gap-3 shrink-0 group">
<div class="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center transition-transform group-hover:scale-105 group-active:scale-95">
<span class="material-symbols-outlined text-primary text-[28px]">hotel</span>
</div>
<span class="font-label-sm text-label-sm text-on-surface">Hotels</span>
</button>
</div>
</section>
<!-- Featured Services Bento/Grid -->
<section class="mb-12">
<div class="flex items-center justify-between mb-6">
<h2 class="font-label-md text-label-md uppercase tracking-widest text-outline">Featured Services</h2>
<button class="text-primary font-label-md hover:underline transition-all">View All</button>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-bento-gap">
<!-- Large Card -->
<div class="relative aspect-[4/3] rounded-[32px] overflow-hidden group cursor-pointer shadow-lg shadow-black/5">
<img class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="A sun-drenched, high-end dog training facility with clean lines and soft natural light. A professional trainer interacts gently with a Golden Retriever in a spacious, modern indoor park featuring minimalist wooden accents and large windows. The overall aesthetic is warm, calm, and sophisticated, emphasizing a premium level of pet care and education." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3CklIm9RO246wd-SqlmDv1CDa8GoY4LiWzjslw0GI69IeUiKEgF85Hb1fbjHoYln2tii4TEPKV_zlVjxEO9WvSJbpmOnopVxS0woV4b1FrNFpUCX6H-PmMeICHH6rOIyWv8bQTiMWiRtTANzgfGZUDSwkCulVvdiQSEhAf5zCEb1okJXKhmQibDp3Xj2-9LjJ41hN4CrQiWkDUHmjaAjJGkKAxxZSabvKQANAvrt6rPmOXIvtIuIu2x37MnJQTepgSqm5oUYSo1rx"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
<div class="absolute top-4 right-4 glass-card px-4 py-2 rounded-full flex items-center gap-2">
<span class="material-symbols-outlined text-status-accent text-[18px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="font-label-sm text-primary font-bold">4.9</span>
</div>
<div class="absolute bottom-6 left-6 text-white">
<p class="font-headline-md text-headline-md mb-1">Elite K9 Academy</p>
<p class="font-body-md opacity-80 flex items-center gap-2">
<span class="material-symbols-outlined text-[16px]">location_on</span>
                            2.4 miles away
                        </p>
</div>
</div>
<div class="grid grid-cols-1 gap-bento-gap">
<!-- Small Card 1 -->
<div class="relative h-[220px] rounded-[32px] overflow-hidden group cursor-pointer shadow-lg shadow-black/5">
<img class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="An impeccably clean, minimalist pet grooming studio with soft sage-colored walls and warm wood shelving. A fluffy white Samoyed is being pampered by a stylist in a professional, serene environment. The lighting is diffused and bright, creating a high-key, modern aesthetic that feels luxurious and trustworthy." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlN4JCAPJGSPVzSs5jQbqiJWLle5QjWkk7xXe0YC-8AzY_xD6tdWA7QHVYUhbv6zte3frWvHWUh9V2j-Xd8oZIBryAmcKLje9curQ1pNK2T-ezn8OOaGAfwMzjqywa9pt2l2bq-EcJep1y8hwqeyVJhlyX8EUPVFfJk9FgZp23xH-qPrhnRg5Tz2K3VhMswffarGJRDPEPWeL_Xkd22WWACznohdfVMKfg5sRQ3aLNrI1VofID1E0KwNGFdZK_gKAwU8GCimyvOunp"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
<div class="absolute top-4 right-4 glass-card px-3 py-1.5 rounded-full flex items-center gap-2">
<span class="material-symbols-outlined text-status-accent text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="font-label-sm text-primary">4.8</span>
</div>
<div class="absolute bottom-6 left-6 text-white">
<p class="font-headline-md text-headline-md mb-1">Paws &amp; Bubbles</p>
<p class="font-body-md opacity-80">Grooming &amp; Spa</p>
</div>
</div>
<!-- Small Card 2 -->
<div class="relative h-[220px] rounded-[32px] overflow-hidden group cursor-pointer shadow-lg shadow-black/5">
<img class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="A state-of-the-art, high-end veterinary clinic lobby featuring minimalist designer furniture, large architectural plants, and a serene atmosphere. The color palette is composed of soft creams, warm grays, and natural wood. The space feels like a premium wellness center rather than a clinical office, conveying precision and emotional warmth." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoStYMZvvvVcyCHHcI7phBqTo-TmvzVMl3_R4NtjHw0W3U4YPMXh5rHW405o5M6_9P1uhaU3OdkqvxLqTHRmBJyB1AnFZAlRwvAkzW87FQyiWMFDcI4t9uZSK0JtOh2ChQDGejnFhrNuhD5s_s8BseEMBIQYYjX2UEmQTu61I_aoybqyUqN2j2wRto_RtGaGz1_yvjhsBlIh-iSOilsyVf-cKux3pR73HLsVRl6bDDLwcfVOehnK5Zg94X5DmBsQ9xlFinUAy2fsFx"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
<div class="absolute top-4 right-4 glass-card px-3 py-1.5 rounded-full flex items-center gap-2">
<span class="material-symbols-outlined text-status-accent text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="font-label-sm text-primary">5.0</span>
</div>
<div class="absolute bottom-6 left-6 text-white">
<p class="font-headline-md text-headline-md mb-1">Kindred Wellness</p>
<p class="font-body-md opacity-80">24/7 Veterinary Care</p>
</div>
</div>
</div>
</div>
</section>
<!-- Expert Tips Section -->
<section class="mb-12">
<div class="flex items-center justify-between mb-6">
<h2 class="font-label-md text-label-md uppercase tracking-widest text-outline">Expert Tips: Daily Reads</h2>
</div>
<div class="space-y-4">
<article class="p-6 bg-surface-container-low rounded-[24px] hover:bg-surface-sage transition-colors cursor-pointer group">
<div class="flex gap-6 items-center">
<div class="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
<img class="w-full h-full object-cover" data-alt="A close-up shot of two small dogs playing joyfully in a lush, green outdoor setting. The focus is sharp on their happy expressions, with a beautiful bokeh background. The light is warm golden-hour glow, creating a nostalgic and heartwarming atmosphere that matches a high-fidelity editorial pet magazine." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAno219ypwsM5dySgrk7rHCO5lV_IVWw2hGsctWdDyNwWCThaz8pDK6JLiASmEm3lBTnUojsZZ5a2YQKlg6p_htLXCZVBzCz-OSNzOmsMdqqjZr6nywPFxXc98yeV9Iei_owuOQRFbHhWRaDMvuxi9JMcpbeOXD3eSWg4ATxxio5I6YG7JMcXF2B3b-_2wkIBaueorwF4qxnt7x9WhiXNRiONkEN6SClIXyTbGGRmH1dSGw-J9xRvCQP9fZdMFv7hhlQfzF_RgcVJSC"/>
</div>
<div class="flex-1">
<p class="font-label-sm text-on-secondary-container mb-1">Nutrition • 5 min read</p>
<h3 class="font-headline-md text-headline-md text-primary group-hover:text-black transition-colors">The Gut-Brain Connection in Pups</h3>
</div>
<span class="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform">chevron_right</span>
</div>
</article>
<article class="p-6 bg-surface-container-low rounded-[24px] hover:bg-surface-sage transition-colors cursor-pointer group">
<div class="flex gap-6 items-center">
<div class="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
<img class="w-full h-full object-cover" data-alt="A serene, minimalist indoor space where a dog is sleeping peacefully on a soft, high-quality fabric bed. The scene is illuminated by soft morning light filtering through a sheer curtain, creating a peaceful and clinical yet warm aesthetic. The composition emphasizes comfort and rest in a premium home environment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-BGwAFhL7VkAmNeWDxtfefJRPmTRwvrVKWusDezjS-qey1ziXXvYdC_CpeVinDBVJ87eEe3o_WSutGMd8TpHA-cGYeVKahiRWsCyRTZaLt7o2sx9bslCdZO1ibqqe9bQqmtJuXy4JjaqDMBNsy1WzoAUgj-xDiTSGkRPqlcM2HRB_TQFxzCFAhQX4yb7ml0MCR0xzNroexUzkc31-zwKnZqskWybHHVYyD6SBfLM0RnCsAKO4DILYTsCPaChNMwFOXYGGKB4XRhMA"/>
</div>
<div class="flex-1">
<p class="font-label-sm text-on-secondary-container mb-1">Health • 3 min read</p>
<h3 class="font-headline-md text-headline-md text-primary group-hover:text-black transition-colors">Optimizing Your Dog's Sleep Cycle</h3>
</div>
<span class="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform">chevron_right</span>
</div>
</article>
<article class="p-6 bg-surface-container-low rounded-[24px] hover:bg-surface-sage transition-colors cursor-pointer group">
<div class="flex gap-6 items-center">
<div class="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
<div class="w-full h-full bg-sand-dark flex items-center justify-center">
<span class="material-symbols-outlined text-white text-3xl">auto_awesome</span>
</div>
</div>
<div class="flex-1">
<p class="font-label-sm text-on-secondary-container mb-1">Training • 8 min read</p>
<h3 class="font-headline-md text-headline-md text-primary group-hover:text-black transition-colors">Positive Reinforcement for Senior Dogs</h3>
</div>
<span class="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform">chevron_right</span>
</div>
</article>
</div>
</section>
</main>
<!-- Bottom Navigation Shell -->
<nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 bg-surface/90 backdrop-blur-xl z-50 shadow-[0_-4px_20px_0_rgba(24,25,25,0.03)] md:max-w-md md:left-1/2 md:-translate-x-1/2 md:bottom-6 md:rounded-[40px] md:border md:border-outline/10">
<a class="flex flex-col items-center justify-center text-on-surface-variant px-5 py-2 hover:bg-surface-variant/30 rounded-full transition-all" href="#">
<span class="material-symbols-outlined" data-icon="home">home</span>
<span class="font-label-sm text-label-sm mt-1">Home</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant px-5 py-2 hover:bg-surface-variant/30 rounded-full transition-all" href="#">
<span class="material-symbols-outlined" data-icon="rebase_edit">rebase_edit</span>
<span class="font-label-sm text-label-sm mt-1">Health</span>
</a>
<a class="flex flex-col items-center justify-center bg-primary text-on-primary rounded-[20px] px-5 py-2 transition-all duration-300 scale-90 active:scale-95" href="#">
<span class="material-symbols-outlined" data-icon="explore">explore</span>
<span class="font-label-sm text-label-sm mt-1">Explore</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant px-5 py-2 hover:bg-surface-variant/30 rounded-full transition-all" href="#">
<span class="material-symbols-outlined" data-icon="person">person</span>
<span class="font-label-sm text-label-sm mt-1">Profile</span>
</a>
</nav>
<script>
        // Micro-interaction for scroll header shadow
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (window.scrollY > 10) {
                header.classList.add('shadow-sm');
                header.classList.replace('bg-surface/80', 'bg-surface/95');
            } else {
                header.classList.remove('shadow-sm');
                header.classList.replace('bg-surface/95', 'bg-surface/80');
            }
        });

        // Add active states based on JSON logic
        // This screen is "Explore", so we've hardcoded the active state in the HTML above
    </script>
</body></html>

<!-- Health & Logs -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Kindred Pet - Health Dashboard</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<style>
        body {
            font-family: 'Hanken Grotesk', sans-serif;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
        }
        .superellipse {
            border-radius: 24px;
        }
        @supports (clip-path: paint(superellipse)) {
            .superellipse {
                border-radius: 0;
                clip-path: paint(superellipse);
                --superellipse-exponent: 4;
            }
        }
        .glass-card {
            background: rgba(245, 240, 232, 0.4);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
        }
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-secondary-fixed": "#171d1b",
                        "error-container": "#ffdad6",
                        "inverse-surface": "#2f3130",
                        "surface-container-lowest": "#ffffff",
                        "status-accent": "#EBA700",
                        "on-primary-container": "#959494",
                        "surface": "#faf9f8",
                        "surface-bright": "#faf9f8",
                        "on-tertiary-fixed": "#1d1c17",
                        "on-surface-variant": "#444748",
                        "tertiary-fixed-dim": "#cac6be",
                        "primary": "#181919",
                        "on-tertiary-container": "#98948d",
                        "surface-container-high": "#e9e8e7",
                        "on-error-container": "#93000a",
                        "surface-tint": "#5f5e5e",
                        "secondary": "#5a605d",
                        "secondary-fixed-dim": "#c2c8c5",
                        "on-tertiary-fixed-variant": "#494741",
                        "on-primary-fixed": "#1b1c1c",
                        "primary-fixed": "#e4e2e1",
                        "surface-dim": "#dadad9",
                        "on-primary": "#ffffff",
                        "on-surface": "#1a1c1c",
                        "on-secondary-fixed-variant": "#424846",
                        "secondary-container": "#dce1de",
                        "tertiary": "#1a1914",
                        "outline": "#747878",
                        "primary-container": "#2d2d2d",
                        "inverse-on-surface": "#f1f0f0",
                        "surface-variant": "#e3e2e1",
                        "surface-container-low": "#f4f3f2",
                        "on-error": "#ffffff",
                        "on-primary-fixed-variant": "#474747",
                        "on-tertiary": "#ffffff",
                        "outline-variant": "#c4c7c7",
                        "surface-sage": "#E8EDEA",
                        "tertiary-container": "#2f2d28",
                        "on-secondary": "#ffffff",
                        "background": "#faf9f8",
                        "on-secondary-container": "#5e6462",
                        "inverse-primary": "#c8c6c6",
                        "sand-dark": "#DAD3B4",
                        "surface-container-highest": "#e3e2e1",
                        "on-background": "#1a1c1c",
                        "secondary-fixed": "#dfe4e1",
                        "surface-container": "#eeeeed",
                        "tertiary-fixed": "#e7e2da",
                        "primary-fixed-dim": "#c8c6c6",
                        "error": "#ba1a1a"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "unit": "4px",
                        "bento-gap": "12px",
                        "margin-desktop": "40px",
                        "margin-mobile": "20px",
                        "gutter": "16px"
                    },
                    "fontFamily": {
                        "headline-lg-mobile": ["Hanken Grotesk"],
                        "label-sm": ["Hanken Grotesk"],
                        "body-lg": ["Hanken Grotesk"],
                        "headline-md": ["Hanken Grotesk"],
                        "body-md": ["Hanken Grotesk"],
                        "headline-lg": ["Hanken Grotesk"],
                        "label-md": ["Hanken Grotesk"],
                        "display-lg": ["Hanken Grotesk"]
                    },
                    "fontSize": {
                        "headline-lg-mobile": ["28px", {"lineHeight": "34px", "letterSpacing": "0.01em", "fontWeight": "600"}],
                        "label-sm": ["12px", {"lineHeight": "16px", "letterSpacing": "0.03em", "fontWeight": "500"}],
                        "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                        "headline-md": ["24px", {"lineHeight": "32px", "letterSpacing": "0.01em", "fontWeight": "500"}],
                        "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                        "headline-lg": ["32px", {"lineHeight": "40px", "letterSpacing": "0.01em", "fontWeight": "600"}],
                        "label-md": ["14px", {"lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600"}],
                        "display-lg": ["48px", {"lineHeight": "56px", "letterSpacing": "0.02em", "fontWeight": "600"}]
                    }
                },
            },
        }
    </script>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background text-on-surface min-h-screen pb-32">
<!-- TopAppBar -->
<header class="bg-surface/80 backdrop-blur-xl flex justify-between items-center w-full px-5 h-[64px] sticky top-0 z-50">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full overflow-hidden bg-surface-variant ring-2 ring-surface-container">
<img alt="Pet Profile" class="w-full h-full object-cover" data-alt="A close-up portrait of a cheerful Beagle dog with warm, intelligent eyes and a soft, multi-colored coat of white, brown, and black. The lighting is bright and airy, reflecting a high-end minimalist aesthetic with a clean, neutral background. The photograph captures the essence of companionship and health, rendered in a sharp, cinematic style consistent with a premium pet care brand." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJZQNaO3H_bIEbV-nu5zzge4E21BMejRcgiIbiYu30y6DpymA_RMDVGeQGM4fpJDV51249b4t6ZcuBf6yFwvcQx1GxRBo_6KlFighEfKM9pfVIE-r69EW7lBdQ4QgGxXicNbxw7t0TF3O9xHqzmtuNAMzEgyNPvA-snKz1WK76BjnfrYAcTbeRkszf0Mi_ZKN7qg45cctpc73QwSZZ7PPT5pEctRvA3x0tmhqbuNqe9cb_2yUV7DmbKAZfxptb_SPbuFPEtJyCaWOE"/>
</div>
<h1 class="font-headline-md text-headline-md font-semibold tracking-tight text-primary">Kindred Pet</h1>
</div>
<button class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant/50 transition-colors duration-200 active:scale-95">
<span class="material-symbols-outlined text-primary" data-icon="notifications">notifications</span>
</button>
</header>
<main class="px-5 pt-6 max-w-4xl mx-auto">
<!-- Dashboard Heading -->
<div class="mb-8">
<p class="font-label-md text-label-md text-on-surface-variant uppercase mb-1">Overview</p>
<h2 class="font-headline-lg-mobile text-headline-lg-mobile text-primary">Health Dashboard</h2>
</div>
<!-- Bento Vitals Grid -->
<div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
<!-- Heart Rate -->
<div class="col-span-2 bg-surface-container-low p-6 superellipse relative overflow-hidden group hover:bg-surface-sage transition-colors duration-500">
<div class="flex flex-col h-full justify-between">
<div>
<div class="flex items-center justify-between mb-2">
<span class="font-label-md text-label-md text-on-surface-variant">Heart Rate</span>
<span class="material-symbols-outlined text-error/30 scale-125" data-icon="favorite">favorite</span>
</div>
<div class="flex items-baseline gap-2">
<span class="font-display-lg text-display-lg text-primary tracking-tight">82</span>
<span class="font-label-md text-label-md text-on-surface-variant">BPM</span>
</div>
</div>
<div class="mt-4 flex items-center gap-2">
<span class="material-symbols-outlined text-[16px] text-green-600" data-icon="trending_down">trending_down</span>
<p class="font-label-sm text-label-sm text-on-secondary-container">2% lower than yesterday</p>
</div>
</div>
<!-- Ambient Puppy Watermark (Corner Anchored) -->
<span class="material-symbols-outlined absolute -bottom-4 -right-4 text-primary/5 text-[120px] select-none pointer-events-none" data-icon="pets">pets</span>
</div>
<!-- Activity -->
<div class="col-span-1 bg-surface-container-low p-6 superellipse group hover:bg-surface-sage transition-colors duration-500">
<div class="flex flex-col h-full justify-between">
<div class="flex items-center justify-between">
<span class="font-label-sm text-label-sm text-on-surface-variant">Activity</span>
<span class="material-symbols-outlined text-primary/20" data-icon="directions_run">directions_run</span>
</div>
<div>
<span class="font-headline-lg text-headline-lg text-primary">4.2</span>
<p class="font-label-sm text-label-sm text-on-surface-variant">km</p>
</div>
</div>
</div>
<!-- Sleep -->
<div class="col-span-1 bg-surface-container-low p-6 superellipse group hover:bg-surface-sage transition-colors duration-500">
<div class="flex flex-col h-full justify-between">
<div class="flex items-center justify-between">
<span class="font-label-sm text-label-sm text-on-surface-variant">Sleep</span>
<span class="material-symbols-outlined text-primary/20" data-icon="bedtime">bedtime</span>
</div>
<div>
<span class="font-headline-lg text-headline-lg text-primary">9.5</span>
<p class="font-label-sm text-label-sm text-on-surface-variant">hrs</p>
</div>
</div>
</div>
</div>
<!-- Recent Logs Section -->
<section>
<div class="flex items-center justify-between mb-4 px-1">
<h3 class="font-headline-md text-headline-md text-primary">Recent Logs</h3>
<button class="font-label-md text-label-md text-on-tertiary-container hover:text-primary transition-colors">View All</button>
</div>
<div class="space-y-3">
<!-- Log Item 1 -->
<div class="flex items-center justify-between bg-white p-4 superellipse border border-surface-container-high hover:shadow-sm transition-shadow">
<div class="flex items-center gap-4">
<div class="w-10 h-10 rounded-full bg-surface-sage flex items-center justify-center">
<span class="material-symbols-outlined text-secondary" data-icon="stethoscope">stethoscope</span>
</div>
<div>
<p class="font-label-md text-label-md text-primary">Digestive Check</p>
<p class="font-label-sm text-label-sm text-on-surface-variant">Today, 08:30 AM</p>
</div>
</div>
<span class="px-3 py-1 rounded-full bg-green-50 text-green-700 font-label-sm text-label-sm border border-green-100">Healthy</span>
</div>
<!-- Log Item 2 -->
<div class="flex items-center justify-between bg-white p-4 superellipse border border-surface-container-high hover:shadow-sm transition-shadow">
<div class="flex items-center gap-4">
<div class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center">
<span class="material-symbols-outlined text-secondary" data-icon="potted_plant">potted_plant</span>
</div>
<div>
<p class="font-label-md text-label-md text-primary">Allergy Observation</p>
<p class="font-label-sm text-label-sm text-on-surface-variant">Yesterday, 04:15 PM</p>
</div>
</div>
<span class="px-3 py-1 rounded-full bg-status-accent/10 text-status-accent font-label-sm text-label-sm border border-status-accent/20">Observation</span>
</div>
<!-- Log Item 3 -->
<div class="flex items-center justify-between bg-white p-4 superellipse border border-surface-container-high hover:shadow-sm transition-shadow">
<div class="flex items-center gap-4">
<div class="w-10 h-10 rounded-full bg-surface-sage flex items-center justify-center">
<span class="material-symbols-outlined text-secondary" data-icon="water_drop">water_drop</span>
</div>
<div>
<p class="font-label-md text-label-md text-primary">Hydration Intake</p>
<p class="font-label-sm text-label-sm text-on-surface-variant">Oct 24, 02:00 PM</p>
</div>
</div>
<span class="px-3 py-1 rounded-full bg-green-50 text-green-700 font-label-sm text-label-sm border border-green-100">Healthy</span>
</div>
</div>
</section>
</main>
<!-- Fixed Action Area -->
<div class="fixed bottom-24 left-0 w-full px-5 pointer-events-none">
<div class="max-w-4xl mx-auto flex justify-center">
<button class="pointer-events-auto h-[52px] px-8 bg-primary text-on-primary superellipse font-label-md text-label-md flex items-center gap-3 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all active:scale-95" onclick="handleLogAction()">
<span class="material-symbols-outlined" data-icon="add">add</span>
                Log New Entry
            </button>
</div>
</div>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 bg-surface/90 backdrop-blur-xl shadow-[0_-4px_20px_0_rgba(24,25,25,0.03)] z-50">
<a class="flex flex-col items-center justify-center text-on-surface-variant px-5 py-2 hover:bg-surface-variant/30 rounded-full transition-all" href="#">
<span class="material-symbols-outlined mb-1" data-icon="home">home</span>
<span class="font-label-sm text-label-sm">Home</span>
</a>
<a class="flex flex-col items-center justify-center bg-primary text-on-primary rounded-[20px] px-5 py-2 transition-all duration-300 scale-90" href="#">
<span class="material-symbols-outlined mb-1" data-icon="rebase_edit">rebase_edit</span>
<span class="font-label-sm text-label-sm">Health</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant px-5 py-2 hover:bg-surface-variant/30 rounded-full transition-all" href="#">
<span class="material-symbols-outlined mb-1" data-icon="explore">explore</span>
<span class="font-label-sm text-label-sm">Explore</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant px-5 py-2 hover:bg-surface-variant/30 rounded-full transition-all" href="#">
<span class="material-symbols-outlined mb-1" data-icon="person">person</span>
<span class="font-label-sm text-label-sm">Profile</span>
</a>
</nav>
<script>
        function handleLogAction() {
            // Interactive feedback
            const btn = event.currentTarget;
            btn.innerHTML = '<span class="material-symbols-outlined animate-spin" data-icon="progress_activity">progress_activity</span> Opening Log...';
            setTimeout(() => {
                btn.innerHTML = '<span class="material-symbols-outlined" data-icon="add">add</span> Log New Entry';
            }, 1000);
        }

        // Add subtle floating effect to bento cards
        document.querySelectorAll('.superellipse').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });
        });
    </script>
</body></html>

<!-- Home Dashboard -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Kindred Pet - Home Dashboard</title>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:ital,wght@0,100..900;1,100..900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "on-secondary-fixed": "#171d1b",
                    "error-container": "#ffdad6",
                    "inverse-surface": "#2f3130",
                    "surface-container-lowest": "#ffffff",
                    "status-accent": "#EBA700",
                    "on-primary-container": "#959494",
                    "surface": "#faf9f8",
                    "surface-bright": "#faf9f8",
                    "on-tertiary-fixed": "#1d1c17",
                    "on-surface-variant": "#444748",
                    "tertiary-fixed-dim": "#cac6be",
                    "primary": "#181919",
                    "on-tertiary-container": "#98948d",
                    "surface-container-high": "#e9e8e7",
                    "on-error-container": "#93000a",
                    "surface-tint": "#5f5e5e",
                    "secondary": "#5a605d",
                    "secondary-fixed-dim": "#c2c8c5",
                    "on-tertiary-fixed-variant": "#494741",
                    "on-primary-fixed": "#1b1c1c",
                    "primary-fixed": "#e4e2e1",
                    "surface-dim": "#dadad9",
                    "on-primary": "#ffffff",
                    "on-surface": "#1a1c1c",
                    "on-secondary-fixed-variant": "#424846",
                    "secondary-container": "#dce1de",
                    "tertiary": "#1a1914",
                    "outline": "#747878",
                    "primary-container": "#2d2d2d",
                    "inverse-on-surface": "#f1f0f0",
                    "surface-variant": "#e3e2e1",
                    "surface-container-low": "#f4f3f2",
                    "on-error": "#ffffff",
                    "on-primary-fixed-variant": "#474747",
                    "on-tertiary": "#ffffff",
                    "outline-variant": "#c4c7c7",
                    "surface-sage": "#E8EDEA",
                    "tertiary-container": "#2f2d28",
                    "on-secondary": "#ffffff",
                    "background": "#faf9f8",
                    "on-secondary-container": "#5e6462",
                    "inverse-primary": "#c8c6c6",
                    "sand-dark": "#DAD3B4",
                    "surface-container-highest": "#e3e2e1",
                    "on-background": "#1a1c1c",
                    "secondary-fixed": "#dfe4e1",
                    "surface-container": "#eeeeed",
                    "tertiary-fixed": "#e7e2da",
                    "primary-fixed-dim": "#c8c6c6",
                    "error": "#ba1a1a"
            },
            "borderRadius": {
                    "DEFAULT": "0.25rem",
                    "lg": "0.5rem",
                    "xl": "0.75rem",
                    "full": "9999px"
            },
            "spacing": {
                    "unit": "4px",
                    "bento-gap": "12px",
                    "margin-desktop": "40px",
                    "margin-mobile": "20px",
                    "gutter": "16px"
            },
            "fontFamily": {
                    "headline-lg-mobile": ["Hanken Grotesk"],
                    "label-sm": ["Hanken Grotesk"],
                    "body-lg": ["Hanken Grotesk"],
                    "headline-md": ["Hanken Grotesk"],
                    "body-md": ["Hanken Grotesk"],
                    "headline-lg": ["Hanken Grotesk"],
                    "label-md": ["Hanken Grotesk"],
                    "display-lg": ["Hanken Grotesk"]
            },
            "fontSize": {
                    "headline-lg-mobile": ["28px", {"lineHeight": "34px", "letterSpacing": "0.01em", "fontWeight": "600"}],
                    "label-sm": ["12px", {"lineHeight": "16px", "letterSpacing": "0.03em", "fontWeight": "500"}],
                    "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                    "headline-md": ["24px", {"lineHeight": "32px", "letterSpacing": "0.01em", "fontWeight": "500"}],
                    "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                    "headline-lg": ["32px", {"lineHeight": "40px", "letterSpacing": "0.01em", "fontWeight": "600"}],
                    "label-md": ["14px", {"lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600"}],
                    "display-lg": ["48px", {"lineHeight": "56px", "letterSpacing": "0.02em", "fontWeight": "600"}]
            }
          },
        },
      }
    </script>
<style>
        body {
            background-color: #faf9f8;
            color: #1a1c1c;
            -webkit-font-smoothing: antialiased;
        }
        .superellipse {
            border-radius: 20px;
        }
        .glass-card {
            background: rgba(245, 240, 232, 0.4);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
        }
        .bento-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
        }
        .pet-active {
            box-shadow: 0 0 0 2px #181919;
        }
    </style>
</head>
<body class="font-body-md text-body-md min-h-screen pb-24">
<!-- TopAppBar -->
<nav class="flex justify-between items-center w-full px-margin-mobile h-[64px] bg-surface/80 backdrop-blur-xl docked full-width top-0 sticky z-50">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full overflow-hidden bg-surface-variant">
<img alt="Pet profile picture" class="w-full h-full object-cover" data-alt="A professional, high-resolution close-up portrait of a golden retriever dog with a friendly expression. The lighting is soft and natural, emphasizing the texture of its golden fur against a blurred, neutral background. This clean and minimalist aesthetic aligns with a high-end pet care application, using a soft cream and charcoal color palette." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDitzIiT7tAS6OYcJ-N9H0C6wcMtOAsJzTKlDsXT-HnbPDrwcs0hfpZN2nsCHkhHqhyY9_MQHhKhyX_T3-KBf5aVSrLiha_sxdsn6GYXNJngUkCeNSwXBmX9JIsT6iAE9tK1WMGglp_oddJD4FSWd0iZe8invlX79Y8LKu6-1PiFGIM5p_e7tbO9AKk-jKOw2sRGcbcD4INxX_WgaOFSxYKD3XNx9NrY1KAIObhbY8mWNMQ2FqkPiadDwOdjTk6cvekWQh9FdlKmJkT"/>
</div>
<span class="font-headline-md text-headline-md font-semibold tracking-tight text-primary">Kindred Pet</span>
</div>
<button class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant/50 transition-colors duration-200 active:scale-95 transition-transform">
<span class="material-symbols-outlined text-primary" data-icon="notifications">notifications</span>
</button>
</nav>
<main class="max-w-4xl mx-auto px-margin-mobile pt-8 space-y-10">
<!-- Hero Section -->
<section class="relative">
<div class="space-y-6">
<div class="flex flex-col gap-1">
<span class="text-on-surface-variant font-label-md text-label-md uppercase tracking-[0.1em]">Today's Focus</span>
<h1 class="font-display-lg text-display-lg text-primary">Good morning.</h1>
</div>
<!-- Pet Switcher -->
<div class="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
<button class="flex items-center gap-3 bg-white px-4 py-2 rounded-full pet-active shrink-0 transition-all">
<div class="w-8 h-8 rounded-full overflow-hidden bg-surface-variant">
<img alt="Cooper" class="w-full h-full object-cover" data-alt="Small thumbnail profile photo of a friendly golden retriever named Cooper. The image has a clean, minimalist background in soft sand colors to match a premium UI design." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXjssYSex7CyHXMpopRb0-ySSEYzu4jH5EB8j1z8Veguli2m11IPZuxCx5iwSoHtNDE1gyeFkiRiJicuge_Wfa0LQh2IN_TBKTr2-GCfiDUM8YyzkoWjyqnAtkyltSSirA9m2aVlF7YFM0Wa8kzNV9Pefj2HuZIICNGIHhuY90gqhx_XtjzZTgvg5G3a6dxaYuXFTHHkteZeQ71Mn_cFQanAiGlIIIwFarwDhYIzTZSmoG_izuwgOBvoQV2Cx4S28cX3-8uftQY-Q8"/>
</div>
<span class="font-label-md text-label-md text-primary">Cooper</span>
</button>
<button class="flex items-center gap-3 bg-surface-container px-4 py-2 rounded-full shrink-0 hover:bg-surface-variant/50 transition-all">
<div class="w-8 h-8 rounded-full overflow-hidden bg-surface-variant">
<img alt="Luna" class="w-full h-full object-cover" data-alt="Small thumbnail profile photo of a sleek black cat named Luna. The image is professionally lit with soft highlights, fitting a modern minimalist aesthetic for a pet health dashboard." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtVJlso-_VvqDm6DBSTLuzdHA-VipXrciDi6hxNKCCUgrX9Q8FeydoEQpY-ovba-cchnf5e-DlcUQaOwv7yNJpdwQYruOhVq2Rj_pslYYpG9brxPy7Yva6QvbA09tsrVfv-wro8ui1iYFjkFHnF9c9EN9pMp2TZWSstNPq-kHtlNZvaM8o0zakZqBvJDertmIymGU6U_rB_NZMx8FXUybIROuf4CQiRqRoNoTsdbHFEblQESn-vL-o0fhtiglIRZnxG1XuTl5I5ti5"/>
</div>
<span class="font-label-md text-label-md text-on-surface-variant">Luna</span>
</button>
<button class="w-11 h-11 flex items-center justify-center rounded-full border-2 border-dashed border-outline-variant text-outline hover:bg-surface-variant/20 transition-all">
<span class="material-symbols-outlined" data-icon="add">add</span>
</button>
</div>
</div>
<!-- Background Character Anchor -->
<div class="absolute -right-4 top-0 w-32 opacity-10 pointer-events-none">
<img alt="Ambient puppy buddy" class="w-full h-auto" src="https://lh3.googleusercontent.com/aida/ADBb0uhQB1MbYtRJv9H4o-EsZBg-KDTrCK5nPM6gDcFXFmcqWP4-fpSZ9tty5s5KPyuxJCgfFPjlghKbDk8HGImIerlbLiOSW1NGJwgU4Gs2rZBFefOD-rMBnA2_pv9rS35IdDInoaqXHNClHyMe6Dn5HrEQHE6Sq03UAbOWV3UuUBvrXg5FtCUoC8mh7D-WPLxRhM3QRbrLPv7oFzIESmwZYAHDCHyBCsn6M4Cjq1PkEHMgjkLLEx0uyIlN5BxM"/>
</div>
</section>
<!-- Bento Tasks Grid -->
<section class="space-y-4">
<h2 class="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Daily Schedule</h2>
<div class="grid grid-cols-2 md:grid-cols-3 gap-bento-gap">
<!-- Task 1: Done -->
<div class="bg-surface-sage p-5 rounded-[24px] flex flex-col justify-between aspect-square md:aspect-auto md:h-44 transition-transform hover:scale-[1.02]">
<div class="flex justify-between items-start">
<div class="p-2 bg-on-secondary-fixed/5 rounded-xl">
<span class="material-symbols-outlined text-secondary" data-icon="pill">pill</span>
</div>
<div class="w-8 h-8 rounded-[10px] bg-primary flex items-center justify-center">
<span class="material-symbols-outlined text-white text-[18px]" data-icon="check">check</span>
</div>
</div>
<div>
<p class="font-label-sm text-label-sm text-on-secondary-container">Morning</p>
<h3 class="font-headline-md text-headline-md text-primary leading-tight">Vitamins</h3>
</div>
</div>
<!-- Task 2: Upcoming -->
<div class="bg-[#F5F0E8] p-5 rounded-[24px] flex flex-col justify-between aspect-square md:aspect-auto md:h-44 transition-transform hover:scale-[1.02]">
<div class="flex justify-between items-start">
<div class="p-2 bg-primary/5 rounded-xl">
<span class="material-symbols-outlined text-primary" data-icon="directions_walk">directions_walk</span>
</div>
<span class="font-label-sm text-label-sm text-on-surface-variant">2:30 PM</span>
</div>
<div>
<p class="font-label-sm text-label-sm text-on-surface-variant">Afternoon</p>
<h3 class="font-headline-md text-headline-md text-primary leading-tight">Stroll</h3>
</div>
</div>
<!-- Task 3: Evening -->
<div class="bg-[#F5F0E8] p-5 rounded-[24px] flex flex-col justify-between col-span-2 md:col-span-1 md:h-44 transition-transform hover:scale-[1.02]">
<div class="flex justify-between items-start">
<div class="p-2 bg-primary/5 rounded-xl">
<span class="material-symbols-outlined text-primary" data-icon="restaurant">restaurant</span>
</div>
<span class="font-label-sm text-label-sm text-on-surface-variant">6:00 PM</span>
</div>
<div>
<p class="font-label-sm text-label-sm text-on-surface-variant">Evening</p>
<h3 class="font-headline-md text-headline-md text-primary leading-tight">Dinner</h3>
</div>
</div>
</div>
</section>
<!-- Health Glass Card -->
<section class="space-y-4">
<h2 class="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Ambient Vitals</h2>
<div class="glass-card rounded-[32px] p-6 flex flex-col md:flex-row gap-8 items-center border border-white/20">
<div class="relative w-40 h-40 flex items-center justify-center">
<!-- Custom SVG Rings -->
<svg class="w-full h-full -rotate-90">
<circle class="text-surface-variant/30" cx="80" cy="80" fill="transparent" r="70" stroke="currentColor" stroke-width="8"></circle>
<circle class="text-primary transition-all duration-1000" cx="80" cy="80" fill="transparent" r="70" stroke="currentColor" stroke-dasharray="440" stroke-dashoffset="120" stroke-linecap="round" stroke-width="12"></circle>
<circle class="text-surface-variant/30" cx="80" cy="80" fill="transparent" r="54" stroke="currentColor" stroke-width="8"></circle>
<circle class="text-secondary transition-all duration-1000" cx="80" cy="80" fill="transparent" r="54" stroke="currentColor" stroke-dasharray="340" stroke-dashoffset="80" stroke-linecap="round" stroke-width="12"></circle>
</svg>
<div class="absolute flex flex-col items-center">
<span class="font-display-lg text-[32px] text-primary">84%</span>
<span class="font-label-sm text-label-sm text-on-surface-variant">Goal</span>
</div>
</div>
<div class="grid grid-cols-2 gap-8 w-full">
<div class="space-y-1">
<div class="flex items-center gap-2 text-on-surface-variant">
<span class="material-symbols-outlined text-sm" data-icon="favorite">favorite</span>
<span class="font-label-sm text-label-sm uppercase">Heart Rate</span>
</div>
<p class="font-headline-lg text-headline-lg text-primary">72 <span class="text-body-md font-normal text-on-surface-variant">bpm</span></p>
</div>
<div class="space-y-1">
<div class="flex items-center gap-2 text-on-surface-variant">
<span class="material-symbols-outlined text-sm" data-icon="steps">steps</span>
<span class="font-label-sm text-label-sm uppercase">Steps</span>
</div>
<p class="font-headline-lg text-headline-lg text-primary">8.4k</p>
</div>
<div class="space-y-1">
<div class="flex items-center gap-2 text-on-surface-variant">
<span class="material-symbols-outlined text-sm" data-icon="sleep">sleep</span>
<span class="font-label-sm text-label-sm uppercase">Rest</span>
</div>
<p class="font-headline-lg text-headline-lg text-primary">9.2 <span class="text-body-md font-normal text-on-surface-variant">hrs</span></p>
</div>
<div class="space-y-1">
<div class="flex items-center gap-2 text-on-surface-variant">
<span class="material-symbols-outlined text-sm" data-icon="bolt">bolt</span>
<span class="font-label-sm text-label-sm uppercase">Active</span>
</div>
<p class="font-headline-lg text-headline-lg text-primary">42 <span class="text-body-md font-normal text-on-surface-variant">min</span></p>
</div>
</div>
can
</div>
</section>
<!-- Recent Activity List -->
<section class="space-y-4">
<div class="flex justify-between items-center">
<h2 class="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Latest Updates</h2>
<button class="text-primary font-label-md text-label-md underline underline-offset-4">View Records</button>
</div>
<div class="space-y-3">
<div class="flex items-center gap-4 p-4 rounded-2xl bg-[#F5F0E8] hover:bg-[#EEE9E1] transition-colors cursor-pointer group">
<div class="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-primary transition-transform group-hover:scale-95">
<span class="material-symbols-outlined" data-icon="vaccines">vaccines</span>
</div>
<div class="flex-1">
<h4 class="font-label-md text-label-md text-primary">Annual Vaccination</h4>
<p class="text-on-surface-variant font-body-md text-sm">Completed by Dr. Aris</p>
</div>
<span class="font-label-sm text-label-sm text-on-surface-variant">Yesterday</span>
</div>
<div class="flex items-center gap-4 p-4 rounded-2xl bg-[#F5F0E8] hover:bg-[#EEE9E1] transition-colors cursor-pointer group">
<div class="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-primary transition-transform group-hover:scale-95">
<span class="material-symbols-outlined" data-icon="monitor_weight">monitor_weight</span>
</div>
<div class="flex-1">
<h4 class="font-label-md text-label-md text-primary">Weight Check</h4>
<p class="text-on-surface-variant font-body-md text-sm">Target: 32kg • Current: 31.8kg</p>
</div>
<span class="font-label-sm text-label-sm text-on-surface-variant">3 days ago</span>
</div>
</div>
</section>
</main>
<!-- BottomNavBar -->
<nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 bg-surface/90 backdrop-blur-xl z-50 shadow-[0_-4px_20px_0_rgba(24,25,25,0.03)] md:hidden">
<a class="flex flex-col items-center justify-center bg-primary text-on-primary rounded-[20px] px-5 py-2 transition-all duration-300 active:scale-90" href="#">
<span class="material-symbols-outlined" data-icon="home" style="font-variation-settings: 'FILL' 1;">home</span>
<span class="font-label-sm text-label-sm">Home</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant px-5 py-2 hover:bg-surface-variant/30 rounded-full transition-all active:scale-90" href="#">
<span class="material-symbols-outlined" data-icon="rebase_edit">rebase_edit</span>
<span class="font-label-sm text-label-sm">Health</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant px-5 py-2 hover:bg-surface-variant/30 rounded-full transition-all active:scale-90" href="#">
<span class="material-symbols-outlined" data-icon="explore">explore</span>
<span class="font-label-sm text-label-sm">Explore</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant px-5 py-2 hover:bg-surface-variant/30 rounded-full transition-all active:scale-90" href="#">
<span class="material-symbols-outlined" data-icon="person">person</span>
<span class="font-label-sm text-label-sm">Profile</span>
</a>
</nav>
<!-- Floating Action Button (FAB) - Subtle contextually -->
<button class="fixed right-6 bottom-24 md:bottom-8 w-14 h-14 bg-primary text-on-primary rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all">
<span class="material-symbols-outlined" data-icon="add">add</span>
</button>
<script>
        // Micro-interaction for the health rings
        window.addEventListener('load', () => {
            const circles = document.querySelectorAll('circle[stroke-dasharray]');
            circles.forEach(circle => {
                const targetOffset = circle.getAttribute('stroke-dashoffset');
                circle.style.strokeDashoffset = circle.getAttribute('stroke-dasharray');
                setTimeout(() => {
                    circle.style.strokeDashoffset = targetOffset;
                }, 100);
            });
        });
    </script>
</body></html>
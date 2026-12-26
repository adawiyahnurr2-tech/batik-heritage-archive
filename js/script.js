
/* =========================================
   BATIK HERITAGE ARCHIVE
   ENHANCED DIGITAL ARCHIVE SYSTEM
========================================= */


/* =========================================
   1. ARCHIVE COLLECTION DATA
========================================= */

const archiveRecords = [

    // IMAGE COLLECTION

    {
        id: "BHA-I001",
        title: "Traditional Batik Tulis",
        category: "pattern",
        country: "indonesia",
        type: "Image",
        description: "A visual record of traditional hand-drawn batik textile and its detailed decorative patterns.",
        file: "images/kain-batik-tulis.jpg",
        creator: "To be verified",
        date: "To be verified",
        subject: "Batik Tulis, Textile, Traditional Craft",
        rights: "To be verified"
    },
    {
        id: "BHA-I002",
        title: "Malaysian Traditional Batik",
        category: "heritage",
        country: "malaysia",
        type: "Image",
        description: "A collection image representing the artistic identity and traditional textile heritage of Malaysian batik.",
        file: "images/malaysian-batik.jpg",
        creator: "To be verified",
        date: "To be verified",
        subject: "Malaysian Batik, Cultural Heritage",
        rights: "To be verified"
    },
    {
        id: "BHA-I003",
        title: "Traditional Batik Making Tools",
        category: "tools",
        country: "malaysia",
        type: "Image",
        description: "Traditional tools and materials used in the production of batik textiles.",
        file: "images/batik-making-tools.jpg",
        creator: "To be verified",
        date: "To be verified",
        subject: "Batik Tools, Materials",
        rights: "To be verified"
    },
    {
        id: "BHA-I004",
        title: "Batik Making in Indonesia",
        category: "technique",
        country: "indonesia",
        type: "Image",
        description: "Documentation of traditional batik production practices and craftsmanship in Indonesia.",
        file: "images/making-batik-indonesia.jpg",
        creator: "To be verified",
        date: "To be verified",
        subject: "Batik Production, Traditional Technique",
        rights: "To be verified"
    },
    {
        id: "BHA-I005",
        title: "The Art of Batik",
        category: "heritage",
        country: "malaysia",
        type: "Image",
        description: "A visual representation of batik as an important form of traditional textile art.",
        file: "images/the-art-of-batik.jpg",
        creator: "To be verified",
        date: "To be verified",
        subject: "Batik Art, Cultural Identity",
        rights: "To be verified"
    },
    {
        id: "BHA-I006",
        title: "Batik Artisan Applying Wax",
        category: "technique",
        country: "indonesia",
        type: "Image",
        description: "An artisan demonstrates the traditional wax-resist process used in batik production.",
        file: "images/batik-artisan-wax.jpg",
        creator: "To be verified",
        date: "To be verified",
        subject: "Wax-Resist, Batik Artisan",
        rights: "To be verified"
    },
    {
        id: "BHA-I007",
        title: "Traditional Canting Tool",
        category: "tools",
        country: "indonesia",
        type: "Image",
        description: "A canting tool used to apply hot wax onto fabric during traditional hand-drawn batik production.",
        file: "images/alat-canting.jpg",
        creator: "To be verified",
        date: "To be verified",
        subject: "Canting, Batik Tools",
        rights: "To be verified"
    },
    {
        id: "BHA-I008",
        title: "Malaysian Batik Drawing Process",
        category: "technique",
        country: "malaysia",
        type: "Image",
        description: "A visual record of the drawing and designing process involved in Malaysian batik making.",
        file: "images/drawing-malaysian-batik.jpg",
        creator: "To be verified",
        date: "To be verified",
        subject: "Batik Drawing, Malaysian Technique",
        rights: "To be verified"
    },
    {
        id: "BHA-I009",
        title: "Jadi Batek Workshop",
        category: "heritage",
        country: "malaysia",
        type: "Image",
        description: "A workshop environment showcasing batik learning, artistic activities and traditional craftsmanship.",
        file: "images/jadi-batek-workshop.jpg",
        creator: "To be verified",
        date: "To be verified",
        subject: "Batik Workshop, Craft Education",
        rights: "To be verified"
    },
    {
        id: "BHA-I010",
        title: "Batik Artisan Drawing Process",
        category: "technique",
        country: "malaysia",
        type: "Image",
        description: "A visual record of the artistic drawing process and craftsmanship involved in traditional batik production.",
        file: "images/batik-artisan-drawing.jpg",
        creator: "To be verified",
        date: "To be verified",
        subject: "Batik Drawing, Artisan, Traditional Technique",
        rights: "To be verified"
    },
    {
        id: "BHA-I011",
        title: "Batik Trusmi",
        category: "heritage",
        country: "indonesia",
        type: "Image",
        description: "A visual record of the batik heritage and craftsmanship associated with Trusmi, Indonesia.",
        file: "images/batik-trusmi.jpg",
        creator: "To be verified",
        date: "To be verified",
        subject: "Batik Trusmi, Indonesian Heritage",
        rights: "To be verified"
    },
    {
        id: "BHA-I012",
        title: "Mega Mendung Motif",
        category: "pattern",
        country: "indonesia",
        type: "Image",
        description: "The distinctive cloud-inspired Mega Mendung motif associated with Cirebon batik.",
        file: "images/batik-mega-mendung.jpg",
        creator: "To be verified",
        date: "To be verified",
        subject: "Mega Mendung, Batik Motif",
        rights: "To be verified"
    },
    {
        id: "BHA-I013",
        title: "Terengganu Traditional Batik",
        category: "pattern",
        country: "malaysia",
        type: "Image",
        description: "A visual representation of traditional batik patterns and textile artistry from Terengganu.",
        file: "images/batik-terengganu.jpg",
        creator: "To be verified",
        date: "To be verified",
        subject: "Terengganu Batik, Malaysian Motifs",
        rights: "To be verified"
    },
    {
        id: "BHA-I014",
        title: "Malaysian Batik Handicrafts",
        category: "heritage",
        country: "malaysia",
        type: "Image",
        description: "Traditional batik-inspired handicrafts representing the creative use of batik in Malaysian culture.",
        file: "images/handicrafts-malaysia-batik.jpg",
        creator: "To be verified",
        date: "To be verified",
        subject: "Batik Handicrafts, Malaysian Culture",
        rights: "To be verified"
    },

    // DOCUMENT COLLECTION

    {
        id: "BHA-D001",
        title: "UNESCO Indonesian Batik Decision",
        category: "heritage",
        country: "indonesia",
        type: "Document",
        description: "A reference document concerning the recognition and safeguarding of Indonesian batik as intangible cultural heritage.",
        file: "documents/unesco-indonesian-batik-decision.pdf",
        creator: "UNESCO",
        date: "To be verified",
        subject: "UNESCO, Intangible Cultural Heritage",
        rights: "Refer to original document"
    },
    {
        id: "BHA-D002",
        title: "Batik Processing Technology in Kelantan",
        category: "technique",
        country: "malaysia",
        type: "Document",
        description: "A research reference related to the processing methods and production technology of Kelantan batik.",
        file: "documents/teknologi-pemprosesan-batik-kelantan.pdf",
        creator: "To be verified",
        date: "To be verified",
        subject: "Kelantan Batik, Processing Technology",
        rights: "Refer to original document"
    },
    {
        id: "BHA-D003",
        title: "Traditional Batik Art of Kelantan",
        category: "heritage",
        country: "malaysia",
        type: "Document",
        description: "A written reference about the traditional artistic practices and cultural importance of Kelantan batik.",
        file: "documents/seni-tradisional-batik-kelantan.pdf",
        creator: "To be verified",
        date: "To be verified",
        subject: "Traditional Art, Kelantan Heritage",
        rights: "Refer to original document"
    },
    {
        id: "BHA-D004",
        title: "Traditional Batik Sarung of Kelantan",
        category: "pattern",
        country: "malaysia",
        type: "Document",
        description: "A reference concerning traditional batik sarung, textile patterns and cultural practices in Kelantan.",
        file: "documents/traditional-batik-sarung-kelantan.pdf",
        creator: "To be verified",
        date: "To be verified",
        subject: "Batik Sarung, Traditional Textile",
        rights: "Refer to original document"
    },
    {
        id: "BHA-D005",
        title: "Indonesian Batik Community Agreement",
        category: "heritage",
        country: "indonesia",
        type: "Document",
        description: "A reference document relating to community involvement and the preservation of Indonesian batik heritage.",
        file: "documents/indonesian-batik-community-agreement.pdf",
        creator: "To be verified",
        date: "To be verified",
        subject: "Batik Community, Heritage Preservation",
        rights: "Refer to original document"
    },

    // VIDEO COLLECTION

    {
        id: "BHA-V001",
        title: "Making of Malaysian Batik",
        category: "technique",
        country: "malaysia",
        type: "Video",
        description: "An audiovisual resource documenting the process and traditional techniques involved in Malaysian batik making.",
        file: "",
        creator: "To be verified",
        date: "To be verified",
        subject: "Malaysian Batik, Production Process",
        rights: "Refer to original video source"
    },
    {
        id: "BHA-V002",
        title: "Indonesian Batik Tradition",
        category: "heritage",
        country: "indonesia",
        type: "Video",
        description: "An audiovisual resource exploring the traditional practices and cultural significance of Indonesian batik.",
        file: "",
        creator: "UNESCO ICHCAP",
        date: "To be verified",
        subject: "Indonesian Batik, Cultural Heritage",
        rights: "Refer to original video source"
    },
    {
        id: "BHA-V003",
        title: "Indonesian Batik - UNESCO",
        category: "heritage",
        country: "indonesia",
        type: "Video",
        description: "An audiovisual reference introducing Indonesian batik and its intangible cultural heritage.",
        file: "",
        creator: "UNESCO",
        date: "To be verified",
        subject: "UNESCO, Indonesian Batik",
        rights: "Refer to original video source"
    },
    {
        id: "BHA-V004",
        title: "Indonesian Batik Passed on at School",
        category: "technique",
        country: "indonesia",
        type: "Video",
        description: "A video resource about the transmission of batik knowledge and skills through education.",
        file: "",
        creator: "To be verified",
        date: "To be verified",
        subject: "Batik Education, Knowledge Transmission",
        rights: "Refer to original video source"
    },
    {
        id: "BHA-V005",
        title: "Malaysian Batik Class Experience",
        category: "technique",
        country: "malaysia",
        type: "Video",
        description: "An audiovisual resource showing a learning experience involving Malaysian batik techniques.",
        file: "",
        creator: "To be verified",
        date: "To be verified",
        subject: "Batik Class, Craft Learning",
        rights: "Refer to original video source"
    }

];


/* =========================================
   2. HTML ELEMENTS
========================================= */

const searchInput = document.getElementById("archiveSearch");
const categoryFilter = document.getElementById("categoryFilter");
const countryFilter = document.getElementById("countryFilter");

const searchResults = document.getElementById("searchResults");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");

let selectedType = "all";


/* =========================================
   3. SECURITY - ESCAPE HTML
========================================= */

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => {

        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];

    });

}


/* =========================================
   4. ICONS
========================================= */

const archiveIcons = {

    image: `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="3"></rect>
            <circle cx="8.5" cy="8.5" r="1.5"></circle>
            <path d="m21 15-5-5L5 21"></path>
        </svg>
    `,

    document: `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <path d="M14 2v6h6M8 13h8M8 17h8"></path>
        </svg>
    `,

    video: `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="3"></rect>
            <path d="m10 9 5 3-5 3z"></path>
        </svg>
    `

};


/* =========================================
   5. ENHANCED DESIGN
========================================= */

function injectEnhancements() {

    const style = document.createElement("style");

    style.textContent = `

        /* ARCHIVE ICON BUTTONS */

        .archive-icon {
            width: 66px !important;
            height: 66px !important;
            position: relative;
            display: flex !important;
            align-items: center;
            justify-content: center;
            border-radius: 18px !important;
            transition: transform .35s ease, box-shadow .35s ease;
        }

        .archive-icon svg {
            width: 30px;
            height: 30px;
            fill: none;
            stroke: currentColor;
            stroke-width: 1.6;
            stroke-linecap: round;
            stroke-linejoin: round;
            transition: transform .35s ease;
        }

        .archive-item:hover .archive-icon {
            transform: translateY(-5px) rotate(-5deg);
            box-shadow: 0 12px 24px rgba(38,59,53,.15);
        }

        .archive-item:hover .archive-icon svg {
            transform: scale(1.12);
        }

        .archive-item {
            cursor: pointer;
        }

        .archive-item:active {
            transform: scale(.97);
        }

        .archive-item.selected {
            outline: 2px solid #D3A64A;
            outline-offset: 4px;
            background: #FBF8F0;
        }

        .archive-item.selected .archive-icon {
            box-shadow: 0 0 0 5px rgba(211,166,74,.18);
        }


        /* BATIK DECORATIVE MOTION */

        .archive-section,
        .search-section {
            position: relative;
            isolation: isolate;
        }

        .archive-section::before,
        .search-section::before {
            content: "✳   ❋   ✿   ❋   ✳";
            position: absolute;
            top: 35px;
            right: -35px;
            z-index: -1;
            color: rgba(166,75,54,.07);
            font-size: 85px;
            letter-spacing: 18px;
            white-space: nowrap;
            pointer-events: none;
            animation: batikDrift 18s ease-in-out infinite alternate;
        }

        @keyframes batikDrift {
            from {
                transform: translateX(0) rotate(-8deg);
            }
            to {
                transform: translateX(-45px) rotate(8deg);
            }
        }


        /* RESULT CARD ENHANCEMENTS */

        .search-result-card {
            border-radius: 5px;
            transition: transform .35s ease, box-shadow .35s ease;
        }

        .search-result-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 18px 38px rgba(38,59,53,.15);
        }

        .archive-card-media {
            position: relative;
            overflow: hidden;
        }

        .archive-card-media img {
            cursor: zoom-in;
            transition: transform .6s ease;
        }

        .search-result-card:hover .archive-card-media img {
            transform: scale(1.045);
        }

        .archive-image-open {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 9px 14px;
            border: 1px solid #D3A64A;
            border-radius: 3px;
            background: #F8F5EE;
            color: #A64B36;
            font-family: 'DM Sans', sans-serif;
            font-size: 10px;
            font-weight: 700;
            letter-spacing: .5px;
            cursor: pointer;
            transition: .3s ease;
        }

        .archive-image-open:hover {
            background: #263B35;
            color: white;
            border-color: #263B35;
        }

        .archive-file-link {
            display: inline-block;
            margin-top: 12px;
        }


        /* LIGHTBOX */

        .batik-lightbox {
            position: fixed;
            inset: 0;
            z-index: 99999;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 35px;
            background: rgba(15,25,21,.94);
            opacity: 0;
            visibility: hidden;
            transition: opacity .3s ease, visibility .3s ease;
        }

        .batik-lightbox.active {
            opacity: 1;
            visibility: visible;
        }

        .lightbox-content {
            width: min(1000px, 95vw);
            max-height: 90vh;
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 15px;
            transform: scale(.94);
            transition: transform .35s ease;
        }

        .batik-lightbox.active .lightbox-content {
            transform: scale(1);
        }

        .lightbox-content img {
            max-width: 100%;
            max-height: 76vh;
            object-fit: contain;
            border: 5px solid rgba(233,200,120,.8);
            box-shadow: 0 20px 60px rgba(0,0,0,.4);
        }

        .lightbox-caption {
            color: #F8F5EE;
            font-family: 'Playfair Display', Georgia, serif;
            font-size: 20px;
            text-align: center;
        }

        .lightbox-close {
            position: absolute;
            top: -18px;
            right: -18px;
            z-index: 2;
            width: 43px;
            height: 43px;
            border: 1px solid #D3A64A;
            border-radius: 50%;
            background: #263B35;
            color: white;
            font-size: 25px;
            line-height: 1;
            cursor: pointer;
            transition: .3s ease;
        }

        .lightbox-close:hover {
            transform: rotate(90deg);
            background: #A64B36;
        }


        /* VIDEO PLACEHOLDER */

        .archive-video-preview {
            position: relative;
            overflow: hidden;
        }

        .archive-video-preview span {
            width: 65px;
            height: 65px;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 1px solid rgba(166,75,54,.35);
            border-radius: 50%;
            background: rgba(255,255,255,.55);
            font-size: 29px;
            transition: transform .3s ease;
        }

        .search-result-card:hover .archive-video-preview span {
            transform: scale(1.1);
        }


        /* RESPONSIVE LIGHTBOX */

        @media (max-width: 600px) {

            .batik-lightbox {
                padding: 18px;
            }

            .lightbox-content img {
                max-height: 70vh;
            }

            .lightbox-close {
                top: -15px;
                right: -10px;
            }

            .lightbox-caption {
                font-size: 16px;
            }

        }


        /* ACCESSIBILITY */

        @media (prefers-reduced-motion: reduce) {

            .archive-section::before,
            .search-section::before {
                animation: none !important;
            }

            .archive-item,
            .archive-icon,
            .search-result-card,
            .batik-lightbox,
            .lightbox-content {
                transition: none !important;
            }

        }

    `;

    document.head.appendChild(style);

}


/* =========================================
   6. UPDATE ARCHIVE CATEGORY BUTTONS
========================================= */

function setupArchiveButtons() {

    const archiveItems = document.querySelectorAll(".archive-item");

    archiveItems.forEach(item => {

        const title = item.querySelector("h3");
        const icon = item.querySelector(".archive-icon");

        if (!title || !icon) return;

        const name = title.textContent.trim().toLowerCase();

        let type = "all";
        let iconName = "";

        if (name.includes("image")) {
            type = "Image";
            iconName = "image";
            item.setAttribute("aria-label", "Browse image archive");
        }

        else if (name.includes("document")) {
            type = "Document";
            iconName = "document";
            item.setAttribute("aria-label", "Browse document archive");
        }

        else if (name.includes("video")) {
            type = "Video";
            iconName = "video";
            item.setAttribute("aria-label", "Browse video archive");
        }

        icon.innerHTML = archiveIcons[iconName] || "";

        item.setAttribute("role", "button");
        item.setAttribute("tabindex", "0");
        item.setAttribute("data-archive-type", type);

        function activateArchive() {

            selectedType = type;

            archiveItems.forEach(card => {
                card.classList.toggle("selected", card === item);
            });

            filterArchive();

            const searchSection = document.getElementById("search");

            if (searchSection) {
                searchSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        }

        item.addEventListener("click", function(event) {

            event.preventDefault();
            activateArchive();

        });

        item.addEventListener("keydown", function(event) {

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                activateArchive();
            }

        });

    });

}


/* =========================================
   7. LIGHTBOX SETUP
========================================= */

function createLightbox() {

    if (document.getElementById("batikLightbox")) return;

    const lightbox = document.createElement("div");

    lightbox.className = "batik-lightbox";
    lightbox.id = "batikLightbox";

    lightbox.innerHTML = `

        <div class="lightbox-content">

            <button
                type="button"
                class="lightbox-close"
                aria-label="Close image"
            >
                ×
            </button>

            <img src="" alt="Expanded batik archive image">

            <p class="lightbox-caption"></p>

        </div>

    `;

    document.body.appendChild(lightbox);

    const closeButton = lightbox.querySelector(".lightbox-close");

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function(event) {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {
            closeLightbox();
        }

    });

}


function openLightbox(imagePath, title) {

    const lightbox = document.getElementById("batikLightbox");

    if (!lightbox) return;

    const image = lightbox.querySelector("img");
    const caption = lightbox.querySelector(".lightbox-caption");

    image.src = imagePath;
    image.alt = title;
    caption.textContent = title;

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";

}


function closeLightbox() {

    const lightbox = document.getElementById("batikLightbox");

    if (!lightbox) return;

    lightbox.classList.remove("active");
    document.body.style.overflow = "";

}


/* =========================================
   8. CREATE ARCHIVE CARD
========================================= */

function createArchiveCard(record) {

    let mediaContent = "";

    if (record.type === "Image" && record.file) {

        mediaContent = `

            <div class="archive-card-media">

                <img
                    src="${escapeHTML(record.file)}"
                    alt="${escapeHTML(record.title)}"
                    loading="lazy"
                    onerror="this.parentElement.innerHTML='<div class=&quot;archive-card-placeholder&quot;>IMAGE NOT AVAILABLE</div>';"
                >

            </div>

        `;

    }

    else if (record.type === "Document") {

        mediaContent = `

            <div class="archive-card-media">

                <div class="archive-document-preview">

                    <span>PDF</span>
                    <small>DOCUMENT</small>

                </div>

            </div>

        `;

    }

    else {

        mediaContent = `

            <div class="archive-card-media">

                <div class="archive-video-preview">

                    <span>▷</span>
                    <small>VIDEO RESOURCE</small>

                </div>

            </div>

        `;

    }


    let fileAction = "";

    if (record.type === "Image" && record.file) {

        fileAction = `

            <button
                type="button"
                class="archive-image-open"
                data-image="${escapeHTML(record.file)}"
                data-title="${escapeHTML(record.title)}"
            >
                <span>⊕</span>
                View Image
            </button>

        `;

    }

    else if (record.type === "Document" && record.file) {

        fileAction = `

            <a
                class="archive-file-link"
                href="${escapeHTML(record.file)}"
                target="_blank"
                rel="noopener noreferrer"
            >
                Open Document ↗
            </a>

        `;

    }

    else {

        fileAction = `

            <span class="archive-file-link">
                Video source to be verified
            </span>

        `;

    }


    return `

        <article class="search-result-card">

            ${mediaContent}

            <div class="archive-card-content">

                <span class="record-id">
                    ${escapeHTML(record.id)}
                </span>

                <h3>${escapeHTML(record.title)}</h3>

                <p class="record-description">
                    ${escapeHTML(record.description)}
                </p>

                <div class="record-metadata">

                    <span>${escapeHTML(record.type)}</span>

                    <span>${escapeHTML(record.country.toUpperCase())}</span>

                    <span>${escapeHTML(record.category)}</span>

                </div>

                ${fileAction}

            </div>

        </article>

    `;

}


/* =========================================
   9. DISPLAY ARCHIVE RECORDS
========================================= */

function displayRecords(records) {

    if (!searchResults || !resultCount || !noResults) {
        return;
    }

    searchResults.innerHTML = "";

    if (records.length === 0) {

        resultCount.textContent = "0 archive records found.";

        noResults.hidden = false;

        return;

    }

    noResults.hidden = true;

    searchResults.innerHTML = records
        .map(record => createArchiveCard(record))
        .join("");

    resultCount.textContent =
        `${records.length} archive record${records.length !== 1 ? "s" : ""} found.`;

}


/* =========================================
   10. SEARCH AND FILTER FUNCTION
========================================= */

function filterArchive() {

    if (!searchInput || !categoryFilter || !countryFilter) {
        return;
    }

    const keyword = searchInput.value.trim().toLowerCase();

    const selectedCategory = categoryFilter.value;
    const selectedCountry = countryFilter.value;

    const filteredRecords = archiveRecords.filter(record => {

        const searchableText = [

            record.id,
            record.title,
            record.description,
            record.category,
            record.country,
            record.type,
            record.creator,
            record.subject

        ].join(" ").toLowerCase();

        const matchesKeyword = searchableText.includes(keyword);

        const matchesCategory =
            selectedCategory === "all" ||
            record.category === selectedCategory;

        const matchesCountry =
            selectedCountry === "all" ||
            record.country === selectedCountry;

        const matchesType =
            selectedType === "all" ||
            record.type === selectedType;

        return (
            matchesKeyword &&
            matchesCategory &&
            matchesCountry &&
            matchesType
        );

    });

    displayRecords(filteredRecords);

}


/* =========================================
   11. IMAGE LIGHTBOX CLICK EVENT
========================================= */

if (searchResults) {

    searchResults.addEventListener("click", function(event) {

        const button = event.target.closest(".archive-image-open");

        if (!button) return;

        const imagePath = button.dataset.image;
        const imageTitle = button.dataset.title;

        openLightbox(imagePath, imageTitle);

    });

}


/* =========================================
   12. NAVIGATION SCROLL EFFECT
========================================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function() {

    if (!navbar) return;

    navbar.classList.toggle("scrolled", window.scrollY > 40);

});


/* =========================================
   13. ACTIVE NAVIGATION LINK
========================================= */

const sections = document.querySelectorAll(
    "main section[id], footer[id]"
);

const navLinks = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navLinks.forEach(link => {

                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") === `#${entry.target.id}`
                        );

                    });

                }

            });

        },

        {
            rootMargin: "-35% 0px -55% 0px"
        }

    );

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

}


/* =========================================
   14. FOOTER YEAR
========================================= */

const footerYear = document.querySelector(".footer-bottom p");

if (footerYear) {

    footerYear.textContent =
        `© ${new Date().getFullYear()} Batik Heritage Archive. All Rights Reserved.`;

}


/* =========================================
   15. EVENT LISTENERS
========================================= */

if (searchInput) {
    searchInput.addEventListener("input", filterArchive);
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", filterArchive);
}

if (countryFilter) {
    countryFilter.addEventListener("change", filterArchive);
}


/* =========================================
   16. INITIALIZE WEBSITE
========================================= */

injectEnhancements();

createLightbox();

setupArchiveButtons();

displayRecords(archiveRecords);


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}
/* ==========================================
   BATIK HERITAGE ARCHIVE - ANIMATIONS
========================================== */

// Scroll reveal animation
document.addEventListener("DOMContentLoaded", function () {

    const revealElements = document.querySelectorAll(
        ".about-content, .section-heading, .collection-card, " +
        ".archive-item, .archive-card, .quote-section, " +
        ".detail-card, .archive-record, .document-record, " +
        ".video-record, .closing-content"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Navbar scroll effect
    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", function () {
        if (navbar) {
            navbar.classList.toggle("scrolled", window.scrollY > 50);
        }
    });

});
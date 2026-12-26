
/* ==================================================
   BATIK HERITAGE ARCHIVE
   ADMIN MANAGEMENT SYSTEM
   FULL CRUD + SAMPLE DATA

   MODULES:
   1. Archives
   2. Website Sources
   3. Collections
   4. Categories
================================================== */


/* =====================================
   1. LOCAL STORAGE
===================================== */

const STORAGE_KEYS = {
    archives: "batikArchives",
    sources: "batikSources",
    collections: "batikCollections",
    categories: "batikCategories"
};

function loadStorage(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key) || "[]");
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error("Unable to load local storage:", key, error);
        return [];
    }
}

let archives = loadStorage(STORAGE_KEYS.archives);
let sources = loadStorage(STORAGE_KEYS.sources);
let collections = loadStorage(STORAGE_KEYS.collections);
let categories = loadStorage(STORAGE_KEYS.categories);


/* =====================================
   2. SAVE DATA
===================================== */

function saveData() {
    try {
        localStorage.setItem(STORAGE_KEYS.archives, JSON.stringify(archives));
        localStorage.setItem(STORAGE_KEYS.sources, JSON.stringify(sources));
        localStorage.setItem(STORAGE_KEYS.collections, JSON.stringify(collections));
        localStorage.setItem(STORAGE_KEYS.categories, JSON.stringify(categories));

        return true;
    } catch (error) {
        console.error("Unable to save data:", error);
        alert("Unable to save data. Please check your browser storage.");
        return false;
    }
}


/* =====================================
   3. SAMPLE ARCHIVE DATA
===================================== */

if (archives.length === 0) {

    archives = [
        {
            id: "ARC001",
            title: "Traditional Malaysian Batik",
            type: "Image",
            country: "Malaysia",
            category: "Textile Heritage",
            status: "Published",
            sourceURL: "https://mybatik.org.my/"
        },
        {
            id: "ARC002",
            title: "Indonesian Batik Heritage",
            type: "Image",
            country: "Indonesia",
            category: "Textile Heritage",
            status: "Published",
            sourceURL: "https://ich.unesco.org/"
        },
        {
            id: "ARC003",
            title: "Batik Canting Process",
            type: "Image",
            country: "Malaysia",
            category: "Tools & Techniques",
            status: "Published",
            sourceURL: "https://kraftangan.gov.my/"
        },
        {
            id: "ARC004",
            title: "Mega Mendung Batik Motif",
            type: "Image",
            country: "Indonesia",
            category: "Motifs & Patterns",
            status: "Published",
            sourceURL: "https://ich.unesco.org/"
        },
        {
            id: "ARC005",
            title: "Batik Kelantan Traditional Design",
            type: "Image",
            country: "Malaysia",
            category: "Motifs & Patterns",
            status: "Published",
            sourceURL: "https://mybatik.org.my/"
        },
        {
            id: "ARC006",
            title: "Batik Terengganu Textile",
            type: "Image",
            country: "Malaysia",
            category: "Textile Heritage",
            status: "Published",
            sourceURL: "https://kraftangan.gov.my/"
        },
        {
            id: "ARC007",
            title: "UNESCO Indonesian Batik Documentation",
            type: "Document",
            country: "Indonesia",
            category: "Documentation",
            status: "Published",
            sourceURL: "https://ich.unesco.org/en/RL/indonesian-batik-00170"
        },
        {
            id: "ARC008",
            title: "Traditional Batik Sarung Kelantan",
            type: "Document",
            country: "Malaysia",
            category: "Textile Heritage",
            status: "Published",
            sourceURL: "https://kraftangan.gov.my/"
        },
        {
            id: "ARC009",
            title: "Batik Making Techniques",
            type: "Document",
            country: "Malaysia",
            category: "Tools & Techniques",
            status: "Published",
            sourceURL: "https://kraftangan.gov.my/"
        },
        {
            id: "ARC010",
            title: "Batik Heritage Research Documentation",
            type: "Document",
            country: "Malaysia",
            category: "Documentation",
            status: "Published",
            sourceURL: "https://mybatik.org.my/"
        },
        {
            id: "ARC011",
            title: "Traditional Batik Making Demonstration",
            type: "Video",
            country: "Malaysia",
            category: "Videos",
            status: "Published",
            sourceURL: "https://www.youtube.com/"
        },
        {
            id: "ARC012",
            title: "Indonesian Batik Production Process",
            type: "Video",
            country: "Indonesia",
            category: "Videos",
            status: "Published",
            sourceURL: "https://www.youtube.com/"
        }
    ];

    saveData();
}


/* =====================================
   4. SAMPLE WEBSITE SOURCES
===================================== */

if (sources.length === 0) {

    sources = [
        {
            id: "SRC001",
            name: "myBatik Malaysia",
            url: "https://mybatik.org.my/",
            country: "Malaysia"
        },
        {
            id: "SRC002",
            name: "UNESCO Intangible Cultural Heritage",
            url: "https://ich.unesco.org/en/RL/indonesian-batik-00170",
            country: "International"
        },
        {
            id: "SRC003",
            name: "Museum Batik Indonesia",
            url: "https://museum.kemenbud.go.id/",
            country: "Indonesia"
        },
        {
            id: "SRC004",
            name: "Kraftangan Malaysia",
            url: "https://kraftangan.gov.my/",
            country: "Malaysia"
        },
        {
            id: "SRC005",
            name: "Google Arts & Culture",
            url: "https://artsandculture.google.com/",
            country: "International"
        }
    ];

    saveData();
}


/* =====================================
   5. SAMPLE COLLECTIONS
===================================== */

if (collections.length === 0) {

    collections = [
        {
            id: "COL001",
            name: "Malaysian Batik Heritage",
            description: "A collection documenting traditional batik from Kelantan, Terengganu and other regions of Malaysia."
        },
        {
            id: "COL002",
            name: "Indonesian Batik Heritage",
            description: "A collection of Indonesian batik traditions, cultural history and heritage."
        },
        {
            id: "COL003",
            name: "Batik Tools & Techniques",
            description: "Resources about canting, wax application, dyeing and traditional batik-making techniques."
        },
        {
            id: "COL004",
            name: "Traditional Batik Motifs",
            description: "A collection of traditional patterns, motifs and decorative designs found in batik textiles."
        }
    ];

    saveData();
}


/* =====================================
   6. SAMPLE CATEGORIES
===================================== */

if (categories.length === 0) {

    categories = [
        {
            id: "CAT001",
            name: "History",
            description: "Historical background and development of traditional batik."
        },
        {
            id: "CAT002",
            name: "Motifs & Patterns",
            description: "Traditional batik motifs, patterns and their meanings."
        },
        {
            id: "CAT003",
            name: "Tools & Techniques",
            description: "Tools, materials and methods used in batik production."
        },
        {
            id: "CAT004",
            name: "Textile Heritage",
            description: "Traditional batik textiles, clothing and cultural practices."
        },
        {
            id: "CAT005",
            name: "Documentation",
            description: "Research papers, reports, articles and heritage documents."
        },
        {
            id: "CAT006",
            name: "Videos",
            description: "Audiovisual materials and demonstrations related to batik."
        }
    ];

    saveData();
}


/* =====================================
   7. HELPER FUNCTIONS
===================================== */

function generateID(prefix) {
    return prefix + Date.now().toString().slice(-7) +
        Math.floor(Math.random() * 100);
}


function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}


function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}


function safeURL(value) {
    try {
        const url = new URL(String(value).trim());

        if (url.protocol === "http:" || url.protocol === "https:") {
            return url.href;
        }

        return "";
    } catch {
        return "";
    }
}


function validateRequired(value, fieldName) {
    if (!String(value ?? "").trim()) {
        alert(fieldName + " cannot be empty.");
        return false;
    }

    return true;
}


function getPromptValue(message, defaultValue, fieldName) {
    const value = prompt(message, defaultValue);

    if (value === null) {
        return null;
    }

    if (!validateRequired(value, fieldName)) {
        return null;
    }

    return value.trim();
}


/* =====================================
   8. ADMIN NAVIGATION
===================================== */

function showSection(section) {

    document.querySelectorAll(".admin-section").forEach(item => {
        item.classList.remove("active");
    });

    const selectedSection = document.getElementById(section);

    if (selectedSection) {
        selectedSection.classList.add("active");
    }

    document.querySelectorAll(".nav-link[data-section]").forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.section === section
        );
    });

    const titles = {
        dashboard: "Dashboard",
        archives: "Manage Archives",
        sources: "Website Sources",
        collections: "Collections",
        categories: "Categories"
    };

    const title = titles[section] || "Dashboard";

    setText("pageTitle", title);
    setText("breadcrumbName", title.toUpperCase());

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =====================================
   9. DASHBOARD STATISTICS
===================================== */

function updateDashboard() {

    setText("totalArchives", archives.length);

    setText(
        "totalImages",
        archives.filter(item => item.type === "Image").length
    );

    setText(
        "totalDocuments",
        archives.filter(item => item.type === "Document").length
    );

    setText(
        "totalVideos",
        archives.filter(item => item.type === "Video").length
    );

    renderRecentRecords();
}


/* =====================================
   10. RECENT ARCHIVE RECORDS
===================================== */

function renderRecentRecords() {

    const table = document.getElementById("recentRecords");

    if (!table) return;

    if (archives.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="4" class="empty-state">
                    No archive records available.
                </td>
            </tr>
        `;
        return;
    }

    table.innerHTML = archives.slice(-5).reverse().map(item => `
        <tr>
            <td>${escapeHTML(item.title)}</td>
            <td>${escapeHTML(item.type)}</td>
            <td>${escapeHTML(item.country)}</td>
            <td>${escapeHTML(item.status)}</td>
        </tr>
    `).join("");
}


/* =====================================
   11. ARCHIVES - CREATE & UPDATE
===================================== */

function openArchiveForm(editID = null) {

    const existing = archives.find(item => item.id === editID);

    const title = getPromptValue(
        "Enter archive title:",
        existing ? existing.title : "",
        "Archive title"
    );

    if (title === null) return;

    const type = prompt(
        "Enter type: Image, Document or Video",
        existing ? existing.type : "Image"
    );

    if (type === null) return;

    const validTypes = ["Image", "Document", "Video"];

    const cleanType = validTypes.find(
        value => value.toLowerCase() === type.trim().toLowerCase()
    );

    if (!cleanType) {
        alert("Please enter Image, Document or Video.");
        return;
    }

    const country = getPromptValue(
        "Enter country:",
        existing ? existing.country : "Malaysia",
        "Country"
    );

    if (country === null) return;

    const category = getPromptValue(
        "Enter category:",
        existing ? existing.category : "",
        "Category"
    );

    if (category === null) return;

    const status = prompt(
        "Enter status: Published or Pending",
        existing ? existing.status : "Published"
    );

    if (status === null) return;

    const validStatuses = ["Published", "Pending"];

    const cleanStatus = validStatuses.find(
        value => value.toLowerCase() === status.trim().toLowerCase()
    );

    if (!cleanStatus) {
        alert("Please enter Published or Pending.");
        return;
    }

    const sourceURL = prompt(
        "Enter source URL:",
        existing ? existing.sourceURL : "https://"
    );

    if (sourceURL === null) return;

    if (!safeURL(sourceURL)) {
        alert("Please enter a valid HTTP or HTTPS source URL.");
        return;
    }

    if (existing) {

        Object.assign(existing, {
            title,
            type: cleanType,
            country,
            category,
            status: cleanStatus,
            sourceURL: sourceURL.trim()
        });

        alert("Archive record updated successfully!");

    } else {

        archives.push({
            id: generateID("ARC"),
            title,
            type: cleanType,
            country,
            category,
            status: cleanStatus,
            sourceURL: sourceURL.trim()
        });

        alert("New archive record added successfully!");
    }

    refreshAdmin();
}


/* =====================================
   12. ARCHIVES - READ
===================================== */

function renderArchives() {

    const table = document.getElementById("archiveTable");

    if (!table) return;

    if (archives.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="6" class="empty-state">
                    No archive records found.
                </td>
            </tr>
        `;
        return;
    }

    table.innerHTML = archives.map(item => `
        <tr>
            <td>${escapeHTML(item.id)}</td>
            <td>${escapeHTML(item.title)}</td>
            <td>${escapeHTML(item.type)}</td>
            <td>${escapeHTML(item.country)}</td>
            <td>${escapeHTML(item.category)}</td>
            <td>
                <button
                    class="action-btn edit"
                    onclick="openArchiveForm('${escapeHTML(item.id)}')">
                    Edit
                </button>

                <button
                    class="action-btn delete"
                    onclick="deleteArchive('${escapeHTML(item.id)}')">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");
}


/* =====================================
   13. ARCHIVES - DELETE
===================================== */

function deleteArchive(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this archive record?"
    );

    if (!confirmed) return;

    archives = archives.filter(item => item.id !== id);

    refreshAdmin();

    alert("Archive record deleted successfully.");
}


/* =====================================
   14. WEBSITE SOURCES - CREATE & UPDATE
===================================== */

function openSourceForm(editID = null) {

    const existing = sources.find(item => item.id === editID);

    const name = getPromptValue(
        "Enter website name:",
        existing ? existing.name : "",
        "Website name"
    );

    if (name === null) return;

    const url = prompt(
        "Enter website URL:",
        existing ? existing.url : "https://"
    );

    if (url === null) return;

    if (!safeURL(url)) {
        alert("Please enter a valid HTTP or HTTPS website URL.");
        return;
    }

    const country = getPromptValue(
        "Enter country:",
        existing ? existing.country : "Malaysia",
        "Country"
    );

    if (country === null) return;

    if (existing) {

        Object.assign(existing, {
            name,
            url: url.trim(),
            country
        });

        alert("Website source updated successfully!");

    } else {

        sources.push({
            id: generateID("SRC"),
            name,
            url: url.trim(),
            country
        });

        alert("Website source added successfully!");
    }

    refreshAdmin();
}


/* =====================================
   15. WEBSITE SOURCES - READ
===================================== */

function renderSources() {

    const table = document.getElementById("sourceTable");

    if (!table) return;

    if (sources.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="4" class="empty-state">
                    No website sources found.
                </td>
            </tr>
        `;
        return;
    }

    table.innerHTML = sources.map(item => {
        const url = safeURL(item.url);

        return `
            <tr>
                <td>${escapeHTML(item.name)}</td>

                <td>
                    ${
                        url
                            ? `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">Visit Website</a>`
                            : "Invalid URL"
                    }
                </td>

                <td>${escapeHTML(item.country)}</td>

                <td>
                    <button
                        class="action-btn edit"
                        onclick="openSourceForm('${escapeHTML(item.id)}')">
                        Edit
                    </button>

                    <button
                        class="action-btn delete"
                        onclick="deleteSource('${escapeHTML(item.id)}')">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    }).join("");
}


/* =====================================
   16. WEBSITE SOURCES - DELETE
===================================== */

function deleteSource(id) {

    if (!confirm("Delete this website source?")) return;

    sources = sources.filter(item => item.id !== id);

    refreshAdmin();

    alert("Website source deleted successfully.");
}


/* =====================================
   17. COLLECTIONS - CREATE & UPDATE
===================================== */

function openCollectionForm(editID = null) {

    const existing = collections.find(item => item.id === editID);

    const name = getPromptValue(
        "Enter collection name:",
        existing ? existing.name : "",
        "Collection name"
    );

    if (name === null) return;

    const description = getPromptValue(
        "Enter collection description:",
        existing ? existing.description : "",
        "Collection description"
    );

    if (description === null) return;

    if (existing) {

        Object.assign(existing, {
            name,
            description
        });

        alert("Collection updated successfully!");

    } else {

        collections.push({
            id: generateID("COL"),
            name,
            description
        });

        alert("Collection added successfully!");
    }

    refreshAdmin();
}


/* =====================================
   18. COLLECTIONS - READ
===================================== */

function renderCollections() {

    const table = document.getElementById("collectionTable");

    if (!table) return;

    if (collections.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="3" class="empty-state">
                    No collections found.
                </td>
            </tr>
        `;
        return;
    }

    table.innerHTML = collections.map(item => `
        <tr>
            <td>${escapeHTML(item.name)}</td>

            <td>${escapeHTML(item.description)}</td>

            <td>
                <button
                    class="action-btn edit"
                    onclick="openCollectionForm('${escapeHTML(item.id)}')">
                    Edit
                </button>

                <button
                    class="action-btn delete"
                    onclick="deleteCollection('${escapeHTML(item.id)}')">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");
}


/* =====================================
   19. COLLECTIONS - DELETE
===================================== */

function deleteCollection(id) {

    if (!confirm("Delete this collection?")) return;

    collections = collections.filter(item => item.id !== id);

    refreshAdmin();

    alert("Collection deleted successfully.");
}


/* =====================================
   20. CATEGORIES - CREATE & UPDATE
===================================== */

function openCategoryForm(editID = null) {

    const existing = categories.find(item => item.id === editID);

    const name = getPromptValue(
        "Enter category name:",
        existing ? existing.name : "",
        "Category name"
    );

    if (name === null) return;

    const description = getPromptValue(
        "Enter category description:",
        existing ? existing.description : "",
        "Category description"
    );

    if (description === null) return;

    if (existing) {

        Object.assign(existing, {
            name,
            description
        });

        alert("Category updated successfully!");

    } else {

        categories.push({
            id: generateID("CAT"),
            name,
            description
        });

        alert("Category added successfully!");
    }

    refreshAdmin();
}


/* =====================================
   21. CATEGORIES - READ
===================================== */

function renderCategories() {

    const table = document.getElementById("categoryTable");

    if (!table) return;

    if (categories.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="3" class="empty-state">
                    No categories found.
                </td>
            </tr>
        `;
        return;
    }

    table.innerHTML = categories.map(item => `
        <tr>
            <td>${escapeHTML(item.name)}</td>

            <td>${escapeHTML(item.description)}</td>

            <td>
                <button
                    class="action-btn edit"
                    onclick="openCategoryForm('${escapeHTML(item.id)}')">
                    Edit
                </button>

                <button
                    class="action-btn delete"
                    onclick="deleteCategory('${escapeHTML(item.id)}')">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");
}


/* =====================================
   22. CATEGORIES - DELETE
===================================== */

function deleteCategory(id) {

    if (!confirm("Delete this category?")) return;

    categories = categories.filter(item => item.id !== id);

    refreshAdmin();

    alert("Category deleted successfully.");
}


/* =====================================
   23. REFRESH ADMIN
===================================== */

function refreshAdmin() {

    saveData();

    renderArchives();
    renderSources();
    renderCollections();
    renderCategories();

    updateDashboard();
}


/* =====================================
   24. INITIALIZE ADMIN SYSTEM
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll(".nav-link[data-section]").forEach(link => {

        link.addEventListener("click", function (event) {
            event.preventDefault();
            showSection(this.dataset.section);
        });

    });

    refreshAdmin();

    showSection("dashboard");

});

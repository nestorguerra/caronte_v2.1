/**
 * Dashboard Logic
 */

const AUTH_KEY = 'caronte_auth_token';

// Questions Configuration
const QUESTIONS = [
    // Bloque 1: Identidad y Autoengaño
    "Si pudieras borrar un solo recuerdo de tu vida para siempre, ¿cuál elegirías y por qué?",
    "¿Cuál es la mentira más grande que te cuentas a ti mismo cada día para poder levantarte?",
    "¿En qué te pareces a tus padres, aunque juraste que nunca serías como ellos?",
    "¿Qué rasgo de tu personalidad defiendes como 'auténtico' pero en realidad es solo un mecanismo de defensa?",
    "Si te encontraras con tu yo de 8 años, ¿qué es lo que más le decepcionaría de ti?",
    "¿Qué es lo que la gente piensa de ti que es totalmente falso, pero que no te molestas en corregir?",
    "¿Cuál es el defecto que más odias en los demás, pero que secretamente sabes que tú también tienes?",
    "Si nadie pudiera juzgarte (ni ahora ni nunca), ¿qué harías diferente con tu vida hoy mismo?",
    "¿Qué es lo que más te asusta de envejecer: la irrelevancia o la soledad?",
    "¿Quién eres cuando nadie te mira?",

    // Bloque 2: Relaciones y Vínculos
    "¿Quién es la persona a la que más has decepcionado en tu vida?",
    "¿A quién deberías haber pedido perdón hace años y nunca lo hiciste?",
    "¿Qué relación mantienes por inercia o miedo a la soledad, aunque sabes que está muerta?",
    "¿Cuál es la conversación que estás evitando tener con tu pareja (o familia) porque sabes que lo cambiaría todo?",
    "¿De qué amigo te has alejado sin dar explicaciones y por qué?",
    "¿Qué es lo más cruel que le has dicho a alguien que amabas?",
    "¿Alguna vez has amado a alguien más de lo que te amabas a ti mismo? ¿Te arrepientes?",
    "¿Qué secreto sobre ti destruiría tu relación más importante si saliera a la luz?",
    "¿A quién envidias en secreto y qué tienen ellos que tú sientes que te falta?",
    "Si murieras mañana, ¿quién se sentiría aliviado (aunque sea un poco)?",

    // Bloque 3: Carrera y Ambición
    "¿Estás haciendo lo que amas o simplemente lo que te da validación y dinero?",
    "¿Qué oportunidad no tomaste por miedo y que hoy, años después, todavía te duele?",
    "¿Cuánto de tu éxito profesional es talento y cuánto es suerte?",
    "¿Si el dinero no importara, seguirías haciendo lo que haces hoy?",
    "¿Qué proyecto o sueño mataste antes de empezar porque 'no era realista'?",
    "¿Te sientes un impostor en tu trabajo? ¿Por qué crees que tarde o temprano te descubrirán?",
    "¿Qué sacrificarías hoy para garantizar un éxito masivo en 10 años? ¿Tu salud? ¿Tu familia?",
    "¿Cuál es la crítica profesional que has recibido que más te dolió porque sabías que era cierta?",
    "¿Prefieres ser respetado o querido en tu trabajo?",
    "¿Qué legado dejarás si sigues exactamente el mismo camino que llevas hoy?",

    // Bloque 4: El Futuro y la Muerte
    "¿Qué es lo único que te impide ser completamente feliz ahora mismo?",
    "Si te dijeran que te queda un año de vida, ¿qué cambiarías radicalmente hoy?",
    "¿Cómo te gustaría ser recordado en una sola frase?",
    "¿Qué le dirías a tu yo de hace 10 años que te haría llorar?",
    "¿Qué es lo que más te duele de pensar en tu propia muerte?",
    "¿Crees que has vivido suficiente para morir tranquilo hoy?",
    "¿Qué es lo que nunca has hecho por miedo al fracaso?",
    "¿Qué lección te ha costado más sangre, sudor y lágrimas aprender?",
    "Si pudieras ver tu futuro, ¿qué es lo único que NO querrías ver?",
    "¿Estás viviendo tu vida o la vida que otros esperan de ti?"
];

class Dashboard {
    constructor() {
        this.session = this.checkAuth();
        if (!this.session) return; // Stop initialization if auth failed (redirecting...)

        // Emergency Global Expose - Critical for inline HTML events
        window.dashboardInstance = this;
        console.log('Dashboard Instance Globally Exposed:', window.dashboardInstance);

        this.profileKey = `caronte_profile_${this.session.user}`;
        this.answersKey = `caronte_answers_${this.session.user}`;
        this.profileKey = `caronte_profile_${this.session.user}`;
        this.answersKey = `caronte_answers_${this.session.user}`;
        this.formatKey = `caronte_format_${this.session.user}`;
        this.booksKey = `caronte_books_${this.session.user}`;

        this.init();
    }

    checkAuth() {
        try {
            const stored = localStorage.getItem(AUTH_KEY);
            // Emergency Bypass: If no session, create a fake one to keep UX alive
            if (!stored) {
                console.warn('No session found. Using Demo Fallback.');
                return { user: 'demo@caronte.com', token: 'demo_token' };
            }

            let session = JSON.parse(stored);
            if (!session || !session.token) {
                console.warn('Invalid session. Using Demo Fallback.');
                return { user: 'demo@caronte.com', token: 'demo_token' };
            }
            return session;
        } catch (e) {
            console.warn('Auth check failed:', e);
            // Fallback instead of redirect
            return { user: 'demo@caronte.com', token: 'demo_token' };
        }
    }

    init() {
        // Load initial data
        this.loadProfile();
        this.renderQuestions();
        this.loadAnswers();
        this.loadAnswers();
        this.loadFormat();
        this.loadBooks();

        // Update Sidebar Mini Profile
        document.getElementById('mini-email').textContent = this.session.user;

        // Set Default Tab
        this.switchTab('profile'); // Default
    }

    // --- Navigation ---
    switchTab(tabId) {
        // Hide all sections
        document.querySelectorAll('.section-content').forEach(el => el.classList.remove('active'));
        document.querySelectorAll('.nav-btn').forEach(el => el.classList.remove('active'));

        // Show selected section
        const section = document.getElementById(`${tabId}-section`);
        if (section) section.classList.add('active');

        // Update Nav Button
        // Find the button that calls this tabId
        const buttons = document.querySelectorAll('.nav-btn');
        buttons.forEach(btn => {
            const onclick = btn.getAttribute('onclick');
            if (onclick && onclick.includes(`'${tabId}'`)) {
                btn.classList.add('active');
            }
        });
    }

    // --- Profile Logic ---
    loadProfile() {
        const profile = JSON.parse(localStorage.getItem(this.profileKey) || '{}');

        // New Fields
        if (profile.bio) document.getElementById('p-bio').value = profile.bio;
        if (profile.website) document.getElementById('p-website').value = profile.website;
        if (profile.location) document.getElementById('p-location').value = profile.location;
        if (profile.gender) document.getElementById('p-gender').value = profile.gender;
        if (profile.education) document.getElementById('p-education').value = profile.education;
        if (profile.interests) document.getElementById('p-interests').value = profile.interests;
        if (profile.goal) document.getElementById('p-goal').value = profile.goal;
        if (profile.motto) document.getElementById('p-motto').value = profile.motto;

        // Original Fields
        if (profile.name) document.getElementById('p-name').value = profile.name;
        if (profile.age) document.getElementById('p-age').value = profile.age;
        if (profile.job) document.getElementById('p-job').value = profile.job;
        if (profile.city) document.getElementById('p-city').value = profile.city;

        if (profile.photo) {
            document.getElementById('profile-img-preview').src = profile.photo;
            document.getElementById('mini-avatar').src = profile.photo;
        }

        if (profile.name) {
            document.getElementById('mini-name').textContent = profile.name;
            const bookAuthor = document.getElementById('book-author-name');
            if (bookAuthor) bookAuthor.textContent = profile.name;
        }
    }

    handlePhotoUpload(input) {
        if (input.files && input.files[0]) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const base64 = e.target.result;
                document.getElementById('profile-img-preview').src = base64;
                // Save temporarily to state or just wait for save button?
                // For better UX, let's keep it in visual state but not save to LS until "Guardar"
                // ...Actually, storing base64 in LS can be large. Let's do it on save.
                this.tempPhoto = base64;
            };
            reader.readAsDataURL(input.files[0]);
        }
    }

    saveProfile(e) {
        e.preventDefault();
        const profile = {
            // New Fields
            bio: document.getElementById('p-bio').value,
            website: document.getElementById('p-website').value,
            location: document.getElementById('p-location').value,
            gender: document.getElementById('p-gender').value,
            education: document.getElementById('p-education').value,
            interests: document.getElementById('p-interests').value,
            goal: document.getElementById('p-goal').value,
            motto: document.getElementById('p-motto').value,

            // Original Fields
            name: document.getElementById('p-name').value,
            age: document.getElementById('p-age').value,
            job: document.getElementById('p-job').value,
            city: document.getElementById('p-city').value,
            photo: this.tempPhoto || document.getElementById('profile-img-preview').src
        };

        // Don't save placeholder URL
        if (profile.photo.includes('via.placeholder')) {
            // Keep existing photo if not changed
            const existing = JSON.parse(localStorage.getItem(this.profileKey) || '{}');
            profile.photo = existing.photo || '';
        }

        localStorage.setItem(this.profileKey, JSON.stringify(profile));

        // Update UI
        document.getElementById('mini-name').textContent = profile.name || 'Usuario';
        if (profile.photo) document.getElementById('mini-avatar').src = profile.photo;
        const bookAuthor = document.getElementById('book-author-name');
        if (bookAuthor) bookAuthor.textContent = profile.name || 'Usuario';

        // Button feedback - turn green like other save buttons
        const btn = e.target.querySelector('.save-btn') || e.submitter;
        if (btn) {
            const originalText = btn.innerText;
            btn.innerText = '✓ Guardado';
            btn.style.background = '#2a7d4e'; // Success green

            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = ''; // Reset to default (gold)
            }, 2000);
        }
    }

    // --- Format Logic ---
    loadFormat() {
        const format = JSON.parse(localStorage.getItem(this.formatKey) || '{}');
        // Visual
        if (format.index) document.getElementById('f-index').value = format.index;
        if (format.font) document.getElementById('f-font').value = format.font;
        if (format.size) document.getElementById('f-size').value = format.size;
        if (format.lineHeight) document.getElementById('f-line-height').value = format.lineHeight;
        if (format.margins) document.getElementById('f-margins').value = format.margins;
        if (format.paper) document.getElementById('f-paper').value = format.paper;
        if (format.caps) document.getElementById('f-caps').value = format.caps;
        // Narrative
        if (format.voice) document.getElementById('f-voice').value = format.voice;
        if (format.tense) document.getElementById('f-tense').value = format.tense;
        if (format.tone) document.getElementById('f-tone').value = format.tone;
        if (format.language) document.getElementById('f-language').value = format.language;
        if (format.pacing) document.getElementById('f-pacing').value = format.pacing;
        if (format.detail) document.getElementById('f-detail').value = format.detail;
    }

    saveFormat(e) {
        e.preventDefault();
        const format = {
            // Visual
            index: document.getElementById('f-index').value,
            font: document.getElementById('f-font').value,
            size: document.getElementById('f-size').value,
            lineHeight: document.getElementById('f-line-height').value,
            margins: document.getElementById('f-margins').value,
            paper: document.getElementById('f-paper').value,
            caps: document.getElementById('f-caps').value,
            // Narrative
            voice: document.getElementById('f-voice').value,
            tense: document.getElementById('f-tense').value,
            tone: document.getElementById('f-tone').value,
            language: document.getElementById('f-language').value,
            pacing: document.getElementById('f-pacing').value,
            detail: document.getElementById('f-detail').value
        };

        localStorage.setItem(this.formatKey, JSON.stringify(format));

        // Button feedback
        const btn = e.target.querySelector('.save-btn') || e.submitter;
        if (btn) {
            const originalText = btn.innerText;
            btn.innerText = '✓ Guardado';
            btn.style.background = '#2a7d4e'; // Success green

            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = ''; // Reset to default (gold)
            }, 2000);
        }
    }

    // --- Book Logic ---
    toRoman(num) {
        if (num < 1) return "";
        const lookup = { M: 1000, CM: 900, D: 500, CD: 400, C: 100, XC: 90, L: 50, XL: 40, X: 10, IX: 9, V: 5, IV: 4, I: 1 };
        let roman = '';
        for (let i in lookup) {
            while (num >= lookup[i]) {
                roman += i;
                num -= lookup[i];
            }
        }
        return roman;
    }

    loadBooks() {
        const stored = localStorage.getItem(this.booksKey);
        if (stored) {
            this.books = JSON.parse(stored);
        } else {
            // Default Start
            this.books = [
                { id: 1, title: 'Caronte I', status: 'ready', type: 'book' },
                { id: 'new', title: '+ Nuevo', type: 'add' }
            ];
            localStorage.setItem(this.booksKey, JSON.stringify(this.books));
        }

        this.renderBookTabs();
        this.switchBook(1); // Default to first book
    }

    renderBookTabs() {
        const container = document.getElementById('book-tabs');
        if (!container) return;
        container.innerHTML = '';

        this.books.forEach(book => {
            const btn = document.createElement('button');
            btn.className = `book-tab ${book.type === 'add' ? 'add-new' : ''}`;
            btn.textContent = book.title;
            btn.onclick = () => {
                if (book.type === 'add') {
                    this.addNewBook();
                } else {
                    this.switchBook(book.id);
                }
            };
            if (this.currentBookId === book.id) btn.classList.add('active');
            container.appendChild(btn);
        });
    }

    switchBook(bookId) {
        this.currentBookId = bookId;

        // Update Tabs UI
        document.querySelectorAll('.book-tab').forEach(btn => btn.classList.remove('active'));
        const tabs = document.getElementById('book-tabs').children;
        this.books.forEach((book, index) => {
            if (book.id === bookId && tabs[index]) tabs[index].classList.add('active');
        });

        // Loop to find the book
        const book = this.books.find(b => b.id === bookId);
        if (book) this.renderBookContent(book);
    }

    addNewBook() {
        const newId = Date.now();
        const newBook = {
            id: newId,
            title: `Caronte ${this.toRoman(this.books.length)}`,
            status: 'ready',
            type: 'book'
        };

        // Insert before the last element (which is "+ Nuevo")
        this.books.splice(this.books.length - 1, 0, newBook);
        localStorage.setItem(this.booksKey, JSON.stringify(this.books));

        this.renderBookTabs();
        this.switchBook(newId);
    }

    deleteBook(bookId) {
        if (confirm('¿Estás seguro de que quieres borrar este libro? Esta acción no se puede deshacer.')) {
            this.books = this.books.filter(b => b.id !== bookId);

            // Re-index titles to maintain "Caronte I, II, III..." sequence
            let romanCount = 1;
            this.books.forEach(b => {
                if (b.type === 'book') {
                    if (romanCount === 1) {
                        b.title = 'Caronte I';
                    } else {
                        b.title = `Caronte ${this.toRoman(romanCount)}`;
                    }
                    romanCount++;
                }
            });

            localStorage.setItem(this.booksKey, JSON.stringify(this.books));
            this.renderBookTabs();
            this.switchBook(1); // Go back to main
        }
    }

    renderBookContent(book) {
        const container = document.getElementById('book-content-display');
        if (!container) return;

        if (book.status === 'empty') {
            container.innerHTML = `
                <div class="book-display" style="padding: 40px 0; opacity: 0.6;">
                    <div style="border: 2px dashed var(--gray-mid); width: 200px; height: 300px; margin: 0 auto 24px; display: flex; align-items: center; justify-content: center; border-radius: 4px;">
                        <span style="color: var(--gray-text);">Portada Pendiente</span>
                    </div>
                    <h3 style="font-size:24px; margin-bottom:16px; font-family:'Playfair Display', serif;">${book.title}</h3>
                    <p style="color:var(--gray-text); margin-bottom:24px;">Este libro está listo para ser escrito.</p>
                    ${book.id !== 1 ? `<button onclick="deleteBook(${book.id})" style="color: #cf6679; background: none; border: 1px solid #cf6679; padding: 8px 16px; border-radius: 4px; cursor: pointer;">Eliminar Libro</button>` : ''}
                </div>
            `;
            return;
        }

        // Default 'ready' state
        container.innerHTML = `
            <div class="book-display">
                <div class="book-realistic" style="margin-bottom: 0;">
                    <img src="book-open.png" alt="Libro Caronte Abierto" class="book-bg-image">
                </div>

                <h3 style="font-size:32px; margin-top: 4px; margin-bottom:12px; font-family:'Playfair Display', serif;">Tu yo futuro te ha escrito. Aquí tienes tu ${book.title}.</h3>
                <p style="color:var(--gray-text); max-width:600px; margin-bottom:40px; font-size:18px;">
                    Hemos procesado tus respuestas (bueno, las simuladas por ahora).
                    Aquí tienes el resultado final de tu experiencia.
                </p>

                <div class="download-actions" style="display: flex; gap: 16px; justify-content: center; margin-top: 24px;">
                    <a href="#" class="download-btn" onclick="downloadPDF(event)">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:24px">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                            <polyline points="7 10 12 15 17 10"></polyline>
                            <line x1="12" y1="15" x2="12" y2="3"></line>
                        </svg>
                        PDF
                    </a>
                    <a href="#" class="download-btn" onclick="downloadEPUB(event)">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:24px">
                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                        </svg>
                        ePub
                    </a>
                </div>

                <div style="margin-top: 40px; text-align: center;">
                    <button onclick="deleteBook(${book.id})" style="color: #cf6679; background: none; border: 1px solid #cf6679; padding: 8px 16px; border-radius: 4px; cursor: pointer; font-size: 14px; opacity: 0.8;">Eliminar Libro</button>
                </div>
            </div>
        `;
    }

    // --- Interview Logic ---
    renderQuestions() {
        const container = document.getElementById('questions-container');
        container.innerHTML = '';

        QUESTIONS.forEach((q, index) => {
            const html = `
                <div class="question-card">
                    <div class="question-title">Pregunta ${index + 1} / ${QUESTIONS.length}</div>
                    <div class="question-text">${q}</div>
                    <textarea class="answer-area" id="q-${index}" 
                        oninput="autoSaveAnswer(${index})" 
                        placeholder="Escribe tu respuesta aquí..."></textarea>
                </div>
            `;
            container.innerHTML += html;
        });
    }

    loadAnswers() {
        const answers = JSON.parse(localStorage.getItem(this.answersKey) || '{}');
        Object.keys(answers).forEach(key => {
            const el = document.getElementById(`q-${key}`);
            if (el) el.value = answers[key];
        });
    }

    autoSaveAnswer(index) {
        const val = document.getElementById(`q-${index}`).value;
        const answers = JSON.parse(localStorage.getItem(this.answersKey) || '{}');
        answers[index] = val;
        localStorage.setItem(this.answersKey, JSON.stringify(answers));
    }
    saveInterview() {
        // Answers are already auto-saved, but we show a success feedback to reassure user
        // We could force a save here if we weren't doing auto-save, but auto-save is better.
        // Just show the "Saved" toast/message.

        // Let's create a temporary toast if it doesn't exist, or reuse the profile one if visible?
        // Better to have a dedicated feedback for interview.

        const btn = document.activeElement; // The button clicked
        const originalText = btn.innerText;

        // Show loading/success state on button itself
        btn.innerText = '✓ Guardado';
        btn.style.background = '#2a7d4e'; // Success green

        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = ''; // Reset to default (gold)
        }, 2000);
    }

    generatePDF(e) {
        e.preventDefault();

        // VIP User Check
        if (this.session.user === 'nestor.guerra@gmail.com') {
            const link = document.createElement('a');
            link.href = 'caronte.pdf';
            link.download = 'caronte.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            return;
        }

        // Ensure jsPDF is loaded
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4'
        });

        // Background (Deep Black)
        doc.setFillColor(10, 10, 11); // #0A0A0B
        doc.rect(0, 0, 210, 297, 'F');

        // Font Setup (Standard serif as fallback)
        doc.setFont("times", "roman");

        // Title: CARONTE
        doc.setTextColor(201, 169, 98); // #C9A962 (Gold)
        doc.setFontSize(40);
        doc.text("CARONTE", 105, 120, { align: "center" });

        // Author Name
        const profile = JSON.parse(localStorage.getItem(this.profileKey) || '{}');
        const name = profile.name || "Usuario";

        doc.setFontSize(16);
        doc.setTextColor(245, 245, 243); // #F5F5F3 (White Warm)
        doc.text(name.toUpperCase(), 105, 140, { align: "center" });

        // Footer / Subtitle
        doc.setFontSize(10);
        doc.setTextColor(160, 160, 168); // #A0A0A8 (Gray Text)
        doc.text("EDICIÓN PERSONALIZADA", 105, 250, { align: "center" });

        // Save
        doc.save("portada_caronte.pdf");
    }
    async generateEPUB(e) {
        e.preventDefault();

        // VIP User Check
        if (this.session.user === 'nestor.guerra@gmail.com') {
            const link = document.createElement('a');
            link.href = 'caronte.epub';
            link.download = 'caronte.epub';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            return;
        }

        const zip = new JSZip();

        // 1. Mimetype (must be first, no compression)
        zip.file("mimetype", "application/epub+zip", { compression: "STORE" });

        // 2. Container.xml
        zip.folder("META-INF").file("container.xml", `<?xml version="1.0"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
    <rootfiles>
        <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
    </rootfiles>
</container>`);

        // 3. User Data
        const profile = JSON.parse(localStorage.getItem(this.profileKey) || '{}');
        const name = profile.name || "Usuario";

        // 4. Content.opf
        const opfContent = `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="BookId" version="3.0">
    <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
        <dc:title>Caronte: Edición Personalizada</dc:title>
        <dc:creator>${name}</dc:creator>
        <dc:language>es</dc:language>
        <dc:identifier id="BookId">urn:uuid:caronte-user-${Date.now()}</dc:identifier>
    </metadata>
    <manifest>
        <item id="cover" href="cover.xhtml" media-type="application/xhtml+xml"/>
        <item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>
    </manifest>
    <spine toc="ncx">
        <itemref idref="cover"/>
    </spine>
</package>`;

        // 5. TOC.ncx
        const ncxContent = `<?xml version="1.0" encoding="UTF-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
    <head><meta name="dtb:uid" content="urn:uuid:caronte-user"/></head>
    <docTitle><text>Caronte</text></docTitle>
    <navMap>
        <navPoint id="navPoint-1" playOrder="1">
            <navLabel><text>Portada</text></navLabel>
            <content src="cover.xhtml"/>
        </navPoint>
    </navMap>
</ncx>`;

        // 6. Cover XHTML
        const coverContent = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
    <title>Caronte</title>
    <style>
        body { background-color: #0A0A0B; color: #F5F5F3; font-family: serif; text-align: center; height: 100vh; display: flex; flex-direction: column; justify-content: center; }
        h1 { color: #C9A962; font-size: 3em; margin-bottom: 0.5em; }
        h2 { font-size: 1.5em; font-weight: normal; }
        p { color: #A0A0A8; margin-top: 2em; font-size: 0.8em; }
    </style>
</head>
<body>
    <h1>CARONTE</h1>
    <h2>${name}</h2>
    <p>EDICIÓN PERSONALIZADA</p>
</body>
</html>`;

        const oebps = zip.folder("OEBPS");
        oebps.file("content.opf", opfContent);
        oebps.file("toc.ncx", ncxContent);
        oebps.file("cover.xhtml", coverContent);

        // Generate
        const blob = await zip.generateAsync({ type: "blob" });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = "portada_caronte.epub";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// Global functions for HTML events
// Global functions for HTML events
let dashboardInstance; // Renamed to avoid confusion with class name

// JS for Sidebar
// JS for Sidebar
window.toggleSidebar = function () {
    console.log('Toggle Sidebar clicked');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    if (sidebar && overlay) {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('active');
    }
}

// Close sidebar when clicking a link on mobile
window.switchTab = function (tabId) {
    if (dashboardInstance) dashboardInstance.switchTab(tabId);
}

// Global book functions
window.switchBook = function (bookId) {
    if (dashboardInstance) dashboardInstance.switchBook(bookId);
}
window.deleteBook = function (bookId) {
    if (dashboardInstance) dashboardInstance.deleteBook(bookId);
}
window.deleteBook = function (bookId) {
    if (dashboardInstance) dashboardInstance.deleteBook(bookId);
}

window.handlePhotoUpload = function (input) { if (dashboardInstance) dashboardInstance.handlePhotoUpload(input); }
window.saveProfile = function (e) { if (dashboardInstance) dashboardInstance.saveProfile(e); }
window.saveFormat = function (e) { if (dashboardInstance) dashboardInstance.saveFormat(e); }
window.saveInterview = function () { if (dashboardInstance) dashboardInstance.saveInterview(); }
window.downloadPDF = function (e) { if (dashboardInstance) dashboardInstance.generatePDF(e); }
window.downloadEPUB = function (e) { if (dashboardInstance) dashboardInstance.generateEPUB(e); }
window.autoSaveAnswer = function (index) { if (dashboardInstance) dashboardInstance.autoSaveAnswer(index); }

window.logout = function () {
    localStorage.removeItem(AUTH_KEY);
    window.location.href = 'index.html';
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded - Initializing Dashboard');
    try {
        dashboardInstance = new Dashboard();
        console.log('Dashboard initialized:', dashboardInstance);
    } catch (e) {
        console.error('Error constructing Dashboard:', e);
    }

    // FALLBACK: If no questions were rendered, render them directly
    const container = document.getElementById('questions-container');
    if (container && container.querySelectorAll('.question-card').length === 0) {
        console.log('Fallback: Rendering questions directly');
        QUESTIONS.forEach((q, index) => {
            const html = `
                <div class="question-card">
                    <div class="question-title">Pregunta ${index + 1} / ${QUESTIONS.length}</div>
                    <div class="question-text">${q}</div>
                    <textarea class="answer-area" id="q-${index}" 
                        oninput="autoSaveAnswer(${index})" 
                        placeholder="Escribe tu respuesta aquí..."></textarea>
                </div>
            `;
            container.innerHTML += html;
        });

        // Load any saved answers
        const savedAnswers = JSON.parse(localStorage.getItem('caronte_answers_demo@caronte.com') || '{}');
        Object.keys(savedAnswers).forEach(key => {
            const el = document.getElementById(`q-${key}`);
            if (el) el.value = savedAnswers[key];
        });
    }
});

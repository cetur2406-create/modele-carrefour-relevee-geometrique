/**
 * App.js - Application principale
 * Orchestration et gestion des événements
 */

class CarrefourApp {
    constructor() {
        this.carrefour = null;
        this.analysis = null;
        this.renderer = null;
        this.init();
    }

    // Initialisation
    init() {
        this.setupEventListeners();
        this.loadPreset('carrefour28');
    }

    // Configuration des événements
    setupEventListeners() {
        // Upload
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('fileInput');

        uploadArea.addEventListener('click', () => fileInput.click());
        uploadArea.addEventListener('dragover', (e) => this.handleDragOver(e));
        uploadArea.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        uploadArea.addEventListener('drop', (e) => this.handleFileDrop(e));

        // Ajouter branche
        document.getElementById('addBranchBtn').addEventListener('click', () => this.addBranchField());

        // Analyser
        document.getElementById('analyzeBtn').addEventListener('click', () => this.handleAnalyze());

        // Résultats
        document.getElementById('downloadBtn')?.addEventListener('click', () => this.downloadSchema());
        document.getElementById('printBtn')?.addEventListener('click', () => this.printSchema());
        document.getElementById('resetBtn')?.addEventListener('click', () => this.reset());

        // Type de carrefour change
        document.getElementById('carrefourType').addEventListener('change', (e) => {
            if (e.target.value !== 'auto') {
                this.carrefour.type = e.target.value;
            }
        });
    }

    // Ajouter un champ de branche
    addBranchField() {
        const container = document.getElementById('branchesInput');
        const index = container.children.length;
        const id = Date.now() + Math.random();

        const directions = ['N', 'E', 'S', 'O', 'NE', 'SE', 'SO', 'NO'];
        const dir = directions[index % directions.length];

        const html = `
            <div class="branch-item" data-id="${id}">
                <div>
                    <label>Direction:</label>
                    <select class="branch-direction">
                        ${directions.map(d => `<option value="${d}" ${d === dir ? 'selected' : ''}>${DIRECTIONS[d]}</option>`).join('')}
                    </select>
                </div>
                <div>
                    <label>Distance (m):</label>
                    <input type="number" class="branch-distance" step="0.1" min="0" placeholder="0.0">
                </div>
                <button type="button" class="btn-remove" onclick="app.removeBranchField('${id}')">✕</button>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
    }

    // Supprimer un champ de branche
    removeBranchField(id) {
        const el = document.querySelector(`[data-id="${id}"]`);
        if (el) el.remove();
    }

    // Gérer l'analyse
    handleAnalyze() {
        // Créer le carrefour
        const name = document.getElementById('carrefourName').value || 'Carrefour';
        const type = document.getElementById('carrefourType').value;

        this.carrefour = new CarrefourData(name, type);

        // Ajouter les branches
        const branchItems = document.querySelectorAll('.branch-item');
        if (branchItems.length === 0) {
            alert('Veuillez ajouter au moins une branche');
            return;
        }

        branchItems.forEach(item => {
            const direction = item.querySelector('.branch-direction')?.value || 'N';
            const distance = parseFloat(item.querySelector('.branch-distance')?.value || 0);
            this.carrefour.addBranch(direction, distance);
        });

        // Analyser
        const analyzer = new CarrefourAnalyzer(this.carrefour);
        const validation = analyzer.validate();

        if (!validation.valid) {
            alert('Erreurs:\n' + validation.errors.join('\n'));
            return;
        }

        this.analysis = analyzer.analyze();

        // Afficher les résultats
        this.displayResults();
    }

    // Afficher les résultats
    displayResults() {
        const resultsSection = document.getElementById('resultsSection');
        resultsSection.style.display = 'block';

        // Info boxes
        document.getElementById('classification').textContent = this.analysis.type;
        document.getElementById('branchCount').textContent = this.analysis.branchCount;
        document.getElementById('totalDistance').textContent = this.analysis.totalDistance + ' m';

        // Tableau des branches
        const tbody = document.getElementById('branchesTableBody');
        tbody.innerHTML = this.analysis.branches.map(branch => `
            <tr>
                <td>${branch.customName || branch.direction}</td>
                <td>${branch.distance} m</td>
                <td>${branch.direction}</td>
            </tr>
        `).join('');

        // Rendu graphique
        this.renderer = new CarrefourRenderer('schemaCanvas', this.analysis);
        this.renderer.render();

        // Scroll vers les résultats
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }

    // Télécharger le schéma
    downloadSchema() {
        if (this.renderer) {
            this.renderer.downloadAsPNG('carrefour_' + this.carrefour.name + '.png');
        }
    }

    // Imprimer le schéma
    printSchema() {
        if (this.renderer) {
            this.renderer.print();
        }
    }

    // Réinitialiser
    reset() {
        location.reload();
    }

    // Charger un preset
    loadPreset(presetName) {
        if (PRESET_CARREFOURS[presetName]) {
            const preset = PRESET_CARREFOURS[presetName]();
            document.getElementById('carrefourName').value = preset.name;
            document.getElementById('carrefourType').value = preset.type;

            // Remplir les branches
            const container = document.getElementById('branchesInput');
            container.innerHTML = '';

            preset.branches.forEach(branch => {
                const id = Date.now() + Math.random();
                const html = `
                    <div class="branch-item" data-id="${id}">
                        <div>
                            <label>Direction:</label>
                            <select class="branch-direction">
                                ${Object.entries(DIRECTIONS).map(([key, val]) => `<option value="${key}" ${key === branch.direction ? 'selected' : ''}>${val}</option>`).join('')}
                            </select>
                        </div>
                        <div>
                            <label>Distance (m):</label>
                            <input type="number" class="branch-distance" step="0.1" min="0" value="${branch.distance}">
                        </div>
                        <button type="button" class="btn-remove" onclick="app.removeBranchField('${id}')">✕</button>
                    </div>
                `;
                container.insertAdjacentHTML('beforeend', html);
            });
        }
    }

    // Gestion du drag & drop
    handleDragOver(e) {
        e.preventDefault();
        e.stopPropagation();
        document.getElementById('uploadArea').classList.add('dragover');
    }

    handleDragLeave(e) {
        e.preventDefault();
        e.stopPropagation();
        document.getElementById('uploadArea').classList.remove('dragover');
    }

    handleFileDrop(e) {
        e.preventDefault();
        e.stopPropagation();
        document.getElementById('uploadArea').classList.remove('dragover');

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            const file = files[0];
            this.handleFileUpload(file);
        }
    }

    // Traiter l'upload de fichier
    handleFileUpload(file) {
        const fileName = file.name;
        document.getElementById('fileName').textContent = fileName;
        document.getElementById('fileInfo').style.display = 'block';

        // Note: Pour les PDF/images, une extraction complète nécessiterait
        // des librairies externes (PDF.js, OCR, etc.)
        // Pour cette démo, on affiche juste le nom du fichier
        console.log('Fichier chargé:', fileName);
        alert('Fichier chargé: ' + fileName + '\n\nNote: L\'extraction automatique des données géométriques nécessite des librairies avancées.\nVeuillez entrer les données manuellement ci-dessous.');
    }
}

// Initialiser l'app au chargement
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new CarrefourApp();
});
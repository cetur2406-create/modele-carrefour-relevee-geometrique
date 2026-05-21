/**
 * CarrefourData.js - Gestion des données des carrefours
 * Stockage et manipulation des informations géométriques
 */

class CarrefourData {
    constructor(name = 'Carrefour', type = 'auto') {
        this.name = name;
        this.type = type;
        this.branches = [];
        this.id = Date.now();
        this.createdAt = new Date();
    }

    // Ajouter une branche
    addBranch(direction, distance, customName = '') {
        const branch = {
            id: Date.now() + Math.random(),
            number: this.branches.length + 1,
            direction: direction || this.getDirectionByNumber(this.branches.length),
            customName: customName,
            distance: parseFloat(distance) || 0,
            angle: this.getAngleByNumber(this.branches.length)
        };
        this.branches.push(branch);
        return branch;
    }

    // Supprimer une branche
    removeBranch(id) {
        this.branches = this.branches.filter(b => b.id !== id);
        // Renuméroter les branches
        this.branches.forEach((b, index) => {
            b.number = index + 1;
        });
    }

    // Mettre à jour une branche
    updateBranch(id, distance, customName = '') {
        const branch = this.branches.find(b => b.id === id);
        if (branch) {
            branch.distance = parseFloat(distance) || 0;
            if (customName) branch.customName = customName;
        }
    }

    // Obtenir la direction par numéro
    getDirectionByNumber(index) {
        const directions = ['N', 'E', 'S', 'O', 'NE', 'SE', 'SO', 'NO'];
        return directions[index % directions.length];
    }

    // Obtenir l'angle par numéro
    getAngleByNumber(index) {
        const angles = [0, 90, 180, 270, 45, 135, 225, 315];
        return (angles[index % angles.length]).toString();
    }

    // Obtenir les informations
    getInfo() {
        return {
            name: this.name,
            type: this.type,
            branchCount: this.branches.length,
            totalDistance: this.getTotalDistance(),
            averageDistance: this.getAverageDistance(),
            branches: this.branches
        };
    }

    // Distance totale
    getTotalDistance() {
        return this.branches.reduce((sum, b) => sum + b.distance, 0).toFixed(2);
    }

    // Distance moyenne
    getAverageDistance() {
        if (this.branches.length === 0) return 0;
        return (this.getTotalDistance() / this.branches.length).toFixed(2);
    }

    // Exporter en JSON
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            type: this.type,
            createdAt: this.createdAt,
            branches: this.branches,
            totalDistance: this.getTotalDistance(),
            averageDistance: this.getAverageDistance()
        };
    }

    // Importer depuis JSON
    static fromJSON(data) {
        const carrefour = new CarrefourData(data.name, data.type);
        carrefour.id = data.id;
        carrefour.createdAt = new Date(data.createdAt);
        carrefour.branches = data.branches || [];
        return carrefour;
    }
}

// MODÈLES PRÉDÉFINIS
const PRESET_CARREFOURS = {
    carrefour28: () => {
        const c = new CarrefourData('Carrefour 28', '4branches');
        c.addBranch('N', 4.0, 'Nord');
        c.addBranch('E', 3.1, 'Est');
        c.addBranch('S', 3.1, 'Sud');
        c.addBranch('O', 4.0, 'Ouest');
        return c;
    },
    carrefour20: () => {
        const c = new CarrefourData('Carrefour 20', 'giratoire');
        c.addBranch('N', 8.0, 'Nord');
        c.addBranch('E', 8.0, 'Est');
        c.addBranch('S', 8.0, 'Sud');
        c.addBranch('O', 8.0, 'Ouest');
        return c;
    },
    carrefour11: () => {
        const c = new CarrefourData('Carrefour 11', '4branches');
        c.addBranch('N', 6.0, 'Nord');
        c.addBranch('E', 12.0, 'Est');
        c.addBranch('S', 9.0, 'Sud');
        c.addBranch('O', 9.0, 'Ouest');
        return c;
    },
    carrefour08: () => {
        const c = new CarrefourData('Carrefour 08', '3branches');
        c.addBranch('N', 9.0, 'Nord');
        c.addBranch('E', 6.0, 'Est');
        c.addBranch('O', 6.0, 'Ouest');
        return c;
    }
};

// CONSTANTES
const CARREFOUR_TYPES = {
    '3branches': '3 branches (T)',
    '4branches': '4 branches (Croix)',
    'giratoire': 'Giratoire/Rond-point',
    '5branches': '5+ branches'
};

const DIRECTIONS = {
    'N': 'Nord',
    'E': 'Est',
    'S': 'Sud',
    'O': 'Ouest',
    'NE': 'Nord-Est',
    'SE': 'Sud-Est',
    'SO': 'Sud-Ouest',
    'NO': 'Nord-Ouest'
};
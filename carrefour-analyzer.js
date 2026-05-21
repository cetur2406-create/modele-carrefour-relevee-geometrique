/**
 * CarrefourAnalyzer.js - Analyse et classification des carrefours
 * Détermine le type et les propriétés géométriques
 */

class CarrefourAnalyzer {
    constructor(carrefourData) {
        this.data = carrefourData;
        this.analysis = {};
    }

    // Analyser le carrefour
    analyze() {
        this.analysis = {
            name: this.data.name,
            type: this.classifyCarrefour(),
            branchCount: this.data.branches.length,
            totalDistance: parseFloat(this.data.getTotalDistance()),
            averageDistance: parseFloat(this.data.getAverageDistance()),
            uniformity: this.calculateUniformity(),
            symmetry: this.calculateSymmetry(),
            branches: this.analyzeBranches()
        };
        return this.analysis;
    }

    // Classifier le carrefour
    classifyCarrefour() {
        const count = this.data.branches.length;

        // Si type auto-détection
        if (this.data.type === 'auto') {
            const distances = this.data.branches.map(b => b.distance);
            const isUniform = this.isUniform(distances);

            if (count === 3) {
                return '3 branches (T)';
            } else if (count === 4) {
                if (isUniform) {
                    return 'Giratoire/Rond-point';
                }
                return '4 branches (Croix)';
            } else if (count >= 5) {
                return count + ' branches';
            }
        }

        // Utiliser le type fourni
        return CARREFOUR_TYPES[this.data.type] || 'Carrefour';
    }

    // Analyser les branches
    analyzeBranches() {
        return this.data.branches.map(branch => ({
            number: branch.number,
            direction: DIRECTIONS[branch.direction] || branch.direction,
            distance: branch.distance,
            angle: branch.angle,
            customName: branch.customName
        }));
    }

    // Calculer l'uniformité
    calculateUniformity() {
        if (this.data.branches.length === 0) return 0;

        const distances = this.data.branches.map(b => b.distance);
        const avg = parseFloat(this.data.getAverageDistance());

        if (avg === 0) return 0;

        const variance = distances.reduce((sum, d) => {
            return sum + Math.pow(d - avg, 2);
        }, 0) / distances.length;

        const stdDev = Math.sqrt(variance);
        const coefficient = (stdDev / avg) * 100;

        // Score d'uniformité (100 = parfait)
        return Math.max(0, 100 - coefficient).toFixed(2);
    }

    // Calculer la symétrie
    calculateSymmetry() {
        const count = this.data.branches.length;
        if (count < 2) return 100;

        let symmetryScore = 100;

        // Vérifier la symétrie
        for (let i = 0; i < Math.floor(count / 2); i++) {
            const diff = Math.abs(
                this.data.branches[i].distance -
                this.data.branches[count - 1 - i].distance
            );
            const maxDist = Math.max(
                this.data.branches[i].distance,
                this.data.branches[count - 1 - i].distance
            );

            if (maxDist > 0) {
                symmetryScore -= (diff / maxDist) * (100 / (count / 2));
            }
        }

        return Math.max(0, symmetryScore).toFixed(2);
    }

    // Vérifier l'uniformité
    isUniform(distances) {
        if (distances.length < 2) return true;

        const avg = distances.reduce((a, b) => a + b, 0) / distances.length;
        const threshold = avg * 0.1; // 10% de tolérance

        return distances.every(d => Math.abs(d - avg) <= threshold);
    }

    // Obtenir le rapport d'analyse
    getReport() {
        return {
            summary: {
                name: this.analysis.name,
                type: this.analysis.type,
                branches: this.analysis.branchCount,
                distance: this.analysis.totalDistance + 'm'
            },
            metrics: {
                uniformity: this.analysis.uniformity + '%',
                symmetry: this.analysis.symmetry + '%',
                average: this.analysis.averageDistance + 'm'
            },
            branches: this.analysis.branches
        };
    }

    // Valider les données
    validate() {
        const errors = [];

        if (!this.data.name || this.data.name.trim() === '') {
            errors.push('Le nom du carrefour est requis');
        }

        if (this.data.branches.length === 0) {
            errors.push('Au moins une branche est requise');
        }

        this.data.branches.forEach((branch, index) => {
            if (branch.distance <= 0) {
                errors.push(`La branche ${index + 1} doit avoir une distance positive`);
            }
        });

        return {
            valid: errors.length === 0,
            errors: errors
        };
    }
}
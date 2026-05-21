/**
 * CarrefourRenderer.js - Rendu graphique des carrefours
 * Dessine les schémas avec cotations précises
 */

class CarrefourRenderer {
    constructor(canvasId, analysis) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.analysis = analysis;
        this.scaleFactor = 30; // pixels par mètre
        this.centerX = this.canvas.width / 2;
        this.centerY = this.canvas.height / 2;
        this.roadWidth = 6; // pixels
    }

    // Rendu principal
    render() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Dessiner la grille
        this.drawGrid();

        // Dessiner selon le type
        const type = this.analysis.type;

        if (type.includes('Giratoire') || type.includes('Rond-point')) {
            this.drawGiratoire();
        } else if (type.includes('3 branches')) {
            this.drawThreeBranches();
        } else if (type.includes('4 branches') || type.includes('Croix')) {
            this.drawFourBranches();
        } else {
            this.drawMultipleBranches();
        }

        // Dessiner les cotations
        this.drawDimensions();

        // Dessiner les légendes
        this.drawLegend();
    }

    // Dessiner la grille
    drawGrid() {
        this.ctx.strokeStyle = '#ecf0f1';
        this.ctx.lineWidth = 0.5;

        const spacing = this.scaleFactor; // 1 mètre

        for (let x = 0; x < this.canvas.width; x += spacing) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvas.height);
            this.ctx.stroke();
        }

        for (let y = 0; y < this.canvas.height; y += spacing) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvas.width, y);
            this.ctx.stroke();
        }

        // Axes principaux
        this.ctx.strokeStyle = '#bdc3c7';
        this.ctx.lineWidth = 1.5;
        this.ctx.setLineDash([5, 5]);

        this.ctx.beginPath();
        this.ctx.moveTo(this.centerX, 0);
        this.ctx.lineTo(this.centerX, this.canvas.height);
        this.ctx.stroke();

        this.ctx.beginPath();
        this.ctx.moveTo(0, this.centerY);
        this.ctx.lineTo(this.canvas.width, this.centerY);
        this.ctx.stroke();

        this.ctx.setLineDash([]);
    }

    // Dessiner giratoire
    drawGiratoire() {
        // Cercle central
        const radius = 15;
        this.ctx.fillStyle = '#ecf0f1';
        this.ctx.beginPath();
        this.ctx.arc(this.centerX, this.centerY, radius, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.strokeStyle = '#34495e';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();

        // Routes
        for (let i = 0; i < this.analysis.branches.length; i++) {
            const angle = (i * 360 / this.analysis.branches.length) * Math.PI / 180;
            const distance = this.analysis.branches[i].distance * this.scaleFactor;
            const endX = this.centerX + Math.sin(angle) * (distance + radius);
            const endY = this.centerY - Math.cos(angle) * (distance + radius);
            const startX = this.centerX + Math.sin(angle) * radius;
            const startY = this.centerY - Math.cos(angle) * radius;

            this.drawRoad(startX, startY, endX, endY);
        }
    }

    // Dessiner 3 branches (T)
    drawThreeBranches() {
        const branches = this.analysis.branches;
        const angles = [0, 120, 240].map(a => a * Math.PI / 180);

        for (let i = 0; i < branches.length && i < 3; i++) {
            const angle = angles[i];
            const distance = branches[i].distance * this.scaleFactor;
            const endX = this.centerX + Math.sin(angle) * distance;
            const endY = this.centerY - Math.cos(angle) * distance;

            this.drawRoad(this.centerX, this.centerY, endX, endY);
        }

        // Intersection centrale
        this.drawIntersection(this.centerX, this.centerY, 8);
    }

    // Dessiner 4 branches (Croix)
    drawFourBranches() {
        const branches = this.analysis.branches;
        const angles = [0, 90, 180, 270].map(a => a * Math.PI / 180);

        for (let i = 0; i < branches.length && i < 4; i++) {
            const angle = angles[i];
            const distance = branches[i].distance * this.scaleFactor;
            const endX = this.centerX + Math.sin(angle) * distance;
            const endY = this.centerY - Math.cos(angle) * distance;

            this.drawRoad(this.centerX, this.centerY, endX, endY);
        }

        // Intersection centrale
        this.drawIntersection(this.centerX, this.centerY, 8);
    }

    // Dessiner branches multiples
    drawMultipleBranches() {
        const branches = this.analysis.branches;
        const angleStep = 360 / branches.length;

        for (let i = 0; i < branches.length; i++) {
            const angle = (i * angleStep) * Math.PI / 180;
            const distance = branches[i].distance * this.scaleFactor;
            const endX = this.centerX + Math.sin(angle) * distance;
            const endY = this.centerY - Math.cos(angle) * distance;

            this.drawRoad(this.centerX, this.centerY, endX, endY);
        }

        // Intersection centrale
        this.drawIntersection(this.centerX, this.centerY, 8);
    }

    // Dessiner une route
    drawRoad(x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const length = Math.sqrt(dx * dx + dy * dy);
        const perpX = -dy / length;
        const perpY = dx / length;

        const width = this.roadWidth / 2;

        this.ctx.fillStyle = '#95a5a6';
        this.ctx.beginPath();
        this.ctx.moveTo(x1 + perpX * width, y1 + perpY * width);
        this.ctx.lineTo(x2 + perpX * width, y2 + perpY * width);
        this.ctx.lineTo(x2 - perpX * width, y2 - perpY * width);
        this.ctx.lineTo(x1 - perpX * width, y1 - perpY * width);
        this.ctx.fill();

        this.ctx.strokeStyle = '#34495e';
        this.ctx.lineWidth = 1;
        this.ctx.stroke();
    }

    // Dessiner l'intersection
    drawIntersection(x, y, size) {
        this.ctx.fillStyle = '#fff';
        this.ctx.beginPath();
        this.ctx.arc(x, y, size, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.strokeStyle = '#2c3e50';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
    }

    // Dessiner les cotations
    drawDimensions() {
        const branches = this.analysis.branches;
        const angleStep = 360 / branches.length;

        for (let i = 0; i < branches.length; i++) {
            const angle = (i * angleStep) * Math.PI / 180;
            const distance = branches[i].distance * this.scaleFactor;
            const midX = this.centerX + Math.sin(angle) * (distance / 2);
            const midY = this.centerY - Math.cos(angle) * (distance / 2);

            // Ligne de cote
            const offset = 25;
            const offsetX = -Math.cos(angle) * offset;
            const offsetY = -Math.sin(angle) * offset;

            this.ctx.strokeStyle = '#e74c3c';
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.moveTo(midX + offsetX, midY + offsetY);
            this.ctx.lineTo(midX - offsetX, midY - offsetY);
            this.ctx.stroke();

            // Texte distance
            this.ctx.fillStyle = '#e74c3c';
            this.ctx.font = 'bold 12px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText(branches[i].distance + 'm', midX + offsetX * 1.5, midY + offsetY * 1.5);
        }
    }

    // Dessiner la légende
    drawLegend() {
        const legendX = 10;
        const legendY = 10;
        const itemHeight = 20;
        const padding = 5;

        // Fond blanc
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        this.ctx.strokeStyle = '#bdc3c7';
        this.ctx.lineWidth = 1;
        this.ctx.fillRect(legendX, legendY, 200, 60);
        this.ctx.strokeRect(legendX, legendY, 200, 60);

        // Titre
        this.ctx.fillStyle = '#2c3e50';
        this.ctx.font = 'bold 12px Arial';
        this.ctx.textAlign = 'left';
        this.ctx.textBaseline = 'top';
        this.ctx.fillText(this.analysis.type, legendX + padding, legendY + padding);

        // Nombre de branches
        this.ctx.font = '11px Arial';
        this.ctx.fillText('Branches: ' + this.analysis.branchCount, legendX + padding, legendY + padding + itemHeight);

        // Distance totale
        this.ctx.fillText('Total: ' + this.analysis.totalDistance + 'm', legendX + padding, legendY + padding + itemHeight * 2);
    }

    // Télécharger en PNG
    downloadAsPNG(filename = 'carrefour.png') {
        const link = document.createElement('a');
        link.href = this.canvas.toDataURL('image/png');
        link.download = filename || 'carrefour_' + Date.now() + '.png';
        link.click();
    }

    // Imprimer
    print() {
        const printWindow = window.open();
        const img = this.canvas.toDataURL('image/png');
        printWindow.document.write('<img src="' + img + '" />');
        printWindow.document.close();
        setTimeout(() => printWindow.print(), 250);
    }
}
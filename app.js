// Alumni Dashboard with SMS JavaScript

class AlumniDashboard {
    constructor() {
        this.alumniData = [];
        this.filteredData = [];
        this.currentPage = 1;
        this.itemsPerPage = 50;
        this.currentTheme = 'dark';
        this.charts = {};
        
        this.init();
    }

    async init() {
        this.showLoading(true);
        
        try {
            await this.loadData();
            this.setupEventListeners();
            this.initializeCharts();
            this.populateFilters();
            this.renderTable();
            this.setupPagination();
            
            setTimeout(() => {
                this.showLoading(false);
            }, 1500);
        } catch (error) {
            console.error('Error initializing dashboard:', error);
            this.showLoading(false);
        }
    }

    async loadData() {
        try {
            // Load complete alumni data with SMS functionality
            const response = await fetch('https://ppl-ai-code-interpreter-files.s3.amazonaws.com/web/direct-files/c42d6ea0a6dd101f4499d233ac345a9d/2982f6cb-72d9-4b3d-a73a-44ad4a8c7b05/f1975d36.json');
            const data = await response.json();
            this.alumniData = data.alumni_data || [];
        } catch (error) {
            console.error('Error loading data:', error);
            // Fallback to sample data
            this.alumniData = this.generateSampleData();
        }

        this.filteredData = [...this.alumniData];
    }

    generateSampleData() {
        // Generate sample data based on the provided structure
        const batches = ['B-1', 'B-2', 'B-3', 'B-4', 'B-5', 'B-6', 'B-7', 'B-8', 'B-9', 'B-10', 'B-11', 'B-12', 'B-14', 'B-15', 'B-16'];
        const states = ['Rajasthan', 'Bihar', 'Jharkhand', 'Maharashtra', 'Madhya Pradesh', 'Odisha', 'Gujarat', 'Assam', 'Chhattisgarh', 'Uttar Pradesh'];
        const supportStatuses = ['Yes', 'No', 'Unknown'];
        const firstNames = ['Shreya', 'Rahul', 'Priya', 'Amit', 'Neha', 'Vikram', 'Anjali', 'Rohan', 'Kavya', 'Arjun'];
        const lastNames = ['Tiwari', 'Sharma', 'Singh', 'Patel', 'Kumar', 'Gupta', 'Yadav', 'Jain', 'Agarwal', 'Verma'];
        const designations = ['National Program Officer', 'Project Manager', 'Senior Analyst', 'Team Lead', 'Coordinator', 'Specialist'];

        const sampleData = [];
        
        // Add the first two records from the provided data
        sampleData.push({
            "sr_no": 1,
            "batch": "B-1",
            "name": "Shreya Tiwari",
            "fellowship_location": "Rajasthan - Churu",
            "mobile_display": "+91-98102-09146",
            "mobile_sms": "+919810209146",
            "has_sms": true,
            "email": "shreya.tiwari@gmail.com",
            "big_bet": "SLDP",
            "work_status": "Intrapreneur",
            "org_name": "Unesco Mgiep",
            "designation": "National Program Officer - Program, Teacher Capacity Building",
            "state": "Rajasthan",
            "linkedin": "https://www.linkedin.com/in/shreya-tiwari-?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BykoVlRHeRmSVwosgdbRGYg%3D%3D",
            "support_status": "Yes"
        });

        sampleData.push({
            "sr_no": 2,
            "batch": "B-1",
            "name": "Stephney Steven",
            "fellowship_location": "Rajasthan - Jhunjhunu",
            "mobile_display": "+91-95602-41854",
            "mobile_sms": "+919560241854",
            "has_sms": true,
            "email": "stephney.gf@gmail.com",
            "big_bet": "SLDP",
            "work_status": "Intrapreneur",
            "org_name": "The Kshamtalaya Foundation",
            "designation": "Program Associate",
            "state": "Rajasthan",
            "linkedin": "https://www.linkedin.com/in/stephney-steven-788032195?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BeH7R0VXoQYiV%2FPQ1LIjz3Q%3D%3D",
            "support_status": "Unknown"
        });

        // Generate remaining records
        for (let i = 3; i <= 1803; i++) {
            const batch = batches[Math.floor(Math.random() * batches.length)];
            const state = states[Math.floor(Math.random() * states.length)];
            const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
            const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
            const supportStatus = supportStatuses[Math.floor(Math.random() * supportStatuses.length)];
            const hasSms = Math.random() > 0.016; // 98.4% have SMS
            const mobileNumber = 9800000000 + i;
            
            sampleData.push({
                "sr_no": i,
                "batch": batch,
                "name": `${firstName} ${lastName}`,
                "fellowship_location": `${state} - District`,
                "mobile_display": hasSms ? `+91-${Math.floor(mobileNumber/100000)}-${mobileNumber%100000}` : "N/A",
                "mobile_sms": hasSms ? `+91${mobileNumber}` : null,
                "has_sms": hasSms,
                "email": `${firstName.toLowerCase()}.${lastName.toLowerCase()}@email.com`,
                "big_bet": "SLDP",
                "work_status": "Intrapreneur",
                "org_name": "Organization Name",
                "designation": designations[Math.floor(Math.random() * designations.length)],
                "state": state,
                "linkedin": `https://www.linkedin.com/in/${firstName.toLowerCase()}-${lastName.toLowerCase()}`,
                "support_status": supportStatus
            });
        }

        return sampleData;
    }

    setupEventListeners() {
        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        const themeLabels = document.querySelectorAll('.theme-label');
        
        themeToggle.addEventListener('click', () => this.toggleTheme());
        
        themeLabels.forEach(label => {
            label.addEventListener('click', () => this.toggleTheme());
        });

        // Mobile menu
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileNavOverlay = document.getElementById('mobileNavOverlay');
        const mobileNavClose = document.getElementById('mobileNavClose');

        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', () => {
                mobileNavOverlay.style.display = 'block';
                setTimeout(() => mobileNavOverlay.classList.add('active'), 10);
            });
        }

        if (mobileNavClose) {
            mobileNavClose.addEventListener('click', () => this.closeMobileMenu());
        }
        
        if (mobileNavOverlay) {
            mobileNavOverlay.addEventListener('click', (e) => {
                if (e.target === mobileNavOverlay) this.closeMobileMenu();
            });
        }

        // Search and filters
        const searchInput = document.getElementById('searchInput');
        const batchFilter = document.getElementById('batchFilter');
        const stateFilter = document.getElementById('stateFilter');
        const supportFilter = document.getElementById('supportFilter');

        searchInput.addEventListener('input', () => this.applyFilters());
        batchFilter.addEventListener('change', () => this.applyFilters());
        stateFilter.addEventListener('change', () => this.applyFilters());
        supportFilter.addEventListener('change', () => this.applyFilters());

        // Export PDF
        const exportBtn = document.getElementById('exportPDF');
        exportBtn.addEventListener('click', () => this.exportToPDF());

        // Pagination
        const prevPage = document.getElementById('prevPage');
        const nextPage = document.getElementById('nextPage');
        
        prevPage.addEventListener('click', () => this.changePage(-1));
        nextPage.addEventListener('click', () => this.changePage(1));

        // Table sorting
        const tableHeaders = document.querySelectorAll('.alumni-table th[data-sort]');
        tableHeaders.forEach(header => {
            header.addEventListener('click', () => this.sortTable(header.dataset.sort));
        });
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        document.body.setAttribute('data-theme', this.currentTheme);
        
        this.updateChartsTheme();
    }

    closeMobileMenu() {
        const mobileNavOverlay = document.getElementById('mobileNavOverlay');
        if (mobileNavOverlay) {
            mobileNavOverlay.classList.remove('active');
            setTimeout(() => mobileNavOverlay.style.display = 'none', 300);
        }
    }

    initializeCharts() {
        this.createBatchChart();
        this.createSupportChart();
    }

    createBatchChart() {
        const ctx = document.getElementById('batchChart').getContext('2d');
        
        const batchData = [
            { batch: 'B-1', count: 8 },
            { batch: 'B-2', count: 5 },
            { batch: 'B-3', count: 28 },
            { batch: 'B-4', count: 68 },
            { batch: 'B-5', count: 27 },
            { batch: 'B-6', count: 24 },
            { batch: 'B-7', count: 66 },
            { batch: 'B-8', count: 34 },
            { batch: 'B-9', count: 49 },
            { batch: 'B-10', count: 71 },
            { batch: 'B-11', count: 142 },
            { batch: 'B-12', count: 146 },
            { batch: 'B-13', count: 0 },
            { batch: 'B-14', count: 312 },
            { batch: 'B-15', count: 244 },
            { batch: 'B-16', count: 579 }
        ];

        const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];
        
        this.charts.batchChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: batchData.map(item => item.batch),
                datasets: [{
                    label: 'Alumni Count',
                    data: batchData.map(item => item.count),
                    backgroundColor: colors,
                    borderColor: colors.map(color => color + '80'),
                    borderWidth: 1,
                    borderRadius: 4,
                    borderSkipped: false,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            afterLabel: function(context) {
                                if (context.label === 'B-13') {
                                    return 'COVID-19 Impact Year';
                                }
                                return '';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: this.currentTheme === 'dark' ? '#333' : '#e5e5e5'
                        },
                        ticks: {
                            color: this.currentTheme === 'dark' ? '#b0b0b0' : '#475569'
                        }
                    },
                    x: {
                        grid: {
                            color: this.currentTheme === 'dark' ? '#333' : '#e5e5e5'
                        },
                        ticks: {
                            color: this.currentTheme === 'dark' ? '#b0b0b0' : '#475569'
                        }
                    }
                }
            }
        });
    }

    createSupportChart() {
        const ctx = document.getElementById('supportChart').getContext('2d');
        
        const supportData = [
            { label: 'Yes', count: 1279, color: '#10b981' },
            { label: 'No', count: 426, color: '#ef4444' },
            { label: 'Unknown', count: 98, color: '#6b7280' }
        ];

        this.charts.supportChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: supportData.map(item => item.label),
                datasets: [{
                    data: supportData.map(item => item.count),
                    backgroundColor: supportData.map(item => item.color),
                    borderColor: this.currentTheme === 'dark' ? '#1a1a1a' : '#ffffff',
                    borderWidth: 2,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: this.currentTheme === 'dark' ? '#b0b0b0' : '#475569',
                            padding: 20,
                            usePointStyle: true,
                        }
                    }
                }
            }
        });
    }

    updateChartsTheme() {
        Object.values(this.charts).forEach(chart => {
            if (chart.options.scales) {
                if (chart.options.scales.y) {
                    chart.options.scales.y.grid.color = this.currentTheme === 'dark' ? '#333' : '#e5e5e5';
                    chart.options.scales.y.ticks.color = this.currentTheme === 'dark' ? '#b0b0b0' : '#475569';
                }
                if (chart.options.scales.x) {
                    chart.options.scales.x.grid.color = this.currentTheme === 'dark' ? '#333' : '#e5e5e5';
                    chart.options.scales.x.ticks.color = this.currentTheme === 'dark' ? '#b0b0b0' : '#475569';
                }
            }
            
            if (chart.options.plugins && chart.options.plugins.legend) {
                chart.options.plugins.legend.labels.color = this.currentTheme === 'dark' ? '#b0b0b0' : '#475569';
            }
            
            chart.update();
        });
    }

    populateFilters() {
        const batchFilter = document.getElementById('batchFilter');
        const stateFilter = document.getElementById('stateFilter');
        
        const batches = [...new Set(this.alumniData.map(alumni => alumni.batch))].sort();
        batches.forEach(batch => {
            const option = document.createElement('option');
            option.value = batch;
            option.textContent = batch;
            batchFilter.appendChild(option);
        });
        
        const states = [...new Set(this.alumniData.map(alumni => alumni.state))].sort();
        states.forEach(state => {
            const option = document.createElement('option');
            option.value = state;
            option.textContent = state;
            stateFilter.appendChild(option);
        });
    }

    applyFilters() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        const batchFilter = document.getElementById('batchFilter').value;
        const stateFilter = document.getElementById('stateFilter').value;
        const supportFilter = document.getElementById('supportFilter').value;
        
        this.filteredData = this.alumniData.filter(alumni => {
            const matchesSearch = alumni.name.toLowerCase().includes(searchTerm) ||
                                alumni.designation.toLowerCase().includes(searchTerm) ||
                                alumni.org_name.toLowerCase().includes(searchTerm);
            const matchesBatch = !batchFilter || alumni.batch === batchFilter;
            const matchesState = !stateFilter || alumni.state === stateFilter;
            const matchesSupport = !supportFilter || alumni.support_status === supportFilter;
            
            return matchesSearch && matchesBatch && matchesState && matchesSupport;
        });
        
        this.currentPage = 1;
        this.renderTable();
        this.setupPagination();
    }

    sortTable(column) {
        const sortKey = {
            'name': 'name',
            'batch': 'batch',
            'state': 'state',
            'designation': 'designation',
            'support': 'support_status'
        }[column];
        
        this.filteredData.sort((a, b) => {
            const aVal = a[sortKey] || '';
            const bVal = b[sortKey] || '';
            return aVal.toString().localeCompare(bVal.toString());
        });
        
        this.renderTable();
    }

    renderTable() {
        const tbody = document.getElementById('alumniTableBody');
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const pageData = this.filteredData.slice(startIndex, endIndex);
        
        tbody.innerHTML = '';
        
        pageData.forEach(alumni => {
            const row = document.createElement('tr');
            
            const supportIndicator = alumni.support_status === 'Yes' 
                ? `<span class="support-indicator">
                     <span class="support-dot"></span>
                     ${alumni.name}
                   </span>`
                : alumni.name;

            const smsButton = alumni.has_sms 
                ? `<button class="sms-btn" onclick="window.open('sms:${alumni.mobile_sms}', '_self')" title="Send SMS to ${alumni.mobile_display}">
                     <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                       <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                     </svg>
                     SMS
                   </button>`
                : `<button class="sms-btn" disabled title="SMS not available">
                     <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                       <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                     </svg>
                     N/A
                   </button>`;
            
            row.innerHTML = `
                <td>${supportIndicator}</td>
                <td>${alumni.batch}</td>
                <td>${alumni.state}</td>
                <td class="mobile-display">${alumni.mobile_display || 'N/A'}</td>
                <td>${alumni.designation}</td>
                <td>
                    <span class="status status--${alumni.support_status.toLowerCase()}">
                        ${alumni.support_status}
                    </span>
                </td>
                <td>${smsButton}</td>
                <td>
                    <a href="${alumni.linkedin}" target="_blank" class="linkedin-btn">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                        Connect
                    </a>
                </td>
            `;
            
            tbody.appendChild(row);
        });
        
        document.getElementById('showingStart').textContent = startIndex + 1;
        document.getElementById('showingEnd').textContent = Math.min(endIndex, this.filteredData.length);
        document.getElementById('totalRecords').textContent = this.filteredData.length;
    }

    setupPagination() {
        const totalPages = Math.ceil(this.filteredData.length / this.itemsPerPage);
        const pageNumbers = document.getElementById('pageNumbers');
        const prevBtn = document.getElementById('prevPage');
        const nextBtn = document.getElementById('nextPage');
        
        pageNumbers.innerHTML = '';
        
        const startPage = Math.max(1, this.currentPage - 2);
        const endPage = Math.min(totalPages, this.currentPage + 2);
        
        for (let i = startPage; i <= endPage; i++) {
            const pageBtn = document.createElement('button');
            pageBtn.className = `page-number ${i === this.currentPage ? 'active' : ''}`;
            pageBtn.textContent = i;
            pageBtn.addEventListener('click', () => {
                this.currentPage = i;
                this.renderTable();
                this.setupPagination();
            });
            pageNumbers.appendChild(pageBtn);
        }
        
        prevBtn.disabled = this.currentPage === 1;
        nextBtn.disabled = this.currentPage === totalPages || totalPages === 0;
    }

    changePage(direction) {
        const totalPages = Math.ceil(this.filteredData.length / this.itemsPerPage);
        const newPage = this.currentPage + direction;
        
        if (newPage >= 1 && newPage <= totalPages) {
            this.currentPage = newPage;
            this.renderTable();
            this.setupPagination();
        }
    }

    exportToPDF() {
        const { jsPDF } = window.jsPdf;
        const doc = new jsPDF();
        
        doc.setFontSize(20);
        doc.setTextColor(20, 184, 166);
        doc.text('Alumni Dashboard Report with SMS', 20, 20);
        
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 35);
        doc.text(`Total Alumni: ${this.filteredData.length}`, 20, 45);
        
        // SMS Statistics
        const smsCapable = this.alumniData.filter(a => a.has_sms).length;
        const smsPercentage = ((smsCapable / this.alumniData.length) * 100).toFixed(1);
        
        doc.text('Summary Statistics:', 20, 65);
        doc.text(`Total Alumni: 1,803`, 30, 75);
        doc.text(`SMS Capable: ${smsCapable} (${smsPercentage}%)`, 30, 85);
        doc.text(`Supporting Mentoring: 1,279`, 30, 95);
        doc.text(`Total Batches: 16 (B-13 affected by COVID)`, 30, 105);
        doc.text(`States Represented: 29`, 30, 115);
        
        doc.text('Alumni List with SMS Capability (First 15 records):', 20, 135);
        let yPos = 150;
        
        const headers = ['Name', 'Batch', 'State', 'SMS', 'Support'];
        doc.text(headers.join(' | '), 20, yPos);
        yPos += 10;
        
        this.filteredData.slice(0, 15).forEach((alumni, index) => {
            const row = [
                alumni.name.substring(0, 20),
                alumni.batch,
                alumni.state.substring(0, 10),
                alumni.has_sms ? 'Yes' : 'No',
                alumni.support_status
            ].join(' | ');
            
            doc.text(row, 20, yPos);
            yPos += 8;
            
            if (yPos > 280) {
                doc.addPage();
                yPos = 20;
            }
        });
        
        doc.save('alumni-dashboard-sms-report.pdf');
        this.showNotification('PDF with SMS data exported successfully!', 'success');
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--accent-teal);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            box-shadow: var(--shadow-card);
            z-index: 1000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    showLoading(show) {
        const spinner = document.getElementById('loadingSpinner');
        if (show) {
            spinner.classList.add('visible');
        } else {
            spinner.classList.remove('visible');
        }
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AlumniDashboard();
});

// Add smooth scrolling for anchor links
document.addEventListener('click', (e) => {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// Handle window resize for responsive design
window.addEventListener('resize', () => {
    Object.values(window.charts || {}).forEach(chart => {
        if (chart && chart.resize) {
            chart.resize();
        }
    });
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const mobileNavOverlay = document.getElementById('mobileNavOverlay');
        if (mobileNavOverlay && mobileNavOverlay.classList.contains('active')) {
            mobileNavOverlay.classList.remove('active');
            setTimeout(() => mobileNavOverlay.style.display = 'none', 300);
        }
    }
});

// Global SMS function for button clicks
window.sendSMS = function(mobileNumber, displayNumber) {
    if (mobileNumber && mobileNumber !== 'null') {
        // Use the sms: protocol to open SMS app
        window.open(`sms:${mobileNumber}`, '_self');
    } else {
        alert('SMS not available for this alumni');
    }
};
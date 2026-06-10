/* ==========================================================================
   EXPLAIN MY REPORT - CORE CLIENT HANDLER
   ========================================================================== */

// --- Global App State ---
let activeTab = 'home';
let reportsList = [
    { id: '1', name: 'Blood_Test_Report.pdf', type: 'blood', typeLabel: 'Blood Test', date: '12 May 2026, 10:45 AM', size: '245 KB', status: 'Normal', statusColor: 'success' },
    { id: '2', name: 'Electricity_Bill_Apr.pdf', type: 'bill', typeLabel: 'Electricity Bill', date: '10 May 2026, 02:30 PM', size: '180 KB', status: 'Warning', statusColor: 'warning' },
    { id: '3', name: 'Marksheet_Sem4.pdf', type: 'marksheet', typeLabel: 'Marksheet', date: '08 May 2026, 11:20 AM', size: '312 KB', status: 'Normal', statusColor: 'success' },
    { id: '4', name: 'HDFC_Statement_Apr.pdf', type: 'bank', typeLabel: 'Bank Statement', date: '05 May 2026, 09:15 AM', size: '1.2 MB', status: 'Warning', statusColor: 'warning' },
    { id: '5', name: 'Health_Insurance.pdf', type: 'insurance', typeLabel: 'Insurance Policy', date: '03 May 2026, 04:45 PM', size: '850 KB', status: 'Normal', statusColor: 'success' }
];

// --- Simulated Database of Parsed Report Analysis Details ---
const analysisTemplates = {
    blood: {
        typeLabel: 'Blood Test',
        summary: 'Your report appears generally normal. Some values are slightly outside the normal range.',
        status: 'Normal',
        statusColor: 'success',
        findings: [
            { name: 'Hemoglobin (Hb)', val: '14.5 g/dL', status: 'Normal', color: 'success' },
            { name: 'Vitamin D (25-OH)', val: '24.0 ng/mL', status: 'Slightly Low', color: 'warning' },
            { name: 'Total Cholesterol', val: '225 mg/dL', status: 'Elevated', color: 'danger' },
            { name: 'Fasting Blood Sugar', val: '90 mg/dL', status: 'Normal', color: 'success' }
        ],
        chartParameters: [
            { label: 'Hemoglobin (Hb)', value: '14.5 g/dL', percent: 72, color: 'green' },
            { label: 'Vitamin D', value: '24.0 ng/mL', percent: 35, color: 'yellow' },
            { label: 'Cholesterol', value: '225 mg/dL', percent: 85, color: 'red' },
            { label: 'Blood Sugar', value: '90 mg/dL', percent: 60, color: 'green' }
        ],
        accordion: [
            {
                name: 'Hemoglobin (Hb)',
                status: 'Normal',
                statusColor: 'success',
                desc: 'Your oxygen-carrying capacity appears normal. Regular breathing and activity metrics are supported.',
                rangeText: 'Normal Range: 13.0 - 17.0 g/dL',
                userValueText: 'Your Value: 14.5 g/dL'
            },
            {
                name: 'Vitamin D',
                status: 'Slightly Low',
                statusColor: 'warning',
                desc: 'Lower than optimal. Recommended to take sun exposure or supplements. Vitamin D supports bone density and immune systems.',
                rangeText: 'Optimal Range: 30.0 - 100.0 ng/mL',
                userValueText: 'Your Value: 24.0 ng/mL'
            },
            {
                name: 'Total Cholesterol',
                status: 'Elevated',
                statusColor: 'danger',
                desc: 'Above the recommended threshold. Watch saturated fat intake. High cholesterol can block arterial flows.',
                rangeText: 'Desirable Range: < 200.0 mg/dL',
                userValueText: 'Your Value: 225.0 mg/dL'
            },
            {
                name: 'Fasting Blood Sugar',
                status: 'Normal',
                statusColor: 'success',
                desc: 'Optimal fasting glucose level. Good insulin sensitivity. Your pancreas is functioning correctly.',
                rangeText: 'Normal Range: 70.0 - 99.0 mg/dL',
                userValueText: 'Your Value: 90.0 mg/dL'
            }
        ],
        recommendations: [
            'Maintain a balanced diet rich in iron (spinach, red meat, beans, lentils).',
            'Consider Vitamin D-rich foods (salmon, egg yolks, fortified cereals) or take a daily 1,000 IU Vitamin D3 supplement.',
            'Engage in regular aerobic exercise (like brisk walking or swimming) for 30 minutes daily.',
            'Watch saturated fats intake. Substitute butter with olive oil and limit processed red meat.'
        ]
    },
    bill: {
        typeLabel: 'Electricity Bill',
        summary: 'Your consumption has increased compared to the previous period. Efficiency is low.',
        status: 'Warning',
        statusColor: 'warning',
        findings: [
            { name: 'Total Consumption', val: '245 Units', status: '18% High', color: 'warning' },
            { name: 'Average Daily Use', val: '8.1 kWh', status: 'Moderate', color: 'warning' },
            { name: 'Standby Power Load', val: '1.2 kWh', status: 'High', color: 'danger' },
            { name: 'Smart Saver Rating', val: '62/100', status: 'Pass', color: 'success' }
        ],
        chartParameters: [
            { label: 'Total Units', value: '245 Units', percent: 80, color: 'yellow' },
            { label: 'Daily Average', value: '8.1 kWh', percent: 75, color: 'yellow' },
            { label: 'Standby Load', value: '1.2 kWh', percent: 85, color: 'red' },
            { label: 'Smart Saver Index', value: '62/100', percent: 62, color: 'green' }
        ],
        accordion: [
            {
                name: 'Total Consumption Units',
                status: '18% Higher',
                statusColor: 'warning',
                desc: 'Total active electricity consumed. This is 18% higher than last month\'s 208 units.',
                rangeText: 'Normal Range: < 200 Units (Seasonal)',
                userValueText: 'Your Value: 245 Units'
            },
            {
                name: 'Average Daily Use',
                status: 'Moderate',
                statusColor: 'warning',
                desc: 'Average power draw per 24 hours. Peak rates occurred during weekday afternoons.',
                rangeText: 'Target Range: < 6.5 kWh',
                userValueText: 'Your Value: 8.1 kWh'
            },
            {
                name: 'Standby Power Load',
                status: 'High',
                statusColor: 'danger',
                desc: 'Constant draw from background appliances that are plugged in but idle (vampire load).',
                rangeText: 'Optimal Range: < 0.5 kWh',
                userValueText: 'Your Value: 1.2 kWh'
            },
            {
                name: 'Smart Saver Rating',
                status: 'Pass',
                statusColor: 'success',
                desc: 'Energy efficiency rank based on appliance configurations and duty cycles.',
                rangeText: 'Excellent Range: 80 - 100',
                userValueText: 'Your Value: 62/100'
            }
        ],
        recommendations: [
            'Unplug background electronics (gaming consoles, printers, chargers) or use smart power strips.',
            'Shift heavy tasks (laundry, dishwashing, pool filtration) to off-peak periods (after 8 PM).',
            'Adjust thermostat settings. Set to 78°F in summer and 68°F in winter to lower air conditioning bills.',
            'Swap incandescent bulbs for high-efficiency LEDs to cut lighting power by 75%.'
        ]
    },
    marksheet: {
        typeLabel: 'Marksheet',
        summary: 'Excellent overall performance with strong grades in science and mathematics. Keep it up!',
        status: 'Normal',
        statusColor: 'success',
        findings: [
            { name: 'Overall Percentage', val: '82%', status: 'Grade A', color: 'success' },
            { name: 'Strongest Subject', val: 'Mathematics', status: 'Excellent', color: 'success' },
            { name: 'Grade Point Average', val: '3.6/4.0', status: 'Excellent', color: 'success' },
            { name: 'Attendance Record', val: '94%', status: 'Good', color: 'success' }
        ],
        chartParameters: [
            { label: 'Mathematics', value: '92/100', percent: 92, color: 'green' },
            { label: 'Physics', value: '84/100', percent: 84, color: 'green' },
            { label: 'Chemistry', value: '78/100', percent: 78, color: 'green' },
            { label: 'English Lit.', value: '90/100', percent: 90, color: 'green' }
        ],
        accordion: [
            {
                name: 'Mathematics Score',
                status: 'Grade A+',
                statusColor: 'success',
                desc: 'Exceptional math skills demonstrated in algebra, geometry, and problem solving classes.',
                rangeText: 'Passing Range: > 50 / 100',
                userValueText: 'Your Value: 92/100'
            },
            {
                name: 'Physics Score',
                status: 'Grade A',
                statusColor: 'success',
                desc: 'High proficiency in mechanics, thermodynamics, and laboratory experiments.',
                rangeText: 'Passing Range: > 50 / 100',
                userValueText: 'Your Value: 84/100'
            },
            {
                name: 'Chemistry Score',
                status: 'Grade B+',
                statusColor: 'success',
                desc: 'Good understanding of atomic structures and organic chemical compounds.',
                rangeText: 'Passing Range: > 50 / 100',
                userValueText: 'Your Value: 78/100'
            },
            {
                name: 'English Literature',
                status: 'Grade A',
                statusColor: 'success',
                desc: 'Excellent writing abilities, comprehension skills, and vocabulary tests.',
                rangeText: 'Passing Range: > 50 / 100',
                userValueText: 'Your Value: 90/100'
            }
        ],
        recommendations: [
            'Enroll in advanced math competitions or computer coding clubs to utilize analytical skills.',
            'Spend extra reading time on physical chemistry topics (equations balance, thermodynamics).',
            'Sustain active classroom engagement to keep the attendance rate above the 90% benchmark.',
            'Apply for peer-tutoring options in English to help other students and reinforce grammar mechanics.'
        ]
    },
    bank: {
        typeLabel: 'Bank Statement',
        summary: 'High volume of discretionary expenditures in restaurants and entertainment. Savings rate is low.',
        status: 'Review',
        statusColor: 'warning',
        findings: [
            { name: 'Discretionary Spend', val: '$420.00', status: 'High', color: 'danger' },
            { name: 'Savings Rate', val: '8%', status: 'Low', color: 'danger' },
            { name: 'Subscription Count', val: '6 Active', status: 'Warning', color: 'warning' },
            { name: 'Monthly Average Bal', val: '$2,450.00', status: 'Good', color: 'success' }
        ],
        chartParameters: [
            { label: 'Food & Dining', value: '35% ($420)', percent: 85, color: 'red' },
            { label: 'Rent & Utilities', value: '45% ($540)', percent: 60, color: 'green' },
            { label: 'Entertainment', value: '12% ($144)', percent: 50, color: 'yellow' },
            { label: 'Savings Rate', value: '8% ($96)', percent: 20, color: 'red' }
        ],
        accordion: [
            {
                name: 'Food & Dining Category',
                status: 'High',
                statusColor: 'danger',
                desc: 'Includes restaurants, cafes, pubs, and mobile food delivery services.',
                rangeText: 'Target Budget: < 20% of Income',
                userValueText: 'Your Value: 35% of Spend'
            },
            {
                name: 'Rent & Utilities',
                status: 'Stable',
                statusColor: 'success',
                desc: 'Fixed rental, water, power, and high-speed fiber internet bills.',
                rangeText: 'Target Budget: < 50% of Income',
                userValueText: 'Your Value: 45% of Spend'
            },
            {
                name: 'Entertainment Outlays',
                status: 'Moderate',
                statusColor: 'warning',
                desc: 'Music/movie streams, theaters, gaming channels, and holiday tickets.',
                rangeText: 'Target Budget: < 10% of Income',
                userValueText: 'Your Value: 12% of Spend'
            },
            {
                name: 'Savings & Investments',
                status: 'Insufficient',
                statusColor: 'danger',
                desc: 'Deposits to interest savings accounts, investment products, and retirement.',
                rangeText: 'Target Savings: > 20% of Income',
                userValueText: 'Your Value: 8% of Income'
            }
        ],
        recommendations: [
            'Audit subscriptions. Cancel streaming sites or fitness channels not actively utilized (6 found).',
            'Impose a weekend budget cap of $50 for dining out or order food delivery less frequently.',
            'Automate direct deposit transfers. Move 15% of paycheck to high-yield savings instantly on payday.',
            'Designate minor expenses to a tracking app to prevent budget leakage on impulse items.'
        ]
    },
    insurance: {
        typeLabel: 'Insurance Policy',
        summary: 'Comprehensive medical policy cover with minor gaps in dental and vision care.',
        status: 'Active',
        statusColor: 'success',
        findings: [
            { name: 'Co-Pay Share', val: '10%', status: 'Optimal', color: 'success' },
            { name: 'Deductible limit', val: '$500', status: 'Optimal', color: 'success' },
            { name: 'Preventive Care', val: '100% Free', status: 'Excellent', color: 'success' },
            { name: 'Dental Copay', val: '50%', status: 'High', color: 'warning' }
        ],
        chartParameters: [
            { label: 'In-Network Cover', value: '90%', percent: 90, color: 'green' },
            { label: 'Deductible Paid', value: '$120 / $500', percent: 24, color: 'green' },
            { label: 'Preventive Care', value: '100% covered', percent: 100, color: 'green' },
            { label: 'Dental & Vision', value: '50% copay', percent: 50, color: 'yellow' }
        ],
        accordion: [
            {
                name: 'In-Network Medical Cover',
                status: 'Excellent',
                statusColor: 'success',
                desc: 'Insurance covers 90% of surgery, emergency, and consultation bills at listed hospitals.',
                rangeText: 'Favorable Cover: > 80%',
                userValueText: 'Your Value: 90%'
            },
            {
                name: 'Deductible Progress',
                status: 'Active',
                statusColor: 'success',
                desc: 'Amount policyholder must pay before insurance carrier covers eligible clinical bills.',
                rangeText: 'Deductible Cap: $500.00',
                userValueText: 'Your Paid: $120.00'
            },
            {
                name: 'Preventive Care Cover',
                status: 'Excellent',
                statusColor: 'success',
                desc: 'Annual health checkups, blood tests, and vaccinations are covered without copay.',
                rangeText: 'Standard Coverage: 100%',
                userValueText: 'Your Value: 100% Free'
            },
            {
                name: 'Dental & Vision Copay',
                status: 'High Out-of-Pocket',
                statusColor: 'warning',
                desc: 'The share of ophthalmology and tooth clinical treatments paid by the policyholder.',
                rangeText: 'Standard Copay: < 20%',
                userValueText: 'Your Copay: 50%'
            }
        ],
        recommendations: [
            'Cross-check clinical listings to ensure you always visit in-network healthcare facilities.',
            'Schedule annual physicals and biometric blood screenings since they are 100% covered.',
            'Ask doctors for generic medication substitutes to reduce pharmacy billing co-pays.',
            'Add dental extensions if you expect routine orthodontic checkups this year.'
        ]
    },
    government: {
        typeLabel: 'Government Form',
        summary: 'Tax filing instructions. No outstanding actions required at this stage.',
        status: 'Normal',
        statusColor: 'success',
        findings: [
            { name: 'Estimated Refund', val: '$1,245.00', status: 'Approved', color: 'success' },
            { name: 'Filing Deadline', val: '15 July 2026', status: 'Normal', color: 'success' },
            { name: 'Compliance Level', val: '98%', status: 'Excellent', color: 'success' },
            { name: 'Audit Variance', val: 'Low Risk', status: 'Clear', color: 'success' }
        ],
        chartParameters: [
            { label: 'Compliance Rating', value: '98/100', percent: 98, color: 'green' },
            { label: 'Deductions Level', value: '$4,500 claimed', percent: 75, color: 'green' },
            { label: 'Audit Risk Index', value: '5% Risk', percent: 5, color: 'green' },
            { label: 'Filing Complete', value: '100%', percent: 100, color: 'green' }
        ],
        accordion: [
            {
                name: 'Estimated Refund Due',
                status: 'Approved',
                statusColor: 'success',
                desc: 'The net credit balance returned to your bank account after checking deductions.',
                rangeText: 'Filing Outcome: Verified',
                userValueText: 'Your Refund: $1,245.00'
            },
            {
                name: 'Compliance Level',
                status: 'Excellent',
                statusColor: 'success',
                desc: 'Form accuracy metric calculated by automated compliance matching algorithms.',
                rangeText: 'Target Accuracy: > 90%',
                userValueText: 'Your Rating: 98%'
            },
            {
                name: 'Business Deductions',
                status: 'Verified',
                statusColor: 'success',
                desc: 'Total office expenses, equipment, and work travel claims filed for deduction.',
                rangeText: 'Acceptable Level: Within limits',
                userValueText: 'Your Claimed: $4,500.00'
            },
            {
                name: 'Audit Risk Index',
                status: 'Low Risk',
                statusColor: 'success',
                desc: 'Probability score representing likelihood of official revenue audits.',
                rangeText: 'Safe Zone: < 15% Risk',
                userValueText: 'Your Score: 5% Risk'
            }
        ],
        recommendations: [
            'Submit file structures before the official 15 July deadline to block penalties.',
            'Confirm routing codes on banking page to guarantee swift direct-deposit refunds.',
            'Organize receipts and logs in encrypted folders for at least 3 fiscal periods.',
            'Validate pre-filed corporate revenue lines against salary reports to confirm precision.'
        ]
    }
};

const rotatingAnalysisTips = [
    'Scanning document margins and structural columns...',
    'Performing optical character recognition (OCR)...',
    'Analyzing medical/financial terminology dictionary...',
    'Interpreting parameters and cross-referencing ranges...',
    'Structuring summaries and recommendations...'
];

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Initial Render of recent activity and history list
    renderRecentActivity();
    renderHistory();
    
    // Set up drag-and-drop listeners
    const dropzone = document.getElementById('dropzone-area');
    if (dropzone) {
        dropzone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropzone.classList.add('dragover');
        });
        
        dropzone.addEventListener('dragleave', () => {
            dropzone.classList.remove('dragover');
        });
        
        dropzone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropzone.classList.remove('dragover');
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                handleUploadedFile(files[0]);
            }
        });
    }

    // Set up file uploader input click handler
    const fileInput = document.getElementById('file-uploader-input');
    if (fileInput) {
        fileInput.addEventListener('change', (e) => {
            const files = e.target.files;
            if (files.length > 0) {
                handleUploadedFile(files[0]);
            }
        });
    }
});

// --- Tab Router / Navigation ---

function navigateToLanding() {
    document.getElementById('landing-page').className = 'view-active';
    document.getElementById('dashboard-app').className = 'view-hidden';
    // Remove active styles from sidebar items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));
    // Reactivate first sidebar tab just in case
    const homeTabBtn = document.querySelector('[data-tab="home"]');
    if (homeTabBtn) homeTabBtn.classList.add('active');
}

function enterDashboard(initialTab = 'home') {
    document.getElementById('landing-page').className = 'view-hidden';
    document.getElementById('dashboard-app').className = 'view-active';
    switchDashboardTab(initialTab);
}

function enterDashboardWithSample(sampleType) {
    document.getElementById('landing-page').className = 'view-hidden';
    document.getElementById('dashboard-app').className = 'view-active';
    switchDashboardTab('upload');
    loadSampleReport(sampleType);
}

function switchDashboardTab(tabId) {
    activeTab = tabId;
    
    // Manage sidebar active class
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        if (item.getAttribute('data-tab') === tabId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    // Manage tab pane visibility
    const panes = document.querySelectorAll('.tab-pane');
    panes.forEach(pane => {
        pane.classList.remove('active');
    });
    
    const targetPane = document.getElementById(`db-${tabId}-view`);
    if (targetPane) {
        targetPane.classList.add('active');
    }
    
    // Set Header Title
    let viewTitle = 'Dashboard Overview';
    switch (tabId) {
        case 'home':
            viewTitle = 'Dashboard Overview';
            break;
        case 'upload':
            viewTitle = 'Upload New Report';
            break;
        case 'analyzing':
            viewTitle = 'AI Report Extraction';
            break;
        case 'results':
            viewTitle = 'Analysis Result Summary';
            break;
        case 'history':
            viewTitle = 'Upload History';
            break;
        case 'insights':
            viewTitle = 'Account Insights';
            break;
        case 'plans':
            viewTitle = 'Select Subscription Plan';
            break;
        case 'settings':
            viewTitle = 'Account Settings';
            break;
    }
    document.getElementById('dashboard-view-title').innerText = viewTitle;

    // Scroll container to top
    document.querySelector('.dashboard-main').scrollTop = 0;
}

// --- Responsive Sidebar toggles ---

function toggleMobileSidebar() {
    const sidebar = document.getElementById('app-sidebar');
    if (sidebar) {
        sidebar.classList.toggle('open');
    }
}

function toggleMobileLandingMenu() {
    const menu = document.getElementById('mobile-landing-menu');
    if (menu) {
        const style = window.getComputedStyle(menu).display;
        menu.style.display = (style === 'none') ? 'flex' : 'none';
    }
}

// --- List Renderers ---

function renderRecentActivity() {
    const container = document.getElementById('recent-reports-table-body');
    if (!container) return;
    container.innerHTML = '';
    
    // Show top 3 recent reports
    const recentReports = reportsList.slice(0, 3);
    
    recentReports.forEach(report => {
        const iconColor = getIconColorClass(report.type);
        const tr = document.createElement('tr');
        
        tr.innerHTML = `
            <td>
                <div class="file-col">
                    <div class="table-file-icon bg-light-${iconColor} color-${iconColor}">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
                    </div>
                    <div>
                        <div class="table-file-name">${report.name}</div>
                        <div class="table-file-size">${report.size}</div>
                    </div>
                </div>
            </td>
            <td><span class="table-badge-type">${report.typeLabel}</span></td>
            <td>${report.date}</td>
            <td>
                <span class="status-badge">
                    <span class="dot-indicator dot-${report.statusColor}"></span>
                    ${report.status}
                </span>
            </td>
            <td>
                <button class="btn btn-secondary btn-sm" onclick="viewReportDetail('${report.id}')">View Details</button>
            </td>
        `;
        container.appendChild(tr);
    });
}

function renderHistory(filterText = '', filterType = 'all') {
    const container = document.getElementById('history-reports-table-body');
    if (!container) return;
    container.innerHTML = '';
    
    let filtered = reportsList;
    
    // Apply search filter
    if (filterText) {
        const query = filterText.toLowerCase();
        filtered = filtered.filter(r => r.name.toLowerCase().includes(query));
    }
    
    // Apply dropdown filter
    if (filterType !== 'all') {
        filtered = filtered.filter(r => r.type === filterType);
    }
    
    // Render list
    if (filtered.length === 0) {
        container.innerHTML = `<tr><td colspan="5" style="text-align: center; padding: 30px; color: var(--text-secondary);">No reports matched the filter parameters.</td></tr>`;
        document.getElementById('pagination-showing').innerText = '0-0';
        document.getElementById('pagination-total').innerText = '0';
        return;
    }
    
    filtered.forEach(report => {
        const iconColor = getIconColorClass(report.type);
        const tr = document.createElement('tr');
        
        tr.innerHTML = `
            <td>
                <div class="file-col">
                    <div class="table-file-icon bg-light-${iconColor} color-${iconColor}">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
                    </div>
                    <div>
                        <div class="table-file-name">${report.name}</div>
                        <div class="table-file-size">${report.size}</div>
                    </div>
                </div>
            </td>
            <td><span class="table-badge-type">${report.typeLabel}</span></td>
            <td>${report.date}</td>
            <td>
                <span class="status-badge">
                    <span class="dot-indicator dot-${report.statusColor}"></span>
                    ${report.status}
                </span>
            </td>
            <td>
                <button class="btn btn-secondary btn-sm" onclick="viewReportDetail('${report.id}')">View Details</button>
            </td>
        `;
        container.appendChild(tr);
    });
    
    // Update pagination labels
    document.getElementById('pagination-showing').innerText = `1-${filtered.length}`;
    document.getElementById('pagination-total').innerText = filtered.length;
}

function filterHistory() {
    const filterText = document.getElementById('history-search-input').value;
    const filterType = document.getElementById('history-filter-select').value;
    renderHistory(filterText, filterType);
}

function getIconColorClass(type) {
    switch (type) {
        case 'blood': return 'red';
        case 'bill': return 'yellow';
        case 'marksheet': return 'purple';
        case 'bank': return 'green';
        case 'insurance': return 'blue';
        case 'government': return 'orange';
        default: return 'blue';
    }
}

// --- Upload Trigger & Simulator ---

function triggerFileInput() {
    document.getElementById('file-uploader-input').click();
}

function handleUploadedFile(file) {
    const filename = file.name;
    const sizeStr = formatBytes(file.size);
    
    // Infer file category by parsing filename string
    let type = 'blood'; // default fallback
    const lowerName = filename.toLowerCase();
    
    if (lowerName.includes('blood') || lowerName.includes('lab') || lowerName.includes('health') || lowerName.includes('medical')) {
        type = 'blood';
    } else if (lowerName.includes('bill') || lowerName.includes('electricity') || lowerName.includes('power') || lowerName.includes('water') || lowerName.includes('utility')) {
        type = 'bill';
    } else if (lowerName.includes('marksheet') || lowerName.includes('result') || lowerName.includes('grade') || lowerName.includes('transcript') || lowerName.includes('exam')) {
        type = 'marksheet';
    } else if (lowerName.includes('bank') || lowerName.includes('statement') || lowerName.includes('spending') || lowerName.includes('transaction')) {
        type = 'bank';
    } else if (lowerName.includes('insurance') || lowerName.includes('policy') || lowerName.includes('coverage')) {
        type = 'insurance';
    } else if (lowerName.includes('gov') || lowerName.includes('tax') || lowerName.includes('form') || lowerName.includes('audit')) {
        type = 'government';
    } else {
        // Random assign to keep it interesting for unrecognized names
        const types = ['blood', 'bill', 'marksheet', 'bank', 'insurance', 'government'];
        type = types[Math.floor(Math.random() * types.length)];
    }
    
    simulateAIAnalysis(filename, sizeStr, type);
}

function loadSampleReport(type) {
    let name = 'Blood_Test_Report.pdf';
    let size = '245 KB';
    
    switch (type) {
        case 'blood':
            name = 'Blood_Test_Report.pdf';
            size = '245 KB';
            break;
        case 'bill':
            name = 'Electricity_Bill_Apr.pdf';
            size = '180 KB';
            break;
        case 'marksheet':
            name = 'Marksheet_Sem4.pdf';
            size = '312 KB';
            break;
        case 'bank':
            name = 'HDFC_Statement_Apr.pdf';
            size = '1.2 MB';
            break;
        case 'insurance':
            name = 'Health_Insurance.pdf';
            size = '850 KB';
            break;
        case 'government':
            name = 'Government_Form_Tax.pdf';
            size = '420 KB';
            break;
    }
    
    simulateAIAnalysis(name, size, type);
}

function simulateAIAnalysis(filename, sizeStr, type) {
    // Route to analyzing panel view
    switchDashboardTab('analyzing');
    
    // Reset loading state bars
    const progressBar = document.getElementById('analysis-progress-bar');
    const progressRing = document.getElementById('analysis-progress-ring');
    const progressPercentText = document.getElementById('analysis-percent-label');
    const tipText = document.getElementById('analysis-tip-text');
    
    if (progressBar) progressBar.style.width = '0%';
    if (progressPercentText) progressPercentText.innerText = '0%';
    if (progressRing) progressRing.style.strokeDashoffset = '251.2';
    
    let progress = 0;
    let tipIdx = 0;
    
    // Interval timer for visual progression
    const intervalTime = 120; // total duration approx 12 seconds
    const interval = setInterval(() => {
        progress += 1.5;
        if (progress > 100) progress = 100;
        
        // Update linear progress bar
        if (progressBar) progressBar.style.width = `${progress}%`;
        
        // Update radial progress circle
        if (progressRing) {
            const offset = 251.2 - (251.2 * progress) / 100;
            progressRing.style.strokeDashoffset = offset;
        }
        
        // Update percent numbers
        if (progressPercentText) progressPercentText.innerText = `${Math.floor(progress)}%`;
        
        // Periodically update tip strings
        if (Math.floor(progress) % 20 === 0 && tipIdx < rotatingAnalysisTips.length) {
            if (tipText) {
                tipText.innerText = rotatingAnalysisTips[tipIdx];
            }
            tipIdx++;
        }
        
        // Finish state
        if (progress >= 100) {
            clearInterval(interval);
            
            // Build the new report item entry
            const template = analysisTemplates[type];
            const dateStr = formatDate(new Date());
            const newReport = {
                id: (reportsList.length + 1).toString(),
                name: filename,
                type: type,
                typeLabel: template.typeLabel,
                date: dateStr,
                size: sizeStr,
                status: template.status,
                statusColor: template.statusColor
            };
            
            // Add to the front of reports lists
            reportsList.unshift(newReport);
            
            // Re-render indices
            renderRecentActivity();
            renderHistory();
            
            // Show details of this newly parsed report
            renderReportResults(newReport, template);
            switchDashboardTab('results');
        }
    }, intervalTime);
}

// --- Results Drawing Renderer ---

function viewReportDetail(id) {
    const report = reportsList.find(r => r.id === id);
    if (!report) return;
    
    const template = analysisTemplates[report.type] || analysisTemplates['blood'];
    renderReportResults(report, template);
    switchDashboardTab('results');
}

function renderReportResults(report, template) {
    // Fill Meta Titles
    document.getElementById('result-filename-title').innerText = report.name;
    document.getElementById('result-meta-type').innerText = report.typeLabel;
    document.getElementById('result-meta-date').innerText = `Analyzed on ${report.date}`;
    document.getElementById('result-meta-size').innerText = report.size;
    
    // Summary Badge
    const summaryBadge = document.getElementById('result-summary-badge');
    if (summaryBadge) {
        summaryBadge.className = `summary-status-indicator text-${report.statusColor}`;
        summaryBadge.innerHTML = `<span class="success-dot" style="background-color: var(--${report.statusColor})"></span> ${report.status}`;
    }
    
    // Overall Text
    document.getElementById('result-overall-text').innerText = template.summary;
    
    // Findings Row List
    const findingsListContainer = document.getElementById('result-findings-list');
    if (findingsListContainer) {
        findingsListContainer.innerHTML = '';
        template.findings.forEach(f => {
            const item = document.createElement('div');
            item.className = 'finding-item';
            item.innerHTML = `
                <span class="finding-name">${f.name}: <strong>${f.val}</strong></span>
                <span class="finding-status-label badge-${f.color}">${f.status}</span>
            `;
            findingsListContainer.appendChild(item);
        });
    }
    
    // Draw Custom CSS/HTML Parameter Graph
    const chartContainer = document.getElementById('parameter-chart-container');
    if (chartContainer) {
        chartContainer.innerHTML = '';
        template.chartParameters.forEach(param => {
            const row = document.createElement('div');
            row.className = 'chart-row';
            
            row.innerHTML = `
                <div class="chart-label">${param.label}</div>
                <div class="chart-bar-bg">
                    <div class="chart-bar-fill bg-${param.color}" style="width: 0%"></div>
                </div>
                <div class="chart-value">${param.value}</div>
            `;
            chartContainer.appendChild(row);
            
            // Trigger animation slide-in delay
            setTimeout(() => {
                const fillBar = row.querySelector('.chart-bar-fill');
                if (fillBar) fillBar.style.width = `${param.percent}%`;
            }, 100);
        });
    }
    
    // Accordion Parameter Descriptions
    const accordionContainer = document.getElementById('result-explanation-accordion');
    if (accordionContainer) {
        accordionContainer.innerHTML = '';
        template.accordion.forEach((item, idx) => {
            const accItem = document.createElement('div');
            accItem.className = 'accordion-item';
            
            accItem.innerHTML = `
                <div class="accordion-header" onclick="toggleAccordionItem(this)">
                    <div class="accordion-header-left">
                        <span class="accordion-title-name">${item.name}</span>
                        <span class="badge badge-${item.statusColor}">${item.status}</span>
                    </div>
                    <span class="accordion-icon">+</span>
                </div>
                <div class="accordion-content">
                    <div class="details-ranges-grid">
                        <div class="details-grid-item">
                            <span>Diagnostic Range</span>
                            <strong>${item.rangeText.split(': ')[1] || item.rangeText}</strong>
                        </div>
                        <div class="details-grid-item">
                            <span>Your Parameter Value</span>
                            <strong>${item.userValueText.split(': ')[1] || item.userValueText}</strong>
                        </div>
                        <div class="details-grid-item">
                            <span>Status Assessment</span>
                            <strong class="color-${item.statusColor}">${item.status}</strong>
                        </div>
                    </div>
                    <p class="accordion-desc-text">${item.desc}</p>
                </div>
            `;
            accordionContainer.appendChild(accItem);
        });
    }
    
    // Action Recommendations
    const recsContainer = document.getElementById('result-recommendations-list');
    if (recsContainer) {
        recsContainer.innerHTML = '';
        template.recommendations.forEach((rec, idx) => {
            const row = document.createElement('div');
            row.className = 'rec-item';
            row.innerHTML = `
                <div class="rec-bullet">${idx + 1}</div>
                <div class="rec-text">${rec}</div>
            `;
            recsContainer.appendChild(row);
        });
    }
}

function toggleAccordionItem(header) {
    const parent = header.parentElement;
    const isActive = parent.classList.contains('active');
    
    // Close other siblings
    const accordionItems = document.querySelectorAll('.accordion-item');
    accordionItems.forEach(item => item.classList.remove('active'));
    
    // Open clicked item
    if (!isActive) {
        parent.classList.add('active');
    }
}

// --- General Helper Utilities ---

function formatBytes(bytes, decimals = 1) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

function formatDate(date) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const d = date.getDate();
    const m = months[date.getMonth()];
    const y = date.getFullYear();
    
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    const minStr = minutes < 10 ? '0' + minutes : minutes;
    
    return `${d < 10 ? '0' + d : d} ${m} ${y}, ${hours < 10 ? '0' + hours : hours}:${minStr} ${ampm}`;
}

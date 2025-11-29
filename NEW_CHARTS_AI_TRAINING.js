// JAVASCRIPT FOR CHARTS 13 & 14: AI TRAINING & DATA MONETIZATION

// Chart 13: CareMatch AI Revenue Streams (Health Savings + Data Monetization)
const ctx13 = document.getElementById('chart13').getContext('2d');

new Chart(ctx13, {
    type: 'bar',
    data: {
        labels: ['2025', '2026', '2027', '2028', '2029', '2030'],
        datasets: [
            {
                label: 'Health Efficiency Savings',
                data: [180, 320, 450, 580, 720, 850],
                backgroundColor: '#2980B9',
                borderColor: '#21618C',
                borderWidth: 2
            },
            {
                label: 'Data Monetization Revenue',
                data: [25, 60, 110, 170, 235, 300],
                backgroundColor: '#27AE60',
                borderColor: '#229954',
                borderWidth: 2
            },
            {
                label: 'FDI Attracted',
                data: [100, 250, 400, 600, 800, 1000],
                backgroundColor: '#F39C12',
                borderColor: '#D68910',
                borderWidth: 2
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                position: 'bottom',
                labels: { font: { size: 11 } }
            },
            tooltip: {
                callbacks: {
                    footer: function (context) {
                        let total = 0;
                        context.forEach(item => total += item.parsed.y);
                        return 'Total: $' + total + 'M';
                    }
                }
            }
        },
        scales: {
            x: {
                stacked: true,
                ticks: { font: { size: 11 } }
            },
            y: {
                stacked: true,
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Annual Value (USD Millions)',
                    font: { size: 12, weight: 'bold' }
                },
                ticks: {
                    font: { size: 11 },
                    callback: function (value) {
                        return '$' + value + 'M';
                    }
                }
            }
        }
    }
});

// Chart 14: Comparison - Traditional vs CareMatch AI + Data Monetization
const ctx14 = document.getElementById('chart14').getContext('2d');

new Chart(ctx14, {
    type: 'bar',
    data: {
        labels: [
            'Annual Fiscal\nValue 2030',
            'Cumulative\n2025-2030',
            'Fiscal Space\n(% of GDP)',
            'Debt-to-Health\nRatio 2030',
            'Jobs Created',
            'Export Revenue\n(Annual 2030)'
        ],
        datasets: [
            {
                label: 'Traditional Health Reform Only',
                data: [850, 2900, 0.20, 4.2, 1500, 0],
                backgroundColor: '#E67E22',
                borderColor: '#CA6F1E',
                borderWidth: 2
            },
            {
                label: 'CareMatch AI + Data Monetization',
                data: [2150, 6650, 0.45, 2.8, 8500, 300],
                backgroundColor: '#3498DB',
                borderColor: '#2980B9',
                borderWidth: 2
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                position: 'bottom',
                labels: { font: { size: 11 } }
            },
            tooltip: {
                callbacks: {
                    label: function (context) {
                        let label = context.dataset.label || '';
                        let value = context.parsed.y;
                        let unit = '';

                        if (context.dataIndex === 0 || context.dataIndex === 1) {
                            unit = ' USD Million';
                        } else if (context.dataIndex === 2) {
                            unit = '% of GDP';
                        } else if (context.dataIndex === 3) {
                            unit = 'x ratio';
                        } else if (context.dataIndex === 4) {
                            unit = ' jobs';
                        } else if (context.dataIndex === 5) {
                            unit = ' USD Million';
                        }

                        return label + ': ' + value + unit;
                    },
                    afterBody: function (context) {
                        if (context[0].dataIndex === 0 || context[0].dataIndex === 1 || context[0].dataIndex === 5) {
                            let trad = context[0].dataset.label.includes('Traditional') ? context[0].parsed.y : context[1].parsed.y;
                            let care = context[0].dataset.label.includes('CareMatch') ? context[0].parsed.y : context[1].parsed.y;
                            let improvement = ((care - trad) / trad * 100).toFixed(0);
                            return '\nImprovement: +' + improvement + '%';
                        }
                        return '';
                    }
                }
            }
        },
        scales: {
            x: {
                ticks: {
                    font: { size: 10 },
                    maxRotation: 0,
                    minRotation: 0
                }
            },
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Value (Various Units - See Labels)',
                    font: { size: 11, weight: 'bold' }
                },
                ticks: {
                    font: { size: 11 }
                }
            }
        }
    }
});

// Add to navigation menu update function
// This should be added to the existing showSection function or called when the page loads
function updateNavigationForAITraining() {
    // Check if the AI Training nav item already exists
    const existingNavItem = document.querySelector('a[onclick="showSection(\'ai-training\')"]');

    if (!existingNavItem) {
        // Find the nav list
        const navList = document.querySelector('nav ul');

        // Create new nav item for AI Training section
        const newNavItem = document.createElement('li');
        newNavItem.innerHTML = '<a onclick="showSection(\'ai-training\')">🧠 AI Training & Data</a>';

        // Insert it after the "AI/ML Analysis" nav item
        const aimlNavItem = document.querySelector('a[onclick="showSection(\'aiml\')"]').parentElement;
        aimlNavItem.after(newNavItem);
    }
}

// Call this when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateNavigationForAITraining);
} else {
    updateNavigationForAITraining();
}

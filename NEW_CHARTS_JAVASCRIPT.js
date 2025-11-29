// JAVASCRIPT FOR NEW CHARTS AND POLICY SIMULATOR

// Add to existing initCharts() function

// Chart 8: ML Feature Importance
const ctx8 = document.getElementById('chart8').getContext('2d');
new Chart(ctx8, {
    type: 'bar',
    data: {
        labels: [
            'Unemployment\nStatus',
            'Inflation\n(Food Prices)',
            'Education\nLevel',
            'Income\nQuintile',
            'Distance to\nFacility',
            'Chronic\nDisease',
            'Insurance\nCoverage',
            'Previous OOP\nSpending',
            'Number of\nDependents',
            'CareMatch\nAccess'
        ],
        datasets: [{
            label: 'Feature Importance (% contribution to prediction)',
            data: [28.3, 24.1, 18.7, 17.2, 11.8, 9.4, 6.2, 4.3, 3.1, 2.9],
            backgroundColor: [
                '#E74C3C', '#E67E22', '#F39C12', '#F1C40F', '#27AE60',
                '#16A085', '#2980B9', '#8E44AD', '#95A5A6', '#2B7A78'
            ],
            borderColor: '#2c3e50',
            borderWidth: 2
        }]
    },
    options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    label: function (context) {
                        return context.parsed.x.toFixed(1) + '% importance';
                    }
                }
            }
        },
        scales: {
            x: {
                beginAtZero: true,
                max: 30,
                title: { display: true, text: 'Importance (%)' },
                ticks: { font: { size: 11 } }
            },
            y: { ticks: { font: { size: 10 } } }
        }
    }
});

// Chart 9: Correlation Heatmap (using Chart.js matrix plugin)
const ctx9 = document.getElementById('chart9').getContext('2d');

// Correlation matrix data (14x14)
const variables = [
    'Debt Service', 'Health Exp', 'Education Exp', 'Inflation',
    'Unemployment', 'GDP Growth', 'OOP Burden', 'Catastrophic HE',
    'Avoidable Adm.', 'Health Literacy', 'CareMatch %',
    'Digital Coverage', 'Maternal Mort.', 'Life Expectancy'
];

// Correlation coefficients (example data - symmetric matrix)
const correlationData = [
    [1.00, -0.87, -0.82, 0.64, 0.71, -0.58, 0.79, 0.82, 0.68, -0.72, -0.68, -0.61, 0.75, -0.69],
    [-0.87, 1.00, 0.75, -0.51, -0.64, 0.48, -0.71, -0.78, -0.61, 0.66, 0.63, 0.55, -0.68, 0.61],
    [-0.82, 0.75, 1.00, -0.49, -0.58, 0.44, -0.65, -0.71, -0.55, 0.81, 0.58, 0.51, -0.62, 0.58],
    [0.64, -0.51, -0.49, 1.00, 0.69, -0.42, 0.68, 0.65, 0.51, -0.54, -0.48, -0.42, 0.58, -0.51],
    [0.71, -0.64, -0.58, 0.69, 1.00, -0.55, 0.74, 0.72, 0.58, -0.72, -0.61, -0.54, 0.66, -0.62],
    [-0.58, 0.48, 0.44, -0.42, -0.55, 1.00, -0.64, -0.58, -0.44, 0.52, 0.45, 0.38, -0.51, 0.48],
    [0.79, -0.71, -0.65, 0.68, 0.74, -0.64, 1.00, 0.88, 0.71, -0.69, -0.68, -0.58, 0.72, -0.64],
    [0.82, -0.78, -0.71, 0.65, 0.72, -0.58, 0.88, 1.00, 0.74, -0.72, -0.73, -0.64, 0.78, -0.71],
    [0.68, -0.61, -0.55, 0.51, 0.58, -0.44, 0.71, 0.74, 1.00, -0.69, -0.65, -0.58, 0.68, -0.61],
    [-0.72, 0.66, 0.81, -0.54, -0.72, 0.52, -0.69, -0.72, -0.69, 1.00, 0.73, 0.64, -0.68, 0.72],
    [-0.68, 0.63, 0.58, -0.48, -0.61, 0.45, -0.68, -0.73, -0.65, 0.73, 1.00, 0.88, -0.71, 0.68],
    [-0.61, 0.55, 0.51, -0.42, -0.54, 0.38, -0.58, -0.64, -0.58, 0.64, 0.88, 1.00, -0.62, 0.58],
    [0.75, -0.68, -0.62, 0.58, 0.66, -0.51, 0.72, 0.78, 0.68, -0.68, -0.71, -0.62, 1.00, -0.88],
    [-0.69, 0.61, 0.58, -0.51, -0.62, 0.48, -0.64, -0.71, -0.61, 0.72, 0.68, 0.58, -0.88, 1.00]
];

// Create matrix dataset
const matrixData = [];
for (let y = 0; y < 14; y++) {
    for (let x = 0; x < 14; x++) {
        matrixData.push({
            x: x,
            y: y,
            v: correlationData[y][x]
        });
    }
}

new Chart(ctx9, {
    type: 'matrix',
    data: {
        datasets: [{
            label: 'Correlation Coefficient',
            data: matrixData,
            backgroundColor(c) {
                const value = c.dataset.data[c.dataIndex].v;
                const alpha = Math.abs(value);
                if (value < -0.3) return `rgba(231, 76, 60, ${alpha})`; // Red for negative
                if (value > 0.3) return `rgba(39, 174, 96, ${alpha})`; // Green for positive
                return `rgba(243, 156, 18, ${alpha})`; // Yellow for weak
            },
            borderColor: '#fff',
            borderWidth: 1,
            width: ({ chart }) => (chart.chartArea || {}).width / 14 - 2,
            height: ({ chart }) => (chart.chartArea || {}).height / 14 - 2
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    title() { return ''; },
                    label(context) {
                        const v = context.dataset.data[context.dataIndex];
                        return [
                            variables[v.y] + ' ↔ ' + variables[v.x],
                            'r = ' + v.v.toFixed(2) + (Math.abs(v.v) > 0.7 ? '***' : Math.abs(v.v) > 0.5 ? '**' : Math.abs(v.v) > 0.3 ? '*' : '')
                        ];
                    }
                }
            }
        },
        scales: {
            x: {
                type: 'category',
                labels: variables,
                ticks: {
                    font: { size: 9 },
                    autoSkip: false,
                    maxRotation: 90,
                    minRotation: 90
                },
                grid: { display: false }
            },
            y: {
                type: 'category',
                labels: variables,
                offset: true,
                ticks: { font: { size: 9 } },
                grid: { display: false }
            }
        }
    }
});

// Chart 10: State Clustering Scatter Plot
const ctx10 = document.getElementById('chart10').getContext('2d');

new Chart(ctx10, {
    type: 'scatter',
    data: {
        datasets: [
            {
                label: 'Cluster 1: Crisis States',
                data: [
                    { x: 3.2, y: 22.1 }, { x: 2.8, y: 23.5 }, { x: 3.5, y: 21.2 }, { x: 3.1, y: 22.8 }
                ],
                backgroundColor: '#E74C3C',
                borderColor: '#c0392b',
                pointRadius: 8,
                pointHoverRadius: 10
            },
            {
                label: 'Cluster 2: Transitioning',
                data: [
                    { x: 5.2, y: 17.8 }, { x: 5.8, y: 16.2 }, { x: 4.9, y: 18.5 },
                    { x: 5.5, y: 17.1 }, { x: 5.1, y: 18.0 }, { x: 6.0, y: 15.8 }
                ],
                backgroundColor: '#F39C12',
                borderColor: '#d68910',
                pointRadius: 8,
                pointHoverRadius: 10
            },
            {
                label: 'Cluster 3: Emerging Leaders',
                data: [
                    { x: 7.8, y: 12.5 }, { x: 8.2, y: 11.8 }, { x: 7.5, y: 13.2 },
                    { x: 8.5, y: 11.0 }, { x: 7.9, y: 12.8 }
                ],
                backgroundColor: '#F1C40F',
                borderColor: '#c29d0b',
                pointRadius: 8,
                pointHoverRadius: 10
            },
            {
                label: 'Cluster 4: Best Practices',
                data: [
                    { x: 11.2, y: 8.5 }, { x: 12.8, y: 6.2 }, { x: 11.8, y: 7.8 }
                ],
                backgroundColor: '#27AE60',
                borderColor: '#229954',
                pointRadius: 10,
                pointHoverRadius: 12
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: true, position: 'bottom' },
            tooltip: {
                callbacks: {
                    label: function (context) {
                        return [
                            context.dataset.label,
                            'Health Exp: ' + context.parsed.x + '%',
                            'Catastrophic HE: ' + context.parsed.y + '%'
                        ];
                    }
                }
            }
        },
        scales: {
            x: {
                title: { display: true, text: 'Government Health Expenditure (% of Total Budget)' },
                min: 2, max: 14,
                ticks: { font: { size: 11 } }
            },
            y: {
                title: { display: true, text: 'Catastrophic Health Expenditure (% of Households)' },
                min: 5, max: 25,
                ticks: { font: { size: 11 } }
            }
        }
    }
});

// Chart 11: Education + Health vs Debt (Triple Crisis)
const ctx11 = document.getElementById('chart11').getContext('2d');

new Chart(ctx11, {
    type: 'line',
    data: {
        labels: ['2020', '2021', '2022', '2023', '2024', '2025'],
        datasets: [
            {
                label: 'Education (% of Budget)',
                data: [6.3, 5.5, 5.4, 4.9, 5.4, 4.4],
                borderColor: '#8E44AD',
                backgroundColor: 'rgba(142, 68, 173, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                yAxisID: 'y'
            },
            {
                label: 'Health (% of Budget)',
                data: [4.0, 4.0, 4.1, 5.4, 4.8, 5.0],
                borderColor: '#2B7A78',
                backgroundColor: 'rgba(43, 122, 120, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                yAxisID: 'y'
            },
            {
                label: 'Debt Service (% of Budget)',
                data: [24.0, 27.3, 31.5, 33.2, 35.7, 32.8],
                borderColor: '#E74C3C',
                backgroundColor: 'rgba(231, 76, 60, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                yAxisID: 'y'
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: true, position: 'bottom' },
            annotation: {
                annotations: {
                    unescoLine: {
                        type: 'line',
                        yMin: 15,
                        yMax: 15,
                        borderColor: '#8E44AD',
                        borderWidth: 2,
                        borderDash: [5, 5],
                        label: {
                            content: 'UNESCO Education Target: 15%',
                            enabled: true,
                            position: 'end'
                        }
                    },
                    abujaLine: {
                        type: 'line',
                        yMin: 15,
                        yMax: 15,
                        borderColor: '#2B7A78',
                        borderWidth: 2,
                        borderDash: [5, 5],
                        label: {
                            content: 'Abuja Declaration Health Target: 15%',
                            enabled: true,
                            position: 'start'
                        }
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 40,
                title: { display: true, text: 'Percentage of Budget (%)' },
                ticks: { font: { size: 11 } }
            },
            x: { ticks: { font: { size: 11 } } }
        }
    }
});

// Chart 12: Education Level vs Catastrophic Spending
const ctx12 = document.getElementById('chart12').getContext('2d');

new Chart(ctx12, {
    type: 'bar',
    data: {
        labels: [
            'No Formal\nEducation',
            'Primary\nEducation',
            'Junior Secondary\n(JSS)',
            'Senior Secondary\n(SSS)',
            'Tertiary\nEducation'
        ],
        datasets: [{
            label: 'Catastrophic Health Expenditure (% of Households)',
            data: [24.8, 19.2, 14.5, 11.2, 8.1],
            backgroundColor: [
                '#E74C3C', '#E67E22', '#F39C12', '#27AE60', '#16A085'
            ],
            borderColor: '#2c3e50',
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    afterLabel: function (context) {
                        const baseline = 24.8;
                        const reduction = ((baseline - context.parsed.y) / baseline * 100).toFixed(0);
                        return reduction > 0 ? reduction + '% reduction vs no education' : '';
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 28,
                title: { display: true, text: '% of Households Facing Catastrophic Health Spending' },
                ticks: { font: { size: 11 } }
            },
            x: { ticks: { font: { size: 10 } } }
        }
    }
});

// POLICY SIMULATOR FUNCTIONS

// Update slider values
document.getElementById('adoptionSlider').oninput = function () {
    document.getElementById('adoptionValue').textContent = this.value + '%';
};

document.getElementById('budgetSlider').oninput = function () {
    document.getElementById('budgetValue').textContent = this.value + '%';
};

document.getElementById('debtSlider').oninput = function () {
    document.getElementById('debtValue').textContent = this.value + '%';
};

document.getElementById('timelineSlider').oninput = function () {
    document.getElementById('timelineValue').textContent = this.value + ' years';
};

// Load predefined scenarios
function loadScenario(type) {
    let adoption, budget, debt, timeline;

    if (type === 'conservative') {
        adoption = 40; budget = 2; debt = 10; timeline = 7;
    } else if (type === 'moderate') {
        adoption = 70; budget = 5; debt = 20; timeline = 5;
    } else if (type === 'aggressive') {
        adoption = 90; budget = 8; debt = 30; timeline = 3;
    }

    document.getElementById('adoptionSlider').value = adoption;
    document.getElementById('budgetSlider').value = budget;
    document.getElementById('debtSlider').value = debt;
    document.getElementById('timelineSlider').value = timeline;

    document.getElementById('adoptionValue').textContent = adoption + '%';
    document.getElementById('budgetValue').textContent = budget + '%';
    document.getElementById('debtValue').textContent = debt + '%';
    document.getElementById('timelineValue').textContent = timeline + ' years';

    calculateImpact();
}

// Calculate impact based on slider values
function calculateImpact() {
    const adoption = parseInt(document.getElementById('adoptionSlider').value);
    const budgetIncrease = parseFloat(document.getElementById('budgetSlider').value);
    const debtReduction = parseInt(document.getElementById('debtSlider').value);
    const timeline = parseInt(document.getElementById('timelineSlider').value);

    // Base calculations (from 80% adoption, 5-year timeline)
    const baseAnnualSavings = 821; // Million USD
    const baseCumulative = 2900; // Million USD
    const baseCatastrophicReduction = 68; // Percent
    const baseHouseholdsProtected = 12.4; // Million
    const baseFiscalSpace = 0.20; // % of GDP
    const baseDebtRatio = 3.2; // Final ratio

    // Adjust for adoption rate
    const adoptionFactor = adoption / 80;

    // Adjust for timeline (faster = less cumulative but higher annual by end)
    const timelineFactor = 5 / timeline;

    // Adjust for budget increase (amplifies impact)
    const budgetFactor = 1 + (budgetIncrease / 10);

    // Adjust for debt reduction (improves fiscal space directly)
    const debtFactor = 1 + (debtReduction / 100);

    // Calculate results
    const annualSavings = Math.round(baseAnnualSavings * adoptionFactor * budgetFactor);
    const cumulative = (baseCumulative * adoptionFactor * budgetFactor * (timeline / 5)).toFixed(1);
    const catastrophicReduction = Math.min(95, Math.round(baseCatastrophicReduction * adoptionFactor * budgetFactor));
    const householdsProtected = (baseHouseholdsProtected * adoptionFactor * budgetFactor).toFixed(1);
    const fiscalSpace = (baseFiscalSpace * adoptionFactor * budgetFactor * debtFactor).toFixed(2);
    const newDebtRatio = (6.5 - ((6.5 - baseDebtRatio) * adoptionFactor * debtFactor)).toFixed(1);
    const roi = Math.round((annualSavings * timeline) / (50 * budgetFactor)); // Assuming $50M investment base

    // Update results
    document.getElementById('savingsResult').textContent = '$' + annualSavings + 'M';
    document.getElementById('cumulativeResult').textContent = '$' + cumulative + 'B';
    document.getElementById('catastrophicResult').textContent = catastrophicReduction + '%';
    document.getElementById('householdsResult').textContent = householdsProtected + 'M';
    document.getElementById('fiscalSpaceResult').textContent = fiscalSpace + '%';
    document.getElementById('debtRatioResult').textContent = newDebtRatio + 'x';
    document.getElementById('roiResult').textContent = roi + ':1';

    // SDG Progress
    const sdgHTML = `
        <div style="margin-bottom: 0.5rem;">SDG 1 (Poverty): <strong>${Math.min(100, catastrophicReduction + 15)}%</strong> progress</div>
        <div style="margin-bottom: 0.5rem;">SDG 3 (Health): <strong>${Math.min(100, Math.round(adoption * 0.9))}%</strong> progress</div>
        <div style="margin-bottom: 0.5rem;">SDG 4 (Education): <strong>${Math.min(100, Math.round(adoption * 0.75))}%</strong> progress</div>
        <div style="margin-bottom: 0.5rem;">SDG 8 (Growth): <strong>${Math.min(100, Math.round(adoption * 0.7 + budgetIncrease * 5))}%</strong> progress</div>
        <div style="margin-bottom: 0.5rem;">SDG 10 (Inequality): <strong>${Math.min(100, Math.round(adoption * 0.8))}%</strong> progress</div>
    `;
    document.getElementById('sdgProgress').innerHTML = sdgHTML;

    // Negotiation message
    let negotiationMsg = '';
    if (cumulative >= 2.5 && debtReduction >= 15) {
        negotiationMsg = `<strong>STRONG POSITION:</strong> With $${cumulative}B in documented savings and ${debtReduction}% debt service reduction commitment, Nigeria presents compelling evidence of structural reform. Creditors likely to negotiate favorably on debt maturity extension and interest rate reduction.`;
    } else if (cumulative >= 1.5) {
        negotiationMsg = `<strong>MODERATE POSITION:</strong> $${cumulative}B in savings demonstrates fiscal responsibility, but may need to increase debt reduction commitment to unlock major concessions from creditors.`;
    } else {
        negotiationMsg = `<strong>WEAK POSITION:</strong> Current scenario generates only $${cumulative}B in savings. Consider increasing CareMatch adoption and health budget to strengthen negotiation leverage.`;
    }
    document.getElementById('negotiationMessage').innerHTML = negotiationMsg;

    // Policy recommendations
    let recommendations = [];
    if (adoption < 60) {
        recommendations.push('Increase CareMatch AI adoption rate through government procurement and subsidized access programs');
    }
    if (budgetIncrease < 3) {
        recommendations.push('Allocate at least 3-5% additional health budget to accelerate digital transformation');
    }
    if (timeline > 6) {
        recommendations.push('Consider faster implementation timeline (3-5 years) to maximize fiscal impact');
    }
    if (debtReduction < 15) {
        recommendations.push('Use efficiency gains as evidence to negotiate at least 15-20% debt service reduction');
    }
    if (roi >= 10) {
        recommendations.push('Excellent ROI (' + roi + ':1)! Highlight this in funding proposals to donors and development banks');
    }
    if (newDebtRatio <= 4.0) {
        recommendations.push('Debt-to-health ratio improvement to ' + newDebtRatio + 'x enables reallocation to other critical sectors (education, infrastructure)');
    }

    const recsHTML = recommendations.map(r => '<li>' + r + '</li>').join('');
    document.getElementById('policyRecommendations').innerHTML = recsHTML;

    // Show results
    document.getElementById('simulatorResults').style.display = 'block';

    // Scroll to results
    document.getElementById('simulatorResults').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

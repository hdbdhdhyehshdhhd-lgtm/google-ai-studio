export const DEFAULT_CODE = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>2025 Global AI Landscape Insights</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <!-- Dependencies for Chart.js Zoom Plugin -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/hammer.js/2.0.8/hammer.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/chartjs-plugin-zoom/2.0.1/chartjs-plugin-zoom.min.js"></script>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap');
        body { font-family: 'Inter', sans-serif; }
        .tab-active { border-bottom: 2px solid #3b82f6; color: #3b82f6; }
        .tab-content { display: none; }
        .tab-content.active { display: block; animation: fadeIn 0.5s; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    </style>
</head>
<body class="bg-gray-50 text-slate-800 p-8 min-h-screen">

    <!-- Header -->
    <header class="max-w-4xl mx-auto mb-10 text-center">
        <h1 class="text-4xl font-bold text-slate-900 mb-2">2025 Global AI Landscape</h1>
        <p class="text-slate-500">Strategic Insights & Market Trends</p>
        <div class="mt-4 flex justify-center gap-4 text-sm text-slate-400">
            <span>Prepared by: AI Research Team</span>
            <span>Date: Dec 2025</span>
        </div>
    </header>

    <!-- KPI Cards -->
    <div class="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 class="text-sm font-semibold text-slate-400 uppercase">Market Size</h3>
            <p class="text-3xl font-bold text-blue-600 mt-2">$420B</p>
            <p class="text-xs text-green-500 mt-1">↑ 18% YoY</p>
        </div>
        <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 class="text-sm font-semibold text-slate-400 uppercase">Adoption Rate</h3>
            <p class="text-3xl font-bold text-indigo-600 mt-2">68%</p>
            <p class="text-xs text-slate-500 mt-1">Enterprise Sector</p>
        </div>
        <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 class="text-sm font-semibold text-slate-400 uppercase">Active Models</h3>
            <p class="text-3xl font-bold text-purple-600 mt-2">15,000+</p>
            <p class="text-xs text-slate-500 mt-1">Hugging Face Hub</p>
        </div>
    </div>

    <!-- Main Chart Section -->
    <section class="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-slate-100 mb-12 chart-container">
        <div class="flex justify-between items-end mb-6">
            <h2 class="text-2xl font-bold text-slate-800">Investment Trends (2020-2025)</h2>
            <div class="flex items-center gap-2">
                <span class="text-xs text-slate-400 bg-slate-50 px-2 py-1 rounded border border-slate-200">
                    Scroll to zoom • Drag to pan
                </span>
                <button onclick="resetZoom()" class="text-xs text-blue-600 hover:text-blue-800 font-medium px-2 py-1">
                    Reset
                </button>
            </div>
        </div>
        <div class="w-full h-[400px]">
            <canvas id="mainChart"></canvas>
        </div>
        <p class="mt-4 text-sm text-slate-500 italic text-center">Data source: Venture Capital Annual Report</p>
    </section>

    <!-- Interactive Tabs Section (The Complexity Challenge) -->
    <section class="max-w-4xl mx-auto mb-12">
        <div class="flex border-b border-slate-200 mb-6">
            <button onclick="switchTab('tab1', this)" class="tab-btn tab-active px-6 py-3 font-medium text-sm focus:outline-none transition-colors">
                Super Individuals
            </button>
            <button onclick="switchTab('tab2', this)" class="tab-btn px-6 py-3 font-medium text-sm text-slate-500 hover:text-slate-700 focus:outline-none transition-colors">
                Enterprise AI
            </button>
            <button onclick="switchTab('tab3', this)" class="tab-btn px-6 py-3 font-medium text-sm text-slate-500 hover:text-slate-700 focus:outline-none transition-colors">
                Regulation
            </button>
        </div>

        <!-- Tab 1: Super Individuals -->
        <div id="tab1" class="tab-content active bg-white p-8 rounded-xl shadow-sm border border-slate-100">
            <h2 class="text-2xl font-bold text-slate-800 mb-4">Rise of the "Super Individual"</h2>
            <div class="flex flex-col md:flex-row gap-8 items-center">
                <div class="flex-1">
                    <p class="text-slate-600 leading-relaxed mb-4">
                        AI agents are empowering individuals to operate as full-scale enterprises. 
                        With tools for coding, design, and marketing, a single person can now achieve the output of a 10-person team.
                    </p>
                    <ul class="list-disc pl-5 space-y-2 text-slate-600">
                        <li><strong>Autonomy:</strong> Agentic workflows handle repetitive tasks.</li>
                        <li><strong>Scale:</strong> Content generation at 100x speed.</li>
                        <li><strong>Cost:</strong> Near-zero marginal cost for software creation.</li>
                    </ul>
                </div>
                <div class="w-full md:w-1/3 chart-container">
                    <canvas id="radarChart"></canvas>
                </div>
            </div>
        </div>

        <!-- Tab 2: Enterprise AI (Hidden by default) -->
        <div id="tab2" class="tab-content bg-white p-8 rounded-xl shadow-sm border border-slate-100">
            <h2 class="text-2xl font-bold text-slate-800 mb-4">Enterprise Integration Matrix</h2>
            <p class="text-slate-600 mb-6">Enterprises are moving from "Chat" to "Work". Integration into ERP and CRM systems is the priority for 2025.</p>
            <div class="grid grid-cols-2 gap-4">
                <div class="p-4 bg-blue-50 rounded-lg">
                    <h4 class="font-bold text-blue-800">Operational</h4>
                    <p class="text-sm text-blue-600">Automated supply chain & logistics.</p>
                </div>
                <div class="p-4 bg-indigo-50 rounded-lg">
                    <h4 class="font-bold text-indigo-800">Customer Support</h4>
                    <p class="text-sm text-indigo-600">L4 Autonomous agents resolving 90% tickets.</p>
                </div>
                <div class="p-4 bg-purple-50 rounded-lg">
                    <h4 class="font-bold text-purple-800">R&D</h4>
                    <p class="text-sm text-purple-600">Generative design & protein folding.</p>
                </div>
                <div class="p-4 bg-green-50 rounded-lg">
                    <h4 class="font-bold text-green-800">HR & Talent</h4>
                    <p class="text-sm text-green-600">Skill gap analysis and personalized training.</p>
                </div>
            </div>
        </div>

        <!-- Tab 3: Regulation (Hidden by default) -->
        <div id="tab3" class="tab-content bg-white p-8 rounded-xl shadow-sm border border-slate-100">
             <h2 class="text-2xl font-bold text-slate-800 mb-4">Global Regulatory Framework</h2>
             <table class="w-full text-left text-sm text-slate-600">
                <thead class="bg-slate-100 text-slate-800">
                    <tr>
                        <th class="p-3">Region</th>
                        <th class="p-3">Focus</th>
                        <th class="p-3">Status</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-200">
                    <tr>
                        <td class="p-3 font-medium">EU</td>
                        <td class="p-3">Risk Categories, Copyright</td>
                        <td class="p-3"><span class="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">Enforced</span></td>
                    </tr>
                    <tr>
                        <td class="p-3 font-medium">USA</td>
                        <td class="p-3">Safety, Innovation, National Security</td>
                        <td class="p-3"><span class="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">Drafting</span></td>
                    </tr>
                     <tr>
                        <td class="p-3 font-medium">China</td>
                        <td class="p-3">Content Control, Algorithm Registry</td>
                        <td class="p-3"><span class="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">Enforced</span></td>
                    </tr>
                </tbody>
             </table>
        </div>
    </section>

    <footer class="max-w-4xl mx-auto text-center text-slate-400 py-12">
        <p>&copy; 2025 AI Insight Series. Generated via HTML to PDF Pro.</p>
    </footer>

    <script>
        // Tab Logic
        function switchTab(tabId, btnElement) {
            // Hide all contents
            document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
            // Remove active style from all buttons
            document.querySelectorAll('.tab-btn').forEach(el => {
                el.classList.remove('tab-active', 'text-blue-600');
                el.classList.add('text-slate-500');
            });
            
            // Show target
            document.getElementById(tabId).classList.add('active');
            // Highlight button
            btnElement.classList.add('tab-active');
            btnElement.classList.remove('text-slate-500');
        }

        let mainChart;

        function resetZoom() {
            if (mainChart) mainChart.resetZoom();
        }

        // Initialize Charts
        document.addEventListener('DOMContentLoaded', () => {
            const ctx1 = document.getElementById('mainChart').getContext('2d');
            mainChart = new Chart(ctx1, {
                type: 'bar',
                data: {
                    labels: ['2020', '2021', '2022', '2023', '2024', '2025'],
                    datasets: [{
                        label: 'Global AI Investment (Billions USD)',
                        data: [60, 95, 140, 210, 350, 420],
                        backgroundColor: '#3b82f6',
                        borderRadius: 6
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    animation: { duration: 1500 },
                    interaction: {
                        mode: 'index',
                        intersect: false,
                    },
                    plugins: {
                        tooltip: {
                            backgroundColor: 'rgba(15, 23, 42, 0.95)',
                            padding: 12,
                            titleFont: { size: 14, family: 'Inter', weight: '600' },
                            bodyFont: { size: 13, family: 'Inter' },
                            cornerRadius: 6,
                            displayColors: true,
                            boxPadding: 4,
                            callbacks: {
                                label: function(context) {
                                    let label = context.dataset.label || '';
                                    if (label) {
                                        label += ': ';
                                    }
                                    if (context.parsed.y !== null) {
                                        label += '$' + context.parsed.y + 'B';
                                    }
                                    return label;
                                }
                            }
                        },
                        zoom: {
                            zoom: {
                                wheel: { enabled: true },
                                pinch: { enabled: true },
                                mode: 'x',
                            },
                            pan: {
                                enabled: true,
                                mode: 'x',
                            }
                        }
                    }
                }
            });

            const ctx2 = document.getElementById('radarChart').getContext('2d');
            new Chart(ctx2, {
                type: 'radar',
                data: {
                    labels: ['Creativity', 'Logic', 'Speed', 'Accuracy', 'Cost'],
                    datasets: [{
                        label: 'Human + AI',
                        data: [95, 90, 100, 95, 100],
                        borderColor: '#8b5cf6',
                        backgroundColor: 'rgba(139, 92, 246, 0.2)',
                        pointBackgroundColor: '#8b5cf6',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: '#8b5cf6'
                    }, {
                        label: 'Human Alone',
                        data: [80, 85, 40, 80, 20],
                        borderColor: '#94a3b8',
                        backgroundColor: 'rgba(148, 163, 184, 0.2)',
                        pointBackgroundColor: '#94a3b8',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: '#94a3b8'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        tooltip: {
                            backgroundColor: 'rgba(15, 23, 42, 0.95)',
                            padding: 10,
                            bodyFont: { size: 12, family: 'Inter' },
                            cornerRadius: 6
                        }
                    }
                }
            });
        });
    </script>
</body>
</html>`;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const inrFormat = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
});

let chart = null;

function buildRows() {
    const tbody = document.getElementById('dataRows');
    MONTHS.forEach((month, i) => {
        const tr = document.createElement('tr');
        tr.innerHTML =
            '<th scope="row">' + month + '</th>' +
            ['income', 'expense'].map(type =>
                '<td><div class="input-group input-group-sm">' +
                '<span class="input-group-text">\u20B9</span>' +
                '<input type="number" min="0" step="0.01" inputmode="decimal" class="form-control" ' +
                'id="' + type + '-' + i + '" data-type="' + type + '" aria-label="' + month + ' ' + type + '" placeholder="0">' +
                '</div></td>'
            ).join('');
        tbody.appendChild(tr);
    });
}

function readValues(type) {
    return MONTHS.map((_, i) => {
        const value = parseFloat(document.getElementById(type + '-' + i).value);
        return Number.isFinite(value) && value > 0 ? value : 0;
    });
}

function renderChart() {
    const income = readValues('income');
    const expense = readValues('expense');

    if (chart) {
        chart.data.datasets[0].data = income;
        chart.data.datasets[1].data = expense;
        chart.update();
        return;
    }

    chart = new Chart(document.getElementById('barChart'), {
        type: 'bar',
        data: {
            labels: MONTHS,
            datasets: [
                { label: 'Income', data: income, backgroundColor: 'rgba(25, 135, 84, 0.75)' },
                { label: 'Expense', data: expense, backgroundColor: 'rgba(220, 53, 69, 0.75)' }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    title: { display: true, text: 'Amount (\u20B9)' },
                    ticks: { callback: value => inrFormat.format(value) }
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        label: ctx => ctx.dataset.label + ': ' + inrFormat.format(ctx.parsed.y)
                    }
                }
            }
        }
    });
}

function downloadChart() {
    if (!chart) return;
    const source = chart.canvas;
    // Fill a white background, since the chart canvas itself is transparent
    const out = document.createElement('canvas');
    out.width = source.width;
    out.height = source.height;
    const ctx = out.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(source, 0, 0);

    const link = document.createElement('a');
    link.download = 'bucks2bar-chart.png';
    link.href = out.toDataURL('image/png');
    link.click();
}

window.onload = function () {
    buildRows();
    const form = document.getElementById('usernameForm');
    const username = document.getElementById('username');
    const validate = () => {
        const { valid } = validateUsername(username.value);
        username.classList.toggle('is-valid', valid);
        username.classList.toggle('is-invalid', !valid);
        return valid;
    };
    form.addEventListener('submit', e => {
        e.preventDefault();
        validate();
    });
    username.addEventListener('input', () => {
        if (username.classList.contains('is-valid') || username.classList.contains('is-invalid')) validate();
    });
    document.getElementById('downloadChart').addEventListener('click', downloadChart);
    document.getElementById('chart-tab').addEventListener('shown.bs.tab', renderChart);
};
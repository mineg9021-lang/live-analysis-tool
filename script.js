// ===============================================
// UPDATE SIGNAL DISPLAY
// ===============================================

function updatePredictionDisplay(prediction) {

    const digitEl = document.getElementById('disp-digit');
    const barEl = document.getElementById('conf-bar');
    const valEl = document.getElementById('conf-val');
    const statusEl = document.getElementById('ai-status');

    // ===========================================
    // NO SIGNAL / WEAK SIGNAL
    // ===========================================

    if (
        prediction.val === '?' ||
        prediction.confidence <= 0 ||
        prediction.type === 'NO SAFE SIGNAL' ||
        prediction.type === 'WEAK MARKET'
    ) {

        digitEl.innerText = '--';

        barEl.style.width = '0%';

        valEl.innerText = '0.0%';

        statusEl.innerText = 'NO SAFE SIGNAL DETECTED';

        statusEl.style.color = 'var(--red)';

        return;
    }

    // ===========================================
    // VALID SIGNAL
    // ===========================================

    digitEl.innerText = prediction.val;

    const conf = Math.min(
        99.9,
        parseFloat(prediction.confidence)
    );

    barEl.style.width = conf + '%';

    valEl.innerText = conf.toFixed(1) + '%';

    statusEl.innerText =
        `PREDICTED: ${prediction.type}`;

    statusEl.style.color = 'var(--green)';
}
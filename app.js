document.addEventListener('DOMContentLoaded', () => {
    const { LANGUAGES, validateDecomposition, getDefaultSplit, generatePumpedString } = window.languageLogic;
    const ui = window.uiEngine;

    const languageSelect = document.getElementById('language-select');
    const stringInput = document.getElementById('string-input');
    const pInput = document.getElementById('p-input');
    const xSlider = document.getElementById('x-slider');
    const ySlider = document.getElementById('y-slider');
    const iSlider = document.getElementById('i-slider');
    const iDisplay = document.getElementById('i-value-display');
    const stringError = document.getElementById('string-error');

    const state = {
        langId: 'anbn',
        w: 'aabb',
        p: 2,
        xEnd: 1,
        yEnd: 2,
        i: 2
    };

    function onLanguageChange() {
        const langInfo = LANGUAGES[state.langId];
        state.w = langInfo.defaultString;
        stringInput.value = state.w;
        state.p = langInfo.defaultP;
        pInput.value = state.p;

        resetSplits();
        updateApp();
    }

    function resetSplits() {
        const defaultSplit = getDefaultSplit(state.w, state.p);
        state.xEnd = defaultSplit.xLen;
        state.yEnd = defaultSplit.xLen + defaultSplit.yLen;
    }


    function updateApp() {
        const langInfo = LANGUAGES[state.langId];

        stringError.textContent = '';
        if (state.w !== "") {
            const isValidString = langInfo.checkMembership(state.w);
            if (!isValidString) {
                stringError.textContent = `String does not strictly match ${langInfo.name}`;
            }
        }

        if (state.yEnd > state.w.length) state.yEnd = state.w.length;
        if (state.xEnd > state.yEnd) state.xEnd = state.yEnd;

        const xLen = state.xEnd;
        const yLen = state.yEnd - state.xEnd;
        const validCheck = validateDecomposition(xLen, yLen, state.p);

        ui.updateBadges(validCheck.rules);
        ui.updateDecompositionStatus(validCheck.isValid);

        ui.renderDecomposition('original-string-visualizer', state.w, state.xEnd, state.yEnd);
        ui.syncSliders(state.w.length, state.p, state.xEnd, state.yEnd);

        const xStr = state.w.substring(0, state.xEnd);
        const yStr = state.w.substring(state.xEnd, state.yEnd);
        const zStr = state.w.substring(state.yEnd);

        const pumpedStr = generatePumpedString(xStr, yStr, zStr, state.i);
        ui.renderPumpedString('pumped-string-visualizer', xStr, yStr, zStr, state.i);

        if (!validCheck.isValid || !langInfo.checkMembership(state.w)) {
            document.getElementById('membership-result').className = 'membership-result';
            document.getElementById('membership-result').innerHTML = `<em>Please fix the input string or split before pumping...</em>`;
        } else {
            const isPumpedInLang = langInfo.checkMembership(pumpedStr);
            ui.updateMembershipResult(isPumpedInLang, pumpedStr);
        }
    }

    languageSelect.addEventListener('change', (e) => {
        state.langId = e.target.value;
        onLanguageChange();
    });

    stringInput.addEventListener('input', (e) => {
        state.w = e.target.value;
        resetSplits();
        updateApp();
    });

    pInput.addEventListener('input', (e) => {
        state.p = parseInt(e.target.value) || 1;
        resetSplits();
        updateApp();
    });

    xSlider.addEventListener('input', (e) => {
        let val = parseInt(e.target.value);
        if (val > state.yEnd) {
            val = state.yEnd;
            xSlider.value = val;
        }
        state.xEnd = val;
        updateApp();
    });

    ySlider.addEventListener('input', (e) => {
        let val = parseInt(e.target.value);
        if (val < state.xEnd) {
            val = state.xEnd;
            ySlider.value = val;
        }
        state.yEnd = val;
        updateApp();
    });

    iSlider.addEventListener('input', (e) => {
        state.i = parseInt(e.target.value);
        iDisplay.textContent = state.i;
        updateApp();
    });

    onLanguageChange();
});

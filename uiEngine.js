window.uiEngine = (function () {
    function createCharBox(char, type) {
        const div = document.createElement('div');
        div.className = `char-box ${type}`;

        const innerSpan = document.createElement('span');
        innerSpan.className = 'char';
        innerSpan.textContent = char;

        div.appendChild(innerSpan);
        return div;
    }

    function renderDecomposition(containerId, w, xEnd, yEnd) {
        const container = document.getElementById(containerId);
        container.innerHTML = '';

        for (let i = 0; i < w.length; i++) {
            let type = '';
            if (i < xEnd) type = 'x';
            else if (i < yEnd) type = 'y';
            else type = 'z';

            const charBox = createCharBox(w[i], type);
            charBox.title = `Index: ${i}, Part: ${type}`;
            container.appendChild(charBox);
        }
    }

    function renderPumpedString(containerId, x, y, z, iCount) {
        const container = document.getElementById(containerId);
        container.innerHTML = '';

        for (let char of x) {
            container.appendChild(createCharBox(char, 'x'));
        }

        for (let j = 0; j < iCount; j++) {
            for (let char of y) {
                const box = createCharBox(char, 'y');
                box.classList.add('pumped-segment');
                box.style.animationDelay = `${j * 0.05}s`;
                container.appendChild(box);
            }
        }

        for (let char of z) {
            container.appendChild(createCharBox(char, 'z'));
        }
    }

    function updateBadges(rules) {
        const rule1Badge = document.getElementById('rule-1');
        const rule2Badge = document.getElementById('rule-2');

        rule1Badge.className = `rule badge ${rules.r1 ? 'success' : 'error'}`;
        rule2Badge.className = `rule badge ${rules.r2 ? 'success' : 'error'}`;
    }

    function updateDecompositionStatus(isValid) {
        const statusBox = document.getElementById('decomposition-status');
        if (isValid) {
            statusBox.className = 'status-box valid';
            statusBox.innerHTML = `✅ <strong>Valid Split!</strong> This split correctly follows the Pumping Lemma constraints.`;
        } else {
            statusBox.className = 'status-box invalid';
            statusBox.innerHTML = `❌ <strong>Invalid Split!</strong> Make sure |y| &ge; 1 and |xy| &le; p.`;
        }
    }

    function updateMembershipResult(isInLanguage, w) {
        const resultBox = document.getElementById('membership-result');
        if (isInLanguage) {
            resultBox.className = 'membership-result result-pass';
            resultBox.innerHTML = `✅ Result: <strong>${w || 'ε'}</strong> is STILL in However, remember we must check ALL splits to prove regularity!`;
        } else {
            resultBox.className = 'membership-result result-fail';
            resultBox.innerHTML = `❌ Result: <strong>${w || 'ε'}</strong> is NOT in the language!<br>
            <span style="font-size:1rem;font-weight:normal;opacity:0.9;">We found a valid split that fails when pumped. Thus, the language is NOT regular.</span>`;
        }
    }

    function syncSliders(wLen, p, xVal, yVal) {
        const xSlider = document.getElementById('x-slider');
        const ySlider = document.getElementById('y-slider');

        xSlider.max = wLen;
        ySlider.max = wLen;

        xSlider.value = xVal;
        ySlider.value = yVal;
    }

    return {
        renderDecomposition,
        renderPumpedString,
        updateBadges,
        updateDecompositionStatus,
        updateMembershipResult,
        syncSliders
    };
})();

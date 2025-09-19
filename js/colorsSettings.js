document.addEventListener("DOMContentLoaded", () => {
    const defaultColors = {
        background_color: '#ffffff',
        backgroundCalculator_color: '#000000',
        interationBtn_color: '#808080',
        operationBtn_color: '#DAA520',
        numericBtn_color: '#3B3B3B',
        lyrics_color: '#FFFFFF'
    };

    function loadColors() {
        let storedColors = JSON.parse(localStorage.getItem('color')) || {};
        for (const key in defaultColors) {
            if (!storedColors[key]) {
                storedColors[key] = defaultColors[key];
            }

            const input = document.getElementById(key);
            if (input) input.value = storedColors[key];
        }
        return storedColors;
    }

    function applyColors(colors) {
        document.body.style.backgroundColor = colors.background_color;
        document.querySelectorAll('.content').forEach(el => el.style.backgroundColor = colors.backgroundCalculator_color);
        document.querySelectorAll('.interation').forEach(el => el.style.backgroundColor = colors.interationBtn_color);
        document.querySelectorAll('.operator').forEach(el => el.style.backgroundColor = colors.operationBtn_color);

        const historyBtn = document.getElementById('historyBtn');
        if (historyBtn) historyBtn.style.color = colors.operationBtn_color;

        document.querySelectorAll('.numeric').forEach(el => el.style.backgroundColor = colors.numericBtn_color);
        document.querySelectorAll('.historySection').forEach(el => el.style.backgroundColor = shadeHexColor(colors.backgroundCalculator_color, 36));
        document.querySelectorAll('.historyListBtn').forEach(el => el.style.backgroundColor = shadeHexColor(colors.backgroundCalculator_color, 50));

        document.querySelectorAll('.okHistoryBtn').forEach(el => el.style.color = colors.operationBtn_color);
        document.querySelectorAll('.cleanHystoryBtn').forEach(el => el.style.color = colors.lyrics_color);

        const historyList = document.getElementById('historyList');
        if (historyList) historyList.style.color = colors.lyrics_color;

        updateLyricsColor(colors.lyrics_color);
    }

    function updateLyricsColor(color) {
        document.querySelectorAll("table button, .displayGrid input").forEach(el => {
            el.style.color = color;
        });

        const oldStyle = document.getElementById("dynamic-placeholder-style");
        if (oldStyle) oldStyle.remove();

        const style = document.createElement("style");
        style.id = "dynamic-placeholder-style";
        style.textContent = `
            .displayGrid input::placeholder {
                color: ${color};
            }
        `;
        document.head.appendChild(style);
    }

    document.querySelectorAll('input[type=color]').forEach(input => {
        input.addEventListener("input", (e) => {
            const id = e.target.id;
            const val = e.target.value;

            let colors = JSON.parse(localStorage.getItem('color')) || {};
            colors[id] = val;
            localStorage.setItem('color', JSON.stringify(colors));

            applyColors(colors);
        });
    });

    const colors = loadColors();
    applyColors(colors);

document.querySelectorAll(".settingsBtn").forEach(btn => {
    btn.addEventListener("click", () => {
        const colorsMenu = document.querySelector(".colorsMenu");
        const settingsSection = document.querySelector(".settingsSection");

        if (colorsMenu && settingsSection) {
            if (getComputedStyle(colorsMenu).display === "none") {
                settingsSection.classList.add("animateBorder");
                settingsSection.style.backgroundColor = shadeHexColor(colors.background_color, 36)
                colorsMenu.style.display = "block";
                colorsMenu.classList.add("show");
                
            } else {
                colorsMenu.classList.remove("show");
                colorsMenu.style.display = "none";
                settingsSection.style.boxShadow = "none";
                settingsSection.style.backgroundColor = "transparent"
                settingsSection.classList.remove("animateBorder");
            }
        }
    });
});

    function shadeHexColor(hex, amount) {
        hex = hex.replace('#', '');
        let num = parseInt(hex, 16);

        let r = (num >> 16) + amount;
        let g = ((num >> 8) & 0x00FF) + amount;
        let b = (num & 0x0000FF) + amount;

        r = Math.min(255, Math.max(0, r));
        g = Math.min(255, Math.max(0, g));
        b = Math.min(255, Math.max(0, b));

        return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
    }
});

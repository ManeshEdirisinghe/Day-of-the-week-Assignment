function findDay() {
    const y = Number(document.getElementById('year').value);
    const m = Number(document.getElementById('month').value);
    const d = Number(document.getElementById('day').value);
    const result = document.getElementById('result');

    if (!y || !m || !d || m < 1 || m > 12 || d < 1 || d > 31) {
        result.innerHTML = "⚠️ Please enter valid date values.";
        return;
    }

    const y0 = y - Math.floor((14 - m) / 12);
    const x = y0 + Math.floor(y0 / 4) - Math.floor(y0 / 100) + Math.floor(y0 / 400);
    const m0 = m + 12 * Math.floor((14 - m) / 12) - 2;
    const d0 = Math.floor((d + x + Math.floor(31 * m0 / 12)) % 7);

    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    result.innerHTML = `Day of the week is <b>${days[d0]}</b>`;
}
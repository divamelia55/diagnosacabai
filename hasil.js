// frontend/hasil.js
// ===============================
// RENDER HASIL DIAGNOSIS
// DATA DARI BACKEND (DATABASE)
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    // ===============================
    // 1. AMBIL DATA HASIL DIAGNOSIS
    // ===============================
    const diagnosisResult = JSON.parse(
        sessionStorage.getItem("diagnosisResult")
    );

    if (
        !diagnosisResult ||
        !diagnosisResult.diagnoses ||
        diagnosisResult.diagnoses.length === 0
    ) {
        alert("Data hasil diagnosis tidak ditemukan.");
        window.location.href = "rules.html";
        return;
    }

    // ===============================
    // 2. HASIL UTAMA (TERTINGGI)
    // ===============================
    const main = diagnosisResult.diagnoses[0];

    document.getElementById("mainDiseaseName").textContent =
        main.name || main.disease;

    document.getElementById("mainDiseaseCode").textContent =
        `Kode Penyakit: ${main.disease}`;

    // Persentase (backend kirim decimal 0.xx)
    const percent = Math.round(main.percentage * 100);

    const bar = document.getElementById("mainCFBar");
    bar.style.width = percent + "%";
    bar.classList.remove("bg-gray-400");

    if (percent >= 70) bar.classList.add("bg-chili-green");
    else if (percent >= 40) bar.classList.add("bg-yellow-500");
    else bar.classList.add("bg-red-500");

    document.getElementById("mainCFPercent").textContent =
        percent.toFixed(2) + "%";

    document.getElementById("deskripsiPenyakitContent").textContent =
        main.description || "Deskripsi tidak tersedia.";

    document.getElementById("rekomendasiPenangananContent").textContent =
        main.solution || "Solusi tidak tersedia.";

    // ===============================
    // 3. DAFTAR GEJALA INPUT
    // ===============================
    const inputBox = document.getElementById("inputGejalaList");
    inputBox.innerHTML = "";

    if (diagnosisResult.input && diagnosisResult.input.length > 0) {
        diagnosisResult.input.forEach(code => {
            inputBox.innerHTML += `
                <div class="py-2 px-3 border-b text-sm text-gray-700">
                    <b>${code}</b>
                </div>
            `;
        });
    } else {
        inputBox.innerHTML = `
            <p class="text-gray-500 italic">
                Data gejala tidak tersedia
            </p>
        `;
    }

    // ===============================
    // 4. POTENSI DIAGNOSIS LAIN
    // ===============================
    const potensiBox = document.getElementById("potensiDiagnosisLain");
    potensiBox.innerHTML = "";

    const others = diagnosisResult.diagnoses
        .slice(1)
        .filter(d => d.percentage >= 0.1);

    if (others.length === 0) {
        potensiBox.innerHTML = `
            <p class="text-gray-500 italic p-4 bg-white rounded-lg shadow-sm">
                Tidak ada potensi penyakit lain yang signifikan.
            </p>
        `;
    } else {
        others.forEach(d => {
            potensiBox.innerHTML += `
                <div class="bg-white p-4 rounded-lg shadow-sm flex justify-between items-center">
                    <div>
                        <p class="font-semibold text-gray-800">
                            ${d.name || d.disease}
                        </p>
                        <p class="text-xs text-gray-500">
                            Kode: ${d.disease}
                        </p>
                    </div>
                    <span class="font-bold text-gray-700">
                        ${(d.percentage * 100).toFixed(2)}%
                    </span>
                </div>
            `;
        });
    }
});

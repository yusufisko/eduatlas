// script.js - Mimari ve Tasarımı Ayrıştırılmış Tam Versiyon
const countrySelect = document.getElementById("countrySelect");
const universitySelect = document.getElementById("universitySelect");
const showInfo = document.getElementById("showInfo");
const infoBox = document.getElementById("infoBox");
const quickSearch = document.getElementById("quickSearch");
const searchResults = document.getElementById("searchResults");

let compareList = [];

// 1. Sayfa Yüklenince Ülkeleri Doldur
window.addEventListener("DOMContentLoaded", () => {
  for (let key in universitiesData) {
    let option = document.createElement("option");
    option.value = key;
    const firstUniKey = Object.keys(universitiesData[key])[0];
    option.textContent = universitiesData[key][firstUniKey].ülke;
    countrySelect.appendChild(option);
  }
});

// 2. Arama Çubuğu Mantığı
quickSearch.addEventListener("input", (e) => {
  const term = e.target.value.toLowerCase().trim();
  searchResults.innerHTML = "";
  
  if (term.length < 1) {
    searchResults.style.display = "none";
    return;
  }

  let matchesFound = false;

  for (let countryKey in universitiesData) {
    for (let uniKey in universitiesData[countryKey]) {
      if (uniKey.toLowerCase().includes(term)) {
        matchesFound = true;
        let div = document.createElement("div");
        div.className = "search-item";
        
        const regex = new RegExp(`(${term})`, 'gi');
        div.innerHTML = uniKey.replace(regex, '<strong>$1</strong>');

        div.onclick = () => {
          countrySelect.value = countryKey;
          updateUniversityList(countryKey);
          universitySelect.value = uniKey;
          showInfo.disabled = false;
          showUniversityDetails(countryKey, uniKey);
          quickSearch.value = uniKey;
          searchResults.style.display = "none";
        };
        searchResults.appendChild(div);
      }
    }
  }
  searchResults.style.display = matchesFound ? "block" : "none";
});

function updateUniversityList(selectedKey) {
  universitySelect.innerHTML = '<option value="">Üniversite Seçiniz</option>';
  universitySelect.disabled = !selectedKey;
  if (selectedKey) {
    Object.keys(universitiesData[selectedKey]).forEach(uni => {
      let opt = document.createElement("option");
      opt.value = uni;
      opt.textContent = uni;
      universitySelect.appendChild(opt);
    });
  }
}

// 3. Detay Gösterme Fonksiyonu
function showUniversityDetails(countryKey, uniKey) {
  const data = universitiesData[countryKey][uniKey];
  infoBox.style.display = "block";
  const imgHtml = data.resim ? `<img src="${data.resim}" class="uni-logo">` : '';
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(uniKey + " " + data.şehir)}`;

  infoBox.innerHTML = `
    <div class="info-card-rich">
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap;">
        <h2 style="margin:0;">${uniKey} <a href="${mapLink}" target="_blank" title="Haritada Gör" style="text-decoration:none;">📍</a></h2>
        <span class="badge-rank">#${data.sıralama}</span>
      </div>
      <p style="color:#7f8c8d; margin:10px 0;">📍 ${data.şehir}, ${data.ülke}</p>
      
      <div class="desc-box">
        <strong>Hakkında:</strong><br>${data.açıklama || "Detaylı açıklama ekleniyor..."}
      </div>

      <div class="burs-wrapper">
        <div class="burs-card burs-uni">
          <strong>💰 Üniversite Bursu</strong><br>${data.burs.üniversite_bursları}
        </div>
        <div class="burs-card burs-gov">
          <strong>🏛️ Devlet Bursu</strong><br>${data.burs.devlet_bursları}
        </div>
      </div>

      <div style="margin-top:20px; padding:15px; border-top:1px dashed #ccc;">
        <p><strong>🎓 Yabancı Öğrenci Kabulü:</strong> ${data.burs.yabancı_öğrenci_kabulü || "Standart prosedürler geçerlidir."}</p>
        ${data.burs.ekstra_notlar ? `<p style="color:#d35400; font-size:0.85em; margin-top:10px;">💡 ${data.burs.ekstra_notlar}</p>` : ''}
      </div>
    </div>`;
  infoBox.scrollIntoView({ behavior: 'smooth' });
}

// Select Olayları
countrySelect.addEventListener("change", function() {
  updateUniversityList(this.value);
  showInfo.disabled = true;
});

universitySelect.addEventListener("change", () => showInfo.disabled = !universitySelect.value);

showInfo.addEventListener("click", () => {
  if(countrySelect.value && universitySelect.value) {
    showUniversityDetails(countrySelect.value, universitySelect.value);
  }
});

// 4. Karşılaştırma Mantığı (Yeni Tasarım)
document.getElementById("compareBtn").onclick = () => {
  const uni = universitySelect.value;
  if (!uni) { alert("Lütfen önce bir üniversite seçin."); return; }
  if (compareList.some(item => item.uniKey === uni)) { alert("Bu üniversite zaten listede."); return; }
  
  if (compareList.length < 2) {
    compareList.push({ uniKey: uni, countryKey: countrySelect.value });
    updateCompareUI();
  } else {
    alert("En fazla 2 üniversite karşılaştırabilirsiniz.");
  }
};

function updateCompareUI() {
  const panel = document.getElementById("comparisonPanel");
  const itemsDiv = document.getElementById("compareItems");
  panel.style.display = compareList.length > 0 ? "block" : "none";
  document.getElementById("compareCount").textContent = compareList.length;
  itemsDiv.innerHTML = compareList.map(item => `<span class="compare-tag">${item.uniKey}</span>`).join(" vs ");
  document.getElementById("startCompare").disabled = compareList.length !== 2;
}

document.getElementById("clearCompare").onclick = () => { 
  compareList = []; 
  updateCompareUI(); 
  infoBox.style.display = "none";
};

document.getElementById("startCompare").onclick = () => {
  const item1 = compareList[0];
  const item2 = compareList[1];
  const data1 = universitiesData[item1.countryKey][item1.uniKey];
  const data2 = universitiesData[item2.countryKey][item2.uniKey];

  infoBox.style.display = "block";
  infoBox.innerHTML = `
    <div class="info-card-rich">
      <h3 style="text-align:center; color:#2c3e50; margin-bottom:30px;">📊 Karşılaştırma Analizi</h3>
      <div class="compare-grid">
        <div class="uni-column">
          ${renderCompareColumn(item1.uniKey, data1)}
        </div>
        <div class="uni-column">
          ${renderCompareColumn(item2.uniKey, data2)}
        </div>
      </div>
    </div>
  `;
  infoBox.scrollIntoView({ behavior: 'smooth' });
};


// Karşılaştırma Sütunlarını Render Eden Yardımcı Fonksiyon (DÜZELTİLDİ)
function renderCompareColumn(name, data) {
  return `
    <div class="uni-header-dark">
      <h4 style="margin:0; font-size: 1.1em;">${name}</h4>
      <div style="margin-top: 8px;">
        <span class="badge-rank">#${data.sıralama}</span>
      </div>
    </div>
    
    <div class="desc-box" style="font-size:0.85em;">
      <strong>Hakkında:</strong><br>${data.açıklama || "Bilgi bulunmuyor."}
    </div>
    
    <div class="burs-card burs-uni" style="margin-bottom:10px;">
      <strong>💰 Üni Bursu:</strong><br>${data.burs.üniversite_bursları}
    </div>
    
    <div class="burs-card burs-gov">
      <strong>🏛️ Devlet Bursu:</strong><br>${data.burs.devlet_bursları}
    </div>
    
    <div style="margin-top:10px; padding:12px; border-top:1px dashed #ccc; font-size:0.85em; background: #fafafa; border-radius: 8px;">
      <strong>🎓 Kabul Şartı:</strong> ${data.burs.yabancı_öğrenci_kabulü || "Standart"}
    </div>
  `;
}
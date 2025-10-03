// Map reset button functionality
var resetBtn = document.getElementById('reset-map');
if (resetBtn) {
    resetBtn.addEventListener('click', function() {
        map.setView([-4.0383, 21.7587], 6);
        if (currentSARImage) map.removeLayer(currentSARImage.layer);
        map.closePopup();
        if (citySelect) citySelect.value = "";
    });
}
// Dropdown city selection interactivity
var citySelect = document.getElementById('city-select');
if (citySelect) {
    citySelect.addEventListener('change', function() {
        var city = this.value;
        if (!city || !sarImages[city]) return;
        // Remove previous overlay if any
        if (currentSARImage) map.removeLayer(currentSARImage.layer);
        var info = sarImages[city];
            var overlay = L.imageOverlay(info.url, info.bounds, {opacity: 0.9});
            overlay.addTo(map);
            currentSARImage = {city: city, layer: overlay};
            // Zoom to fit SAR image bounds
            map.fitBounds(info.bounds, {maxZoom: 13});
            // Show popup with info and download link
            var popupContent = '<b>' + city + ' SAR Image</b><br>' +
                '<a href="' + info.url + '" target="_blank" download>Download Image</a>';
            var centerLat = (info.bounds[0][0] + info.bounds[1][0]) / 2;
            var centerLng = (info.bounds[0][1] + info.bounds[1][1]) / 2;
            L.popup({autoClose:true, closeOnClick:true})
                .setLatLng([centerLat, centerLng])
                .setContent(popupContent)
                .openOn(map);
    });
}
// =======================
// إعداد الخريطة
// =======================
// Set bounds and center for Africa
var africaBounds = [[-35, -20], [38, 55]]; // Covers most of Africa
var map = L.map('map', {
    center: [2, 20], // Central Africa
    zoom: 3,
    maxBounds: africaBounds,
    maxBoundsViscosity: 0.5,
    minZoom: 2,
    scrollWheelZoom: true
});

// طبقة الأساس OSM
var osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// طبقة SAR عامة (optional)
var sarLayer = L.tileLayer.wms('https://services.asf.alaska.edu/wms', {
    layers: 'CGS_S1_GRD_SIGMA0',
    format: 'image/png',
    transparent: true,
    version: '1.3.0',
    attribution: 'Sentinel-1 GRD via ASF'
}).addTo(map);

// =======================
// SAR images and info for each city
// =======================
const sarCities = [
  {
    name: "Kinshasa",
    coords: [-4.4419, 15.2663],
    info: "Kinshasa is the capital and largest city of the Democratic Republic of the Congo, located along the Congo River.",
    images: {
      2025: {
        url: "https://datapool.asf.alaska.edu/BROWSE/SA/S1A_IW_GRDH_1SDV_20210104T042534_20210104T042559_035983_043728_26D2.jpg",
        bounds: [[-5.3, 14.7], [-3.6, 16.8]]
      },
      2024: {
        url: "https://datapool.asf.alaska.edu/BROWSE/SA/S1A_IW_GRDH_1SDV_20240118T043534_20240118T043559_052156_064DEB_38F4.jpg",
        bounds: [[-5.3, 14.7], [-3.6, 16.8]]
      },
      2023: {
        url: "https://datapool.asf.alaska.edu/BROWSE/SA/S1A_IW_GRDH_1SDV_20231112T044353_20231112T044418_051179_062C52_310E.jpg",
        bounds: [[-5.3, 14.7], [-3.6, 16.8]]
      }
    }
  },
  {
    name: "Lubumbashi",
    coords: [-11.6602, 27.4794],
    info: "Lubumbashi is the second largest city in the DRC and the mining capital of the country, located in the southeast.",
    images: {
      2025: {
        url: "https://datapool.asf.alaska.edu/BROWSE/SA/S1A_IW_GRDH_1SDV_20250927T034745_20250927T034810_061168_07A06D_38EA.jpg",
        bounds: [[-12.3, 26.7], [-11.0, 28.3]]
      },
      2024: {
        url: "https://datapool.asf.alaska.edu/BROWSE/SA/S1A_IW_GRDH_1SDV_20240616T034747_20240616T034812_054343_069C72_F26E.jpg",
        bounds: [[-12.3, 26.7], [-11.0, 28.3]]
      },
      2023: {
        url: "https://datapool.asf.alaska.edu/BROWSE/SA/S1A_IW_GRDH_1SDV_20231120T033955_20231120T034020_051295_063054_2CAF.jpg",
        bounds: [[-12.3, 26.7], [-11.0, 28.3]]
      }
    }
  },
  {
    name: "Goma",
    coords: [-1.6783, 29.2219],
    info: "Goma is a city on the northern shore of Lake Kivu, near the Rwandan border, known for its proximity to active volcanoes.",
    images: {
      2025: {
        url: "https://datapool.asf.alaska.edu/BROWSE/SA/S1A_IW_GRDH_1SDV_20250927T034515_20250927T034540_061168_07A06D_3BC0.jpg",
        bounds: [[-2.1, 28.7], [-1.2, 29.7]]
      },
      2024: {
        url: "https://datapool.asf.alaska.edu/BROWSE/SA/S1A_IW_GRDH_1SDV_20241119T034516_20241119T034541_056618_06F1D5_C641.jpg",
        bounds: [[-2.1, 28.7], [-1.2, 29.7]]
      },
      2023: {
        url: "https://datapool.asf.alaska.edu/BROWSE/SA/S1A_IW_GRDH_1SDV_20231030T162127_20231030T162152_050996_062606_46F7.jpg",
        bounds: [[-2.1, 28.7], [-1.2, 29.7]]
      }
    }
  },
  {
    name: "Kisangani",
    coords: [0.518, 25.200],
    info: "Kisangani is a major inland port city on the Congo River in the northeastern part of the DRC.",
    images: {
      2025: {
        url: "https://datapool.asf.alaska.edu/BROWSE/SA/S1A_IW_GRDH_1SDV_20250422T040125_20250422T040150_058864_074BB8_2738.jpg",
        bounds: [[0.15, 24.7], [1.1, 26.1]]
      },
      2024: {
        url: "https://datapool.asf.alaska.edu/BROWSE/SA/S1A_IW_GRDH_1SDV_20240103T040929_20240103T040954_051937_064676_FB3C.jpg",
        bounds: [[0.15, 24.7], [1.1, 26.1]]
      },
      2023: {
        url: "https://datapool.asf.alaska.edu/BROWSE/SA/S1A_IW_GRDH_1SDV_20231030T040135_20231030T040200_050989_0625C4_EF3E.jpg",
        bounds: [[0.15, 24.7], [1.1, 26.1]]
      }
    }
  },
  {
    name: "Mbandaka",
    coords: [0.048, 18.260],
    info: "Mbandaka is a city on the Congo River, serving as the capital of the Équateur Province.",
    images: {
      2025: {
        url: "https://datapool.asf.alaska.edu/BROWSE/SA/S1A_IW_GRDH_1SDV_20250921T043419_20250921T043444_061081_079CE6_631A.jpg",
        bounds: [[-0.3, 17.7], [0.6, 19.0]]
      },
      2024: {
        url: "https://datapool.asf.alaska.edu/BROWSE/SA/S1A_IW_GRDH_1SDV_20241231T043415_20241231T043440_057231_070A1D_CB03.jpg",
        bounds: [[-0.3, 17.7], [0.6, 19.0]]
      },
      2023: {
        url: "https://datapool.asf.alaska.edu/BROWSE/SA/S1A_IW_GRDH_1SDV_20231119T043422_20231119T043447_051281_062FD5_551E.jpg",
        bounds: [[-0.3, 17.7], [0.6, 19.0]]
      }
    }
  },
  {
    name: "Kananga",
    coords: [-5.895, 22.400],
    info: "Kananga is the capital of the Kasai-Central Province, located in the south-central region of the DRC.",
    images: {
      2025: {
        url: "https://datapool.asf.alaska.edu/BROWSE/SA/S1A_IW_GRDH_1SDV_20250918T041123_20250918T041148_061037_079B26_7621.jpg",
        bounds: [[-6.25, 21.7], [-5.2, 23.1]]
      },
      2024: {
        url: "https://datapool.asf.alaska.edu/BROWSE/SA/S1A_IW_GRDH_1SDV_20240110T040247_20240110T040312_052039_0649FD_2961.jpg",
        bounds: [[-6.25, 21.7], [-5.2, 23.1]]
      },
      2023: {
        url: "https://datapool.asf.alaska.edu/BROWSE/SA/S1A_IW_GRDH_1SDV_20231111T040250_20231111T040315_051164_062BC7_40FD.jpg",
        bounds: [[-6.25, 21.7], [-5.2, 23.1]]
      }
    }
  }
];

let currentSARImage = null;

// Add markers and interactivity
sarCities.forEach(function(obj) {
    const marker = L.marker(obj.coords).addTo(map)
      .bindPopup(`<b>${obj.name}</b><br><span style='font-size:13px;color:#444;'>${obj.info}</span><br><button class='show-sar-btn' data-city='${obj.name}'>Show SAR Image</button>`);
    marker.on('click', function(e) {
        // If SAR overlay is already active for this city, remove it and close popup
        if(currentSARImage && currentSARImage.city === obj.name){
            map.removeLayer(currentSARImage.layer);
            currentSARImage = null;
            map.closePopup();
            return;
        }
        // If SAR overlay is not active, show info popup with button
        if(!currentSARImage || currentSARImage.city !== obj.name) {
            setTimeout(attachShowSARButtonHandler, 100); // Wait for DOM
        }
    });
});

function createSARModal(obj) {
  // Remove existing modal if present
  let oldModal = document.getElementById('sar-modal');
  if (oldModal) oldModal.remove();
  // Create modal
  let modal = document.createElement('div');
  modal.id = 'sar-modal';
  modal.style.position = 'fixed';
  modal.style.top = 0;
  modal.style.left = 0;
  modal.style.width = '100vw';
  modal.style.height = '100vh';
  modal.style.background = 'rgba(0,0,0,0.92)';
  modal.style.display = 'flex';
  modal.style.flexDirection = 'column';
  modal.style.alignItems = 'center';
  modal.style.justifyContent = 'center';
  modal.style.zIndex = 2000;
  modal.innerHTML = `
    <button id='sar-modal-x' style='position:absolute;top:24px;right:32px;font-size:2.2rem;background:none;border:none;color:#fff;cursor:pointer;z-index:2100;' title='Close'>&times;</button>
    <div id='sar-modal-content' style='max-width:96vw;max-height:90vh;display:flex;flex-direction:column;align-items:center;'>
      <img src='${obj.url}' alt='${obj.name} SAR' style='max-width:96vw;max-height:80vh;border-radius:10px;box-shadow:0 4px 32px #0008;'>
      <div style='color:#fff;margin:18px 0 0 0;font-size:1.2rem;text-align:center;'>${obj.name} SAR Image<br><span style='font-size:1rem;color:#ddd;'>${obj.info}</span></div>
      <a href='${obj.url}' target='_blank' download style='margin:14px 0 0 0;color:#38bdf8;font-size:1.1rem;'>Download Image</a>
      <button id='close-sar-modal' style='margin:22px 0 0 0;padding:10px 28px;font-size:1.1rem;border-radius:8px;border:none;background:#38bdf8;color:#fff;cursor:pointer;'>Close</button>
    </div>
  `;
  document.body.appendChild(modal);
  document.getElementById('close-sar-modal').onclick = function() {
    modal.remove();
  };
  document.getElementById('sar-modal-x').onclick = function() {
    modal.remove();
  };
  // Close modal on Escape key
  window.addEventListener('keydown', function escListener(e) {
    if (e.key === 'Escape') {
      modal.remove();
      window.removeEventListener('keydown', escListener);
    }
  });
  // Close modal when clicking outside content
  modal.addEventListener('mousedown', function(e) {
    if (e.target === modal) {
      modal.remove();
    }
  });
}

function attachShowSARButtonHandler() {
  document.querySelectorAll('.show-sar-btn').forEach(btn => {
    btn.onclick = function() {
      const city = btn.getAttribute('data-city');
      const obj = sarCities.find(o => o.name === city);
      if (!obj) return;
      const imgData = obj.images && obj.images[selectedYear] ? obj.images[selectedYear] : (obj.images ? obj.images['2025'] : obj);
      createSARModal({
        name: obj.name,
        url: imgData.url,
        bounds: imgData.bounds,
        info: obj.info
      });
    };
  });
}

// =======================
// تحكم في الطبقات
// =======================
var baseMaps = { "OpenStreetMap": osm };
var overlayMaps = { "SAR Backscatter (σ⁰)": sarLayer };
L.control.layers(baseMaps, overlayMaps, { collapsed: false }).addTo(map);

// =======================
// أسطورة
// =======================
var legend = L.control({ position: 'bottomright' });
legend.onAdd = function () {
    var div = L.DomUtil.create('div', 'legend');
    div.innerHTML += "<b>SAR Backscatter (σ⁰)</b><br>";
    div.innerHTML += "Dark = less reflection <br>";
    div.innerHTML += "light = more reflection<br>";
    return div;
};
legend.addTo(map);

// Add select bar interactivity for cities
function setupCitySelectBar() {
  var select = document.getElementById('city-select');
  if (!select) return;
  select.innerHTML = '<option value="">-- Choose a city --</option>' + sarCities.map(obj => `<option value="${obj.name}">${obj.name}</option>`).join('');
  select.onchange = function() {
    var city = select.value;
    if (!city) return;
    var obj = sarCities.find(o => o.name === city);
    if (!obj) return;
    map.setView(obj.coords, 7, {animate:true});
    // Open marker popup with info
    var marker = null;
    map.eachLayer(function(layer) {
      if (layer instanceof L.Marker && layer.getLatLng().lat === obj.coords[0] && layer.getLatLng().lng === obj.coords[1]) {
        marker = layer;
      }
    });
    if (marker) marker.openPopup();
  };
}
setupCitySelectBar();

// Add year select bar to the UI if not present
function setupYearSelectBar() {
  let yearBar = document.getElementById('year-select');
  if (!yearBar) {
    const controls = document.querySelector('.controls-bar') || document.body;
    yearBar = document.createElement('select');
    yearBar.id = 'year-select';
    yearBar.style.marginLeft = '16px';
    yearBar.innerHTML = '<option value="2025">2025</option><option value="2024">2024</option><option value="2023">2023</option>';
    controls.appendChild(yearBar);
  }
}
setupYearSelectBar();

// Track selected year
let selectedYear = '2025';
document.getElementById('year-select').onchange = function() {
  selectedYear = this.value;
};

/* ========================================================================
   JanPriority — Leaflet Map Integration
   Depends on: Leaflet.js, leaflet-heat, window.JanPriority (data.js)
   Exports: window.dashboardMap
   ======================================================================== */

window.dashboardMap = {
  map: null,
  heatLayer: null,
  markerLayers: {
    schools: null,
    hospitals: null,
    roads: null,
    submissions: null
  },
  wardMarkers: [],
  activeLayers: { heatmap: true, schools: false, hospitals: false, submissions: false },

  /**
   * Initialize the Leaflet map centered on constituency
   * @param {string} containerId - DOM ID of the map container
   */
  init: function (containerId) {
    // Initialize map centered on fictional Janpur constituency (Delhi-NCR area)
    this.map = L.map(containerId, {
      center: [28.6200, 77.2100],
      zoom: 13,
      zoomControl: true,
      attributionControl: false,
      scrollWheelZoom: true
    });

    // Add dark-themed tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      className: 'dark-tiles'
    }).addTo(this.map);

    // Build all layers
    this.buildHeatmap();
    this.buildWardMarkers();
    this.buildInfrastructureMarkers();
    this.buildSubmissionClusters();

    // Show heatmap by default
    this.toggleLayer('heatmap', true);

    // Fix tile loading after container visibility changes
    var self = this;
    setTimeout(function () {
      self.map.invalidateSize();
    }, 300);
  },

  /**
   * Build heatmap layer from submission coordinates and urgency
   * @param {Array} [submissions] - optional filtered submissions; defaults to all
   */
  buildHeatmap: function (submissions) {
    submissions = submissions || window.JanPriority.getSubmissions();
    var heatData = submissions.map(function (s) {
      var intensity =
        s.urgency === 'critical' ? 1.0 :
        s.urgency === 'high' ? 0.7 :
        s.urgency === 'medium' ? 0.4 : 0.2;
      return [s.lat, s.lng, intensity];
    });
    this.heatLayer = L.heatLayer(heatData, {
      radius: 30,
      blur: 20,
      maxZoom: 15,
      gradient: {
        0.2: '#00d4aa',
        0.4: '#3b82f6',
        0.6: '#f59e0b',
        0.8: '#ff6b35',
        1.0: '#f43f5e'
      }
    });
  },

  /**
   * Build ward center markers with proportional radius
   */
  buildWardMarkers: function () {
    var wards = window.JanPriority.getWards();
    var submissions = window.JanPriority.getSubmissions();
    var self = this;

    wards.forEach(function (w) {
      var count = submissions.filter(function (s) { return s.wardId === w.id; }).length;
      var marker = L.circleMarker([w.lat, w.lng], {
        radius: Math.max(8, Math.min(22, count / 1.5)),
        fillColor: '#ff6b35',
        fillOpacity: 0.25,
        color: '#ff6b35',
        weight: 2
      });

      var popupHTML =
        '<div style="font-family:Inter,sans-serif;min-width:160px;">' +
          '<strong style="font-size:1rem;display:block;margin-bottom:6px;">' + w.name + '</strong>' +
          '<div style="display:flex;flex-direction:column;gap:4px;font-size:0.85rem;">' +
            '<span>📝 Submissions: <strong>' + count + '</strong></span>' +
            '<span>👥 Population: <strong>' + w.population.toLocaleString() + '</strong></span>' +
            '<span>📖 Literacy: <strong>' + (w.literacyRate * 100).toFixed(0) + '%</strong></span>' +
            '<span>🏫 Nearest School: <strong>' + (w.nearestSchoolKm || 'N/A') + ' km</strong></span>' +
            '<span>🏥 Hospital Beds/1000: <strong>' + (w.hospitalBedsPer1000 || 'N/A') + '</strong></span>' +
          '</div>' +
        '</div>';

      marker.bindPopup(popupHTML);
      marker.addTo(self.map);
      self.wardMarkers.push(marker);
    });
  },

  /**
   * Build infrastructure markers (schools, hospitals)
   */
  buildInfrastructureMarkers: function () {
    var infra = window.JanPriority.getInfrastructure();

    // Schools layer
    this.markerLayers.schools = L.layerGroup();
    var schools = infra.filter(function (i) { return i.type === 'school'; });
    var self = this;

    schools.forEach(function (i) {
      var m = L.marker([i.lat, i.lng], {
        icon: L.divIcon({
          html: '<div style="background:#3b82f6;color:white;border-radius:50%;width:30px;height:30px;display:flex;align-items:center;justify-content:center;font-size:15px;box-shadow:0 2px 10px rgba(59,130,246,0.4);border:2px solid rgba(255,255,255,0.2);">🏫</div>',
          iconSize: [30, 30],
          iconAnchor: [15, 15],
          className: 'infra-marker'
        })
      });
      m.bindPopup(
        '<div style="font-family:Inter,sans-serif;">' +
          '<strong>🏫 ' + i.name + '</strong>' +
          (i.capacity ? '<br>Capacity: ' + i.capacity : '') +
        '</div>'
      );
      self.markerLayers.schools.addLayer(m);
    });

    // Hospitals layer
    this.markerLayers.hospitals = L.layerGroup();
    var hospitals = infra.filter(function (i) { return i.type === 'hospital'; });

    hospitals.forEach(function (i) {
      var m = L.marker([i.lat, i.lng], {
        icon: L.divIcon({
          html: '<div style="background:#f43f5e;color:white;border-radius:50%;width:30px;height:30px;display:flex;align-items:center;justify-content:center;font-size:15px;box-shadow:0 2px 10px rgba(244,63,94,0.4);border:2px solid rgba(255,255,255,0.2);">🏥</div>',
          iconSize: [30, 30],
          iconAnchor: [15, 15],
          className: 'infra-marker'
        })
      });
      m.bindPopup(
        '<div style="font-family:Inter,sans-serif;">' +
          '<strong>🏥 ' + i.name + '</strong>' +
          (i.beds ? '<br>Beds: ' + i.beds : '') +
        '</div>'
      );
      self.markerLayers.hospitals.addLayer(m);
    });
  },

  /**
   * Build individual submission markers (initially hidden)
   */
  buildSubmissionClusters: function () {
    this.markerLayers.submissions = L.layerGroup();
    var submissions = window.JanPriority.getSubmissions();
    var self = this;

    var colorMap = {
      education: '#3b82f6',
      healthcare: '#f43f5e',
      roads: '#f59e0b',
      water: '#00d4aa',
      employment: '#10b981',
      electricity: '#8b5cf6',
      safety: '#ff6b35'
    };

    submissions.forEach(function (s) {
      var c = colorMap[s.category] || '#00d4aa';
      var urgencyRadius = s.urgency === 'critical' ? 7 : s.urgency === 'high' ? 6 : 5;
      var m = L.circleMarker([s.lat, s.lng], {
        radius: urgencyRadius,
        fillColor: c,
        fillOpacity: 0.7,
        color: c,
        weight: 1
      });
      var truncatedText = s.text.length > 120 ? s.text.substring(0, 120) + '…' : s.text;
      m.bindPopup(
        '<div style="font-family:Inter,sans-serif;max-width:220px;">' +
          '<strong>' + s.ward + '</strong>' +
          '<br><span style="color:' + c + ';font-weight:500;">' + self.capitalizeFirst(s.category) + '</span>' +
          '<br><span style="font-size:0.8rem;color:#8899aa;">Urgency: ' + self.capitalizeFirst(s.urgency) + '</span>' +
          '<br><span style="font-size:0.82rem;margin-top:4px;display:block;">' + truncatedText + '</span>' +
        '</div>'
      );
      self.markerLayers.submissions.addLayer(m);
    });
  },

  /**
   * Toggle a layer on/off
   * @param {string} layerName - 'heatmap' | 'schools' | 'hospitals' | 'submissions'
   * @param {boolean} show - true to add, false to remove
   */
  toggleLayer: function (layerName, show) {
    var layerMap = {
      heatmap: this.heatLayer,
      schools: this.markerLayers.schools,
      hospitals: this.markerLayers.hospitals,
      submissions: this.markerLayers.submissions
    };
    var layer = layerMap[layerName];
    if (!layer) return;

    if (show) {
      layer.addTo(this.map);
    } else {
      this.map.removeLayer(layer);
    }

    this.activeLayers[layerName] = show;
  },

  /**
   * Refresh map data when filters change
   * @param {Array} filteredSubmissions - filtered submissions array
   */
  refresh: function (filteredSubmissions) {
    // Remove and rebuild heatmap with filtered data
    if (this.heatLayer && this.map.hasLayer(this.heatLayer)) {
      this.map.removeLayer(this.heatLayer);
    }

    var heatData = filteredSubmissions.map(function (s) {
      var intensity =
        s.urgency === 'critical' ? 1.0 :
        s.urgency === 'high' ? 0.7 :
        s.urgency === 'medium' ? 0.4 : 0.2;
      return [s.lat, s.lng, intensity];
    });

    this.heatLayer = L.heatLayer(heatData, {
      radius: 30,
      blur: 20,
      maxZoom: 15,
      gradient: {
        0.2: '#00d4aa',
        0.4: '#3b82f6',
        0.6: '#f59e0b',
        0.8: '#ff6b35',
        1.0: '#f43f5e'
      }
    });

    // Re-add heatmap if it was active
    if (this.activeLayers.heatmap) {
      this.heatLayer.addTo(this.map);
    }

    // Rebuild submission markers with filtered data
    if (this.markerLayers.submissions && this.map.hasLayer(this.markerLayers.submissions)) {
      this.map.removeLayer(this.markerLayers.submissions);
    }

    this.markerLayers.submissions = L.layerGroup();
    var self = this;
    var colorMap = {
      education: '#3b82f6',
      healthcare: '#f43f5e',
      roads: '#f59e0b',
      water: '#00d4aa',
      employment: '#10b981',
      electricity: '#8b5cf6',
      safety: '#ff6b35'
    };

    filteredSubmissions.forEach(function (s) {
      var c = colorMap[s.category] || '#00d4aa';
      var urgencyRadius = s.urgency === 'critical' ? 7 : s.urgency === 'high' ? 6 : 5;
      var m = L.circleMarker([s.lat, s.lng], {
        radius: urgencyRadius,
        fillColor: c,
        fillOpacity: 0.7,
        color: c,
        weight: 1
      });
      var truncatedText = s.text.length > 120 ? s.text.substring(0, 120) + '…' : s.text;
      m.bindPopup(
        '<div style="font-family:Inter,sans-serif;max-width:220px;">' +
          '<strong>' + s.ward + '</strong>' +
          '<br><span style="color:' + c + ';font-weight:500;">' + self.capitalizeFirst(s.category) + '</span>' +
          '<br><span style="font-size:0.82rem;margin-top:4px;display:block;">' + truncatedText + '</span>' +
        '</div>'
      );
      self.markerLayers.submissions.addLayer(m);
    });

    if (this.activeLayers.submissions) {
      this.markerLayers.submissions.addTo(this.map);
    }
  },

  /**
   * Fit map bounds to show all active data points
   */
  fitBounds: function () {
    var allCoords = [];
    this.wardMarkers.forEach(function (m) {
      var ll = m.getLatLng();
      allCoords.push([ll.lat, ll.lng]);
    });
    if (allCoords.length > 1) {
      this.map.fitBounds(allCoords, { padding: [30, 30] });
    }
  },

  /**
   * Capitalize first letter utility
   * @param {string} str
   * @returns {string}
   */
  capitalizeFirst: function (str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
};

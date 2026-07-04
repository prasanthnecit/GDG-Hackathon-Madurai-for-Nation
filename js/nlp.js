window.nlpEngine = {
  // Category keyword dictionaries (English + Hindi)
  keywords: {
    education: ['school', 'college', 'teacher', 'student', 'classroom', 'education', 'library', 'scholarship', 'exam', 'enrollment', 'स्कूल', 'शिक्षा', 'शिक्षक', 'विद्यार्थी', 'कॉलेज', 'पुस्तकालय'],
    healthcare: ['hospital', 'doctor', 'medicine', 'health', 'clinic', 'nurse', 'ambulance', 'vaccine', 'patient', 'अस्पताल', 'डॉक्टर', 'दवाई', 'स्वास्थ्य', 'क्लिनिक'],
    roads: ['road', 'pothole', 'street', 'highway', 'transport', 'bus', 'traffic', 'सड़क', 'गड्ढा', 'परिवहन', 'बस', 'यातायात'],
    water: ['water', 'tap', 'supply', 'drinking', 'pipeline', 'pump', 'जल', 'पानी', 'नल', 'आपूर्ति', 'पाइपलाइन'],
    sanitation: ['toilet', 'garbage', 'drain', 'sewer', 'waste', 'clean', 'शौचालय', 'कचरा', 'नाली', 'सीवर', 'स्वच्छता', 'सफाई'],
    employment: ['job', 'work', 'employment', 'salary', 'factory', 'industry', 'skill', 'रोज़गार', 'नौकरी', 'काम', 'वेतन', 'कारखाना'],
    electricity: ['power', 'electricity', 'light', 'wire', 'transformer', 'cut', 'बिजली', 'प्रकाश', 'तार', 'ट्रांसफार्मर', 'कटौती'],
    housing: ['house', 'home', 'shelter', 'roof', 'building', 'आवास', 'घर', 'मकान', 'छत', 'इमारत']
  },
  
  // Urgency multipliers
  urgencyWeights: { low: 0.5, medium: 1.0, high: 1.5, critical: 2.0 },
  
  // Priority scoring weights (configurable)
  weights: { citizenDemand: 0.35, infraGap: 0.25, demographicNeed: 0.25, feasibility: 0.15 },
  
  // Calculate citizen demand score for a category in a ward
  calcCitizenDemand: function(category, wardId, submissions) {
    let score = 0;
    submissions.forEach(sub => {
      if (sub.category === category && sub.wardId === wardId) {
        let weight = this.urgencyWeights[sub.urgency] || 1.0;
        let daysAgo = (Date.now() - new Date(sub.timestamp).getTime()) / (1000 * 3600 * 24);
        let recencyFactor = Math.max(0.2, 1 - (daysAgo / 90)); // decay over 90 days
        score += weight * recencyFactor;
      }
    });
    // Normalize (assume max score around 15 is 100)
    return Math.min(100, (score / 15) * 100);
  },
  
  // Calculate infrastructure gap score for a category in a ward  
  calcInfraGap: function(category, wardId, wards, infrastructure) {
    const ward = wards.find(w => w.id === wardId);
    if (!ward) return 50;

    let score = 50;
    if (category === 'education') {
      score = Math.min(100, (ward.nearestSchoolKm / 5) * 100); // 5km is very far
    } else if (category === 'healthcare') {
      score = Math.min(100, (ward.nearestHospitalKm / 10) * 100);
    } else if (category === 'roads') {
      score = (1 - ward.roadConditionIndex) * 100;
    } else if (category === 'water') {
      score = Math.min(100, ((24 - ward.waterSupplyHours) / 24) * 100);
    }
    return score;
  },
  
  // Calculate demographic need score
  calcDemographicNeed: function(category, wardId, wards) {
    const ward = wards.find(w => w.id === wardId);
    if (!ward) return 50;
    
    let score = 50;
    if (category === 'education') {
      score = (1 - ward.literacyRate) * 100 * 0.5 + (1 - ward.schoolEnrollmentRate) * 100 * 0.5;
    } else if (category === 'healthcare') {
      score = ward.povertyIndex * 100 * 0.7 + (1 - ward.hospitalBedsPerCapita*1000) * 30; // rough heuristic
    } else {
      score = ward.povertyIndex * 100;
    }
    return Math.min(100, Math.max(0, score));
  },
  
  // Calculate feasibility score
  calcFeasibility: function(estimatedCostLakhs) {
    // MP LADS fund is typically 5 crore (500 lakhs)
    let score = 100 * (1 - estimatedCostLakhs/500);
    return Math.max(10, Math.min(100, score));
  },
  
  // Score a single project
  scoreProject: function(project, submissions, wards, infrastructure) {
    const cd = this.calcCitizenDemand(project.category, project.wardId, submissions);
    const ig = this.calcInfraGap(project.category, project.wardId, wards, infrastructure);
    const dn = this.calcDemographicNeed(project.category, project.wardId, wards);
    const f = this.calcFeasibility(project.estimatedCostLakhs);
    const total = this.weights.citizenDemand * cd + this.weights.infraGap * ig + this.weights.demographicNeed * dn + this.weights.feasibility * f;
    return { total: Math.round(total), citizenDemand: Math.round(cd), infraGap: Math.round(ig), demographicNeed: Math.round(dn), feasibility: Math.round(f) };
  },
  
  // Score and rank all projects
  rankProjects: function() {
    const data = window.JanPriority;
    return data.projects.map(p => ({
      ...p,
      scores: this.scoreProject(p, data.submissions, data.wards, data.infrastructure)
    })).sort((a, b) => b.scores.total - a.scores.total);
  },
  
  // Get theme distribution (count submissions per category)
  getThemeDistribution: function(submissions) {
    const dist = {};
    window.JanPriority.CATEGORIES.forEach(c => dist[c] = 0);
    submissions.forEach(s => { if (dist[s.category] !== undefined) dist[s.category]++; });
    return dist;
  },
  
  // Extract top keywords from submissions
  extractKeywords: function(submissions) {
    const counts = {};
    const stopwords = ['the','a','an','and','or','but','is','are','was','were','in','on','at','to','for','of','with','this','that'];
    
    submissions.forEach(s => {
      let words = s.text.toLowerCase().replace(/[.,!?]/g, '').split(/\s+/);
      words.forEach(w => {
        if (w.length > 3 && !stopwords.includes(w)) {
          counts[w] = (counts[w] || 0) + 1;
        }
      });
    });
    
    let arr = Object.keys(counts).map(w => ({ word: w, count: counts[w], category: 'default' }));
    arr.sort((a,b) => b.count - a.count);
    return arr.slice(0, 50);
  },
  
  // Get ward-level demand density
  getWardDensity: function(submissions) {
    const wardMap = {};
    submissions.forEach(s => {
      if (!wardMap[s.wardId]) {
        wardMap[s.wardId] = { wardId: s.wardId, ward: s.ward, count: 0, categoryCounts: {}, urgencyTotal: 0 };
      }
      wardMap[s.wardId].count++;
      wardMap[s.wardId].categoryCounts[s.category] = (wardMap[s.wardId].categoryCounts[s.category] || 0) + 1;
      wardMap[s.wardId].urgencyTotal += this.urgencyWeights[s.urgency] || 1;
    });
    
    return Object.values(wardMap).map(w => {
      let topCat = Object.keys(w.categoryCounts).reduce((a, b) => w.categoryCounts[a] > w.categoryCounts[b] ? a : b);
      w.topCategory = topCat;
      w.avgUrgency = w.urgencyTotal / w.count;
      return w;
    }).sort((a,b) => b.count - a.count);
  },
  
  // Get submission trend (count by week or month)
  getSubmissionTrend: function(submissions) {
    const trend = {};
    submissions.forEach(s => {
      let d = new Date(s.timestamp);
      let week = d.toLocaleString('default', { month: 'short' }) + ' W' + Math.ceil(d.getDate()/7);
      trend[week] = (trend[week] || 0) + 1;
    });
    return Object.keys(trend).sort((a,b) => {
      // rough sorting since it's mock data
      return 1;
    }).map(k => ({ week: k, count: trend[k] }));
  },
  
  // Get demand vs need radar data for a ward
  getDemandVsNeed: function(wardId, submissions, wards) {
    const res = {};
    window.JanPriority.CATEGORIES.forEach(c => {
      res[c] = {
        demand: this.calcCitizenDemand(c, wardId, submissions),
        need: this.calcDemographicNeed(c, wardId, wards)
      };
    });
    return res;
  },
  
  // Find related submissions for a project
  getRelatedSubmissions: function(project, submissions) {
    let filtered = submissions.filter(s => s.category === project.category && s.wardId === project.wardId);
    filtered.sort((a, b) => {
      let aW = this.urgencyWeights[a.urgency] || 1;
      let bW = this.urgencyWeights[b.urgency] || 1;
      if (aW !== bW) return bW - aW;
      return new Date(b.timestamp) - new Date(a.timestamp);
    });
    return filtered.slice(0, 10);
  }
};

/* ============================================================
   JanPriority — Seed Data & localStorage Persistence
   ============================================================ */

window.JanPriority = {

  // ── Constants ────────────────────────────────────────────────
  CATEGORIES: ['education', 'healthcare', 'roads', 'water', 'sanitation', 'employment', 'electricity', 'housing'],
  URGENCY_LEVELS: ['low', 'medium', 'high', 'critical'],
  STORAGE_KEY: 'janpriority_submissions',

  // ── Data Arrays ──────────────────────────────────────────────
  submissions: [],

  wards: [
    { id: 1, name: 'Rajpur', population: 48000, literacyRate: 0.68, povertyIndex: 0.42, nearestSchoolKm: 3.8, nearestHospitalKm: 7.2, hospitalBedsPerCapita: 0.0002, schoolEnrollmentRate: 0.58, waterSupplyHours: 4, roadConditionIndex: 0.35, lat: 28.6250, lng: 77.1950 },
    { id: 2, name: 'Lakshminagar', population: 62000, literacyRate: 0.78, povertyIndex: 0.28, nearestSchoolKm: 1.2, nearestHospitalKm: 3.5, hospitalBedsPerCapita: 0.0008, schoolEnrollmentRate: 0.75, waterSupplyHours: 8, roadConditionIndex: 0.65, lat: 28.6320, lng: 77.2150 },
    { id: 3, name: 'Gandhipuram', population: 35000, literacyRate: 0.61, povertyIndex: 0.48, nearestSchoolKm: 4.5, nearestHospitalKm: 9.1, hospitalBedsPerCapita: 0.0001, schoolEnrollmentRate: 0.52, waterSupplyHours: 3, roadConditionIndex: 0.28, lat: 28.6100, lng: 77.1800 },
    { id: 4, name: 'Ambedkarnagar', population: 41000, literacyRate: 0.72, povertyIndex: 0.38, nearestSchoolKm: 2.8, nearestHospitalKm: 5.5, hospitalBedsPerCapita: 0.0004, schoolEnrollmentRate: 0.63, waterSupplyHours: 5, roadConditionIndex: 0.42, lat: 28.6180, lng: 77.2300 },
    { id: 5, name: 'Nehru Colony', population: 55000, literacyRate: 0.82, povertyIndex: 0.22, nearestSchoolKm: 0.8, nearestHospitalKm: 2.1, hospitalBedsPerCapita: 0.0012, schoolEnrollmentRate: 0.82, waterSupplyHours: 12, roadConditionIndex: 0.78, lat: 28.6400, lng: 77.2050 },
    { id: 6, name: 'Subhashnagar', population: 38000, literacyRate: 0.65, povertyIndex: 0.45, nearestSchoolKm: 3.2, nearestHospitalKm: 6.8, hospitalBedsPerCapita: 0.0003, schoolEnrollmentRate: 0.55, waterSupplyHours: 4, roadConditionIndex: 0.32, lat: 28.6050, lng: 77.2200 },
    { id: 7, name: 'Sarojini Vihar', population: 44000, literacyRate: 0.75, povertyIndex: 0.32, nearestSchoolKm: 1.8, nearestHospitalKm: 4.2, hospitalBedsPerCapita: 0.0006, schoolEnrollmentRate: 0.70, waterSupplyHours: 7, roadConditionIndex: 0.55, lat: 28.6350, lng: 77.1880 },
    { id: 8, name: 'Kalam Nagar', population: 52000, literacyRate: 0.70, povertyIndex: 0.35, nearestSchoolKm: 2.5, nearestHospitalKm: 5.8, hospitalBedsPerCapita: 0.0005, schoolEnrollmentRate: 0.65, waterSupplyHours: 6, roadConditionIndex: 0.48, lat: 28.6220, lng: 77.2400 }
  ],

  // ── Seed Submissions (120 total) ─────────────────────────────
  _seedSubmissions: [
    // ═══ EDUCATION (22) ═══════════════════════════════════════
    { id: 'SUB-001', text: 'The government primary school in our area has only 2 teachers for 300 students. Children are not getting proper attention.', category: 'education', urgency: 'critical', ward: 'Rajpur', wardId: 1, lat: 28.6255, lng: 77.1948, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-04-03T09:15:00', status: 'reviewed' },
    { id: 'SUB-002', text: 'हमारे गाँव में 3 किलोमीटर के दायरे में कोई स्कूल नहीं है। बच्चों को बहुत दूर पैदल जाना पड़ता है।', category: 'education', urgency: 'high', ward: 'Gandhipuram', wardId: 3, lat: 28.6105, lng: 77.1795, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-04-08T10:30:00', status: 'new' },
    { id: 'SUB-003', text: 'Need a library in Lakshminagar. Students have no place to study during exam season and no access to reference books.', category: 'education', urgency: 'medium', ward: 'Lakshminagar', wardId: 2, lat: 28.6318, lng: 77.2155, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-04-12T14:20:00', status: 'new' },
    { id: 'SUB-004', text: 'स्कूल की छत टूटी हुई है और बारिश में कक्षाएं लगाना संभव नहीं है। तुरंत मरम्मत चाहिए।', category: 'education', urgency: 'critical', ward: 'Subhashnagar', wardId: 6, lat: 28.6048, lng: 77.2205, language: 'hi', mode: 'voice', photoDescription: null, timestamp: '2026-04-15T08:45:00', status: 'reviewed' },
    { id: 'SUB-005', text: 'Girls in our ward drop out after class 8 because there is no secondary school nearby. We need a higher secondary school for girls.', category: 'education', urgency: 'high', ward: 'Gandhipuram', wardId: 3, lat: 28.6098, lng: 77.1803, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-04-20T11:00:00', status: 'new' },
    { id: 'SUB-006', text: 'कंप्यूटर लैब बनाने की जरूरत है। आजकल बिना कंप्यूटर ज्ञान के बच्चों का भविष्य अंधेरे में है।', category: 'education', urgency: 'medium', ward: 'Ambedkarnagar', wardId: 4, lat: 28.6183, lng: 77.2298, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-04-25T16:30:00', status: 'new' },
    { id: 'SUB-007', text: 'The mid-day meal quality at the local school is very poor. Children often fall sick. Please ensure quality food for students.', category: 'education', urgency: 'high', ward: 'Rajpur', wardId: 1, lat: 28.6248, lng: 77.1953, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-05-01T09:00:00', status: 'new' },
    { id: 'SUB-008', text: 'हमारे वार्ड में शिक्षकों की भारी कमी है। कई विषयों के अध्यापक ही नहीं हैं। गणित और विज्ञान के शिक्षक तत्काल चाहिए।', category: 'education', urgency: 'critical', ward: 'Subhashnagar', wardId: 6, lat: 28.6053, lng: 77.2195, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-05-05T10:15:00', status: 'new' },
    { id: 'SUB-009', text: 'Please provide scholarship information to families below poverty line. Many talented students cannot afford higher education.', category: 'education', urgency: 'medium', ward: 'Kalam Nagar', wardId: 8, lat: 28.6225, lng: 77.2398, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-05-10T13:45:00', status: 'new' },
    { id: 'SUB-010', text: 'School building is in dangerous condition with cracks in walls. An earthquake could be fatal. Need immediate structural assessment.', category: 'education', urgency: 'critical', ward: 'Gandhipuram', wardId: 3, lat: 28.6103, lng: 77.1798, language: 'en', mode: 'photo', photoDescription: 'Photo shows large cracks running along the school building walls', timestamp: '2026-05-14T08:30:00', status: 'reviewed' },
    { id: 'SUB-011', text: 'सरोजिनी विहार में आंगनवाड़ी केंद्र बंद पड़ा है। छोटे बच्चों की प्रारंभिक शिक्षा प्रभावित हो रही है।', category: 'education', urgency: 'high', ward: 'Sarojini Vihar', wardId: 7, lat: 28.6348, lng: 77.1885, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-05-18T11:20:00', status: 'new' },
    { id: 'SUB-012', text: 'We need evening tuition classes for children of daily wage workers who miss school during the day. A community learning center would help.', category: 'education', urgency: 'medium', ward: 'Rajpur', wardId: 1, lat: 28.6252, lng: 77.1945, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-05-22T15:00:00', status: 'new' },
    { id: 'SUB-013', text: 'नेहरू कॉलोनी के स्कूल में खेल का मैदान नहीं है। बच्चों के शारीरिक विकास के लिए खेल मैदान जरूरी है।', category: 'education', urgency: 'low', ward: 'Nehru Colony', wardId: 5, lat: 28.6398, lng: 77.2055, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-05-28T09:40:00', status: 'new' },
    { id: 'SUB-014', text: 'English medium education is only available in private schools. We request government English medium school in Ambedkarnagar.', category: 'education', urgency: 'medium', ward: 'Ambedkarnagar', wardId: 4, lat: 28.6178, lng: 77.2305, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-02T12:10:00', status: 'new' },
    { id: 'SUB-015', text: 'लक्ष्मीनगर में कॉलेज नहीं है। 12वीं के बाद बच्चों को शहर जाना पड़ता है जो गरीब परिवारों के लिए मुश्किल है।', category: 'education', urgency: 'high', ward: 'Lakshminagar', wardId: 2, lat: 28.6322, lng: 77.2148, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-06T14:00:00', status: 'new' },
    { id: 'SUB-016', text: 'School toilets are broken and unusable. Girls are especially affected and many stay home during their periods because of this.', category: 'education', urgency: 'high', ward: 'Sarojini Vihar', wardId: 7, lat: 28.6352, lng: 77.1878, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-10T10:30:00', status: 'new' },
    { id: 'SUB-017', text: 'कलाम नगर में विकलांग बच्चों के लिए विशेष शिक्षा की कोई व्यवस्था नहीं है।', category: 'education', urgency: 'high', ward: 'Kalam Nagar', wardId: 8, lat: 28.6218, lng: 77.2403, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-14T09:15:00', status: 'new' },
    { id: 'SUB-018', text: 'Digital classrooms are needed. Other constituencies have smart classrooms but our children still study with chalk and blackboard only.', category: 'education', urgency: 'medium', ward: 'Nehru Colony', wardId: 5, lat: 28.6402, lng: 77.2048, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-18T11:45:00', status: 'new' },
    { id: 'SUB-019', text: 'प्राइमरी स्कूल में पीने के पानी की व्यवस्था नहीं है। बच्चे घर से पानी लाते हैं।', category: 'education', urgency: 'high', ward: 'Rajpur', wardId: 1, lat: 28.6247, lng: 77.1952, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-22T08:00:00', status: 'new' },
    { id: 'SUB-020', text: 'Requesting free textbooks and uniforms for BPL families in Gandhipuram. Many children cannot attend school due to cost of supplies.', category: 'education', urgency: 'medium', ward: 'Gandhipuram', wardId: 3, lat: 28.6097, lng: 77.1805, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-25T13:30:00', status: 'new' },
    { id: 'SUB-021', text: 'सुभाषनगर में शाम की पढ़ाई के लिए बिजली नहीं रहती। स्कूल में सोलर लाइट लगानी चाहिए।', category: 'education', urgency: 'medium', ward: 'Subhashnagar', wardId: 6, lat: 28.6055, lng: 77.2198, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-28T16:00:00', status: 'new' },
    { id: 'SUB-022', text: 'Teacher absenteeism is a major problem in our ward. On most days only 1 out of 4 teachers comes to school.', category: 'education', urgency: 'high', ward: 'Ambedkarnagar', wardId: 4, lat: 28.6175, lng: 77.2302, language: 'en', mode: 'voice', photoDescription: null, timestamp: '2026-06-30T10:00:00', status: 'new' },

    // ═══ HEALTHCARE (20) ══════════════════════════════════════
    { id: 'SUB-023', text: 'The nearest hospital is 7 km away. We desperately need at least a primary health centre in Rajpur.', category: 'healthcare', urgency: 'critical', ward: 'Rajpur', wardId: 1, lat: 28.6253, lng: 77.1947, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-04-05T08:00:00', status: 'reviewed' },
    { id: 'SUB-024', text: 'गांधीपुरम में अस्पताल 9 किलोमीटर दूर है। पिछले महीने एक गर्भवती महिला को समय पर इलाज नहीं मिल पाया।', category: 'healthcare', urgency: 'critical', ward: 'Gandhipuram', wardId: 3, lat: 28.6102, lng: 77.1802, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-04-10T09:30:00', status: 'reviewed' },
    { id: 'SUB-025', text: 'The sub-centre in Sarojini Vihar has no doctor posted. Only a nurse visits twice a week. Need a full-time doctor.', category: 'healthcare', urgency: 'high', ward: 'Sarojini Vihar', wardId: 7, lat: 28.6345, lng: 77.1882, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-04-14T11:00:00', status: 'new' },
    { id: 'SUB-026', text: 'दवाइयां हमेशा खत्म रहती हैं। सरकारी अस्पताल में बेसिक दवाइयां भी उपलब्ध नहीं हैं।', category: 'healthcare', urgency: 'high', ward: 'Ambedkarnagar', wardId: 4, lat: 28.6182, lng: 77.2295, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-04-18T14:15:00', status: 'new' },
    { id: 'SUB-027', text: 'No ambulance service in the area. People have to use auto-rickshaws for medical emergencies. Need 108 ambulance coverage.', category: 'healthcare', urgency: 'critical', ward: 'Subhashnagar', wardId: 6, lat: 28.6048, lng: 77.2203, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-04-22T07:45:00', status: 'new' },
    { id: 'SUB-028', text: 'नेहरू कॉलोनी के हेल्थ सेंटर में विशेषज्ञ डॉक्टर नहीं हैं। हड्डी या आंखों के इलाज के लिए शहर जाना पड़ता है।', category: 'healthcare', urgency: 'medium', ward: 'Nehru Colony', wardId: 5, lat: 28.6398, lng: 77.2053, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-04-28T10:30:00', status: 'new' },
    { id: 'SUB-029', text: 'Children vaccination drive has not happened in 6 months. Many children are missing crucial immunizations.', category: 'healthcare', urgency: 'high', ward: 'Rajpur', wardId: 1, lat: 28.6248, lng: 77.1955, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-05-02T09:00:00', status: 'new' },
    { id: 'SUB-030', text: 'लक्ष्मीनगर में डेंगू और मलेरिया का प्रकोप बढ़ रहा है। फॉगिंग और जागरूकता अभियान जरूरी है।', category: 'healthcare', urgency: 'high', ward: 'Lakshminagar', wardId: 2, lat: 28.6318, lng: 77.2152, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-05-08T08:15:00', status: 'new' },
    { id: 'SUB-031', text: 'We need a maternity ward in the local health centre. Pregnant women have to travel 9 km for delivery.', category: 'healthcare', urgency: 'critical', ward: 'Gandhipuram', wardId: 3, lat: 28.6105, lng: 77.1798, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-05-12T12:00:00', status: 'new' },
    { id: 'SUB-032', text: 'कलाम नगर में मानसिक स्वास्थ्य सेवाएं बिल्कुल नहीं हैं। युवाओं में तनाव बढ़ रहा है।', category: 'healthcare', urgency: 'medium', ward: 'Kalam Nagar', wardId: 8, lat: 28.6222, lng: 77.2395, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-05-16T15:30:00', status: 'new' },
    { id: 'SUB-033', text: 'TB is spreading in our slum area. Need a mobile health unit to screen and treat patients who cannot travel to hospital.', category: 'healthcare', urgency: 'critical', ward: 'Subhashnagar', wardId: 6, lat: 28.6052, lng: 77.2198, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-05-20T09:45:00', status: 'new' },
    { id: 'SUB-034', text: 'अंबेडकरनगर में आयुष्मान भारत योजना के तहत इलाज करने वाला कोई अस्पताल नहीं है।', category: 'healthcare', urgency: 'high', ward: 'Ambedkarnagar', wardId: 4, lat: 28.6178, lng: 77.2303, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-05-25T11:15:00', status: 'new' },
    { id: 'SUB-035', text: 'The PHC building is in terrible condition. Roof leaks, no running water, and outdated medical equipment.', category: 'healthcare', urgency: 'high', ward: 'Sarojini Vihar', wardId: 7, lat: 28.6348, lng: 77.1885, language: 'en', mode: 'photo', photoDescription: 'Photo shows dilapidated PHC building with leaking roof', timestamp: '2026-05-30T10:00:00', status: 'new' },
    { id: 'SUB-036', text: 'बुजुर्गों के लिए हेल्थ चेकअप शिविर लगाने की मांग। कई बुजुर्ग अस्पताल जाने में असमर्थ हैं।', category: 'healthcare', urgency: 'medium', ward: 'Rajpur', wardId: 1, lat: 28.6252, lng: 77.1950, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-04T13:00:00', status: 'new' },
    { id: 'SUB-037', text: 'Blood bank facility is needed. During emergencies, families have to rush to the city hospital 15 km away for blood.', category: 'healthcare', urgency: 'high', ward: 'Kalam Nagar', wardId: 8, lat: 28.6218, lng: 77.2402, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-08T08:30:00', status: 'new' },
    { id: 'SUB-038', text: 'पोषण अभियान बंद हो गया है। कुपोषित बच्चों की संख्या बढ़ रही है।', category: 'healthcare', urgency: 'high', ward: 'Gandhipuram', wardId: 3, lat: 28.6098, lng: 77.1805, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-12T10:45:00', status: 'new' },
    { id: 'SUB-039', text: 'Request for free eye checkup camp. Many elderly people in our ward have cataract but cannot afford surgery.', category: 'healthcare', urgency: 'medium', ward: 'Lakshminagar', wardId: 2, lat: 28.6322, lng: 77.2148, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-16T14:20:00', status: 'new' },
    { id: 'SUB-040', text: 'जनसंख्या 55000 है लेकिन अस्पताल में केवल 12 बिस्तर हैं। कम से कम 30 बिस्तर का अस्पताल चाहिए।', category: 'healthcare', urgency: 'high', ward: 'Nehru Colony', wardId: 5, lat: 28.6402, lng: 77.2048, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-20T09:30:00', status: 'new' },
    { id: 'SUB-041', text: 'Need 24x7 emergency services at the local health centre. Currently it closes at 4 PM.', category: 'healthcare', urgency: 'critical', ward: 'Ambedkarnagar', wardId: 4, lat: 28.6180, lng: 77.2300, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-24T07:00:00', status: 'new' },
    { id: 'SUB-042', text: 'सुभाषनगर में कोविड के बाद से स्वास्थ्य सेवाएं और बिगड़ गई हैं। जरूरी दवाइयां उपलब्ध नहीं हैं।', category: 'healthcare', urgency: 'high', ward: 'Subhashnagar', wardId: 6, lat: 28.6050, lng: 77.2200, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-28T11:00:00', status: 'new' },

    // ═══ ROADS (18) ═══════════════════════════════════════════
    { id: 'SUB-043', text: 'The main road connecting Rajpur to the highway is full of potholes. Multiple accidents have occurred in the last month.', category: 'roads', urgency: 'critical', ward: 'Rajpur', wardId: 1, lat: 28.6248, lng: 77.1952, language: 'en', mode: 'photo', photoDescription: 'Photo shows large potholes on the main road with stagnant water', timestamp: '2026-04-06T08:30:00', status: 'reviewed' },
    { id: 'SUB-044', text: 'गांधीपुरम की सड़कें बारिश में तालाब बन जाती हैं। ड्रेनेज सिस्टम पूरी तरह फेल है।', category: 'roads', urgency: 'high', ward: 'Gandhipuram', wardId: 3, lat: 28.6102, lng: 77.1797, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-04-11T10:00:00', status: 'new' },
    { id: 'SUB-045', text: 'Speed breakers are needed near the school zone. Speeding vehicles are a constant danger for children.', category: 'roads', urgency: 'high', ward: 'Lakshminagar', wardId: 2, lat: 28.6320, lng: 77.2148, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-04-16T13:15:00', status: 'new' },
    { id: 'SUB-046', text: 'सुभाषनगर में नाले पर पुल टूटा हुआ है। लोगों को 2 किलोमीटर का चक्कर लगाना पड़ता है।', category: 'roads', urgency: 'critical', ward: 'Subhashnagar', wardId: 6, lat: 28.6048, lng: 77.2205, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-04-22T09:45:00', status: 'reviewed' },
    { id: 'SUB-047', text: 'No footpath for pedestrians on the main road. People have to walk on the road alongside heavy vehicles.', category: 'roads', urgency: 'high', ward: 'Ambedkarnagar', wardId: 4, lat: 28.6182, lng: 77.2298, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-04-28T11:30:00', status: 'new' },
    { id: 'SUB-048', text: 'कलाम नगर की गलियाँ इतनी संकरी हैं कि एम्बुलेंस भी नहीं जा सकती। सड़क चौड़ीकरण जरूरी है।', category: 'roads', urgency: 'high', ward: 'Kalam Nagar', wardId: 8, lat: 28.6220, lng: 77.2398, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-05-04T08:15:00', status: 'new' },
    { id: 'SUB-049', text: 'Bus service to Nehru Colony has been discontinued. We need regular bus connectivity to the main town.', category: 'roads', urgency: 'medium', ward: 'Nehru Colony', wardId: 5, lat: 28.6398, lng: 77.2055, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-05-10T15:00:00', status: 'new' },
    { id: 'SUB-050', text: 'राजपुर से NH-48 कनेक्टर रोड पूरी तरह टूट चुकी है। भारी वाहनों ने सड़क का बुरा हाल कर दिया है।', category: 'roads', urgency: 'critical', ward: 'Rajpur', wardId: 1, lat: 28.6255, lng: 77.1948, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-05-15T09:30:00', status: 'new' },
    { id: 'SUB-051', text: 'Street lights on the main road are not working for the past 3 months. It is very dangerous to travel at night.', category: 'roads', urgency: 'high', ward: 'Sarojini Vihar', wardId: 7, lat: 28.6350, lng: 77.1878, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-05-20T17:30:00', status: 'new' },
    { id: 'SUB-052', text: 'लक्ष्मीनगर में ट्रैफिक सिग्नल नहीं है। चौराहे पर रोज दुर्घटनाएं होती हैं।', category: 'roads', urgency: 'high', ward: 'Lakshminagar', wardId: 2, lat: 28.6318, lng: 77.2155, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-05-25T10:45:00', status: 'new' },
    { id: 'SUB-053', text: 'The internal colony roads have never been paved. During monsoon they become impassable muddy tracks.', category: 'roads', urgency: 'high', ward: 'Gandhipuram', wardId: 3, lat: 28.6100, lng: 77.1803, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-01T08:00:00', status: 'new' },
    { id: 'SUB-054', text: 'अंबेडकरनगर में बस स्टॉप पर छत नहीं है। बारिश और धूप में लोग खड़े रहते हैं।', category: 'roads', urgency: 'low', ward: 'Ambedkarnagar', wardId: 4, lat: 28.6178, lng: 77.2305, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-06T14:30:00', status: 'new' },
    { id: 'SUB-055', text: 'Road divider is broken near the market area causing constant traffic jams and accidents.', category: 'roads', urgency: 'medium', ward: 'Nehru Colony', wardId: 5, lat: 28.6402, lng: 77.2048, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-10T11:15:00', status: 'new' },
    { id: 'SUB-056', text: 'नेहरू कॉलोनी से अंबेडकरनगर तक शॉर्टकट रोड बनाने से दूरी 5 किलोमीटर कम हो जाएगी।', category: 'roads', urgency: 'medium', ward: 'Nehru Colony', wardId: 5, lat: 28.6395, lng: 77.2055, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-15T09:00:00', status: 'new' },
    { id: 'SUB-057', text: 'Heavy trucks pass through residential area at night creating noise pollution and damaging roads. Need truck diversion route.', category: 'roads', urgency: 'medium', ward: 'Kalam Nagar', wardId: 8, lat: 28.6222, lng: 77.2395, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-19T16:45:00', status: 'new' },
    { id: 'SUB-058', text: 'सरोजिनी विहार में मुख्य सड़क का CC रोड बनाने की मांग। कच्ची सड़क से हर साल बाढ़ जैसी स्थिति बनती है।', category: 'roads', urgency: 'high', ward: 'Sarojini Vihar', wardId: 7, lat: 28.6352, lng: 77.1882, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-23T10:30:00', status: 'new' },
    { id: 'SUB-059', text: 'Pedestrian crossing is needed at the school junction. Children risk their lives crossing the busy road daily.', category: 'roads', urgency: 'high', ward: 'Subhashnagar', wardId: 6, lat: 28.6053, lng: 77.2195, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-26T08:30:00', status: 'new' },
    { id: 'SUB-060', text: 'राजपुर से गांधीपुरम जाने वाली सड़क पर नाले का पुल बनाना जरूरी है। बारिश में रास्ता बंद हो जाता है।', category: 'roads', urgency: 'critical', ward: 'Rajpur', wardId: 1, lat: 28.6250, lng: 77.1945, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-29T09:15:00', status: 'new' },

    // ═══ WATER (18) ═══════════════════════════════════════════
    { id: 'SUB-061', text: 'Water supply comes only for 3 hours in the morning. It is not enough for a family of 6. Need extended supply hours.', category: 'water', urgency: 'critical', ward: 'Gandhipuram', wardId: 3, lat: 28.6105, lng: 77.1798, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-04-04T07:00:00', status: 'reviewed' },
    { id: 'SUB-062', text: 'राजपुर में पानी बहुत गंदा आता है। पीने लायक नहीं है। बच्चे बीमार पड़ रहे हैं।', category: 'water', urgency: 'critical', ward: 'Rajpur', wardId: 1, lat: 28.6248, lng: 77.1952, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-04-09T08:30:00', status: 'reviewed' },
    { id: 'SUB-063', text: 'The borewell in our locality has dried up. Over 200 families are affected and buying water tankers at high cost.', category: 'water', urgency: 'critical', ward: 'Subhashnagar', wardId: 6, lat: 28.6052, lng: 77.2198, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-04-15T09:00:00', status: 'new' },
    { id: 'SUB-064', text: 'पाइपलाइन 20 साल पुरानी है और हर जगह लीक हो रही है। पानी की बर्बादी हो रही है।', category: 'water', urgency: 'high', ward: 'Ambedkarnagar', wardId: 4, lat: 28.6182, lng: 77.2298, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-04-20T10:15:00', status: 'new' },
    { id: 'SUB-065', text: 'Our area gets water only alternate days. On off-days we have no choice but to buy from private tankers at Rs 500 per load.', category: 'water', urgency: 'high', ward: 'Rajpur', wardId: 1, lat: 28.6255, lng: 77.1945, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-04-26T14:00:00', status: 'new' },
    { id: 'SUB-066', text: 'सरोजिनी विहार में हैंडपंप का पानी पीला और बदबूदार आ रहा है। जाँच करवाने की मांग।', category: 'water', urgency: 'high', ward: 'Sarojini Vihar', wardId: 7, lat: 28.6348, lng: 77.1885, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-05-02T08:45:00', status: 'new' },
    { id: 'SUB-067', text: 'Water treatment plant is needed urgently. Raw untreated water is being supplied to households.', category: 'water', urgency: 'critical', ward: 'Rajpur', wardId: 1, lat: 28.6250, lng: 77.1948, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-05-07T10:30:00', status: 'new' },
    { id: 'SUB-068', text: 'कलाम नगर के ऊपरी इलाके में पानी का प्रेशर बहुत कम है। दूसरी मंजिल तक पानी नहीं आता।', category: 'water', urgency: 'medium', ward: 'Kalam Nagar', wardId: 8, lat: 28.6222, lng: 77.2398, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-05-12T15:00:00', status: 'new' },
    { id: 'SUB-069', text: 'Requesting a community RO water plant. Many families cannot afford water purifiers and are forced to drink contaminated water.', category: 'water', urgency: 'high', ward: 'Gandhipuram', wardId: 3, lat: 28.6098, lng: 77.1803, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-05-18T09:15:00', status: 'new' },
    { id: 'SUB-070', text: 'नेहरू कॉलोनी में पानी की टंकी 10 साल से सफाई नहीं हुई है। गंदगी की वजह से बीमारियां फैल रही हैं।', category: 'water', urgency: 'high', ward: 'Nehru Colony', wardId: 5, lat: 28.6398, lng: 77.2053, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-05-23T11:30:00', status: 'new' },
    { id: 'SUB-071', text: 'Rainwater harvesting should be implemented in all government buildings. We are wasting precious rainwater.', category: 'water', urgency: 'medium', ward: 'Lakshminagar', wardId: 2, lat: 28.6320, lng: 77.2152, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-05-28T13:45:00', status: 'new' },
    { id: 'SUB-072', text: 'लक्ष्मीनगर में नई कॉलोनी बनी है लेकिन पानी का कनेक्शन नहीं दिया गया। 500 परिवार प्रभावित हैं।', category: 'water', urgency: 'critical', ward: 'Lakshminagar', wardId: 2, lat: 28.6318, lng: 77.2155, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-03T08:00:00', status: 'new' },
    { id: 'SUB-073', text: 'The water supply timing is unpredictable. Sometimes it comes at 4 AM, sometimes at noon. Need fixed timing.', category: 'water', urgency: 'medium', ward: 'Sarojini Vihar', wardId: 7, lat: 28.6352, lng: 77.1878, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-08T10:00:00', status: 'new' },
    { id: 'SUB-074', text: 'सुभाषनगर में गर्मी में पानी का भयंकर संकट है। टैंकर भी नियमित नहीं आता।', category: 'water', urgency: 'critical', ward: 'Subhashnagar', wardId: 6, lat: 28.6048, lng: 77.2203, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-13T07:30:00', status: 'new' },
    { id: 'SUB-075', text: 'Underground water level has drastically fallen. Need bore well recharge pits and water conservation awareness program.', category: 'water', urgency: 'high', ward: 'Ambedkarnagar', wardId: 4, lat: 28.6178, lng: 77.2305, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-17T12:00:00', status: 'new' },
    { id: 'SUB-076', text: 'पानी के बिल बहुत ज्यादा आ रहे हैं जबकि सप्लाई बहुत कम है। मीटर की जाँच करवाई जाए।', category: 'water', urgency: 'medium', ward: 'Nehru Colony', wardId: 5, lat: 28.6400, lng: 77.2050, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-21T14:30:00', status: 'new' },
    { id: 'SUB-077', text: 'Open well near our colony is contaminated due to nearby sewage. It needs to be sealed and an alternative water source provided.', category: 'water', urgency: 'high', ward: 'Kalam Nagar', wardId: 8, lat: 28.6218, lng: 77.2403, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-25T09:15:00', status: 'new' },
    { id: 'SUB-078', text: 'गांधीपुरम में नए बोरवेल की जरूरत है। मौजूदा बोरवेल सूख चुका है।', category: 'water', urgency: 'high', ward: 'Gandhipuram', wardId: 3, lat: 28.6100, lng: 77.1800, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-29T08:45:00', status: 'new' },

    // ═══ SANITATION (14) ══════════════════════════════════════
    { id: 'SUB-079', text: 'Open drains in our locality are overflowing with sewage. The stench is unbearable and mosquitoes are everywhere.', category: 'sanitation', urgency: 'critical', ward: 'Gandhipuram', wardId: 3, lat: 28.6103, lng: 77.1798, language: 'en', mode: 'photo', photoDescription: 'Photo shows overflowing open drain with garbage and stagnant sewage', timestamp: '2026-04-07T09:00:00', status: 'reviewed' },
    { id: 'SUB-080', text: 'कचरा संग्रहण वाहन पिछले 2 हफ्ते से नहीं आया। गली में कचरे का ढेर लग गया है।', category: 'sanitation', urgency: 'high', ward: 'Rajpur', wardId: 1, lat: 28.6252, lng: 77.1950, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-04-14T08:15:00', status: 'new' },
    { id: 'SUB-081', text: 'Public toilets are in disgusting condition. They are never cleaned and have no water supply. Women avoid using them.', category: 'sanitation', urgency: 'high', ward: 'Subhashnagar', wardId: 6, lat: 28.6050, lng: 77.2200, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-04-22T10:30:00', status: 'new' },
    { id: 'SUB-082', text: 'अंबेडकरनगर में खुले में शौच अभी भी जारी है। और शौचालय बनाने की जरूरत है।', category: 'sanitation', urgency: 'critical', ward: 'Ambedkarnagar', wardId: 4, lat: 28.6180, lng: 77.2300, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-05-01T07:30:00', status: 'new' },
    { id: 'SUB-083', text: 'Sewage line is broken and raw sewage is flowing into the nearby pond that children play in. This is a health hazard.', category: 'sanitation', urgency: 'critical', ward: 'Kalam Nagar', wardId: 8, lat: 28.6222, lng: 77.2395, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-05-10T11:00:00', status: 'new' },
    { id: 'SUB-084', text: 'नेहरू कॉलोनी में कचरा प्रबंधन की व्यवस्था सुधारनी चाहिए। गीला-सूखा कचरा अलग करने की प्रणाली चाहिए।', category: 'sanitation', urgency: 'medium', ward: 'Nehru Colony', wardId: 5, lat: 28.6398, lng: 77.2055, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-05-18T14:00:00', status: 'new' },
    { id: 'SUB-085', text: 'The main sewer line in Lakshminagar is clogged. Sewage water is entering houses during heavy rain.', category: 'sanitation', urgency: 'critical', ward: 'Lakshminagar', wardId: 2, lat: 28.6320, lng: 77.2148, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-05-25T08:45:00', status: 'new' },
    { id: 'SUB-086', text: 'सरोजिनी विहार में नाली सफाई नियमित नहीं होती। बारिश में पानी भर जाता है।', category: 'sanitation', urgency: 'high', ward: 'Sarojini Vihar', wardId: 7, lat: 28.6350, lng: 77.1882, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-02T09:30:00', status: 'new' },
    { id: 'SUB-087', text: 'Garbage dump near our residential area is causing respiratory problems. It needs to be relocated.', category: 'sanitation', urgency: 'high', ward: 'Rajpur', wardId: 1, lat: 28.6255, lng: 77.1948, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-08T10:15:00', status: 'new' },
    { id: 'SUB-088', text: 'गांधीपुरम में सीवर लाइन नहीं है। लोग सेप्टिक टैंक पर निर्भर हैं जो अक्सर ओवरफ्लो होते हैं।', category: 'sanitation', urgency: 'high', ward: 'Gandhipuram', wardId: 3, lat: 28.6098, lng: 77.1805, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-14T08:00:00', status: 'new' },
    { id: 'SUB-089', text: 'We need more dustbins in public areas. People throw garbage on the road because there are no bins nearby.', category: 'sanitation', urgency: 'low', ward: 'Lakshminagar', wardId: 2, lat: 28.6322, lng: 77.2152, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-18T13:30:00', status: 'new' },
    { id: 'SUB-090', text: 'कलाम नगर में मच्छरों का प्रकोप है। नालों में पानी रुकने से डेंगू फैल रहा है।', category: 'sanitation', urgency: 'high', ward: 'Kalam Nagar', wardId: 8, lat: 28.6218, lng: 77.2402, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-22T09:45:00', status: 'new' },
    { id: 'SUB-091', text: 'Dead animals are dumped near the colony. Nobody comes to remove them for days. It is very unhygienic.', category: 'sanitation', urgency: 'medium', ward: 'Subhashnagar', wardId: 6, lat: 28.6053, lng: 77.2195, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-26T11:00:00', status: 'new' },
    { id: 'SUB-092', text: 'अंबेडकरनगर में सार्वजनिक शौचालय कम हैं। महिलाओं को बहुत परेशानी होती है।', category: 'sanitation', urgency: 'high', ward: 'Ambedkarnagar', wardId: 4, lat: 28.6178, lng: 77.2303, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-30T08:30:00', status: 'new' },

    // ═══ EMPLOYMENT (12) ══════════════════════════════════════
    { id: 'SUB-093', text: 'Youth in our ward are unemployed. We need a skill development centre for computer training and vocational courses.', category: 'employment', urgency: 'high', ward: 'Kalam Nagar', wardId: 8, lat: 28.6220, lng: 77.2398, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-04-10T10:00:00', status: 'new' },
    { id: 'SUB-094', text: 'गांधीपुरम में रोजगार के कोई साधन नहीं हैं। युवा शहर पलायन कर रहे हैं। स्थानीय उद्योग लगाने चाहिए।', category: 'employment', urgency: 'high', ward: 'Gandhipuram', wardId: 3, lat: 28.6100, lng: 77.1800, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-04-20T12:30:00', status: 'new' },
    { id: 'SUB-095', text: 'Women in our area want to work from home. Please start stitching and handicraft training centre for women.', category: 'employment', urgency: 'medium', ward: 'Lakshminagar', wardId: 2, lat: 28.6322, lng: 77.2148, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-05-01T14:15:00', status: 'new' },
    { id: 'SUB-096', text: 'राजपुर में MGNREGA का काम बंद है। मजदूरों को काम नहीं मिल रहा। तुरंत शुरू करवाएं।', category: 'employment', urgency: 'critical', ward: 'Rajpur', wardId: 1, lat: 28.6252, lng: 77.1950, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-05-12T09:30:00', status: 'new' },
    { id: 'SUB-097', text: 'Need an ITI (Industrial Training Institute) in the constituency. Students have to travel 30 km for technical education.', category: 'employment', urgency: 'medium', ward: 'Ambedkarnagar', wardId: 4, lat: 28.6182, lng: 77.2298, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-05-22T11:45:00', status: 'new' },
    { id: 'SUB-098', text: 'सुभाषनगर में छोटे कारोबार शुरू करने के लिए लोन की सुविधा नहीं है। बैंक मदद नहीं करता।', category: 'employment', urgency: 'medium', ward: 'Subhashnagar', wardId: 6, lat: 28.6048, lng: 77.2205, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-01T10:00:00', status: 'new' },
    { id: 'SUB-099', text: 'We need a weekly job fair or employment exchange office in the constituency to connect job seekers with employers.', category: 'employment', urgency: 'medium', ward: 'Nehru Colony', wardId: 5, lat: 28.6398, lng: 77.2055, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-07T13:00:00', status: 'new' },
    { id: 'SUB-100', text: 'सरोजिनी विहार में महिला स्वयं सहायता समूहों को सरकारी मदद नहीं मिल रही। प्रशिक्षण और पूंजी चाहिए।', category: 'employment', urgency: 'high', ward: 'Sarojini Vihar', wardId: 7, lat: 28.6350, lng: 77.1878, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-12T09:15:00', status: 'new' },
    { id: 'SUB-101', text: 'Local farmers need training in modern farming techniques and access to better seeds and fertilizers.', category: 'employment', urgency: 'medium', ward: 'Rajpur', wardId: 1, lat: 28.6248, lng: 77.1953, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-17T08:30:00', status: 'new' },
    { id: 'SUB-102', text: 'कलाम नगर में मोबाइल रिपेयर और इलेक्ट्रिकल ट्रेनिंग सेंटर खोलने की मांग।', category: 'employment', urgency: 'low', ward: 'Kalam Nagar', wardId: 8, lat: 28.6225, lng: 77.2395, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-22T15:30:00', status: 'new' },
    { id: 'SUB-103', text: 'The dairy cooperative in Lakshminagar needs government support. It employs 200 families but is on the verge of closure.', category: 'employment', urgency: 'high', ward: 'Lakshminagar', wardId: 2, lat: 28.6318, lng: 77.2155, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-26T10:45:00', status: 'new' },
    { id: 'SUB-104', text: 'गांधीपुरम में बेरोजगारी दर बहुत अधिक है। कम से कम एक छोटा औद्योगिक क्षेत्र विकसित होना चाहिए।', category: 'employment', urgency: 'high', ward: 'Gandhipuram', wardId: 3, lat: 28.6102, lng: 77.1797, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-30T11:00:00', status: 'new' },

    // ═══ ELECTRICITY (10) ═════════════════════════════════════
    { id: 'SUB-105', text: 'Power cuts of 6-8 hours daily during summer. Transformers are overloaded and keep failing.', category: 'electricity', urgency: 'critical', ward: 'Gandhipuram', wardId: 3, lat: 28.6103, lng: 77.1798, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-04-12T16:00:00', status: 'reviewed' },
    { id: 'SUB-106', text: 'राजपुर में बिजली के तार बहुत पुराने और खतरनाक हैं। पिछले साल दो बच्चों को करंट लगा था।', category: 'electricity', urgency: 'critical', ward: 'Rajpur', wardId: 1, lat: 28.6255, lng: 77.1948, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-04-25T09:45:00', status: 'reviewed' },
    { id: 'SUB-107', text: 'Voltage fluctuation is damaging household appliances. We need a new transformer for our colony.', category: 'electricity', urgency: 'high', ward: 'Subhashnagar', wardId: 6, lat: 28.6050, lng: 77.2200, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-05-08T11:30:00', status: 'new' },
    { id: 'SUB-108', text: 'कलाम नगर में स्ट्रीट लाइट नहीं हैं। रात में चोरी और अपराध बढ़ रहे हैं।', category: 'electricity', urgency: 'high', ward: 'Kalam Nagar', wardId: 8, lat: 28.6220, lng: 77.2398, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-05-20T18:00:00', status: 'new' },
    { id: 'SUB-109', text: 'Solar panels should be installed on government buildings to reduce power load and provide backup during outages.', category: 'electricity', urgency: 'medium', ward: 'Nehru Colony', wardId: 5, lat: 28.6400, lng: 77.2050, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-01T10:30:00', status: 'new' },
    { id: 'SUB-110', text: 'अंबेडकरनगर में ट्रांसफॉर्मर खराब होने पर मरम्मत में 3-4 दिन लग जाते हैं। तत्काल सेवा चाहिए।', category: 'electricity', urgency: 'high', ward: 'Ambedkarnagar', wardId: 4, lat: 28.6178, lng: 77.2303, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-08T09:00:00', status: 'new' },
    { id: 'SUB-111', text: 'Electric meter boxes are old and causing short circuits. Multiple fire incidents have occurred in our lane.', category: 'electricity', urgency: 'critical', ward: 'Sarojini Vihar', wardId: 7, lat: 28.6348, lng: 77.1885, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-14T08:15:00', status: 'new' },
    { id: 'SUB-112', text: 'सरोजिनी विहार में बिजली कनेक्शन लेने की प्रक्रिया बहुत लंबी है। 6 महीने से आवेदन लंबित है।', category: 'electricity', urgency: 'medium', ward: 'Sarojini Vihar', wardId: 7, lat: 28.6352, lng: 77.1878, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-20T12:00:00', status: 'new' },
    { id: 'SUB-113', text: 'Underground cabling is needed to prevent power theft and reduce outages from fallen lines during storms.', category: 'electricity', urgency: 'medium', ward: 'Lakshminagar', wardId: 2, lat: 28.6320, lng: 77.2152, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-25T14:30:00', status: 'new' },
    { id: 'SUB-114', text: 'गांधीपुरम में सोलर माइक्रोग्रिड लगाने से बिजली की समस्या दूर हो सकती है। कृपया विचार करें।', category: 'electricity', urgency: 'medium', ward: 'Gandhipuram', wardId: 3, lat: 28.6100, lng: 77.1803, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-29T10:00:00', status: 'new' },

    // ═══ HOUSING (6) ══════════════════════════════════════════
    { id: 'SUB-115', text: 'Many families in our slum have no permanent shelter. They live in tarpaulin tents that flood during monsoon. Need PMAY housing.', category: 'housing', urgency: 'critical', ward: 'Subhashnagar', wardId: 6, lat: 28.6048, lng: 77.2205, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-04-18T08:00:00', status: 'reviewed' },
    { id: 'SUB-116', text: 'राजपुर में प्रधानमंत्री आवास योजना के तहत मकान मंजूर हुए लेकिन अभी तक निर्माण शुरू नहीं हुआ।', category: 'housing', urgency: 'high', ward: 'Rajpur', wardId: 1, lat: 28.6252, lng: 77.1945, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-05-05T11:15:00', status: 'new' },
    { id: 'SUB-117', text: 'Homeless families near the railway line need to be rehabilitated. It is dangerous for children living there.', category: 'housing', urgency: 'critical', ward: 'Kalam Nagar', wardId: 8, lat: 28.6218, lng: 77.2402, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-05-22T09:30:00', status: 'new' },
    { id: 'SUB-118', text: 'गांधीपुरम में बाढ़ प्रभावित परिवारों को अभी तक नया आवास नहीं मिला है। 50 परिवार अस्थायी शेल्टर में हैं।', category: 'housing', urgency: 'critical', ward: 'Gandhipuram', wardId: 3, lat: 28.6105, lng: 77.1795, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-05T07:45:00', status: 'new' },
    { id: 'SUB-119', text: 'Old age home is needed for elderly people who have been abandoned by their families.', category: 'housing', urgency: 'medium', ward: 'Nehru Colony', wardId: 5, lat: 28.6398, lng: 77.2053, language: 'en', mode: 'text', photoDescription: null, timestamp: '2026-06-15T13:00:00', status: 'new' },
    { id: 'SUB-120', text: 'अंबेडकरनगर में किराये के मकान बहुत महंगे हैं। सरकारी सस्ते आवास की जरूरत है।', category: 'housing', urgency: 'high', ward: 'Ambedkarnagar', wardId: 4, lat: 28.6180, lng: 77.2300, language: 'hi', mode: 'text', photoDescription: null, timestamp: '2026-06-25T10:00:00', status: 'new' }
  ],

  // ── Proposed Projects (15) ───────────────────────────────────
  projects: [
    { id: 'PROJ-001', title: 'Primary School Construction in Rajpur', category: 'education', description: 'Build a new primary school to serve 500 students in Rajpur and surrounding areas with modern classrooms, library, and playground.', estimatedCostLakhs: 180, wardId: 1, ward: 'Rajpur', source: 'District Development Plan 2026', status: 'proposed' },
    { id: 'PROJ-002', title: 'Community Health Centre Upgrade', category: 'healthcare', description: 'Upgrade existing sub-centre to a full Community Health Centre with 30 beds, operation theatre, maternity ward, and diagnostic lab.', estimatedCostLakhs: 250, wardId: 3, ward: 'Gandhipuram', source: 'State Health Mission', status: 'proposed' },
    { id: 'PROJ-003', title: 'Road Widening NH-48 Connector', category: 'roads', description: 'Widen the 4.5 km road connecting Subhashnagar to NH-48 from single lane to double lane with proper drainage.', estimatedCostLakhs: 320, wardId: 6, ward: 'Subhashnagar', source: 'PMGSY Phase III', status: 'proposed' },
    { id: 'PROJ-004', title: 'Water Treatment Plant', category: 'water', description: 'Install a 10 MLD water treatment plant to supply clean drinking water to Rajpur, Gandhipuram, and Sarojini Vihar.', estimatedCostLakhs: 280, wardId: 1, ward: 'Rajpur', source: 'Jal Jeevan Mission', status: 'proposed' },
    { id: 'PROJ-005', title: 'Sewer Line Extension', category: 'sanitation', description: 'Extend underground sewer network covering 8 km to connect Ambedkarnagar with the main sewage treatment plant.', estimatedCostLakhs: 150, wardId: 4, ward: 'Ambedkarnagar', source: 'Swachh Bharat Mission', status: 'proposed' },
    { id: 'PROJ-006', title: 'Skill Development Centre', category: 'employment', description: 'Establish a multi-skill training centre with courses in IT, electronics, tailoring, plumbing, and beauty therapy for 300 trainees per batch.', estimatedCostLakhs: 120, wardId: 8, ward: 'Kalam Nagar', source: 'PMKVY Scheme', status: 'proposed' },
    { id: 'PROJ-007', title: 'Solar Microgrid Installation', category: 'electricity', description: 'Install a 500 kW solar microgrid with battery storage to provide reliable power supply to Gandhipuram and surrounding hamlets.', estimatedCostLakhs: 200, wardId: 3, ward: 'Gandhipuram', source: 'MNRE Solar Mission', status: 'proposed' },
    { id: 'PROJ-008', title: 'Affordable Housing Complex', category: 'housing', description: 'Construct 200 affordable housing units under PMAY-Urban for EWS and LIG families in Subhashnagar.', estimatedCostLakhs: 450, wardId: 6, ward: 'Subhashnagar', source: 'PMAY-Urban', status: 'proposed' },
    { id: 'PROJ-009', title: 'Girls Higher Secondary School', category: 'education', description: 'Build a higher secondary school for girls with science lab, computer room, and hostel facility to serve 800 students.', estimatedCostLakhs: 220, wardId: 3, ward: 'Gandhipuram', source: 'RMSA', status: 'proposed' },
    { id: 'PROJ-010', title: 'Mobile Health Unit Program', category: 'healthcare', description: 'Deploy 3 fully equipped mobile health vans with doctors and medicines to cover all 8 wards on a rotating schedule.', estimatedCostLakhs: 85, wardId: 7, ward: 'Sarojini Vihar', source: 'NHM Mobile Medical Units', status: 'proposed' },
    { id: 'PROJ-011', title: 'Bridge Construction over Nallah', category: 'roads', description: 'Construct an RCC bridge over the seasonal nallah connecting Rajpur to Gandhipuram, replacing the current unsafe crossing.', estimatedCostLakhs: 180, wardId: 1, ward: 'Rajpur', source: 'MPLADS Fund', status: 'proposed' },
    { id: 'PROJ-012', title: 'Rainwater Harvesting Network', category: 'water', description: 'Install 50 rainwater harvesting structures and 20 recharge wells across Ambedkarnagar to improve groundwater levels.', estimatedCostLakhs: 95, wardId: 4, ward: 'Ambedkarnagar', source: 'Atal Bhujal Yojana', status: 'proposed' },
    { id: 'PROJ-013', title: 'Public Toilet Complex', category: 'sanitation', description: 'Build 5 modern public toilet complexes with separate facilities for men, women, and differently-abled persons.', estimatedCostLakhs: 45, wardId: 8, ward: 'Kalam Nagar', source: 'Swachh Bharat Mission', status: 'proposed' },
    { id: 'PROJ-014', title: 'Women Entrepreneurship Hub', category: 'employment', description: 'Create a women-focused entrepreneurship hub with co-working space, incubation support, micro-finance linkage, and market access.', estimatedCostLakhs: 75, wardId: 2, ward: 'Lakshminagar', source: 'Stand-Up India', status: 'proposed' },
    { id: 'PROJ-015', title: 'Street Light Modernization', category: 'electricity', description: 'Replace 800 conventional street lights with LED solar-powered lights across Nehru Colony with smart monitoring system.', estimatedCostLakhs: 65, wardId: 5, ward: 'Nehru Colony', source: 'Smart City Mission', status: 'proposed' }
  ],

  // ── Infrastructure (existing facilities) ─────────────────────
  infrastructure: [
    { type: 'school', name: 'Govt. Primary School, Lakshminagar', lat: 28.6325, lng: 77.2140, wardId: 2 },
    { type: 'school', name: 'Govt. Middle School, Nehru Colony', lat: 28.6395, lng: 77.2060, wardId: 5 },
    { type: 'school', name: 'Govt. Primary School, Sarojini Vihar', lat: 28.6355, lng: 77.1875, wardId: 7 },
    { type: 'school', name: 'Govt. Primary School, Kalam Nagar', lat: 28.6215, lng: 77.2410, wardId: 8 },
    { type: 'hospital', name: 'Primary Health Centre, Nehru Colony', lat: 28.6410, lng: 77.2030, wardId: 5 },
    { type: 'hospital', name: 'Sub-Centre, Sarojini Vihar', lat: 28.6340, lng: 77.1890, wardId: 7 },
    { type: 'hospital', name: 'Sub-Centre, Ambedkarnagar', lat: 28.6185, lng: 77.2310, wardId: 4 },
    { type: 'water_tank', name: 'Overhead Water Tank, Lakshminagar', lat: 28.6330, lng: 77.2160, wardId: 2 },
    { type: 'water_tank', name: 'Overhead Water Tank, Nehru Colony', lat: 28.6405, lng: 77.2045, wardId: 5 },
    { type: 'water_tank', name: 'Ground Water Tank, Kalam Nagar', lat: 28.6225, lng: 77.2390, wardId: 8 },
    { type: 'bus_stop', name: 'Bus Stand, Lakshminagar Main Road', lat: 28.6315, lng: 77.2145, wardId: 2 },
    { type: 'bus_stop', name: 'Bus Stop, Nehru Colony Chowk', lat: 28.6390, lng: 77.2055, wardId: 5 },
    { type: 'bus_stop', name: 'Bus Stop, Sarojini Vihar', lat: 28.6345, lng: 77.1885, wardId: 7 },
    { type: 'school', name: 'Govt. Higher Secondary School, Nehru Colony', lat: 28.6405, lng: 77.2040, wardId: 5 },
    { type: 'hospital', name: 'Veterinary Dispensary, Rajpur', lat: 28.6245, lng: 77.1960, wardId: 1 }
  ],

  // ── Methods ──────────────────────────────────────────────────

  init: function() {
    // Load from localStorage if available, otherwise use seed data
    var stored = this.loadFromStorage();
    if (stored && stored.length > 0) {
      this.submissions = stored;
    } else {
      this.submissions = this._seedSubmissions.slice();
      this.saveToStorage();
    }
  },

  getSubmissions: function() {
    return this.submissions;
  },

  addSubmission: function(sub) {
    sub.id = this.generateId();
    sub.timestamp = sub.timestamp || new Date().toISOString();
    sub.status = sub.status || 'new';
    this.submissions.push(sub);
    this.saveToStorage();
    return sub;
  },

  getWards: function() {
    return this.wards;
  },

  getProjects: function() {
    return this.projects;
  },

  getInfrastructure: function() {
    return this.infrastructure;
  },

  saveToStorage: function() {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.submissions));
    } catch (e) {
      console.warn('JanPriority: Unable to save to localStorage', e);
    }
  },

  loadFromStorage: function() {
    try {
      var data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.warn('JanPriority: Unable to load from localStorage', e);
      return null;
    }
  },

  generateId: function() {
    return 'SUB-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 5).toUpperCase();
  },

  getCategoryIcon: function(cat) {
    var icons = {
      education: '🏫',
      healthcare: '🏥',
      roads: '🛣️',
      water: '💧',
      sanitation: '🚽',
      employment: '💼',
      electricity: '⚡',
      housing: '🏘️'
    };
    return icons[cat] || '📋';
  },

  getCategoryColor: function(cat) {
    var colors = {
      education: 'var(--accent-blue)',
      healthcare: 'var(--accent-rose)',
      roads: 'var(--accent-amber)',
      water: 'var(--accent-teal)',
      sanitation: 'var(--accent-green)',
      employment: 'var(--accent-purple)',
      electricity: 'var(--accent-saffron)',
      housing: 'var(--accent-blue)'
    };
    return colors[cat] || 'var(--accent-teal)';
  },

  getUrgencyColor: function(urgency) {
    var colors = {
      low: 'var(--accent-green)',
      medium: 'var(--accent-amber)',
      high: 'var(--accent-saffron)',
      critical: 'var(--accent-rose)'
    };
    return colors[urgency] || 'var(--text-muted)';
  }
};

// Initialize on load
JanPriority.init();

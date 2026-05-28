import axios from 'axios';

const API_URL = 'http://localhost:5000/api/result';

/**
 * Fetches the EAPCET result from the server.
 * @param {string} regno - Registration number
 * @param {string} hallticket - Hallticket number
 * @returns {Promise<Object>} The API response data
 */
export const fetchResult = async (regno, hallticket) => {
  return axios.post(API_URL, {
    regno,
    hallticket
  });
};

// Premium Mock Data matching the UI reference screenshots
export const MOCK_RESULT_DATA = {
  student: {
    name: "Rahul Sharma",
    photoUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200",
    regNo: "2026AUT0451",
    hallTicket: "M23173517",
    email: "rahul.sharma@srtc.in",
    phone: "+91 98765-43210",
    branch: "Engineering (CSE)",
    testDate: "23 June 2026 | 09:30 AM",
    gender: "Male",
  },
  scores: {
    mathematics: {
      score: 72,
      total: 80,
      accuracy: 94,
      questions: 80,
      correct: 72,
      wrong: 8,
      rankPercentile: 98.9,
    },
    physics: {
      score: 35,
      total: 40,
      accuracy: 88,
      questions: 40,
      correct: 35,
      wrong: 5,
      rankPercentile: 96.5,
    },
    chemistry: {
      score: 34,
      total: 40,
      accuracy: 90,
      questions: 40,
      correct: 34,
      wrong: 6,
      rankPercentile: 95.8,
    },
    totalScore: 141,
    maxScore: 160,
    percentage: 88.1,
    stateRank: 412,
    percentile: 99.82,
    performanceLabel: "Excellent", // 90+ = Excellent, 75+ = Very Good, 60+ = Good, Below = Needs Improvement
    feedback: "Your benchmarked performance across all tentative streams demonstrates exceptional proficiency in the EAPCET 2026 assessed parameters."
  },
  applicationStatus: [
    { step: 1, name: "Registration", status: "completed", date: "15 April 2026" },
    { step: 2, name: "Verification", status: "completed", date: "28 April 2026" },
    { step: 3, name: "Payment", status: "completed", date: "10 May 2026" },
    { step: 4, name: "Seat Booking", status: "in-progress", date: "Pending Allocation" }
  ],
  institutionsWithinReach: [
    {
      id: "jntuh",
      name: "JNTU Hyderabad",
      description: "Top Engineering hub in the region.",
      probability: "98.5%",
      badge: "Highly Probable",
      tag: "CSE & ECE",
      color: "#6C83E8",
      bgGradient: "from-[#6C83E8]/10 to-[#3FA9D6]/10",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=400&h=200"
    },
    {
      id: "ou",
      name: "OU College of Engg.",
      description: "Historic excellence in technology.",
      probability: "92.0%",
      badge: "High Probability",
      tag: "CSE & IT",
      color: "#9270F3",
      bgGradient: "from-[#9270F3]/10 to-[#0FA9B8]/10",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=400&h=200"
    },
    {
      id: "au",
      name: "AU Pharmacy",
      description: "Premier Institute for pharmacy studies.",
      probability: "99.2%",
      badge: "Top Match",
      tag: "Pharma.D & B.Pharm",
      color: "#27C5A7",
      bgGradient: "from-[#27C5A7]/10 to-[#0FA9B8]/10",
      image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&q=80&w=400&h=200"
    }
  ],
  attemptHistory: [
    { id: 1, name: "Mock Test 03", date: "12 June 2026", score: 145, max: 160, percentage: 90.6, type: "Grand Finale Prep", trend: "up" },
    { id: 2, name: "Mock Test 02", date: "05 June 2026", score: 132, max: 160, percentage: 82.5, type: "Subject Booster Vigils", trend: "down" },
    { id: 3, name: "Mock Test 01", date: "29 May 2026", score: 121, max: 160, percentage: 75.6, type: "Baseline Diagnostic", trend: "up" }
  ],
  insights: {
    strength: {
      topic: "Organic Chemistry",
      description: "Consistent 100% accuracy in Reaction Mechanisms and Carbonyl Compounds over the last 3 mock sessions."
    },
    improvement: {
      topic: "Integration",
      description: "Calculus integration performance dropped by 15%. Focused practice on Definite Integrals recommended."
    },
    microStats: "Top 5% in Physics Electrodynamics"
  }
};

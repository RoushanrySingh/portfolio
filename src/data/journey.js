// Newest first. `kind` picks the icon: 'experience', 'education' or 'leadership'.
export const timeline = [
  {
    kind: 'experience',
    title: 'AI/ML engineer intern',
    org: 'SmartEYE3i Private Limited',
    period: 'May 2026 to present',
    points: [
      'Contributing to the development and optimization of machine learning models for real-world applications.',
      'Data preprocessing, feature engineering, model training and evaluation.',
      'Working with TensorFlow, PyTorch, YOLO, OpenCV, Pandas, NumPy and Scikit-learn.',
    ],
  },
  {
    kind: 'leadership',
    title: 'Executive committee member',
    org: 'ACM Student Chapter',
    period: '2024 to 2025',
    points: ['Organized technical workshops.'],
  },
  {
    kind: 'education',
    title: 'B.Tech in Computer Science Engineering (AI/ML specialization)',
    org: 'BML Munjal University, Haryana',
    period: '2024 to 2028',
    points: [],
  },
];

// Each entry takes { title, detail, link }. Empty lists show one editable placeholder.
export const records = [
  {
    title: 'Achievements', icon: 'trophy', hint: 'Competition, award or recognition',
    items: [
      { title: 'AI/ML engineer internship, SmartEYE3i Private Limited', detail: '2026' },
      { title: 'Solved 90+ data structures and algorithms problems on LeetCode' },
      { title: 'Participated in Google’s Build with Gemini Hackathon', detail: 'Collaborated on an AI-driven solution built with Gemini.' },
    ],
  },
  {
    title: 'Technical accomplishments', icon: 'layers', hint: 'Something you shipped, solved or contributed to',
    items: [
      { title: 'Trained an XGBoost model on 7.7M accident records', detail: 'SafeRoad AI, in progress.' },
      { title: 'Maintaining AI/ML repositories on GitHub' },
    ],
  },
];

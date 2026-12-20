// Project showcase: name, short description and technologies only.
// `stack` lists logo ids from logos.js; `tags` are plain-text labels for technologies without a logo.
// Source: your resume, plus the Lok Sabha AI Chatbot details you gave for this portfolio.
export const projects = [
  {
    id: 'loksabha',
    title: 'Lok Sabha AI Chatbot',
    description:
      'A chatbot for exploring Indian Lok Sabha debates from 2014 onwards through conversation. Built on Qwen 2.5 (1.5B) with data from official Lok Sabha sources.',
    stack: [],
    tags: ['Qwen 2.5 (1.5B)', 'LLMs', 'NLP'],
  },
  {
    id: 'saferoad',
    title: 'SafeRoad AI: road accident hotspot predictor',
    description:
      'An agent that predicts high-risk road zones from 7.7M historical accident records, plans safer routes and patrol assignments, and explains risk in plain English.',
    stack: ['langchain', 'claude', 'streamlit'],
    tags: ['XGBoost', 'BERT', 'OSMnx', 'NetworkX', 'Folium'],
  },
  {
    id: 'skin',
    title: 'AI skin cancer detection system',
    description:
      'A deep learning system for early skin cancer detection from medical images, covering preprocessing, feature extraction and model training.',
    stack: ['tensorflow', 'opencv', 'python'],
    tags: [],
  },
  {
    id: 'convofluent',
    title: 'ConvoFluent: AI language learning platform',
    description:
      'A language learning platform that generates personalized lessons with NLP and LLMs and adapts to each learner\u2019s performance and engagement.',
    stack: [],
    tags: ['NLP', 'LLMs'],
  },
  {
    id: 'waste',
    title: 'Automated waste sorting system',
    description:
      'A computer vision system that classifies waste and detects objects to support automated segregation, written as scalable, modular code.',
    stack: ['opencv'],
    tags: ['Machine learning'],
  },
  {
    id: 'http',
    title: 'HTTP server',
    description:
      'A server that accepts client requests, parses them and returns the right responses, built to apply client-server and HTTP concepts.',
    stack: [],
    tags: ['HTTP'],
  },
];

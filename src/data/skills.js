// Taken from the Technical Skills section of your resume. Only technologies that have a logo are shown
// (XGBoost, YOLO and BERT have none in the logo library). To remove a technology, delete its id.
export const categories = [
  { id: 'programming', label: 'Programming', items: ['python', 'java', 'javascript', 'sql'] },
  { id: 'ai', label: 'AI / Machine Learning', items: ['tensorflow', 'pytorch', 'scikitlearn', 'opencv'] },
  { id: 'nlp', label: 'NLP and LLMs', items: ['huggingface', 'langchain', 'claude', 'gemini'] },
  { id: 'data', label: 'Data Analysis', items: ['pandas', 'numpy'] },
  { id: 'web', label: 'Web Technologies', items: ['html5', 'css3', 'react'] },
  { id: 'tools', label: 'Tools and Platforms', items: ['git', 'github', 'linux', 'vscode', 'jupyter', 'streamlit'] },
];

// Logos that float as bubbles at the top of the skills section (up to 12).
export const floatingIds = ['python', 'tensorflow', 'pytorch', 'huggingface', 'react', 'numpy', 'pandas', 'github', 'opencv', 'langchain', 'javascript', 'jupyter'];

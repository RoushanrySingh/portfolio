import {
  SiPython, SiJavascript, SiHtml5, SiCss,
  SiTensorflow, SiPytorch, SiScikitlearn, SiHuggingface, SiJupyter, SiOpencv, SiLangchain, SiClaude, SiGooglegemini,
  SiNumpy, SiPandas, SiReact, SiGit, SiGithub, SiLinux, SiStreamlit,
} from 'react-icons/si';
import { FaDatabase, FaJava } from 'react-icons/fa6';
import { VscVscode } from 'react-icons/vsc';

// One entry per technology. `Icon` is the brand logo from the Simple Icons set (via react-icons).
// To add a technology: add a line here, then add its id to a list in skills.js.
// No logo in the library? Leave out `Icon` and give `initials`: a lettered tile is shown until you
// save the official SVG in public/logos/ and set  src: '/logos/name.svg'  here.
export const logos = {
  python: { name: 'Python', Icon: SiPython, color: '#3776AB' },
  java: { name: 'Java', Icon: FaJava, color: '#E76F00' },
  javascript: { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
  sql: { name: 'SQL', Icon: FaDatabase, color: '#2B628F' },

  tensorflow: { name: 'TensorFlow', Icon: SiTensorflow, color: '#FF6F00' },
  pytorch: { name: 'PyTorch', Icon: SiPytorch, color: '#EE4C2C' },
  scikitlearn: { name: 'Scikit-learn', Icon: SiScikitlearn, color: '#F7931E' },
  opencv: { name: 'OpenCV', Icon: SiOpencv, color: '#5C3EE8' },

  huggingface: { name: 'Hugging Face', Icon: SiHuggingface, color: '#FFB000' },
  langchain: { name: 'LangChain', Icon: SiLangchain, color: '#1C6B5A' },
  claude: { name: 'Claude API', Icon: SiClaude, color: '#D97757' },
  gemini: { name: 'Gemini API', Icon: SiGooglegemini, color: '#8E75B2' },

  numpy: { name: 'NumPy', Icon: SiNumpy, color: '#4DABCF' },
  pandas: { name: 'Pandas', Icon: SiPandas, color: '#150458' },

  html5: { name: 'HTML5', Icon: SiHtml5, color: '#E34F26' },
  css3: { name: 'CSS3', Icon: SiCss, color: '#1572B6' },
  react: { name: 'React', Icon: SiReact, color: '#00A6D6' },

  git: { name: 'Git', Icon: SiGit, color: '#F05032' },
  github: { name: 'GitHub', Icon: SiGithub, color: '#1C2737' },
  linux: { name: 'Linux', Icon: SiLinux, color: '#2B2B2B' },
  vscode: { name: 'VS Code', Icon: VscVscode, color: '#007ACC' },
  jupyter: { name: 'Jupyter Notebook', Icon: SiJupyter, color: '#F37626' },
  streamlit: { name: 'Streamlit', Icon: SiStreamlit, color: '#FF4B4B' },
};

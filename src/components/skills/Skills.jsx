import React from 'react';
import { motion } from 'framer-motion';
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt
} from 'react-icons/fa';

import {
  SiJavascript,
  SiTensorflow,
  SiPytorch,
  SiMongodb,
  SiPostgresql,
  SiExpress,
  SiPandas,
  SiNumpy,
  SiC,
  SiCplusplus,
  SiMysql,
  SiScikitlearn,
  SiHuggingface
} from 'react-icons/si';

import { VscCode } from 'react-icons/vsc';
import './Skills.css';
import { skills } from '../../data/skills';

// Icon map for skills
const iconMap = {
  'C': <SiC />,
  'C++': <SiCplusplus />,
  'Python': <FaPython />,

  'HTML5': <FaHtml5 />,
  'CSS3': <FaCss3Alt />,
  'JavaScript': <SiJavascript />,
  'React.js': <FaReact />,

  'Node.js': <FaNodeJs />,
  'Express.js': <SiExpress />,

  'MySQL': <SiMysql />,
  'MongoDB': <SiMongodb />,
  'PostgreSQL': <SiPostgresql />,

  'Git': <FaGitAlt />,
  'GitHub': <FaGithub />,
  'VS Code': <VscCode />,
  'Google Colab': <FaPython />,
  'Hugging Face': <SiHuggingface />,

  'TensorFlow': <SiTensorflow />,
  'PyTorch': <SiPytorch />,
  'Scikit-learn': <SiScikitlearn />,
  'Pandas': <SiPandas />,
  'NumPy': <SiNumpy />,

  'Machine Learning': <FaPython />,
  'Deep Learning': <SiTensorflow />
};

// Group skills by category
const groupedSkills = skills.reduce((acc, skill) => {
  if (!acc[skill.category]) acc[skill.category] = [];

  acc[skill.category].push({
    name: skill.name,
    icon: iconMap[skill.name] || null
  });

  return acc;
}, {});

// Category display order
const categoryOrder = [
  'Programming Languages',
  'Frontend',
  'Backend',
  'Database',
  'AI/ML',
  'Machine Learning',
  'Tools'
];

const skillsData = categoryOrder
  .filter(category => groupedSkills[category])
  .map(category => ({
    category,
    skills: groupedSkills[category]
  }));

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <motion.h2
          className="skills-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Skills & Expertise
        </motion.h2>

        <div className="skills-grid">
          {skillsData.map((category, idx) => (
            <motion.div
              key={category.category}
              className="skill-category-block"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <div className="category-header">
                <h3 className="category-title">{category.category}</h3>
                <div className="category-divider"></div>
              </div>

              <div className="skills-chips">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    className="skill-chip"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    {skill.icon && (
                      <span className="chip-icon">{skill.icon}</span>
                    )}
                    <span className="chip-text">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
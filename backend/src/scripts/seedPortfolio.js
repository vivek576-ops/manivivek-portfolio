import dotenv from 'dotenv'; dotenv.config();
import mongoose from 'mongoose';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';

await mongoose.connect(process.env.MONGO_URI);

const projects = [
  {
    title: 'Titanic Survival Prediction',
    category: 'Machine Learning',
    summary: 'A Kaggle machine-learning project that cleans passenger data, engineers FamilySize and IsAlone features, and trains a Random Forest classifier. Validation accuracy: 79.33%; 5-fold CV accuracy: 81.82%; Kaggle public score: 0.78708.',
    technologies: ['Python','Pandas','NumPy','Scikit-learn','Random Forest'],
    details: 'Compared feature-engineering approaches and learned that stronger cross-validation results do not always translate into better public leaderboard performance.',
    featured: true
  },
  {
    title: 'Medical-style Binary Classifier',
    category: 'Deep Learning',
    summary: 'A feed-forward neural network built in PyTorch using a synthetic 500-sample, 8-feature classification dataset. Achieved about 98% training accuracy and 92% test accuracy.',
    technologies: ['Python','PyTorch','Scikit-learn'],
    details: 'Architecture: 8 → 16 → 64 → 1, using ReLU, Sigmoid, BCELoss, and Adam. This is a synthetic classification demonstration, not a clinical or diabetes prediction tool. The train/test gap highlighted mild overfitting.',
    featured: true
  },
  {
    title: 'Product Review Sentiment Analyzer',
    category: 'NLP',
    summary: 'A two-version sentiment analysis experiment comparing a small custom TF-IDF and Logistic Regression pipeline with a pretrained DistilBERT sentiment model.',
    technologies: ['Python','TF-IDF','Logistic Regression','Hugging Face','Transformers','DistilBERT'],
    details: 'The small 30-review dataset overfit and failed on unseen examples. The pretrained model handled clear sentiment examples well but struggled with mixed/negated wording such as “Not bad but not great”.',
    featured: true
  },
  {
    title: 'PDF RAG Chatbot — College Handbook Q&A',
    category: 'Generative AI',
    summary: 'A Retrieval-Augmented Generation chatbot that answers questions from a six-page sample college handbook and returns source-page references.',
    technologies: ['Python','LangChain','ChromaDB','Sentence Transformers','Groq'],
    details: 'Pipeline: PDF loading, 500-character chunks with 100 overlap, embeddings using all-MiniLM-L6-v2, ChromaDB retrieval, top-3 context, and a context-grounded LLM prompt. Includes conversation history and page filtering. Known limitation: retrieval missed a fee chunk in one test; planned improvements include reranking and hybrid search.',
    featured: true
  },
  {
    title: 'MERN CRM Lead Management System',
    category: 'Web Development',
    summary: 'A CRM lead-management application with a React admin dashboard and a Node.js/Express backend backed by MongoDB.',
    technologies: ['MongoDB','Express.js','React','Node.js'],
    details: 'Built as an internship project to manage and review incoming leads.',
    featured: true
  },
  {
    title: 'Dental Clinic Website with CRM Integration',
    category: 'Web Development',
    summary: 'A dental clinic website integrated with a CRM dashboard so patient enquiries can be sent to the lead-management backend.',
    technologies: ['React','Node.js','Express','MongoDB Atlas','Vercel','Railway'],
    details: 'The public clinic website submits patient leads to a Railway-hosted API, where they can be managed through the CRM admin interface.',
    featured: true
  },
  {
    title: 'AI-Based Developmental Risk Monitoring & Referral System',
    category: 'Generative AI',
    summary: 'An early-childhood development monitoring concept for ICDS/Anganwadi workflows, with child risk categorization, referrals, and monitoring dashboards.',
    technologies: ['Python','FastAPI','Node.js','MongoDB','PostgreSQL','Firebase','Cloudinary'],
    details: 'Designed to support developmental risk monitoring and referral tracking. It is a decision-support project and should not be presented as a clinical diagnosis system.',
    featured: true
  }
];

for (const project of projects) {
  await Project.updateOne({ title: project.title }, { $setOnInsert: project }, { upsert: true });
}

const skills = [
  ['HTML','Frontend'],['CSS','Frontend'],['JavaScript','Frontend'],['React','Frontend'],
  ['Node.js','Backend'],['Express.js','Backend'],['MongoDB','Database'],
  ['Python','Programming'],['Java','Programming'],['C','Programming'],
  ['PyTorch','AI / ML'],['Scikit-learn','AI / ML'],['LangChain','Generative AI'],
  ['ChromaDB','Generative AI'],['Hugging Face Transformers','Generative AI'],
  ['Git','Tools'],['GitHub','Tools'],['Postman','Tools']
];
for (const [name, category] of skills) {
  await Skill.updateOne({ name }, { $setOnInsert: { name, category, level: 'Learning' } }, { upsert: true });
}

console.log(`Seeded ${projects.length} projects and ${skills.length} skills (existing records preserved).`);
await mongoose.disconnect();

// Short, measured facts shown on the home page. Every figure comes from projects.js.

// Hero chart: baseline and result share one scale per row (values / max).
export const measuredGains = [
  {
    id: 'project-2',
    before: 6169,
    after: 2702,
    fr: { domain: 'Banque', metric: 'Coût de la fraude sur les données de test', before: '6 169 €', after: '2 702 €', effect: '−56 %' },
    en: { domain: 'Banking', metric: 'Cost of fraud on the test data', before: '€6,169', after: '€2,702', effect: '−56%' },
  },
  {
    id: 'rag-finance-hybrid',
    before: 40.5,
    after: 77.6,
    fr: { domain: 'Finance', metric: 'Bon passage trouvé dans les 10 premiers', before: '40,5 %', after: '77,6 %', effect: '× 1,9' },
    en: { domain: 'Finance', metric: 'Right passage found in the top 10', before: '40.5%', after: '77.6%', effect: '× 1.9' },
  },
  {
    id: 'multimodal-rag-colpali',
    before: 20.4,
    after: 6.5,
    fr: { domain: 'Pharmacie', metric: 'Réponses fausses sur tableaux et graphiques', before: '20,4 %', after: '6,5 %', effect: '−68 %' },
    en: { domain: 'Pharma', metric: 'Wrong answers on tables and charts', before: '20.4%', after: '6.5%', effect: '−68%' },
  },
  {
    id: 'realtime-video-analysis',
    before: 205,
    after: 1239,
    fr: { domain: 'Vidéo', metric: 'Images analysées par seconde', before: '205', after: '1 239', effect: '× 6' },
    en: { domain: 'Video', metric: 'Frames analysed per second', before: '205', after: '1,239', effect: '× 6' },
  },
  {
    id: 'claim-triage-multi-agent',
    before: 21.9,
    after: 17.8,
    fr: { domain: 'Assurance', metric: 'Temps de traitement médian d’un sinistre', before: '21,9 s', after: '17,8 s', effect: '−19 %' },
    en: { domain: 'Insurance', metric: 'Median processing time per claim', before: '21.9 s', after: '17.8 s', effect: '−19%' },
  },
];

export const featuredProjects = [
  {
    id: 'project-2',
    figure: 'fraud',
    fr: {
      title: 'Détecter la fraude au moindre coût',
      problem: 'Un bon score de modèle ne dit pas combien la fraude coûte encore à la banque.',
      approach: 'Probabilités calibrées, décision prise sur le coût en euros et test sur des transactions postérieures à l’entraînement.',
      value: 'Un coût réduit de 56 %, avec seulement 66 alertes sur 42 559 transactions.',
      stack: 'XGBoost, Optuna, FastAPI, React',
    },
    en: {
      title: 'Detecting fraud at the lowest cost',
      problem: 'A good model score does not tell a bank how much fraud still costs.',
      approach: 'Calibrated probabilities, decisions based on cost in euros, and a test on transactions later than the training data.',
      value: 'Cost cut by 56%, with only 66 alerts out of 42,559 transactions.',
      stack: 'XGBoost, Optuna, FastAPI, React',
    },
  },
  {
    id: 'rag-finance-hybrid',
    figure: 'recall',
    fr: {
      title: 'Retrouver la bonne information financière',
      problem: 'La recherche sémantique standard manquait le bon passage près de trois fois sur quatre.',
      approach: 'Nettoyage du corpus, fine-tuning, recherche hybride et re-ranking, chaque étape étant mesurée séparément.',
      value: 'Le bon passage est trouvé plus de trois fois sur quatre, et on sait ce que chaque étape apporte.',
      stack: 'PyTorch, Qdrant, BM25, Qwen2.5, Ragas',
    },
    en: {
      title: 'Finding the right financial information',
      problem: 'Standard semantic search missed the right passage almost three times out of four.',
      approach: 'Corpus clean-up, fine-tuning, hybrid search and re-ranking, with each step measured separately.',
      value: 'The right passage is found more than three times out of four, and the gain of each step is known.',
      stack: 'PyTorch, Qdrant, BM25, Qwen2.5, Ragas',
    },
  },
  {
    id: 'claim-triage-multi-agent',
    figure: 'claims',
    fr: {
      title: 'Préparer le tri des sinistres habitation',
      problem: 'Photos, description et PDF arrivent en vrac chez l’expert en assurance.',
      approach: 'Trois agents produisent un rapport structuré. Le modèle décide, le code garantit, et chaque étape reste vérifiable.',
      value: 'Le type de dommage est correct sur les 35 sinistres du test, et la sévérité n’est jamais fausse de plus d’un cran.',
      stack: 'FastAPI, Qdrant, GPT-5.5, Docker, pytest',
    },
    en: {
      title: 'Preparing home insurance claim triage',
      problem: 'Photos, descriptions and PDFs reach the insurance expert unsorted.',
      approach: 'Three agents produce a structured report. The model decides, the code guarantees, and every step can be checked.',
      value: 'Damage type is right on all 35 test claims, and severity is never off by more than one level.',
      stack: 'FastAPI, Qdrant, GPT-5.5, Docker, pytest',
    },
  },
  {
    id: 'realtime-video-analysis',
    figure: 'video',
    fr: {
      title: 'Analyser la vidéo en temps réel',
      problem: 'Un modèle précis en laboratoire est souvent trop lent pour un flux vidéo réel.',
      approach: 'Modèle quantifié et moteur C++ qui garde toutes les données sur le GPU.',
      value: 'Six fois plus rapide que PyTorch, avec une réponse en moins d’une milliseconde dans 99 % des cas.',
      stack: 'C++20, CUDA, TensorRT, YOLOv10, Docker',
    },
    en: {
      title: 'Analysing video in real time',
      problem: 'A model that is accurate in the lab is often too slow for a real video stream.',
      approach: 'A quantized model and a C++ engine that keeps all data on the GPU.',
      value: 'Six times faster than PyTorch, with a response under one millisecond in 99% of cases.',
      stack: 'C++20, CUDA, TensorRT, YOLOv10, Docker',
    },
  },
];

export const otherProjects = [
  {
    id: 'twin-hypervisor-bim-ssi',
    fr: { title: 'Jumeau numérique pour la sécurité incendie', domain: 'Bâtiment', result: '16 incohérences trouvées dans la maquette, 20 réponses conformes sur 20' },
    en: { title: 'Digital twin for fire safety', domain: 'Construction', result: '16 inconsistencies found in the model, 20 out of 20 answers correct' },
  },
  {
    id: 'mistral-agentic-gateway',
    fr: { title: 'Passerelle de sécurité pour agents IA', domain: 'Sécurité', result: '6 attaques réelles rejouées, aucun faux positif sur 4 appels légitimes' },
    en: { title: 'Security gateway for AI agents', domain: 'Security', result: '6 real attacks replayed, no false positive on 4 legitimate calls' },
  },
  {
    id: 'multimodal-rag-colpali',
    fr: { title: 'Recherche dans des documents visuels', domain: 'Pharmacie', result: 'Réponses fausses ramenées de 20,4 % à 6,5 % sur le contenu visuel' },
    en: { title: 'Search in visual documents', domain: 'Pharma', result: 'Wrong answers cut from 20.4% to 6.5% on visual content' },
  },
  {
    id: 'rlhf-ppo-grpo-dpo',
    fr: { title: 'Alignement de LLM : PPO, GRPO et DPO', domain: 'Recherche', result: 'Le meilleur à l’entraînement se révèle le moins juste en réalité' },
    en: { title: 'LLM alignment: PPO, GRPO and DPO', domain: 'Research', result: 'The best in training turns out to be the least accurate in reality' },
  },
  {
    id: 'swe-bench-coding-agent',
    fr: { title: 'Agent de correction de bugs', domain: 'Logiciel', result: '5 bugs résolus sur 27, notés par l’outil officiel SWE-bench' },
    en: { title: 'Bug-fixing agent', domain: 'Software', result: '5 out of 27 bugs solved, scored by the official SWE-bench tool' },
  },
  {
    id: 'object-removal-diffusion',
    fr: { title: 'Effacer un objet en le décrivant', domain: 'Image', result: 'Score de présence de l’objet passé de 0,987 à 0,001' },
    en: { title: 'Removing an object by describing it', domain: 'Image', result: 'Object presence score down from 0.987 to 0.001' },
  },
  {
    id: 'project-3',
    fr: { title: 'Agent conversationnel documentaire', domain: 'Assistant', result: 'Réponses ancrées dans les documents fournis' },
    en: { title: 'Document chat agent', domain: 'Assistant', result: 'Answers grounded in the documents provided' },
  },
  {
    id: 'project-1',
    fr: { title: 'Analyse des ventes e-commerce', domain: 'Commerce', result: 'Saisonnalité et produits les plus rentables identifiés' },
    en: { title: 'E-commerce sales analysis', domain: 'Retail', result: 'Seasonality and most profitable products identified' },
  },
];

export const methodPoints = [
  {
    id: 'rag-finance-hybrid',
    fr: { title: 'Contrôler les données avant le modèle', proof: 'Sur un corpus financier, 71 % des textes étaient des doublons. C’était la vraie cause des mauvais résultats, pas le modèle.' },
    en: { title: 'Check the data before the model', proof: 'In a financial corpus, 71% of texts were duplicates. That was the real cause of the poor results, not the model.' },
  },
  {
    id: 'project-2',
    fr: { title: 'Tester les réflexes du métier', proof: 'SMOTE est souvent recommandé contre la fraude. Mesuré en euros, il aurait coûté trois fois plus cher que de ne pas avoir de modèle.' },
    en: { title: 'Test common practice', proof: 'SMOTE is often recommended for fraud. Measured in euros, it would have cost three times more than having no model.' },
  },
  {
    id: 'realtime-video-analysis',
    fr: { title: 'Annoncer aussi ce que l’on perd', proof: 'La version rapide du modèle vidéo va six fois plus vite et perd 12,5 % de précision. Les deux chiffres sont publiés.' },
    en: { title: 'Report what is lost as well', proof: 'The fast video model runs six times faster and loses 12.5% accuracy. Both figures are published.' },
  },
  {
    id: 'twin-hypervisor-bim-ssi',
    fr: { title: 'Livrer un résultat reproductible', proof: 'Relancé de zéro, le jumeau numérique redonne les mêmes résultats. 133 tests automatiques le surveillent.' },
    en: { title: 'Deliver a reproducible result', proof: 'Run again from scratch, the digital twin gives the same results. 133 automated tests watch over it.' },
  },
];

// Each skill group points to where it was actually used.
export const skillGroups = [
  {
    fr: 'Machine learning et statistiques', en: 'Machine learning and statistics',
    tools: 'Scikit-learn, XGBoost, Optuna, SciPy, Pandas',
    projects: ['project-2', 'project-1'],
  },
  {
    fr: 'LLM, RAG et agents', en: 'LLMs, RAG and agents',
    tools: 'PyTorch, TRL, LangGraph, LangChain, MCP, Qdrant, Ragas, Langfuse',
    projects: ['rag-finance-hybrid', 'claim-triage-multi-agent', 'mistral-agentic-gateway'],
  },
  {
    fr: 'Vision et modèles génératifs', en: 'Vision and generative models',
    tools: 'SAM 2, CLIP, Diffusers, YOLO, DINOv2, Gaussian splatting',
    projects: ['object-removal-diffusion'], experiences: ['exp-mbda', 'exp-1'],
  },
  {
    fr: 'Performance et inférence', en: 'Performance and inference',
    tools: 'C++20, CUDA, TensorRT, ONNX, Nsight Systems',
    projects: ['realtime-video-analysis'],
  },
  {
    fr: 'Données à grande échelle', en: 'Large-scale data',
    tools: 'PySpark, Hadoop, SQL, Bash, Jenkins',
    projects: [], experiences: ['exp-2'],
  },
  {
    fr: 'Applications et mise en production', en: 'Applications and deployment',
    tools: 'Python, TypeScript, React, FastAPI, Docker, pytest',
    projects: ['project-2', 'project-3'], experiences: ['exp-mbda'],
  },
];

export const otherTools = 'TensorFlow, LightGBM, Airflow, Kubernetes, MLflow, AWS (S3, EC2, SageMaker)';

export const clientSites = [
  { name: 'Cadeaux & Douceurs', url: 'https://cadeaux-douceurs.com/' },
  { name: 'Maison Textures & Couleurs', url: 'https://maison-textures-et-couleurs.com/' },
  { name: 'Neyaura Photography', url: 'https://neyaura-photography.com/' },
];

const titles = Object.fromEntries([...featuredProjects, ...otherProjects].map((p) => [p.id, p]));
export const shortTitle = (id, lang) => titles[id]?.[lang].title;

// Catalogue of short, measured facts shown on the home page. Every figure comes from projects.js.
// profiles.js picks which ones each version of the site shows.

// Hero chart: baseline and result share one scale per row (values / max).
export const measuredGains = [
  {
    key: 'fraud',
    id: 'project-2',
    before: 6169,
    after: 2702,
    fr: { domain: 'Banque', metric: 'Coût de la fraude sur les données de test', before: '6 169 €', after: '2 702 €', effect: '−56 %' },
    en: { domain: 'Banking', metric: 'Cost of fraud on the test data', before: '€6,169', after: '€2,702', effect: '−56%' },
  },
  {
    key: 'search',
    id: 'rag-finance-hybrid',
    before: 40.5,
    after: 77.6,
    fr: { domain: 'Recherche', metric: 'Bon passage trouvé dans les 10 premiers', before: '40,5 %', after: '77,6 %', effect: '× 1,9' },
    en: { domain: 'Search', metric: 'Right passage found in the top 10', before: '40.5%', after: '77.6%', effect: '× 1.9' },
  },
  {
    key: 'documents',
    id: 'multimodal-rag-colpali',
    before: 20.4,
    after: 6.5,
    fr: { domain: 'Documents', metric: 'Réponses fausses sur tableaux et graphiques', before: '20,4 %', after: '6,5 %', effect: '−68 %' },
    en: { domain: 'Documents', metric: 'Wrong answers on tables and charts', before: '20.4%', after: '6.5%', effect: '−68%' },
  },
  {
    key: 'video',
    id: 'realtime-video-analysis',
    before: 205,
    after: 1239,
    fr: { domain: 'Vidéo', metric: 'Images analysées par seconde', before: '205', after: '1 239', effect: '× 6' },
    en: { domain: 'Video', metric: 'Frames analysed per second', before: '205', after: '1,239', effect: '× 6' },
  },
  {
    key: 'claims',
    id: 'claim-triage-multi-agent',
    before: 21.9,
    after: 17.8,
    fr: { domain: 'Assurance', metric: 'Temps de traitement médian d’un sinistre', before: '21,9 s', after: '17,8 s', effect: '−19 %' },
    en: { domain: 'Insurance', metric: 'Median processing time per claim', before: '21.9 s', after: '17.8 s', effect: '−19%' },
  },
  {
    key: 'safety',
    id: 'claim-triage-multi-agent',
    before: 21,
    after: 0,
    fr: { domain: 'Sécurité', metric: 'Réécritures dues à de fausses alertes', before: '≈ 21', after: '0', effect: '−100 %' },
    en: { domain: 'Safety', metric: 'Rewrites caused by false alarms', before: '≈ 21', after: '0', effect: '−100%' },
  },
  {
    key: 'erase',
    id: 'object-removal-diffusion',
    before: 0.987,
    after: 0.001,
    fr: { domain: 'Retouche', metric: 'Présence de l’objet à effacer (score CLIP)', before: '0,987', after: '0,001', effect: '−99,9 %' },
    en: { domain: 'Editing', metric: 'Presence of the object to erase (CLIP score)', before: '0.987', after: '0.001', effect: '−99.9%' },
  },
  {
    key: 'diffusion',
    id: 'object-removal-diffusion',
    before: 6.02,
    after: 0.63,
    fr: { domain: 'Génération', metric: 'Temps de calcul sur GPU dédié', before: '6,02 s', after: '0,63 s', effect: '−90 %' },
    en: { domain: 'Generation', metric: 'Compute time on a dedicated GPU', before: '6.02 s', after: '0.63 s', effect: '−90%' },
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
      value: 'Un coût réduit de 56 %, avec seulement 66 alertes sur 42 559 transactions.',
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
      title: 'Retrouver la bonne information',
      problem: 'La recherche sémantique standard manquait le bon passage près de trois fois sur quatre.',
      approach: 'Nettoyage du corpus, fine-tuning, recherche hybride et re-ranking, chaque étape étant mesurée séparément.',
      value: 'Le bon passage est trouvé plus de trois fois sur quatre, et on sait ce que chaque étape apporte.',
      stack: 'PyTorch, Qdrant, BM25, Qwen2.5, Ragas',
    },
    en: {
      title: 'Finding the right information',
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
      value: 'Six fois plus rapide que PyTorch, avec une réponse en moins d’une milliseconde dans 99 % des cas.',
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
  {
    id: 'mistral-agentic-gateway',
    figure: 'gateway',
    fr: {
      title: 'Contrôler ce qu’un agent a le droit de faire',
      problem: 'Un agent relié à des outils peut exécuter une action piégée, comme un remboursement non autorisé.',
      approach: 'Cinq contrôles entre l’agent et ses outils. Chacun peut être retiré pour mesurer ce qu’il bloque vraiment.',
      value: 'Six attaques réelles rejouées, et aucun blocage à tort sur quatre appels légitimes.',
      stack: 'MCP, Mistral API, OpenTelemetry, Langfuse, Docker',
    },
    en: {
      title: 'Controlling what an agent is allowed to do',
      problem: 'An agent connected to tools can be tricked into a harmful action, such as an unauthorised refund.',
      approach: 'Five checks between the agent and its tools. Each can be removed to measure what it really blocks.',
      value: 'Six real attacks replayed, and none of four legitimate calls wrongly blocked.',
      stack: 'MCP, Mistral API, OpenTelemetry, Langfuse, Docker',
    },
  },
  {
    id: 'multimodal-rag-colpali',
    figure: 'documents',
    fr: {
      title: 'Répondre à partir de documents visuels',
      problem: 'Sur des tableaux et des infographies, l’extraction de texte induit le modèle en erreur.',
      approach: 'Comparer trois systèmes sur 2 313 pages réelles en six langues, dont un qui lit directement l’image de la page.',
      value: 'Trois fois moins de réponses fausses sur le contenu visuel que la méthode classique.',
      stack: 'ColPali, Qwen2.5-VL, Qdrant, Ragas, Langfuse',
    },
    en: {
      title: 'Answering from visual documents',
      problem: 'On tables and infographics, text extraction misleads the model.',
      approach: 'Compare three systems on 2,313 real pages in six languages, including one that reads the page image directly.',
      value: 'Three times fewer wrong answers on visual content than the standard method.',
      stack: 'ColPali, Qwen2.5-VL, Qdrant, Ragas, Langfuse',
    },
  },
  {
    id: 'rlhf-ppo-grpo-dpo',
    figure: 'rlhf',
    fr: {
      title: 'Vérifier ce qu’un LLM a vraiment appris',
      problem: 'Un modèle peut obtenir une excellente note à l’entraînement et donner de moins bonnes réponses.',
      approach: 'Entraîner le même LLM avec PPO, GRPO et DPO, puis le faire noter par un juge indépendant.',
      value: 'Le modèle le mieux noté à l’entraînement était le moins juste. L’écart a été expliqué avant de choisir.',
      stack: 'PyTorch, TRL, LoRA, Qwen2.5-7B, Gradio',
    },
    en: {
      title: 'Checking what an LLM really learned',
      problem: 'A model can score very well in training and still give worse answers.',
      approach: 'Train the same LLM with PPO, GRPO and DPO, then have it graded by an independent judge.',
      value: 'The model with the best training score was the least accurate. The gap was explained before choosing.',
      stack: 'PyTorch, TRL, LoRA, Qwen2.5-7B, Gradio',
    },
  },
  {
    id: 'object-removal-diffusion',
    figure: 'erase',
    fr: {
      title: 'Effacer un objet en le décrivant',
      problem: 'Retirer un objet d’une photo demande d’habitude une sélection manuelle précise.',
      approach: 'Une phrase suffit : le système trouve l’objet, le découpe, puis régénère le fond.',
      value: 'Aucun entraînement spécifique, et une application en ligne que chacun peut essayer.',
      stack: 'Florence-2, CLIP, SAM 2, Stable Diffusion, FastAPI',
    },
    en: {
      title: 'Removing an object by describing it',
      problem: 'Removing an object from a photo usually takes careful manual selection.',
      approach: 'One sentence is enough: the system finds the object, cuts it out, then regenerates the background.',
      value: 'No task-specific training, and an online app anyone can try.',
      stack: 'Florence-2, CLIP, SAM 2, Stable Diffusion, FastAPI',
    },
  },
  {
    id: 'twin-hypervisor-bim-ssi',
    figure: 'twin',
    fr: {
      title: 'Placer les caméras d’un bâtiment en 3D',
      problem: 'Une maquette 3D ne dit pas où poser les caméras et les détecteurs, ni par où évacuer.',
      approach: 'Reconstruire la géométrie du bâtiment, puis calculer le placement optimal et les chemins sûrs.',
      value: '18 caméras et 20 détecteurs placés à l’optimum prouvé, et 16 erreurs trouvées dans la maquette.',
      stack: 'IfcOpenShell, Shapely, HiGHS, Plotly, pytest',
    },
    en: {
      title: 'Placing cameras in a 3D building',
      problem: 'A 3D model does not say where to put cameras and detectors, or how to evacuate.',
      approach: 'Rebuild the building geometry, then compute the optimal placement and the safe routes.',
      value: '18 cameras and 20 detectors placed at the proven optimum, and 16 errors found in the model.',
      stack: 'IfcOpenShell, Shapely, HiGHS, Plotly, pytest',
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
    fr: { title: 'Recherche dans des documents visuels', domain: 'Pharmacie', result: 'Réponses fausses ramenées de 20,4 % à 6,5 % sur le contenu visuel' },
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
  {
    id: 'claim-triage-multi-agent',
    fr: { title: 'Agents pour trier des sinistres', domain: 'Assurance', result: 'Type de dommage correct sur 35 sinistres sur 35' },
    en: { title: 'Agents for claim triage', domain: 'Insurance', result: 'Damage type right on 35 claims out of 35' },
  },
  {
    id: 'rag-finance-hybrid',
    fr: { title: 'Recherche dans des rapports d’entreprise', domain: 'Recherche', result: 'Bon passage trouvé 77,6 % du temps, contre 40,5 % au départ' },
    en: { title: 'Search in company reports', domain: 'Search', result: 'Right passage found 77.6% of the time, up from 40.5%' },
  },
  {
    id: 'realtime-video-analysis',
    fr: { title: 'Détection et suivi vidéo en temps réel', domain: 'Vidéo', result: '1 239 images par seconde, six fois plus que PyTorch' },
    en: { title: 'Real-time video detection and tracking', domain: 'Video', result: '1,239 frames per second, six times faster than PyTorch' },
  },
  {
    id: 'project-2',
    fr: { title: 'Détection de fraude au moindre coût', domain: 'Banque', result: 'Coût de la fraude réduit de 56 % sur les données de test' },
    en: { title: 'Lowest-cost fraud detection', domain: 'Banking', result: 'Cost of fraud cut by 56% on the test data' },
  },
];

export const methodPoints = {
  duplicates: {
    project: 'rag-finance-hybrid',
    fr: { title: 'Contrôler les données avant le modèle', proof: 'Dans un corpus de recherche, 71 % des textes étaient des doublons. C’était la vraie cause des mauvais résultats, pas le modèle.' },
    en: { title: 'Check the data before the model', proof: 'In a search corpus, 71% of texts were duplicates. That was the real cause of the poor results, not the model.' },
  },
  injection: {
    project: 'claim-triage-multi-agent',
    fr: { title: 'Ne pas laisser le modèle décider seul', proof: 'Un PDF piégé demandait à l’agent de payer 250 000 dollars. Le classement est resté correct et le texte injecté a été retiré.' },
    en: { title: 'Never let the model decide alone', proof: 'A booby-trapped PDF told the agent to pay 250,000 dollars. The classification stayed right and the injected text was removed.' },
  },
  noise: {
    project: 'swe-bench-coding-agent',
    fr: { title: 'Se méfier d’un seul essai', proof: 'Relancé à l’identique, un agent peut réussir puis échouer. J’ai mesuré ce bruit avant de comparer trois versions, et je n’ai pas annoncé de faux progrès.' },
    en: { title: 'Distrust a single run', proof: 'Run twice with the same code, an agent can succeed then fail. I measured that noise before comparing three versions, and claimed no false progress.' },
  },
  reproducible: {
    project: 'twin-hypervisor-bim-ssi',
    fr: { title: 'Contrôler les réponses sans LLM', proof: 'Les 20 réponses d’un agent local ont été comparées à une référence calculée sans modèle. Les 20 sont conformes, et le test se rejoue à l’identique.' },
    en: { title: 'Check answers without an LLM', proof: 'The 20 answers of a local agent were compared with a reference computed without any model. All 20 match, and the test replays identically.' },
  },
  tradeoff: {
    project: 'realtime-video-analysis',
    fr: { title: 'Annoncer aussi ce que l’on perd', proof: 'La version rapide du modèle vidéo va six fois plus vite et perd 12,5 % de précision. Les deux chiffres sont publiés.' },
    en: { title: 'Report what is lost as well', proof: 'The fast video model runs six times faster and loses 12.5% accuracy. Both figures are published.' },
  },
  inspect: {
    project: 'multimodal-rag-colpali',
    fr: { title: 'Regarder les images avant de commencer', proof: 'Un jeu de données annoncé comme visuel contenait surtout du texte. Je l’ai vérifié à la main et écarté avant d’y passer du temps.' },
    en: { title: 'Look at the images first', proof: 'A dataset described as visual contained mostly text. I checked it by hand and dropped it before spending time on it.' },
  },
  negative: {
    project: 'object-removal-diffusion',
    fr: { title: 'Garder les résultats négatifs', proof: 'Compresser un petit modèle a économisé 37 % de mémoire, mais l’a ralenti de 48 %. L’essai est documenté, avec son explication.' },
    en: { title: 'Keep negative results', proof: 'Compressing a small model saved 37% of memory but made it 48% slower. The test is documented, with its explanation.' },
  },
  hardcases: {
    experience: 'exp-1',
    fr: { title: 'Tester les cas difficiles à part', proof: 'Chez Alten Labs, j’ai évalué séparément la détection, les piétons cachés et l’intention de traverser. Une moyenne aurait masqué les échecs.' },
    en: { title: 'Test the hard cases separately', proof: 'At Alten Labs, I evaluated detection, hidden pedestrians and crossing intent separately. An average would have hidden the failures.' },
  },
};

// Each skill group points to where it was actually used.
export const skillGroups = {
  agents: {
    fr: 'Agents et outils', en: 'Agents and tools',
    tools: 'LangGraph, MCP, ReAct, Mistral API, Gemini API, Ollama',
    projects: ['claim-triage-multi-agent', 'mistral-agentic-gateway', 'swe-bench-coding-agent'],
  },
  rag: {
    fr: 'RAG et recherche', en: 'RAG and search',
    tools: 'Qdrant, BM25, sentence-transformers, ColPali, LangChain',
    projects: ['rag-finance-hybrid', 'multimodal-rag-colpali'], experiences: ['exp-1'],
  },
  finetuning: {
    fr: 'Fine-tuning et alignement de LLM', en: 'LLM fine-tuning and alignment',
    tools: 'PyTorch, TRL, LoRA, PPO, GRPO, DPO',
    projects: ['rlhf-ppo-grpo-dpo'], experiences: ['exp-1'],
  },
  evaluation: {
    fr: 'Évaluation et observabilité', en: 'Evaluation and observability',
    tools: 'Ragas, Langfuse, OpenTelemetry, SWE-bench, τ²-bench, pytest',
    projects: ['mistral-agentic-gateway', 'swe-bench-coding-agent'],
  },
  detection: {
    fr: 'Détection, segmentation et suivi', en: 'Detection, segmentation and tracking',
    tools: 'YOLOv10, SAM 2, Mask2Former, CoTracker3, Kalman, OpenCV',
    projects: ['realtime-video-analysis', 'object-removal-diffusion'], experiences: ['exp-1'],
  },
  synthesis: {
    fr: 'Images de synthèse et génération', en: 'Synthetic images and generation',
    tools: 'Gaussian splatting, Unreal Engine, Stable Diffusion, DINOv2',
    projects: ['object-removal-diffusion'], experiences: ['exp-mbda'],
  },
  vlm: {
    fr: 'Modèles vision-langage', en: 'Vision-language models',
    tools: 'Florence-2, CLIP, Qwen2.5-VL, ColPali, LoRA',
    projects: ['multimodal-rag-colpali', 'object-removal-diffusion'], experiences: ['exp-1'],
  },
  inference: {
    fr: 'Performance et inférence', en: 'Performance and inference',
    tools: 'C++20, CUDA, TensorRT, ONNX, multi-GPU, Nsight Systems',
    projects: ['realtime-video-analysis'], experiences: ['exp-mbda'],
  },
  apps: {
    fr: 'Applications et mise en production', en: 'Applications and deployment',
    tools: 'Python, TypeScript, React, FastAPI, Docker, Hugging Face Spaces',
    projects: ['object-removal-diffusion'], experiences: ['exp-mbda'],
  },
  data: {
    fr: 'Données et machine learning', en: 'Data and machine learning',
    tools: 'PySpark, Hadoop, SQL, Scikit-learn, XGBoost, Optuna',
    projects: ['project-2'], experiences: ['exp-2'],
  },
};

export const otherTools = 'TensorFlow, LightGBM, Airflow, Kubernetes, MLflow, AWS (S3, EC2, SageMaker)';

export const clientSites = [
  { name: 'Cadeaux & Douceurs', url: 'https://cadeaux-douceurs.com/' },
  { name: 'Maison Textures & Couleurs', url: 'https://maison-textures-et-couleurs.com/' },
  { name: 'Neyaura Photography', url: 'https://neyaura-photography.com/' },
];

const titles = Object.fromEntries([...otherProjects, ...featuredProjects].map((p) => [p.id, p]));
export const shortTitle = (id, lang) => titles[id]?.[lang].title;

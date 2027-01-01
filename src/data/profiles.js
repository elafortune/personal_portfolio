import { featuredProjects, measuredGains, methodPoints, otherProjects, skillGroups } from './highlights';

// Two versions of the same site, chosen by the address:
//   /?profil=agents (default) and /?profil=vision
// Hash links keep the query string, so a visitor stays in the version they opened.
const profiles = {
  agents: {
    gains: ['documents', 'search', 'claims', 'safety'],
    featured: ['claim-triage-multi-agent', 'mistral-agentic-gateway', 'multimodal-rag-colpali', 'rlhf-ppo-grpo-dpo'],
    others: ['rag-finance-hybrid', 'swe-bench-coding-agent', 'twin-hypervisor-bim-ssi', 'project-3', 'object-removal-diffusion', 'realtime-video-analysis', 'project-2', 'project-1'],
    method: ['injection', 'noise', 'duplicates', 'reproducible'],
    skills: ['agents', 'rag', 'finetuning', 'evaluation', 'apps', 'data', 'vlm'],
    missionsFirst: false,
    fr: {
      role: 'ingénieur IA, agents et NLP',
      title: 'Je construis des agents IA et je vérifie ce qu’ils font.',
      intro: 'Ingénieur IA spécialisé en agents, RAG et LLM, passé par MBDA, Alten Labs et Air France KLM. Je conçois le système, je mesure ses erreurs et je le déploie.',
      workTitle: 'Quatre projets d’agents et de NLP',
      missions: {
        'exp-1': 'Fine-tuning LoRA d’un modèle vision-langage (+11 % de rappel) et RAG multimodal texte et image, pour anticiper la traversée des piétons.',
        'exp-mbda': 'Application full stack en Python et TypeScript, optimisée multi-GPU, pour analyser et noter plus de 10 000 images générées.',
        'exp-2': 'Pipelines fiables pour des centaines de tables issues de services différents, avec tests et déploiement automatisés.',
      },
    },
    en: {
      role: 'AI engineer, agents and NLP',
      title: 'I build AI agents and check what they do.',
      intro: 'AI engineer specialised in agents, RAG and LLMs, with experience at MBDA, Alten Labs and Air France KLM. I design the system, measure its errors and deploy it.',
      workTitle: 'Four agent and NLP projects',
      missions: {
        'exp-1': 'LoRA fine-tuning of a vision-language model (+11% recall) and multimodal text and image RAG, to anticipate pedestrian crossings.',
        'exp-mbda': 'Full-stack Python and TypeScript application, optimised for multiple GPUs, to analyse and score over 10,000 generated images.',
        'exp-2': 'Reliable pipelines for hundreds of tables from different services, with automated tests and deployment.',
      },
    },
  },
  vision: {
    gains: ['video', 'documents', 'diffusion', 'erase'],
    featured: ['realtime-video-analysis', 'object-removal-diffusion', 'multimodal-rag-colpali', 'twin-hypervisor-bim-ssi'],
    others: ['claim-triage-multi-agent', 'mistral-agentic-gateway', 'rag-finance-hybrid', 'rlhf-ppo-grpo-dpo', 'swe-bench-coding-agent', 'project-2', 'project-3', 'project-1'],
    method: ['tradeoff', 'hardcases', 'inspect', 'negative'],
    skills: ['detection', 'synthesis', 'vlm', 'inference', 'apps', 'data', 'rag'],
    missionsFirst: true,
    fr: {
      role: 'ingénieur computer vision',
      title: 'Je construis des systèmes de vision et je mesure ce qu’ils voient.',
      intro: 'Ingénieur computer vision, passé par MBDA et Alten Labs. Je travaille de l’image au système déployé : détection, suivi, images de synthèse, modèles vision-langage et calcul sur GPU.',
      workTitle: 'Quatre projets autour de l’image',
      missions: {
        'exp-mbda': 'Mesurer si des images de synthèse sont assez fidèles pour entraîner des modèles de vision : Gaussian splatting, Unreal Engine, passage du visible à l’infrarouge.',
        'exp-1': 'Anticiper la traversée des piétons pour les véhicules autonomes : segmentation, profondeur, suivi, et un modèle vision-langage affiné (+11 % de rappel).',
        'exp-2': 'Pipelines fiables pour des centaines de tables issues de services différents, avec tests et déploiement automatisés.',
      },
    },
    en: {
      role: 'computer vision engineer',
      title: 'I build vision systems and measure what they see.',
      intro: 'Computer vision engineer with experience at MBDA and Alten Labs. I work from the image to the deployed system: detection, tracking, synthetic images, vision-language models and GPU computing.',
      workTitle: 'Four projects built on images',
      missions: {
        'exp-mbda': 'Measure whether synthetic images are faithful enough to train vision models: Gaussian splatting, Unreal Engine, visible to infrared transfer.',
        'exp-1': 'Anticipate pedestrian crossings for autonomous vehicles: segmentation, depth, tracking, and a fine-tuned vision-language model (+11% recall).',
        'exp-2': 'Reliable pipelines for hundreds of tables from different services, with automated tests and deployment.',
      },
    },
  },
};

const requested = new URLSearchParams(window.location.search).get('profil');
const selected = profiles[requested === 'vision' ? 'vision' : 'agents'];
const pick = (list, keys, field) => keys.map((key) => list.find((item) => item[field] === key));

export const profile = {
  ...selected,
  gains: pick(measuredGains, selected.gains, 'key'),
  featured: pick(featuredProjects, selected.featured, 'id'),
  others: pick(otherProjects, selected.others, 'id'),
  method: selected.method.map((key) => methodPoints[key]),
  skills: selected.skills.map((key) => skillGroups[key]),
};

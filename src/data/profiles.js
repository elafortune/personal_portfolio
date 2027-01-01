import { featuredProjects, measuredGains, methodPoints, otherProjects, skillGroups } from './highlights';

// Three versions of the same site, chosen by the address:
//   / (both specialities, default), /?profil=agents and /?profil=vision
// `groups` splits the featured projects into sections, each linking to its specialised page.
// Hash links keep the query string, so a visitor stays in the version they opened.
const profiles = {
  mixed: {
    gains: ['documents', 'search', 'video', 'diffusion'],
    groups: [
      {
        id: 'nlp',
        profil: 'agents',
        featured: ['claim-triage-multi-agent', 'multimodal-rag-colpali'],
        fr: {
          name: 'Agents et NLP',
          intro: 'Des agents qui utilisent des outils sous contrôle, des recherches qui trouvent le bon passage et des LLM affinés puis évalués.',
          more: 'Voir la page Agents et NLP',
        },
        en: {
          name: 'Agents and NLP',
          intro: 'Agents that use tools under control, search that finds the right passage, and LLMs that are fine-tuned then evaluated.',
          more: 'See the Agents and NLP page',
        },
      },
      {
        id: 'vision',
        profil: 'vision',
        featured: ['realtime-video-analysis', 'object-removal-diffusion'],
        fr: {
          name: 'Computer vision',
          intro: 'De la détection en temps réel aux images de synthèse, avec un modèle optimisé pour le GPU qui le fera tourner.',
          more: 'Voir la page Computer vision',
        },
        en: {
          name: 'Computer vision',
          intro: 'From real-time detection to synthetic images, with models optimised for the GPU they will run on.',
          more: 'See the Computer vision page',
        },
      },
    ],
    others: ['mistral-agentic-gateway', 'twin-hypervisor-bim-ssi', 'rag-finance-hybrid', 'rlhf-ppo-grpo-dpo', 'swe-bench-coding-agent', 'project-2', 'project-3', 'project-1'],
    method: ['injection', 'tradeoff', 'duplicates', 'hardcases'],
    skills: ['agents', 'rag', 'finetuning', 'evaluation', 'vlm', 'detection', 'synthesis', 'inference', 'apps', 'data'],
    missionsFirst: false,
    fr: {
      role: 'ingénieur NLP et computer vision',
      title: 'Je construis des IA qui lisent, qui voient et qui agissent.',
      intro: 'Ingénieur NLP et computer vision, passé par MBDA, Alten Labs et Air France KLM. Du texte à l’image, je garde la même démarche : concevoir le système, mesurer ses erreurs et le déployer.',
      missions: {
        'exp-mbda': 'Mesurer si des images de synthèse sont assez fidèles pour entraîner des modèles de vision, avec une application full stack qui a analysé plus de 10 000 images.',
        'exp-1': 'Anticiper la traversée des piétons : segmentation et suivi côté vision, modèle vision-langage affiné (+11 % de rappel) et RAG multimodal côté langage.',
        'exp-2': 'Pipelines fiables pour des centaines de tables issues de services différents, avec tests et déploiement automatisés.',
      },
    },
    en: {
      role: 'NLP and computer vision engineer',
      title: 'I build AI that reads, sees and acts.',
      intro: 'NLP and computer vision engineer with experience at MBDA, Alten Labs and Air France KLM. From text to images, my approach stays the same: design the system, measure its errors and deploy it.',
      missions: {
        'exp-mbda': 'Measure whether synthetic images are faithful enough to train vision models, with a full-stack application that analysed over 10,000 images.',
        'exp-1': 'Anticipate pedestrian crossings: segmentation and tracking for vision, a fine-tuned vision-language model (+11% recall) and multimodal RAG for language.',
        'exp-2': 'Reliable pipelines for hundreds of tables from different services, with automated tests and deployment.',
      },
    },
  },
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
      intro: 'Ingénieur computer vision, passé par MBDA et Alten Labs. Je travaille de l’image au système déployé : détection, suivi, images de synthèse, modèles vision-langage et calcul sur GPU.',
      workTitle: 'Quatre projets autour de l’image',
      missions: {
        'exp-mbda': 'Mesurer si des images de synthèse sont assez fidèles pour entraîner des modèles de vision : Gaussian splatting, Unreal Engine, passage du visible à l’infrarouge.',
        'exp-1': 'Anticiper la traversée des piétons pour les véhicules autonomes : segmentation, profondeur, suivi, et un modèle vision-langage affiné (+11 % de rappel).',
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
const selected = profiles[['agents', 'vision'].includes(requested) ? requested : 'mixed'];
const pick = (list, keys, field) => keys.map((key) => list.find((item) => item[field] === key));

export const profile = {
  ...selected,
  gains: pick(measuredGains, selected.gains, 'key'),
  featured: selected.featured && pick(featuredProjects, selected.featured, 'id'),
  groups: selected.groups?.map((group) => ({ ...group, featured: pick(featuredProjects, group.featured, 'id') })),
  others: pick(otherProjects, selected.others, 'id'),
  method: selected.method.map((key) => methodPoints[key]),
  skills: selected.skills.map((key) => skillGroups[key]),
};

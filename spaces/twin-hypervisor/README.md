---
title: Twin Hypervisor
emoji: 📊
colorFrom: gray
colorTo: gray
sdk: docker
app_port: 7860
pinned: false
short_description: IA agentique qui gère la sécurité d'un jumeau numérique
---

# TwinHypervisor live

Lance à la demande la chaîne neuro-symbolique [elafortune/twin_hypervisor](https://github.com/elafortune/twin_hypervisor)
(commit figé dans le `Dockerfile`) :

| Étape | Ce qui est recalculé ici |
|---|---|
| M1 | lecture IFC (IfcOpenShell), polygones, portes, liaisons, distances, voxels, anomalies |
| M2 | graphe RDF BOT / SOSA / SAREF, validé SHACL |
| M3 | réseau IoT PREP-NSGA (modèle multi-murs, μ-connectivité) — réduit en mode rapide |
| M4 | placement détecteurs, déclencheurs et caméras par MILP (HiGHS) |
| M5 | évacuation pas à pas : plan statique, pénalité de Pang, contrainte dure F8 |
| M6 | agent : **rejeu** du journal LLM du run de référence (aucun LLM hébergé), outils et veto SHACL recalculés |

Bâtiments : le duplex du kit, les bureaux NIBS Office A, ou un IFC téléversé (≤ 40 Mo). Origine du feu : le
scénario d'observations fourni, ou n'importe quel espace occupable (scénario synthétique `twinhyp.scenario`).

**Mode rapide** : grille de 1 m (au lieu de 0,5 m), M3 sur 40 positions et 100 itérations, sans la variante ×30,
graphe validé une seule fois en fin de chaîne. Les nombres diffèrent donc un peu du run de référence (par exemple 10
caméras au lieu de 18 sur le duplex), qui reste affiché au chargement de la page.

*English:* runs the real BIM → fire-safety pipeline on a CPU container: IFC parsing, SHACL-validated RDF graph,
MILP device placement, dynamic evacuation with a hard safety constraint, and an LLM agent replayed from its log.

## Lancer en local

```bash
docker build -t twinhyp-space .
docker run --rm -p 7860:7860 twinhyp-space   # http://localhost:7860
```

Variables : `TWINHYP_DUREE_MAX_S` (défaut 1500 s par exécution).

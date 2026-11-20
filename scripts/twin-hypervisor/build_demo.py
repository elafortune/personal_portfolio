"""Construit l'explorateur statique du projet TwinHypervisor pour le portfolio.

Lit les sorties réelles de la chaîne (dépôt elafortune/twin_hypervisor, dossier `sorties/`,
run du duplex, graine 0) et écrit dans `public/demos/twin-hypervisor/` :
  - data.json : géométrie, équipements, évacuation pas à pas, fronts de Pareto, décisions de l'agent, temps ;
  - figures/  : les figures Plotly générées par `python -m twinhyp visualiser` (copiées telles quelles).

Aucune valeur n'est recalculée ici : le script ne fait que sélectionner et compacter les fichiers produits
par la chaîne, pour que la démo montre exactement ce que le jury peut recalculer.

Usage : python scripts/twin-hypervisor/build_demo.py --src ~/twin_hypervisor
Dépendances : bibliothèque standard uniquement.
"""

from __future__ import annotations

import argparse
import json
import shutil
from pathlib import Path

RACINE = Path(__file__).resolve().parents[2]
DEST = RACINE / "public" / "demos" / "twin-hypervisor"
FIGURES = ["plan_2d.html", "vue_3d.html", "voxels.html", "iwcmc.html", "plotly.min.js"]


def lire(chemin: Path):
    return json.loads(chemin.read_text(encoding="utf-8"))


def lignes(chemin: Path) -> list[dict]:
    return [json.loads(l) for l in chemin.read_text(encoding="utf-8").splitlines() if l.strip()]


def r(v, n=3):
    return round(v, n) if isinstance(v, float) else v


def geometrie(g: dict) -> dict:
    niveaux_utiles = {e["niveau_globalId"] for e in g["espaces"]}
    return {
        "niveaux": [{"id": n["globalId"], "nom": n["nom"], "z": n["altitude_m"]}
                    for n in g["niveaux"] if n["globalId"] in niveaux_utiles],
        "espaces": [{"id": e["globalId"], "nom": e["nom"], "nom_long": e.get("nom_long"),
                     "niveau": e["niveau_globalId"], "occupable": e["occupable"],
                     "surface": r(e.get("surface_m2"), 2), "poly": [[r(x), r(y)] for x, y in e["polygone_xy"]],
                     "centre": [r(c) for c in e["centre_xy"]]} for e in g["espaces"]],
        "portes": [{"id": p["globalId"], "niveau": p.get("niveau_globalId"), "xy": [r(c) for c in p["position_xyz"][:2]],
                    "espaces": p["espaces"], "sortie": p["sortie"], "largeur": r(p["largeur_m"], 2)} for p in g["portes"]],
        "escaliers": [{"de": l["de"], "vers": l["vers"], "pied": l.get("pied_xy"), "tete": l.get("tete_xy")}
                      for l in g["liaisons"] if l["type"] == "escalier"],
        "anomalies": [{"element": a.get("element_globalId") or a.get("element"), "regle": a.get("regle"),
                       "description": a["description"], "traitement": a["traitement"]} for a in g["anomalies"]],
        "compte": {"espaces": len(g["espaces"]), "portes": len(g["portes"]), "liaisons": len(g["liaisons"]),
                   "sorties": sum(p["sortie"] for p in g["portes"]), "voxels_positions": len(g.get("positions_autorisees", []))},
    }


def equipements(d: dict) -> dict:
    sous = d.get("sous_problemes", {})
    resume = {k: {c: v.get(c) for c in ("valeur", "statut", "gap_relatif", "temps_s", "variables", "contraintes",
                                         "candidats", "cellules", "full_view_global", "full_view_min_par_chemin")
                  if c in v} for k, v in sous.items() if isinstance(v, dict) and k != "reseau"}
    reseau = sous.get("reseau", {}).get("principal", {})
    return {
        "objectif": {k: d["objectif"].get(k) for k in ("valeur", "statut_solveur", "gap_relatif", "temps_s", "mode")},
        "sous_problemes": resume,
        "reseau": {k: reseau.get(k) for k in ("aretes", "composantes", "arete_connexite")},
        "liste": [{"id": e["id"], "type": e["type"], "espace": e.get("espace_globalId"), "x": r(e["x"]), "y": r(e["y"]),
                   "z": r(e.get("z")), "orientation": r(e.get("orientation_deg") or e.get("azimut_deg"))}
                  for e in d["equipements"]],
        "chemins": [{"espace": c["espace_globalId"], "couverture": c["couverture"], "full_view": c["full_view"]}
                    for c in d.get("chemins", [])],
    }


def evacuation(L: list[dict]) -> dict:
    pas, alarme = {}, None
    for l in L:
        t = l["t_s"]
        p = pas.setdefault(t, {"dangereux": l["espaces_dangereux"], "lignes": []})
        p["lignes"].append({"espace": l["espace_globalId"], "strategie": l["strategie"], "route": l["route"],
                            "sortie": l.get("sortie_globalId"), "distance": l.get("distance_m"),
                            "personnes": l.get("personnes"), "action": l.get("action_recommandee"),
                            "penalite": (l.get("route_penalite_pang") or {}).get("route")})
        if alarme is None and not l.get("action_recommandee", "").startswith("Pas d'alarme"):
            alarme = t
    return {"alarme_s": alarme, "pas": [{"t": t, **pas[t]} for t in sorted(pas)]}


def pareto(principal: list, x30: list | None) -> dict:
    def front(s):
        return [{"n": p["n_equipements"], "couverture": p["couverture"], "qualite": p.get("qualite_lien_moyenne_dBm"),
                 "article": (p.get("article") or {}).get("couverture")} for p in s["front"]]
    return {"tableau_I": {s["scenario"]: front(s) for s in principal},
            "attenuation_x30": {s["scenario"]: front(s) for s in x30} if x30 else None}


def agent(src: Path, sorties: Path) -> dict:
    questions = {q["id"]: q["question"] for q in lire(src / "data" / "questions.json")["questions"]}
    resume = lire(sorties / "agent_resume.json")
    audit = lignes(sorties / "audit_log.jsonl")
    # agent_resume liste les décisions dans le même ordre que audit_log, avec l'espace concerné (D4 : une par espace)
    for a, d in zip(audit, resume.get("decisions", [])):
        if d.get("demande") == a["demande_id"]:
            a["_espace"] = d.get("espace")
    return {
        "modele": resume.get("modele"), "options": resume.get("options"),
        "questions": resume.get("questions"), "conformes": resume.get("conformes_reference"),
        "reponses": [{"id": a["id"], "question": questions.get(a["id"]), "reponse": a["reponse"],
                      "conforme": a.get("conforme_reference")} for a in lignes(sorties / "answers.jsonl")],
        "decisions": [{"demande": a["demande_id"], "espace": a.get("_espace"), "action": a["action"], "decision": a["decision"],
                       "justification": a["justification"], "formes": a.get("formes_violees", []), "source": a.get("source")}
                      for a in audit],
    }


def execution(t: dict) -> dict:
    m = t.get("machine", {})
    return {"etapes": {k: {"duree_s": v.get("duree_s"), "validation_s": v.get("validation_s")} for k, v in t["etapes"].items()},
            "graine": t.get("graine"), "processeur": m.get("processeur"), "coeurs": m.get("coeurs_logiques"),
            "python": m.get("python"), "paquets": m.get("paquets")}


def construire(src: Path, dest: Path) -> Path:
    sorties = src / "sorties"
    x30 = sorties / "iwcmc" / "pareto_facteur30.json"
    data = {
        "source": "elafortune/twin_hypervisor, sorties/ (duplex, graine 0)",
        "geometrie": geometrie(lire(sorties / "geometry.json")),
        "equipements": equipements(lire(sorties / "devices.json")),
        "evacuation": evacuation(lignes(sorties / "evacuation_dynamique.jsonl")),
        "pareto": pareto(lire(sorties / "pareto.json"), lire(x30) if x30.is_file() else None),
        "agent": agent(src, sorties),
        "execution": execution(lire(sorties / "execution.json")),
    }
    dest.mkdir(parents=True, exist_ok=True)
    (dest / "data.json").write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    (dest / "figures").mkdir(exist_ok=True)
    for f in FIGURES:
        if (sorties / "figures" / f).is_file():
            shutil.copy2(sorties / "figures" / f, dest / "figures" / f)
    return dest / "data.json"


if __name__ == "__main__":
    a = argparse.ArgumentParser()
    a.add_argument("--src", type=Path, default=Path.home() / "twin_hypervisor")
    a.add_argument("--dest", type=Path, default=DEST)
    args = a.parse_args()
    chemin = construire(args.src.expanduser(), args.dest)
    print(f"{chemin} ({chemin.stat().st_size // 1024} Ko)")

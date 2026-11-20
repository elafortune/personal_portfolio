"""TwinHypervisor en direct : la chaîne BIM -> SSI rejouée à la demande sur Hugging Face Spaces.

Le visiteur choisit un bâtiment (duplex du kit, bureaux NIBS ou son propre IFC), l'origine du feu et
quelques paramètres SSI ; l'application lance la VRAIE chaîne (`python -m twinhyp run`, dépôt
elafortune/twin_hypervisor figé à un commit) en mode rapide, puis affiche les sorties calculées.

M6 (agent LLM) : aucun LLM n'est hébergé ici. L'agent est rejoué depuis le journal du run de référence
(TWINHYP_LLM_REJEU) : mêmes prompts -> mêmes réponses du LLM, mais les outils, le veto SHACL et le
contrôle contre la référence sans LLM sont recalculés. Un prompt absent du journal est signalé.
"""

from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
import zipfile
from pathlib import Path

import gradio as gr
import plotly.graph_objects as go

REPO = Path(os.environ.get("TWINHYP_REPO", "/opt/twin_hypervisor")).resolve()
DATA = REPO / "data"
REFERENCE = REPO / "sorties"                       # run de référence livré avec le dépôt (grille 0,5 m, vrai LLM)
DUREE_MAX_S = int(os.environ.get("TWINHYP_DUREE_MAX_S", "1500"))
TAILLE_MAX_IFC_MO = 40
KIT = "__kit__"                                    # origine du feu : scénario d'observations fourni avec le bâtiment

BATIMENTS = {
    "duplex": {"label": "Duplex du kit (2 niveaux, 21 espaces)", "ifc": DATA / "duplex_TwinHypervisor.ifc",
               "params": DATA / "parametres.json", "obs": DATA / "observations.csv",
               "questions": DATA / "questions.json", "demandes": DATA / "demandes_modification.json",
               "journal": REFERENCE / "llm_journal.jsonl", "geometrie": REFERENCE / "geometry.json"},
    "bureaux": {"label": "Bureaux NIBS Office A (2e IFC)", "ifc": DATA / "bureaux" / "Office_A_20110811.ifc",
                "params": DATA / "bureaux" / "parametres_bureaux.json", "obs": DATA / "bureaux" / "observations_bureaux.csv",
                "questions": DATA / "bureaux" / "questions_bureaux.json",
                "demandes": DATA / "bureaux" / "demandes_bureaux.json", "journal": None, "geometrie": None},
    "ifc": {"label": "Mon IFC (téléversé)", "ifc": None, "params": DATA / "parametres.json", "obs": None,
            "questions": None, "demandes": None, "journal": None, "geometrie": None},
}
MODE_RAPIDE = {"pas_grille_m": 1.0, "validation_kg_intermediaire": False,
               "iwcmc": {"max_positions": 40, "n_it": 100, "facteurs_supplementaires": []}}
STRATEGIES = {"Plan statique (1)": "statique", "Pénalité de Pang (2, 1000 m)": "pang", "Dynamique F8 (2, contrainte dure)": "f8"}
TYPES = {"SmokeDetector": ("Détecteurs de fumée", "circle", "#f97316"), "HeatDetector": ("Détecteurs de chaleur", "circle", "#b91c1c"),
         "ManualCallPoint": ("Déclencheurs manuels", "square", "#dc2626"), "Camera": ("Caméras", "triangle-up", "#7c3aed")}


# --------------------------------------------------------------------------------------------- lecture des sorties
def lire(p: Path):
    return json.loads(p.read_text(encoding="utf-8"))


def lignes(p: Path) -> list[dict]:
    return [json.loads(l) for l in p.read_text(encoding="utf-8").splitlines() if l.strip()] if p.is_file() else []


def charger(out: Path) -> dict | None:
    """Toutes les sorties utiles d'un dossier de run (None si M1 n'a pas tourné)."""
    if not (out / "geometry.json").is_file():
        return None
    r = {"out": str(out), "geo": lire(out / "geometry.json")}
    r["dev"] = lire(out / "devices.json") if (out / "devices.json").is_file() else None
    r["evac"] = lignes(out / "evacuation_dynamique.jsonl")
    r["answers"] = lignes(out / "answers.jsonl")
    r["audit"] = lignes(out / "audit_log.jsonl")
    r["exec"] = lire(out / "execution.json") if (out / "execution.json").is_file() else {}
    r["resume_agent"] = lire(out / "agent_resume.json") if (out / "agent_resume.json").is_file() else None
    return r


def noms(geo: dict) -> dict:
    return {e["globalId"]: e["nom"] for e in geo["espaces"]}


def alarme(evac: list[dict]):
    return next((l["t_s"] for l in evac if not str(l.get("action_recommandee", "")).startswith("Pas d'alarme")), None)


def indicateurs(R: dict, titre: str) -> str:
    geo, dev, evac, ex = R["geo"], R["dev"], R["evac"], R["exec"]
    sorties = sum(p["sortie"] for p in geo["portes"])
    lig = [f"### {titre}", "",
           "| Étape | Résultat |", "|---|---|",
           f"| M1 géométrie | {len(geo['espaces'])} espaces, {len(geo['portes'])} portes ({sorties} sorties), "
           f"{len(geo['liaisons'])} liaisons, **{len(geo['anomalies'])} anomalies** signalées |"]
    if dev:
        par = {}
        for e in dev["equipements"]:
            par[e["type"]] = par.get(e["type"], 0) + 1
        o = dev["objectif"]
        lig.append(f"| M4 déploiement (MILP HiGHS) | " + ", ".join(f"{n} {TYPES.get(t, (t,))[0].lower()}" for t, n in par.items())
                   + f" · solveur : **{o.get('statut_solveur')}**, gap {o.get('gap_relatif')} |")
    if evac:
        t_al = alarme(evac)
        f8 = [l for l in evac if l["strategie"] == 2]
        sans = sorted({l["t_s"] for l in f8 if not l["route"] and (l.get("personnes") or 0) > 0})
        traverse = sorted({l["t_s"] for l in evac if l["strategie"] == 1 and l["route"]
                           and set(l["route"]) & set(l["espaces_dangereux"]) and (l.get("personnes") or 0) > 0})
        lig.append(f"| M5 évacuation | 1re alarme à **{t_al} s** · plan statique : route traversant un espace dangereux dès "
                   f"{traverse[0] if traverse else '—'} s · F8 : « aucune route sûre » dès {sans[0] if sans else '—'} s |")
    if R["answers"]:
        ok = sum(bool(a.get("conforme_reference")) for a in R["answers"])
        dec = ", ".join(f"{a['demande_id']} {a['decision']}" for a in R["audit"][:6])
        lig.append(f"| M6 agent | {ok}/{len(R['answers'])} réponses conformes à la référence sans LLM · demandes : {dec}"
                   + (" …" if len(R["audit"]) > 6 else "") + " |")
    if ex.get("etapes"):
        tot = sum((e.get("duree_s") or 0) + (e.get("validation_s") or 0) for e in ex["etapes"].values())
        lig.append("| Temps (calcul + validation) | " + " · ".join(
            f"{k.upper()} {round((e.get('duree_s') or 0) + (e.get('validation_s') or 0))} s" for k, e in ex["etapes"].items())
                   + f" · **total {round(tot)} s** |")
    return "\n".join(lig)


def table_anomalies(R: dict) -> list[list]:
    n = noms(R["geo"])
    return [[a.get("regle") or a.get("type", ""), n.get(a.get("element_globalId"), a.get("element_globalId") or ""),
             a["description"], a["traitement"]] for a in R["geo"]["anomalies"]]


def table_reponses(R: dict) -> list[list]:
    if not R["answers"]:
        return []
    q = {}
    for f in (DATA / "questions.json", DATA / "bureaux" / "questions_bureaux.json"):
        if f.is_file():
            q.update({x["id"]: x["question"] for x in lire(f)["questions"]})
    n = noms(R["geo"])

    def txt(v):
        if isinstance(v, list):
            return ", ".join(n.get(x, str(x)) for x in v) or "∅"
        return str(v)
    return [[a["id"], q.get(a["id"], ""), txt(a["reponse"])[:300], a.get("outil", ""),
             "oui" if a.get("conforme_reference") else ("—" if "conforme_reference" not in a else "ÉCART")] for a in R["answers"]]


def table_decisions(R: dict) -> list[list]:
    n = noms(R["geo"])
    return [[a["demande_id"], n.get(a.get("espace_globalId"), a.get("espace_globalId") or ""), a["decision"],
             ", ".join(a.get("formes_violees", [])), a.get("justification", "")[:400]] for a in R["audit"]]


# --------------------------------------------------------------------------------------------- figures
def decalages(geo: dict) -> tuple[dict, list]:
    """Niveaux côte à côte : décalage en x de chaque niveau (comme l'explorateur du portfolio)."""
    niv = [n for n in sorted(geo["niveaux"], key=lambda n: n["altitude_m"])
           if any(e["niveau_globalId"] == n["globalId"] and e["occupable"] for e in geo["espaces"])]
    dx, x0, bornes = {}, 0.0, []
    for n in niv:
        xs = [x for e in geo["espaces"] if e["niveau_globalId"] == n["globalId"] for x, _ in e["polygone_xy"]]
        lo, hi = min(xs), max(xs)
        dx[n["globalId"]] = x0 - lo
        bornes.append((n["nom"], x0, x0 + hi - lo))
        x0 += hi - lo + 4.0
    return dx, bornes


def figure_evacuation(R: dict | None, t: int, strategie: str, montrer_equipements: bool) -> go.Figure:
    fig = go.Figure()
    if not R or not R["evac"]:
        fig.update_layout(title="Pas encore de sortie M5", height=420)
        return fig
    geo = R["geo"]
    esp = {e["globalId"]: e for e in geo["espaces"]}
    dx, bornes = decalages(geo)
    pas = sorted({l["t_s"] for l in R["evac"]})
    t = min(pas, key=lambda p: abs(p - t))
    du_pas = [l for l in R["evac"] if l["t_s"] == t]
    danger = set(du_pas[0]["espaces_dangereux"]) if du_pas else set()
    num = 1 if strategie == "statique" else 2
    choisies = [l for l in du_pas if l["strategie"] == num]
    occupes = {l["espace_globalId"]: l for l in choisies if (l.get("personnes") or 0) > 0}

    for e in geo["espaces"]:
        if e["niveau_globalId"] not in dx:
            continue
        xs = [x + dx[e["niveau_globalId"]] for x, _ in e["polygone_xy"]]
        ys = [y for _, y in e["polygone_xy"]]
        coul = ("rgba(239,68,68,0.55)" if e["globalId"] in danger else
                "rgba(96,165,250,0.40)" if e["globalId"] in occupes else
                "rgba(148,163,184,0.25)" if e["occupable"] else "rgba(100,116,139,0.12)")
        fig.add_trace(go.Scatter(x=xs + xs[:1], y=ys + ys[:1], fill="toself", fillcolor=coul, mode="lines",
                                 line=dict(color="rgba(71,85,105,0.9)", width=1), hoverinfo="text", showlegend=False,
                                 text=f"<b>{e['nom']}</b> {e.get('nom_long') or ''}<br>"
                                      + ("DANGEREUX" if e["globalId"] in danger else "sûr")))
    for nom, a, b in bornes:
        fig.add_annotation(x=(a + b) / 2, y=1.04, yref="paper", text=f"<b>{nom}</b>", showarrow=False)
    sx, sy = [], []
    for p in geo["portes"]:
        if p["sortie"] and p.get("position_xyz") and p.get("niveau_globalId") in dx:
            sx.append(p["position_xyz"][0] + dx[p["niveau_globalId"]])
            sy.append(p["position_xyz"][1])
    fig.add_trace(go.Scatter(x=sx, y=sy, mode="markers", marker=dict(symbol="star", size=13, color="#16a34a"),
                             name="Sorties", hoverinfo="skip"))
    if montrer_equipements and R["dev"]:
        par = {}
        for d in R["dev"]["equipements"]:
            niv = esp.get(d.get("espace_globalId"), {}).get("niveau_globalId")
            if niv in dx:
                par.setdefault(d["type"], ([], []))
                par[d["type"]][0].append(d["x"] + dx[niv])
                par[d["type"]][1].append(d["y"])
        for typ, (xs, ys) in par.items():
            nom, sym, c = TYPES.get(typ, (typ, "x", "#0f766e"))
            fig.add_trace(go.Scatter(x=xs, y=ys, mode="markers", name=nom, marker=dict(symbol=sym, size=8, color=c),
                                     hoverinfo="name"))

    def centre(g):
        e = esp[g]
        return e["centre_xy"][0] + dx.get(e["niveau_globalId"], 0), e["centre_xy"][1]

    for g, l in occupes.items():
        route = (l.get("route_penalite_pang") or {}).get("route") if strategie == "pang" else l["route"]
        cx, cy = centre(g)
        if route:
            r = [s for s in route if s in esp and esp[s]["niveau_globalId"] in dx]
            traverse = bool(set(route[1:]) & danger)
            info = f"{esp[g]['nom']} → {l.get('distance_m')} m" + (" · TRAVERSE un espace dangereux" if traverse else "")
            mx, my, ex_, ey = [], [], [], []      # même niveau : trait plein ; escalier : pointillé gris
            for u, v in zip(r, r[1:] or r):
                (x1, y1), (x2, y2) = centre(u), centre(v)
                meme = esp[u]["niveau_globalId"] == esp[v]["niveau_globalId"]
                (mx if meme else ex_).extend([x1, x2, None])
                (my if meme else ey).extend([y1, y2, None])
            fig.add_trace(go.Scatter(x=mx, y=my, mode="lines+markers", showlegend=False, hoverinfo="text", text=info,
                                     line=dict(width=4, color="#dc2626" if traverse else "#2563eb",
                                               dash="dot" if traverse else "solid"), marker=dict(size=5)))
            if ex_:
                fig.add_trace(go.Scatter(x=ex_, y=ey, mode="lines", showlegend=False, hoverinfo="text",
                                         text=info + " (escalier)", line=dict(width=1.5, color="#64748b", dash="dash")))
        else:
            fig.add_annotation(x=cx, y=cy, text="✕ confiné", font=dict(color="#b91c1c", size=12), showarrow=False,
                               bgcolor="rgba(255,255,255,0.8)")
        fig.add_annotation(x=cx, y=cy, text=f"{l.get('personnes')} pers.", showarrow=False, yshift=14,
                           font=dict(size=10, color="#1e3a8a"))
    fig.update_layout(height=520, margin=dict(l=10, r=10, t=50, b=10), plot_bgcolor="white",
                      title=f"t = {t} s · {len(danger)} espace(s) dangereux · {len(occupes)} espace(s) occupé(s)",
                      legend=dict(orientation="h", y=-0.05), xaxis=dict(visible=False),
                      yaxis=dict(visible=False, scaleanchor="x"))
    return fig


def table_evacuation(R: dict | None, t: int, strategie: str) -> list[list]:
    if not R or not R["evac"]:
        return []
    n = noms(R["geo"])
    pas = sorted({l["t_s"] for l in R["evac"]})
    t = min(pas, key=lambda p: abs(p - t))
    num = 1 if strategie == "statique" else 2
    out = []
    for l in R["evac"]:
        if l["t_s"] != t or l["strategie"] != num or not (l.get("personnes") or 0):
            continue
        route = (l.get("route_penalite_pang") or {}).get("route") if strategie == "pang" else l["route"]
        dist = (l.get("route_penalite_pang") or {}).get("distance_m") if strategie == "pang" else l.get("distance_m")
        out.append([n.get(l["espace_globalId"], l["espace_globalId"]), l.get("personnes"),
                    " → ".join(n.get(s, s) for s in route) if route else "aucune route sûre",
                    dist, l.get("action_recommandee", "")])
    return out


def figure_plan(R: dict | None):
    if not R:
        return None
    sys.path.insert(0, str(REPO / "src"))
    from twinhyp.visualisation.plan2d import figure_plan as fp
    fig = fp(R["geo"], R["dev"])
    fig.update_layout(height=560)
    return fig


# --------------------------------------------------------------------------------------------- exécution
def choix_origines(batiment: str) -> list[tuple[str, str]]:
    b = BATIMENTS[batiment]
    choix = [("Scénario du kit (observations fournies)", KIT)] if b["obs"] else []
    if b["geometrie"] and b["geometrie"].is_file():
        geo = lire(b["geometrie"])
        choix += [(f"{e['nom']} – {e.get('nom_long') or ''} (scénario synthétique)", e["globalId"])
                  for e in sorted(geo["espaces"], key=lambda e: e["nom"]) if e["occupable"]]
    return choix


def maj_origines(batiment: str):
    b = BATIMENTS[batiment]
    choix = choix_origines(batiment)
    valeur = KIT if b["obs"] else None
    info = ("Nom d'un espace occupable (ex. 1E11) ou GlobalId ; vide = premier espace occupable trouvé par M1."
            if batiment == "ifc" else "Le scénario du kit rejoue les vraies observations ; un autre espace génère un "
                                      "scénario synthétique (twinhyp.scenario).")
    m6 = gr.update(interactive=b["journal"] is not None, value=False,
                   label="M6 : rejouer l'agent depuis son journal (quelques minutes de plus)" if b["journal"] else
                   "M6 indisponible ici (pas de journal LLM enregistré pour ce bâtiment)")
    return (gr.update(choices=choix, value=valeur, allow_custom_value=True, info=info),
            gr.update(visible=batiment == "ifc"), m6)


def resoudre_origine(geo: dict, demande: str | None) -> dict:
    occ = [e for e in geo["espaces"] if e["occupable"]]
    if not occ:
        raise ValueError("aucun espace occupable dans geometry.json")
    if not demande:
        return sorted(occ, key=lambda e: e["nom"])[0]
    d = demande.strip().lower()
    for e in occ:
        if d in (e["globalId"].lower(), str(e["nom"]).lower(), str(e.get("nom_long") or "").lower()):
            return e
    raise ValueError(f"origine du feu « {demande} » introuvable parmi les espaces occupables "
                     f"({', '.join(sorted(str(e['nom']) for e in occ)[:25])} …)")


def lancer_cli(args: list[str], env: dict, journal: list[str], debut: float):
    """Lance `python -m twinhyp …` et rend la main à chaque ligne de log (générateur)."""
    p = subprocess.Popen([sys.executable, "-X", "utf8", "-m", "twinhyp", *args], cwd=REPO, env=env,
                         stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding="utf-8", errors="replace")
    try:
        for ligne in p.stdout:
            ligne = ligne.rstrip()
            if ligne:
                journal.append(ligne.split(" INFO ", 1)[-1] if " INFO " in ligne else ligne)
                yield
            if time.perf_counter() - debut > DUREE_MAX_S:
                p.kill()
                raise TimeoutError(f"durée maximale dépassée ({DUREE_MAX_S} s)")
        if p.wait() != 0:
            raise RuntimeError(f"twinhyp {' '.join(args[:1])} a échoué (code {p.returncode}) : voir le journal")
    finally:
        if p.poll() is None:
            p.kill()


def capteurs_uniques(obs: Path, geo: dict) -> int:
    """`twinhyp scenario` nomme les capteurs d'après le NOM de l'espace (SD_B202…) : deux espaces homonymes (le duplex a
    deux B202, anomalie signalée par M1) donneraient les mêmes identifiants d'observation, rejetés par SHACL (M10).
    On suffixe donc le capteur des espaces homonymes par leur rang (B202_1, B202_2), sans toucher aux valeurs."""
    import csv
    par_nom: dict[str, list[str]] = {}
    for e in geo["espaces"]:
        par_nom.setdefault(e["nom"], []).append(e["globalId"])
    suffixe = {g: f"_{i + 1}" for gids in par_nom.values() if len(gids) > 1 for i, g in enumerate(sorted(gids))}
    if not suffixe:
        return 0
    with open(obs, encoding="utf-8", newline="") as f:
        lignes_csv = list(csv.DictReader(f))
    for l in lignes_csv:
        l["capteur"] += suffixe.get(l["espace_globalId"], "")
    with open(obs, "w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=["t_s", "horodatage", "capteur", "type", "espace_globalId", "valeur", "unite"])
        w.writeheader()
        w.writerows(lignes_csv)
    return len(suffixe)


def archiver(out: Path) -> str:
    z = out.parent / "sorties_twinhyp.zip"
    with zipfile.ZipFile(z, "w", zipfile.ZIP_DEFLATED) as f:
        for p in out.rglob("*"):
            if p.is_file() and not p.name.startswith(("obstacles_", "comptes_")):  # caches de M3 (régénérés)
                f.write(p, p.relative_to(out))
    return str(z)


def executer(batiment, ifc_televerse, origine, rayon, portee, distance, avec_m6, t_vue, strategie, equip):
    b = BATIMENTS[batiment]
    journal: list[str] = []
    debut = time.perf_counter()
    vide = (None, [], [], [], [], None)

    def etat(msg_kpi="", R=None, fichier=None):
        chrono = f"⏱ {time.perf_counter() - debut:.0f} s"
        s = STRATEGIES[strategie]
        return ("\n".join(journal[-400:]), f"{chrono}\n\n{msg_kpi}", R,
                figure_plan(R) if R else None, figure_evacuation(R, t_vue, s, equip), table_evacuation(R, t_vue, s),
                table_anomalies(R) if R else [], table_reponses(R) if R else [], table_decisions(R) if R else [],
                fichier, gr.update(maximum=max([l["t_s"] for l in R["evac"]] or [600]) if R and R["evac"] else 600))

    travail = Path(tempfile.mkdtemp(prefix="twinhyp_"))
    out = travail / "sorties"
    try:
        if batiment == "ifc":
            if not ifc_televerse:
                raise ValueError("téléverser un fichier .ifc")
            if Path(ifc_televerse).stat().st_size > TAILLE_MAX_IFC_MO * 1e6:
                raise ValueError(f"IFC trop volumineux (max {TAILLE_MAX_IFC_MO} Mo pour la démo)")
            ifc = travail / "batiment.ifc"
            shutil.copy(ifc_televerse, ifc)
        else:
            ifc = b["ifc"]
        params = {**lire(b["params"]), **MODE_RAPIDE,
                  "detecteur_rayon_m": float(rayon), "camera_portee_m": float(portee), "declencheur_distance_max_m": float(distance)}
        params.pop("observations", None)
        chemin_params = travail / "parametres.json"
        obs = b["obs"] if (origine == KIT and b["obs"]) else travail / "observations.csv"
        if obs == travail / "observations.csv":
            obs.write_text("t_s,horodatage,capteur,type,espace_globalId,valeur,unite\n", encoding="utf-8")  # M1 ne lit pas les observations
        chemin_params.write_text(json.dumps(params, ensure_ascii=False, indent=1), encoding="utf-8")

        env = {**os.environ, "PYTHONPATH": str(REPO / "src"), "PYTHONIOENCODING": "utf-8"}
        env.pop("TWINHYP_LLM_REJEU", None)
        commun = ["--ifc", str(ifc), "--params", str(chemin_params), "--obs", str(obs), "--out", str(out)]
        if b["questions"]:
            commun += ["--questions", str(b["questions"]), "--demandes", str(b["demandes"])]
        journal.append(f"Bâtiment : {b['label']} · mode rapide (grille 1 m, M3 : 40 positions, 100 itérations)")
        journal.append(f"Paramètres : rayon détecteur {rayon} m, portée caméra {portee} m, déclencheur ≤ {distance} m")
        yield etat("M1 en cours : lecture de l'IFC…")

        for _ in lancer_cli(["run", *commun, "--etapes", "m1"], env, journal, debut):
            yield etat("M1 en cours : lecture de l'IFC…")
        R = charger(out)
        yield etat(indicateurs(R, "M1 terminé"), R)

        if origine != KIT or not b["obs"]:
            e = resoudre_origine(R["geo"], origine)
            params["origine_feu"] = {"globalId": e["globalId"], "description": f"{e['nom']} (choisi dans la démo)"}
            chemin_params.write_text(json.dumps(params, ensure_ascii=False, indent=1), encoding="utf-8")
            journal.append(f"Scénario synthétique : feu dans {e['nom']} ({e['globalId']})")
            for _ in lancer_cli(["scenario", "--geometrie", str(out / "geometry.json"), "--origine", e["globalId"],
                                 "--sortie", str(obs)], env, journal, debut):
                pass
            n = capteurs_uniques(obs, R["geo"])
            if n:
                journal.append(f"{n} espaces homonymes : noms de capteurs suffixés pour garder des observations distinctes")
        etapes = "m2,m3,m4,m5"
        for _ in lancer_cli(["run", *commun, "--etapes", etapes], env, journal, debut):
            yield etat("M2 → M5 en cours (le MILP et la validation SHACL du graphe prennent l'essentiel du temps)…", charger(out))
        R = charger(out)
        yield etat(indicateurs(R, "M1 → M5 terminés"), R, archiver(out))

        if avec_m6 and b["journal"]:
            env6 = {**env, "TWINHYP_LLM_REJEU": str(b["journal"])}
            journal.append("M6 : rejeu du journal LLM du run de référence (aucun LLM hébergé ici)")
            try:
                for _ in lancer_cli(["run", *commun, "--etapes", "m6"], env6, journal, debut):
                    yield etat("M6 en cours : questions puis demandes (veto SHACL sur copie)…", R)
            except RuntimeError as exc:
                journal.append(f"M6 interrompu : {exc}. Un paramètre modifié change les prompts ; le journal ne les "
                               f"contient pas et aucun LLM n'est hébergé ici.")
            R = charger(out)
        yield etat(indicateurs(R, f"Run terminé ({b['label']})"), R, archiver(out))
    except Exception as exc:  # noqa: BLE001  — on affiche l'erreur au visiteur plutôt que de planter
        journal.append(f"ERREUR : {exc}")
        R = charger(out)
        yield etat(f"**Échec** : {exc}", R, archiver(out) if R else None)


def reference():
    R = charger(REFERENCE)
    return R, indicateurs(R, "Run de référence (dépôt, grille 0,5 m, Qwen2.5 14B réel)")


def revue(R, t, strategie, equip):
    s = STRATEGIES[strategie]
    return figure_evacuation(R, t, s, equip), table_evacuation(R, t, s)


# --------------------------------------------------------------------------------------------- interface
INTRO = """
# TwinHypervisor en direct : du BIM à la sécurité incendie
Chaîne neuro-symbolique **IFC → jumeau géométrique → graphe RDF validé SHACL → réseau IoT (PREP-NSGA) → placement SSI
(MILP) → évacuation dynamique → agent LLM sous veto symbolique**. Cette page lance la **vraie chaîne**
([elafortune/twin_hypervisor](https://github.com/elafortune/twin_hypervisor)) sur un serveur CPU, en *mode rapide*
(grille de 1 m, M3 réduit) : comptez **environ 1 minute** pour M1 → M5 sur le duplex, davantage sur un grand IFC. Une seule exécution à la fois ; les autres attendent
dans la file. Au chargement, les onglets montrent le run de référence livré avec le dépôt.
"""

with gr.Blocks(title="TwinHypervisor live", theme=gr.themes.Soft(primary_hue="red")) as demo:
    gr.Markdown(INTRO)
    R0, kpi0 = reference()
    etat_run = gr.State(R0)
    with gr.Row():
        with gr.Column(scale=1, min_width=320):
            batiment = gr.Radio([(v["label"], k) for k, v in BATIMENTS.items()], value="duplex", label="Bâtiment")
            ifc = gr.File(label=f"IFC (≤ {TAILLE_MAX_IFC_MO} Mo, IFC2x3 ou IFC4)", file_types=[".ifc"], visible=False)
            origine = gr.Dropdown(choix_origines("duplex"), value=KIT, allow_custom_value=True, label="Origine du feu")
            with gr.Accordion("Paramètres SSI (parametres.json)", open=False):
                rayon = gr.Slider(3, 8, value=5, step=0.5, label="Rayon de couverture d'un détecteur (m)")
                portee = gr.Slider(4, 12, value=8, step=0.5, label="Portée des caméras (m)")
                distance = gr.Slider(5, 30, value=10, step=1, label="Distance max. à un déclencheur manuel (m)")
            m6 = gr.Checkbox(label="M6 : rejouer l'agent depuis son journal (quelques minutes de plus)", value=False)
            go_btn = gr.Button("Lancer la chaîne", variant="primary")
            gr.Markdown("Le rejeu M6 n'appelle aucun LLM : il redonne les réponses enregistrées du modèle, tandis que les "
                        "outils, le veto SHACL et la comparaison à la référence sont recalculés. Si un paramètre change "
                        "un prompt, l'écart est signalé, pas masqué.")
        with gr.Column(scale=2):
            kpi = gr.Markdown(kpi0)
            log = gr.Textbox(label="Journal de la chaîne", lines=14, max_lines=14, autoscroll=True)
            zipf = gr.File(label="Toutes les sorties (zip)")
    with gr.Tabs():
        with gr.Tab("Évacuation (M5)"):
            with gr.Row():
                t_vue = gr.Slider(0, 600, value=200, step=10, label="Instant t (s)")
                strategie = gr.Radio(list(STRATEGIES), value="Dynamique F8 (2, contrainte dure)", label="Stratégie")
                equip = gr.Checkbox(value=True, label="Équipements M4")
            evac_fig = gr.Plot(figure_evacuation(R0, 200, "f8", True))
            evac_tab = gr.Dataframe(table_evacuation(R0, 200, "f8"), headers=["Espace", "Personnes", "Route", "Distance (m)", "Action"],
                                    wrap=True)
        with gr.Tab("Plan et équipements (M1, M4)"):
            plan = gr.Plot(figure_plan(R0))
        with gr.Tab("Anomalies de la maquette (M1)"):
            anom = gr.Dataframe(table_anomalies(R0), headers=["Règle", "Élément", "Description", "Traitement"], wrap=True)
        with gr.Tab("Agent (M6)"):
            rep = gr.Dataframe(table_reponses(R0), headers=["Id", "Question", "Réponse", "Outil", "Conforme"], wrap=True)
            dec = gr.Dataframe(table_decisions(R0), headers=["Demande", "Espace", "Décision", "Formes violées", "Justification"],
                               wrap=True)

    batiment.change(maj_origines, batiment, [origine, ifc, m6])
    demo.load(maj_origines, batiment, [origine, ifc, m6])
    go_btn.click(executer, [batiment, ifc, origine, rayon, portee, distance, m6, t_vue, strategie, equip],
                 [log, kpi, etat_run, plan, evac_fig, evac_tab, anom, rep, dec, zipf, t_vue], concurrency_limit=1)
    for c in (t_vue, strategie, equip):
        c.change(revue, [etat_run, t_vue, strategie, equip], [evac_fig, evac_tab])

if __name__ == "__main__":
    demo.queue(max_size=10).launch(server_name="0.0.0.0", server_port=int(os.environ.get("PORT", "7860")),
                                  ssr_mode=False)

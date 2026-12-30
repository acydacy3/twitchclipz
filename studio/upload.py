#!/usr/bin/env python3
"""Einziger Weg nach YouTube. Ohne gruenes Gate laedt er nicht hoch.

    python3 studio/upload.py serien/<serie> <id>              Probelauf
    python3 studio/upload.py serien/<serie> <id> --wirklich   laedt hoch (NUR nach Freigabe durch den Nutzer)

metadata.json: {"shorts": [{"id","title","description","tags","publish_at","file"}], "tags_ohne": [...], "longform" (dort auch "thumbnail"): {...}}
<id> = Short-Nummer oder "longform". Protokoll: upload_log.json (verhindert Doppel-Uploads).
"""
import argparse
import json
import os
import subprocess
import sys
from metrik import zugang

HIER = os.path.dirname(os.path.abspath(__file__))
# Standard-Tags des Nutzers (29.12.2026, seine Voreinstellung im Studio). Seine Methode: je Reihe die schlechtesten raus
# ("tags_ohne" in metadata.json), dafuer starke Tags zum Thema rein ("tags" je Folge).
STANDARD = ["katastrophen dokumentation", "doku", "dokumentation", "dokumentation deutsch", "doku deutsch", "wahre geschichte", "reportage",
            "naturkatastrophen", "naturkatastrophen doku", "flugzeugabsturz", "mayday", "tschernobyl", "chernobyl", "katastrophe", "unfall",
            "notfall", "gefahr", "extremwetter", "extremsport", "vermisst", "bergwacht", "höhlenforscher", "höhlenrettung", "rettungsaktion",
            "feuerwehr", "fakten", "top 10", "natur", "wissenschaft", "true crime deutsch", "kriminalgeschichten", "wahre verbrechen", "ermittler"]


def tags(e, m):
    """Tags der Folge, dann die Standard-Tags ohne "tags_ohne". YouTube erlaubt 500 Zeichen, ein Leerzeichen kostet zwei mehr."""
    g = e.get("geprueft") or {}      # Nachweis je Video (Nutzer, 30.12.2026), sonst kein Upload
    leer = [k for k in ("fakten", "qualitaet", "seo") if len(str(g.get(k, "")).strip()) < 25]
    if leer:
        sys.exit(f"ABBRUCH: 'geprueft' fehlt fuer {e.get('id')}: {', '.join(leer)}. contrary, qualitaet und seo am fertigen Video laufen lassen, je einen Satz mit Befund und Datum in metadata.json eintragen, nie ungeprueft.")
    ohne = {x.lower() for x in m.get("tags_ohne", [])}
    if not ohne:
        sys.exit("ABBRUCH: 'tags_ohne' fehlt in metadata.json (unpassende Standard-Tags je Reihe streichen)")
    if ohne - set(STANDARD):
        sys.exit(f"ABBRUCH: kein Standard-Tag: {ohne - set(STANDARD)}")
    aus = list(dict.fromkeys([x.lower() for x in e.get("tags", [])] + [x for x in STANDARD if x not in ohne]))
    n = sum(len(t) + 1 + 2 * (" " in t) for t in aus)
    if n > 500:
        sys.exit(f"ABBRUCH: Tags {n} Zeichen, erlaubt 500")
    return aus


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter, allow_abbrev=False)
    a.add_argument("serie")
    a.add_argument("id")
    a.add_argument("--wirklich", action="store_true")
    a = a.parse_args()
    a.id = a.id if a.id == "longform" else a.id.zfill(2)      # "1" und "01" sind derselbe Short
    m = json.load(open(f"{a.serie}/metadata.json", encoding="utf-8"))
    e = m.get("longform") if a.id == "longform" else next(
        (s for s in m.get("shorts", []) if str(s["id"]).zfill(2) == a.id), None)
    if not e:
        sys.exit(f"Kein Eintrag '{a.id}' in {a.serie}/metadata.json")
    logp = f"{a.serie}/upload_log.json"
    log = json.load(open(logp, encoding="utf-8")) if os.path.exists(logp) else {}
    alt = next((v for k, v in log.items() if k.zfill(2) == a.id), None)
    if alt:
        sys.exit(f"Schon hochgeladen: {alt}")
    mp4 = os.path.join(a.serie, e["file"])
    if not os.path.exists(mp4):
        sys.exit(f"Datei fehlt: {mp4}")
    print(f"{e['title']}\nTermin: {e.get('publish_at', 'privat')}\n{mp4}\nTags: {', '.join(tags(e, m))}")
    pruefen = []
    if a.id != "longform":
        nr = f"short_{a.id}"
        for opt, rel in (("--stimme", f"voiceover/{nr}.mp3"), ("--words", f"words/{nr}.json"),
                         ("--skript", f"skript/{nr}.txt")):
            if not os.path.exists(os.path.join(a.serie, rel)):
                sys.exit(f"ABBRUCH: {rel} fehlt, Untertitel nicht pruefbar.")
            pruefen += [opt, os.path.join(a.serie, rel)]
        if e.get("laenge_max"):
            pruefen += ["--max", str(e["laenge_max"])]
    if subprocess.run([sys.executable, f"{HIER}/gate.py", mp4, *pruefen]).returncode:
        sys.exit("ABBRUCH: Gate rot, nichts hochgeladen.")
    if not a.wirklich:
        print("Probelauf. Mit --wirklich wird hochgeladen.")
        return
    from googleapiclient.http import MediaFileUpload
    yt = zugang()[0]
    st = {"privacyStatus": "private", "selfDeclaredMadeForKids": False}
    if e.get("publish_at"):
        st["publishAt"] = e["publish_at"]
    r = yt.videos().insert(part="snippet,status", media_body=MediaFileUpload(mp4, resumable=True), body={
        "snippet": {"title": e["title"], "description": e["description"], "tags": tags(e, m),
                    "categoryId": "22", "defaultLanguage": "de", "defaultAudioLanguage": "de"},
        "status": st}).execute()
    log[a.id] = {"video_id": r["id"], "publish_at": e.get("publish_at")}
    json.dump(log, open(logp, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("hochgeladen:", r["id"])
    bild = e.get("thumbnail") and os.path.join(a.serie, e["thumbnail"])
    if bild:
        try:
            yt.thumbnails().set(videoId=r["id"], media_body=MediaFileUpload(bild)).execute()
            print("Vorschaubild gesetzt")
        except Exception as x:      # Video ist da, nur das Bild fehlt
            print("Vorschaubild NICHT gesetzt:", x)


if __name__ == "__main__":
    main()

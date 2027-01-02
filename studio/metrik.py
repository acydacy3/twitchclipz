#!/usr/bin/env python3
"""Kanalzahlen aus der YouTube-API. Bricht ohne Zugang ab, statt zu schaetzen.

    python3 studio/metrik.py             Serienbilanz + beste/schwaechste Shorts
    python3 studio/metrik.py --snapshot  zusaetzlich daten/snapshots/<datum>.json
    python3 studio/metrik.py --kurve ID  Haltekurve eines Videos
    python3 studio/metrik.py --reichweite  Abos, Likes, Kommentare je 1.000 Aufrufe (Agent reichweite)

geblieben%  = engagedViews/views: wer nicht sofort weiterwischt. Trennt starke von
              schwachen SERIEN, sagt innerhalb einer Serie aber fast nichts (siehe PERFORMANCE.md).
gesehen%    = averageViewPercentage. Zusammenhang mit Aufrufen nur 0,11 -> taugt
              zur Diagnose der Erzaehlung, nicht als Erfolgszahl. Sinkt mit der Laenge.
Beides sind Zusammenhaenge, keine Ursachenbelege.
"""
import math
import argparse
import datetime as dt
import json
import os
import re
import statistics as st
from zoneinfo import ZoneInfo

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KANAL = "UC1KCzLNlgGiYsLNQ7Z0HA-g"
START = "2026-08-15"
SERIEN = [  # neue Serie = neue Zeile (Veroeffentlichungsfenster)
    ("V1 Tham Luang", "2026-08-15", "2026-08-17"), ("V2 San Jose", "2026-08-18", "2026-08-20"),
    ("V3 Koepcke", "2026-08-21", "2026-08-24"), ("V4 Okene", "2026-08-25", "2026-08-27"),
    ("V5 Lengede", "2026-08-28", "2026-08-30"), ("V6 Nutty Putty", "2026-08-31", "2026-09-03"),
    ("V7 Prosperi", "2026-09-04", "2026-09-07"), ("V8 Ralston", "2026-09-08", "2026-09-11"),
]
INHALT = {"SvXnWcMrNZs": "V4 Okene", "5qk-QMcP6TI": "V4 Okene", "UrJzdBXZ9XU": "V5 Lengede"}  # erschienen am letzten Tag der Vorreihe: Inhalt zaehlt, nicht Datum
NEU = {"Koepcke neu": "koepcke", "Okene neu": "okene", "Ralston neu": "ralston", "Erasto": "erasto", "Concordia": "concordia", "Katze (ohne Stimme)": "scarlett", "Stroh (ohne Stimme)": "strohsoldaten", "Brüder Manga (ohne Stimme)": "brueder", "Brüder PS2": "brueder_reihe", "Smalls (ohne Stimme)": "smalls", "Ralston ganz (ohne Stimme)": "ralston_reel", "Schnee": "schnee"}  # laufen parallel: IDs aus upload_log.json, neue Reihe = neuer Eintrag


def ids(serie):
    """Shorts einer neuen Reihe laut upload_log.json, ohne Langvideos (nur Schluessel wie 01, 02)."""
    p = f"{ROOT}/serien/{serie}/upload_log.json"
    return {v["video_id"] for k, v in json.load(open(p, encoding="utf-8")).items() if k.isdigit()} if os.path.exists(p) else set()


def schreibe(p, d):
    """Messpunkt mit einer Zeile je Video: gleicher Inhalt, statt 3.700 Zeilen rund 140."""
    j = lambda x: json.dumps(x, ensure_ascii=False)
    kopf = [f"{j(k)}: {j(v)}" for k, v in d.items() if k != "videos"]
    with open(p, "w", encoding="utf-8") as f:
        f.write("{\n" + ",\n".join(kopf + ['"videos": [\n' + ",\n".join(map(j, d["videos"])) + "\n]"]) + "\n}\n")


def tag7(v):
    """Aufrufe in den ersten sieben Kalendertagen, None solange sie nicht voll sind (Analytics hinkt etwa drei Tage nach)."""
    von = dt.date.fromisoformat(v["published"][:10])
    bis = von + dt.timedelta(6)
    if bis > dt.date.today() - dt.timedelta(3):
        return None
    r = zugang()[1].reports().query(ids="channel==MINE", startDate=von.isoformat(), endDate=bis.isoformat(), metrics="views", filters=f"video=={v['id']}").execute().get("rows", [])
    return int(r[0][0]) if r else 0


def zugang():
    from google.oauth2.credentials import Credentials
    from googleapiclient.discovery import build
    try:
        cr = Credentials(None, refresh_token=os.environ["YOUTUBE_REFRESH_TOKEN"],
                         client_id=os.environ["YOUTUBE_CLIENT_ID"], client_secret=os.environ["YOUTUBE_CLIENT_SECRET"],
                         token_uri="https://oauth2.googleapis.com/token")
    except KeyError as e:
        raise SystemExit(f"Umgebungsvariable fehlt: {e}")
    return (build("youtube", "v3", credentials=cr, cache_discovery=False),
            build("youtubeAnalytics", "v2", credentials=cr, cache_discovery=False))


def videos(yt):
    up = yt.channels().list(part="contentDetails", id=KANAL).execute()["items"][0]["contentDetails"]["relatedPlaylists"]["uploads"]
    ids, tok = [], None
    while True:
        r = yt.playlistItems().list(part="contentDetails", playlistId=up, maxResults=50, pageToken=tok).execute()
        ids += [i["contentDetails"]["videoId"] for i in r["items"]]
        tok = r.get("nextPageToken")
        if not tok:
            break
    # YouTube blaettert manchmal fehlerhaft (26.12.2026: sechs doppelt, sechs fehlten): letzten Messpunkt dazunehmen
    alt = sorted(os.listdir(f"{ROOT}/daten/snapshots"))
    if alt:
        ids += [v["id"] for v in json.load(open(f"{ROOT}/daten/snapshots/{alt[-1]}", encoding="utf-8"))["videos"]]
    ids = list(dict.fromkeys(ids))
    out = []
    for i in range(0, len(ids), 50):
        for v in yt.videos().list(part="snippet,statistics,status,contentDetails", id=",".join(ids[i:i + 50])).execute()["items"]:
            if not v["contentDetails"].get("duration", "").startswith("PT"):
                continue  # haengt noch in der Verarbeitung (P0D)
            m = re.match(r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", v["contentDetails"]["duration"])
            h, mi, s = (int(x or 0) for x in m.groups())
            out.append({"id": v["id"], "title": v["snippet"]["title"], "published": v["snippet"]["publishedAt"],
                        "status": v["status"]["privacyStatus"], "sek": h * 3600 + mi * 60 + s,
                        "views": int(v["statistics"].get("viewCount", 0))})
    return sorted(out, key=lambda v: v["published"])


def reichweite(yt, ya):
    """Letzte 7 volle Tage gegen die 7 davor und gegen den Schnitt seit START, dann Kommentare je Video."""
    q = lambda von, bis: (ya.reports().query(ids="channel==MINE", startDate=von.isoformat(), endDate=bis.isoformat(),
                          metrics="views,subscribersGained,subscribersLost,likes,comments,shares").execute(num_retries=3).get("rows") or [[0] * 6])[0]
    ende = dt.date.today() - dt.timedelta(3)      # Analytics hinkt etwa drei Tage nach
    T = lambda n: ende - dt.timedelta(n)
    print(f"{'Zeitraum':<26}{'Aufrufe':>9}{'Abos +':>8}{'Abos -':>8}{'je 1.000 Aufrufe: Abos':>25}{'Likes':>7}{'Komm.':>7}{'Geteilt':>9}")
    for name, von, bis in (("letzte 7 volle Tage", T(6), ende), ("die 7 Tage davor", T(13), T(7)), ("seit " + START, dt.date.fromisoformat(START), ende)):
        n, plus, minus, li, ko, ge = q(von, bis)
        je = lambda x: f"{1000 * x / n:.2f}" if n else "-"
        print(f"{name:<26}{n:>9}{plus:>8}{minus:>8}{je(plus):>25}{je(li):>7}{je(ko):>7}{je(ge):>9}")
    print(f"bis {ende}; unter etwa 5.000 Aufrufen ist die Abo-Quote Zufall")
    V = videos(yt)
    K = {}
    for i in range(0, len(V), 50):
        for v in yt.videos().list(part="statistics", id=",".join(v["id"] for v in V[i:i + 50])).execute()["items"]:
            K[v["id"]] = int(v["statistics"].get("commentCount", 0))
    print(f"KOMMENTARE gesamt {sum(K.values())}, neueste Videos zuerst (lesen und antworten nur in YouTube Studio)")
    for v in [v for v in V[::-1] if K.get(v["id"])][:12]:
        print(f"  {K[v['id']]:>3}  {v['published'][:10]}  {v['id']}  {v['title'][:60]}")
    jetzt = dt.datetime.now(dt.timezone.utc)
    print("ANPINNEN (von Hand in YouTube, letzte 36 und naechste 24 Stunden)")
    for r in NEU.values():
        a, u = (f"{ROOT}/serien/{r}/{n}.json" for n in ("aufrufe", "upload_log"))
        if not os.path.exists(a) or not os.path.exists(u):
            continue
        U = json.load(open(u, encoding="utf-8"))
        for k, x in json.load(open(a, encoding="utf-8")).items():
            if k not in U: continue      # Folge noch nicht hochgeladen
            t = dt.datetime.fromisoformat(U[k]["publish_at"].replace("Z", "+00:00"))
            if -36 <= (t - jetzt).total_seconds() / 3600 <= 24:
                print(f"  {r} {k}, {t.astimezone(ZoneInfo('Europe/Berlin')):%d.%m. %H:%M} Uhr, {U[k]['video_id']}: {x['pin']}")


def abgang(R, sek):
    """Verlust je Sekunde als ln(vorher/nachher): unabhaengig davon, wie viele noch da sind."""
    w = lambda s: R[min(len(R) - 1, max(0, round(s / sek * len(R)) - 1))][1]
    return [math.log(max(w(s), .01) / max(w(s + 1), .01)) for s in range(1, sek - 1)]


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("--snapshot", action="store_true")
    a.add_argument("--kurve")
    a.add_argument("--reichweite", action="store_true")
    a.add_argument("--words", help="mit --kurve: nennt, was an den staerksten Abspruengen gesagt wurde")
    a = a.parse_args()
    yt, ya = zugang()
    if a.reichweite:
        return reichweite(yt, ya)
    heute = dt.date.today().isoformat()
    frage = lambda **k: ya.reports().query(ids="channel==MINE", startDate=START, endDate=heute, **k).execute().get("rows", [])
    if a.kurve:
        R = frage(metrics="audienceWatchRatio", dimensions="elapsedVideoTimeRatio", filters=f"video=={a.kurve}")
        if not R:
            raise SystemExit("keine Kurve: Video zu jung, zu wenig Aufrufe oder ID falsch")
        for x, y in R[::5]:
            print(f"{x:4.0%} {y:5.2f} {'#' * int(y * 40)}")
        # Abspruenge: Verlust je Sekunde minus Median unserer Shorts aehnlicher Laenge zur selben Sekunde (letzter Messpunkt)
        sek = next((v["sek"] for v in videos(yt) if v["id"] == a.kurve), 0)
        W = json.load(open(a.words, encoding="utf-8")) if a.words else []
        W = W.get("words", []) if isinstance(W, dict) else W
        p = f"{ROOT}/daten/snapshots/{sorted(os.listdir(f'{ROOT}/daten/snapshots'))[-1]}"
        alle = [v for v in json.load(open(p, encoding="utf-8"))["videos"] if v.get("abgang") and v["id"] != a.kurve]
        nah = [v for v in alle if abs(v["sek"] - sek) <= 6]
        nah = nah if len(nah) >= 15 else alle
        eigen = abgang(R, sek)
        mehr = []
        for i, x in enumerate(eigen):
            m = [v["abgang"][i] for v in nah if len(v["abgang"]) > i]
            if len(m) >= 8:
                mehr.append((x - st.median(m), i + 1))
        if not mehr:
            raise SystemExit("kein Vergleich: erst --snapshot laufen lassen")
        print(f"GEGEN UNSEREN MEDIAN (n={len(nah)}), + heisst mehr Verlust als bei uns ueblich")
        for titel, x in (("SCHWAECHER", sorted(mehr)[::-1][:4]), ("STAERKER", sorted(mehr)[:4])):
            print(titel)
            for d, s in sorted(x, key=lambda y: y[1]):
                text = " ".join(w.get("word", w.get("w", "")).strip() for w in W if w["start"] < s + 1.5 and w["end"] > s - 1.5)
                print(f"  Sek. {s:>2}-{s + 1:<2} {d:+.0%}  {text}")
        return
    V = videos(yt)
    A = {r[0]: r[1:] for r in frage(metrics="views,engagedViews,averageViewPercentage,subscribersGained",
                                    dimensions="video", sort="-views", maxResults=200)}
    for v in V:
        if v["id"] in A:
            n, eng, avp, ab = A[v["id"]]
            v.update(geblieben=round(100 * eng / n, 1) if n else None, gesehen=round(avp, 1), abos=ab)
    k = yt.channels().list(part="statistics", id=KANAL).execute()["items"][0]["statistics"]
    print(f"{heute}: {k['subscriberCount']} Abos, {k['viewCount']} Aufrufe, {len(V)} Videos")
    if a.snapshot:
        from concurrent.futures import ThreadPoolExecutor

        def kurve(v):      # eigener Zugang je Aufruf: der Client ist nicht threadfest
            r = zugang()[1].reports().query(ids="channel==MINE", startDate=START, endDate=heute, metrics="audienceWatchRatio",
                                            dimensions="elapsedVideoTimeRatio", filters=f"video=={v['id']}").execute().get("rows", [])
            if len(r) == 100:
                v["haelt30"], v["haelt50"] = r[29][1], r[49][1]
                w = lambda s: r[min(99, max(0, round(s / v["sek"] * 100) - 1))][1]
                if 10 <= v["sek"] <= 70 and v["views"] >= 200:
                    v["abgang"] = [round(x, 3) for x in abgang(r, v["sek"])]
                if v["sek"] >= 10 and w(2.5):      # Anteil der Zuschauer von Sekunde 2,5, der bei Sekunde 7 noch da ist
                    v["anfang"] = round(w(7) / w(2.5), 3)
        with ThreadPoolExecutor(6) as ex:
            list(ex.map(kurve, [v for v in V if v.get("geblieben") is not None]))
        kanal = {"alter": frage(metrics="viewerPercentage", dimensions="ageGroup"),
                 "quellen": frage(metrics="views", dimensions="insightTrafficSourceType", sort="-views"),
                 "monate": ya.reports().query(ids="channel==MINE", startDate="2026-08-01", endDate=heute[:8] + "01",
                                              metrics="views", dimensions="month").execute().get("rows", [])}
        p = f"{ROOT}/daten/snapshots/{heute}.json"
        schreibe(p, {"snapshot_date": heute, "subscribers": int(k["subscriberCount"]), "total_views": int(k["viewCount"]),
                   "video_count": len(V), "kanal": kanal, "videos": V})
        print("gesichert:", os.path.relpath(p, ROOT))
    S = [v for v in V if v["sek"] <= 180 and v.get("geblieben") is not None]
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(6) as ex:
        for v, t in zip(S, ex.map(tag7, S)):
            v["tag7"] = t
    neue = {n: ids(o) for n, o in NEU.items()}
    gruppen = [(n, [v for v in S if INHALT.get(v["id"], n if von <= v["published"][:10] <= bis else "") == n]) for n, von, bis in SERIEN]
    gruppen += [(n, [v for v in S if v["id"] in i]) for n, i in neue.items()]
    print("Vergleichen nur ueber 'bis Tag 7' (gleiches Alter); 'Aufrufe' waechst mit dem Alter")
    print(f"{'Serie':<16}{'n':>3}{'bis Tag 7':>11}{'Aufrufe':>9}{'geblieben%':>12}{'gesehen%':>10}{'Sek':>5}")
    for name, s in gruppen:
        if s:
            md = lambda f: st.median(v[f] for v in s)
            t = [v["tag7"] for v in s if v["tag7"] is not None]
            t7 = f"{st.median(t):.0f}" + ("" if len(t) == len(s) else f" ({len(t)})") if t else "-"
            print(f"{name:<16}{len(s):>3}{t7:>11}{md('views'):>9.0f}{md('geblieben'):>12.1f}{md('gesehen'):>10.1f}{md('sek'):>5.0f}")
    S.sort(key=lambda v: -v["views"])
    H = sorted((v for v in S if v.get("anfang") and v["views"] >= 200), key=lambda v: -v["anfang"])
    if H:
        print("HALTEN Sekunde 2,5 bis 7 (ab 200 Aufrufe)")
        for v in H[:5] + H[-5:]:
            print(f"  {v['anfang']:>6.0%}  {v['title'][:60]}")
    for t, x in (("BESTE", S[:5]), ("SCHWAECHSTE", S[-5:])):
        print(t)
        for v in x:
            print(f"  {v['views']:>6} {v['geblieben']:>5}% {v['title'][:60]}")


if __name__ == "__main__":
    main()

"""Optional adapter. Install pyswisseph only after licensing review.
Expose as /api/swiss with the LORE_SWISS_ENABLED flag and provision ephemeris files.
"""
from http.server import BaseHTTPRequestHandler
import json, os, math

class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        if os.environ.get("LORE_SWISS_ENABLED") != "1":
            return self.send_error(404)
        try:
            import swisseph as swe
            length = int(self.headers.get("Content-Length", 0))
            if not 0 < length < 512:
                raise ValueError()
            data = json.loads(self.rfile.read(length))
            jd, lat, lon = [float(data[k]) for k in ("jd", "lat", "lon")]
            if not (2415019 < jd < 2488071 and -90 <= lat <= 90 and -180 <= lon <= 180):
                raise ValueError()
            swe.set_ephe_path(os.environ["SE_EPHE_PATH"])
            swe.set_sid_mode(swe.SIDM_LAHIRI)
            positions = {}
            for name in ("Sun","Moon","Mercury","Venus","Mars","Jupiter","Saturn","Rahu"):
                planet = swe.MEAN_NODE if name == "Rahu" else getattr(swe, name.upper())
                xyz, flags = swe.calc_ut(jd, planet, swe.FLG_SWIEPH | swe.FLG_SIDEREAL)
                if name != "Rahu" and not (flags & swe.FLG_SWIEPH):
                    raise ValueError()
                positions[name] = xyz[0] % 360
            positions["Ketu"] = (positions["Rahu"] + 180) % 360
            asc = None if abs(lat)>=66 else swe.houses_ex(jd,lat,lon,b'W',swe.FLG_SIDEREAL)[1][0]
            result = json.dumps(dict(jd=jd, positions=positions, asc=asc),allow_nan=False)
        except Exception:
            return self.send_error(503)
        self.send_response(200)
        self.send_header("Content-Type","application/json")
        self.send_header("Cache-Control","no-store")
        self.end_headers()
        self.wfile.write(result.encode())

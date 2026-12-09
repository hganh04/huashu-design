import sys, json
from PIL import ImageFont
# Liberation Sans is metric-compatible with Arial
req = json.loads(sys.stdin.read())
out = []
for item in req:
    f = ImageFont.truetype("/usr/share/fonts/truetype/liberation/LiberationSans-%s.ttf" % ("Bold" if item.get("bold") else "Regular"), 1000)
    w = f.getlength(item["text"]) / 1000 * item["size"] / 72  # inches
    out.append(w)
print(json.dumps(out))

// Deepen brown CSS surfaces while keeping gold accents, ivory backgrounds and text intact.
function deepenBrown(hex) {
  const raw = hex.slice(1);
  if (![3, 4, 6, 8].includes(raw.length)) return hex;
  const expanded = raw.length < 5 ? [...raw].map(c => c + c).join("") : raw;
  const rgb = [0, 2, 4].map(i => parseInt(expanded.slice(i, i + 2), 16));
  const [r, g, b] = rgb;
  if (r <= g || g <= b || r > 180 || r < 20) return hex;
  const delta = r - b;
  const saturation = delta / r;
  const hue = 60 * (g - b) / delta;
  if (saturation < 0.13 || saturation > 0.85 || hue < 8 || hue > 42) return hex;
  const factor = 0.80;
  const dark = rgb.map(c => Math.round(c * factor).toString(16).padStart(2, "0")).join("");
  return "#" + dark + expanded.slice(6);
}

module.exports = () => ({
  postcssPlugin: "goldkozmos-deep-brown",
  Once(root) {
    root.walkDecls(decl => {
      if (!/^background(?:-color|-image)?$/i.test(decl.prop)) return;
      // Leave image URLs and embedded SVG data unchanged.
      decl.value = decl.value.replace(/url\([^)]*\)|#[\da-f]{3,8}\b/gi, token =>
        token[0] === "#" ? deepenBrown(token) : token
      );
    });
  },
});
module.exports.postcss = true;

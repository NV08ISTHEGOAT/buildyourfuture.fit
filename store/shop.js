/* Exvale Club store: the products, the size chart, the basket (kept in this browser) and the shop server.
   Used by store.html, store/product.html, store/basket.html and store/thanks.html.
   © 2026 Build Your Future. All rights reserved. */
(function () {
  var API = "https://cyan-otter-83814.zap.cloud:8443";
  var KEY = "exvale-basket-v1";
  var MAX_PIECES = 10, MAX_EACH = 5, SHIPPING = 0;   // shipping is included in the prices
  var BASE = (document.currentScript && document.currentScript.src || "").replace(/[^\/]*$/, "");   // .../store/

  // Body measurements per size (inches / pounds), the same numbers as the size guide pictures.
  var CHART = {
    XS: { h: [61, 65], w: [99, 126], chest: [33, 35], waist: [26, 28] },
    S:  { h: [64, 68], w: [120, 145], chest: [35, 38], waist: [28, 30] },
    M:  { h: [67, 71], w: [140, 170], chest: [38, 41], waist: [30, 33] },
    L:  { h: [70, 73], w: [165, 195], chest: [41, 44], waist: [33, 36] },
    XL: { h: [72, 76], w: [190, 225], chest: [44, 48], waist: [36, 40] }
  };

  var VIEWS = ["On a person · front", "On a person · back", "Front", "Back", "Left side", "Right side"];   // products/<id>/1.jpg, 2.jpg...

  var PRODUCTS = {
    "oversized-hoodie": {
      name: "Oversized Hoodie", price: 5000, kind: "top", fit: "Relaxed fit · heavyweight", sizes: ["S", "M", "L", "XL"],
      cover: "oversized-hoodie.jpg", views: VIEWS,
      spec: "Heavyweight 339 g/m² fleece (60% combed ring-spun cotton, 40% polyester), brushed soft inside. Roomy fit, double-layer hood, front pocket. Logo on the chest.",
      tip: "Roomy on purpose: your normal size already fits loose. Want the extra-baggy look? Take one size up.",
      lean: 0
    },
    "hoodie": {
      name: "Hoodie", price: 3500, kind: "top", fit: "Regular fit", sizes: ["S", "M", "L", "XL"],
      cover: "regular-hoodie.jpg", views: VIEWS,
      spec: "Heavy 271 g/m² fleece (50% cotton, 50% polyester), soft and low-pilling. Double-lined hood with drawstring, front pouch pocket. Logo on the chest.",
      tip: "A bit closer to the body. Between two sizes? Take the bigger one.",
      lean: 1
    },
    "heavyweight-tee": {
      name: "Heavyweight Tee", price: 4000, kind: "top", fit: "Oversized · heavyweight", sizes: ["XS", "S", "M", "L", "XL"],
      cover: "oversized-tee.jpg", views: VIEWS,
      spec: "100% cotton, 240 g/m². Garment-dyed faded black, pre-shrunk. Boxy fit, dropped shoulders, wide neck rib.",
      tip: "Boxy and oversized: take your normal size.",
      lean: 0
    },
    "tee": {
      name: "Tee", price: 2500, kind: "top", fit: "Regular fit", sizes: ["XS", "S", "M", "L", "XL"],
      cover: "regular-tee.jpg", views: VIEWS,
      spec: "100% organic ring-spun cotton, 180 g/m² (GOTS certified). Soft, light, your everyday tee.",
      tip: "Regular fit. Between two sizes? Take the bigger one.",
      lean: 1
    },
    "bolt-heavyweight-tee": {
      name: "Bolt Heavyweight Tee", price: 4000, kind: "top", fit: "Oversized · heavyweight", sizes: ["XS", "S", "M", "L", "XL"],
      cover: "bolt-heavyweight-tee.jpg", views: VIEWS.slice(0, 4),
      spec: "100% cotton, 240 g/m². Garment-dyed faded black, pre-shrunk. Boxy fit, dropped shoulders. White bolt logo small on the left chest.",
      tip: "Boxy and oversized: take your normal size.",
      lean: 0
    },
    "bolt-tee": {
      name: "Bolt Tee", price: 2500, kind: "top", fit: "Regular fit", sizes: ["XS", "S", "M", "L", "XL"],
      cover: "bolt-tee.jpg", views: VIEWS,
      spec: "100% organic ring-spun cotton, 180 g/m² (GOTS certified). Soft, light, everyday tee. White bolt logo small on the left chest.",
      tip: "Regular fit. Between two sizes? Take the bigger one.",
      lean: 1
    },
    "compression-tee": {
      name: "Compression Tee", price: 4900, kind: "top", fit: "Compression fit", sizes: ["XS", "S", "M", "L", "XL"],
      cover: "compression-tee.jpg", views: ["On a man · front", "On a man · left", "On a man · right", "On a man · back", "Front", "Back", "Cube on the back of the neck"], noConcept: true,
      spec: "88% recycled polyester, 12% elastane, 230 g/m². Stretchy, sweat-wicking, UPF 50+. Short sleeves. The cube on the chest and small on the back of the neck.",
      tip: "Tight like a second skin. Between two sizes or very muscular? Size up.",
      lean: 1
    },
    "baggy-sweatpants": {
      name: "Baggy Gym Sweatpants", price: 4800, kind: "pants", fit: "Baggy · gym", sizes: ["XS", "S", "M", "L", "XL"],
      cover: "baggy-sweatpants.jpg", views: ["On a person · front", "On two people", "On a person · side", "Logo close-up", "Pocket & logo", "On a person · back", "Women's fit", "Front", "Back"],
      spec: "240 g/m² smooth stretch jersey (93% polyester, 7% elastane). Wide leg, relaxed fit, elastic waist with drawstring, side pockets. Logo on the thigh.",
      tip: "Elastic waist with a drawstring. Between two sizes? Take the smaller one and loosen the string. Even baggier? One size up.",
      lean: 0
    },
    // Sportswear line (2026-12-17): men's + women's, all black.
    "long-sleeve-compression": {
      name: "Long Sleeve Compression Shirt", price: 5200, kind: "top", fit: "Compression fit · long sleeves", sizes: ["XS", "S", "M", "L", "XL"],
      cover: "long-sleeve-compression.jpg", views: ["Front", "Back", "Left side", "Right side"], noConcept: true,
      spec: "84% polyester, 16% elastane, 230 g/m². Tight second-skin fit, stretchy and quick-drying, black flatlock seams. Logo on the chest.",
      tip: "Tight like a second skin. Between two sizes or very muscular? Size up.",
      lean: 1
    },
    "heavyweight-long-sleeve": {
      name: "Heavyweight Long Sleeve", price: 3500, kind: "top", fit: "Relaxed fit · heavyweight", sizes: ["S", "M", "L", "XL"],
      cover: "heavyweight-long-sleeve.jpg", views: ["Front", "Left", "Right"], noConcept: true,
      spec: "100% cotton heavyweight jersey (AS Colour 5081). Thick and soft, relaxed fit, ribbed cuffs. Logo on the chest.",
      tip: "Relaxed fit: take your normal size.",
      lean: 0
    },
    "performance-tank": {
      name: "Performance Tank", price: 3800, kind: "top", fit: "Relaxed fit · stretch", sizes: ["XS", "S", "M", "L", "XL"],
      cover: "performance-tank.jpg", views: ["Front", "Left front", "Right front", "Back"], noConcept: true,
      spec: "93% polyester, 7% elastane, 240 g/m². Smooth two-way stretch, relaxed fit, made in the EU. Logo on the chest.",
      tip: "Relaxed fit: take your normal size.",
      lean: 1
    },
    "cotton-tank": {
      name: "Cotton Tank", price: 2500, kind: "top", fit: "Loose fit · unisex", sizes: ["XS", "S", "M", "L", "XL"],
      cover: "cotton-tank.jpg", views: ["On a person", "Front", "Front · flat", "Back"], noConcept: true,
      spec: "100% combed ring-spun cotton, 142 g/m² (Bella+Canvas 3480). Light, soft and loose. Logo on the chest.",
      tip: "Unisex loose fit: take your normal size.",
      lean: 0
    },
    "women-long-sleeve-compression": {
      name: "Women's Long Sleeve Compression Top", price: 5200, kind: "top", fit: "Compression fit · women's cut", sizes: ["XS", "S", "M", "L", "XL"],
      cover: "women-long-sleeve-compression.jpg", views: ["Front", "Back", "Left side", "Right side"], noConcept: true,
      spec: "84% polyester, 16% elastane, 230 g/m². Fitted women's cut, stretchy and quick-drying, black seams. Logo on the chest.",
      tip: "Women's cut, tight fit. Between two sizes? Take the bigger one.",
      lean: 1
    },
    "long-sleeve-crop-top": {
      name: "Long Sleeve Crop Top", price: 4800, kind: "top", fit: "Cropped · fitted", sizes: ["XS", "S", "M", "L", "XL"],
      cover: "long-sleeve-crop-top.jpg", views: ["On a person · front", "Front", "On a person · side", "Logo close-up", "On a person · back", "Back", "On a person · back 2"], noConcept: true,
      spec: "88% recycled polyester, 12% elastane. Cropped, fitted and stretchy with long sleeves. Logo on the chest.",
      tip: "Fitted and cropped. Between two sizes? Take the bigger one.",
      lean: 1
    },
    "women-fitted-tank": {
      name: "Women's Fitted Tank", price: 3400, kind: "top", fit: "Fitted · compression feel", sizes: ["XS", "S", "M", "L", "XL"],
      cover: "women-fitted-tank.jpg", views: ["Front", "Back", "Left front", "Right front"], noConcept: true,
      spec: "84% polyester, 16% elastane, 230 g/m². Fitted, stretchy tank that stays in place when you train. Logo on the chest.",
      tip: "Close to the body. Between two sizes? Take the bigger one.",
      lean: 1
    },
    "fitted-crop-top": {
      name: "Fitted Crop Top", price: 3200, kind: "top", fit: "Cropped · body-hugging", sizes: ["XS", "S", "M", "L", "XL"],
      cover: "fitted-crop-top.jpg", views: ["Front", "Back", "Left front", "Right front"], noConcept: true,
      spec: "84% polyester, 16% elastane, 230 g/m². Body-hugging cropped tank, stretchy and quick-drying. Logo on the chest.",
      tip: "Body-hugging. Between two sizes? Take the bigger one.",
      lean: 1
    },
    "sports-bra": {
      name: "Sports Bra", price: 4200, kind: "top", fit: "Supportive · racerback", sizes: ["XS", "S", "M", "L", "XL"],
      cover: "sports-bra.jpg", views: ["Front", "Front · close", "Back", "Back · close"], noConcept: true,
      spec: "84% polyester, 16% elastane, 230 g/m². Double layer, racerback, wide elastic band under the chest. Logo on the front.",
      tip: "Snug on purpose. Between two sizes? Take the bigger one.",
      lean: 1
    },
    "pocket-leggings": {
      name: "Leggings with Pockets", price: 5000, kind: "pants", fit: "High waist · mild compression", sizes: ["XS", "S", "M", "L", "XL"],
      cover: "pocket-leggings.jpg", views: ["Right side", "Right back", "Left side", "Left back", "Pocket close-up", "Front", "Back"], noConcept: true,
      spec: "74% recycled polyester, 26% elastane, 250 g/m². High waist, mild compression, a phone pocket on each side. Logo on the right hip.",
      tip: "High waist, snug fit. Between two sizes? Take the smaller one for more hold.",
      lean: 0
    },
    "biker-shorts": {
      name: "Biker Shorts", price: 4000, kind: "pants", fit: "High waist · fitted", sizes: ["XS", "S", "M", "L", "XL"],
      cover: "biker-shorts.jpg", views: ["Left side", "Right side", "Close-up", "Front", "Front 2", "Back", "Left back"], noConcept: true,
      spec: "84% polyester, 16% elastane, 230 g/m². High-waisted, fitted mid-thigh shorts. Logo on the left thigh.",
      tip: "Snug fit. Between two sizes? Take the smaller one for more hold.",
      lean: 0
    },
    "cropped-racerback-tank": {
      name: "Cropped Racerback Tank", price: 2400, kind: "top", fit: "Loose · cropped", sizes: ["S", "M", "L", "XL"],
      cover: "cropped-racerback-tank.jpg", views: ["Front", "Back"], noConcept: true,
      spec: "Soft cotton blend (Bella+Canvas 6682), loose cropped racerback. Logo on the chest.",
      tip: "Loose fit: take your normal size.",
      lean: 0
    },
    // Head wear: sizes go by head size (head, in cm), no height/weight size finder.
    "skull-cap": {
      name: "Gym Skull Cap", price: 2500, kind: "head", fit: "Close fit · double layer", sizes: ["S", "M", "L"],
      head: { S: [53, 56], M: [56, 59], L: [59, 62] },
      cover: "skull-cap.jpg", views: ["On a man · front", "On a man · left", "On a man · right", "On a man · back", "Front", "Front · angle", "Back", "From above"], noConcept: true,
      spec: "All black, close-fitting stretch cap without a cuff. 93% polyester, 7% elastane, 240 g/m², double-layered and soft. Build Your Future along the bottom edge. Wash at 30 °C. Made to order in Europe.",
      tip: "Measure around your head, above your ears and across your eyebrows. Between two sizes? Take the bigger one.",
      lean: 1
    },
    // One-size pieces: size "ONE", no size finder. one = what shows instead of a size.
    "gym-bag": {
      name: "Gym Bag", price: 7500, kind: "bag", fit: "30 litres · water-resistant", sizes: ["ONE"], one: "30 L",
      cover: "gym-bag.jpg", views: ["Front", "From the side", "Other side", "From above", "Back"], noConcept: true,
      spec: "All black gym bag, 30 litres. Sturdy water-resistant polyester (305 g/m²), padded handles, a shoulder strap, a pocket on the end and an inside pocket for your phone and keys. Logo on the front and on the end pocket. Made in Europe.",
      tip: "", lean: 0
    },
    "lifting-hooks": {
      name: "Lifting Hooks", price: 1900, kind: "gear", fit: "One size · adjustable strap", sizes: ["ONE"], one: "One size", from: "CJ",
      cover: "lifting-hooks.jpg", views: ["Front", "Hook close-up", "Size", "Details"], noConcept: true,
      spec: "Black lifting hooks with padded wrist wraps (7 mm padding), a 5 cm hook-and-loop strap and a rubber-coated steel hook. Made of nylon and SBR. For deadlifts, rows, shrugs and pull-ups when your grip is the weak link. Plain black, no logo.",
      tip: "", lean: 0
    },
    "steel-tumbler": {
      name: "Steel Tumbler", price: 3500, kind: "bottle", fit: "600 ml · metal straw", sizes: ["ONE"], one: "600 ml",
      cover: "steel-tumbler.jpg", views: ["On a person", "In your hand", "On the table", "Front", "Front · lid off", "Lying down", "Lid & straw", "Side", "Back"],
      spec: "Black stainless steel tumbler, 600 ml (20 oz), 7.9 × 21.4 cm. Lid and metal straw included. Logo printed on the front. Hand-wash only.",
      tip: "", lean: 0
    },
    "camelbak-bottle": {
      name: "CamelBak Bottle", price: 5000, kind: "bottle", fit: "CamelBak Thrive · 750 ml", sizes: ["ONE"], one: "750 ml", from: "US",
      cover: "camelbak-bottle.jpg", views: ["In your hand", "At the gym", "Outside", "Front", "Lying down", "Cap & handle", "On your desk", "Side", "Back"],
      spec: "CamelBak Thrive flip-straw bottle, 739 ml (25 oz), charcoal. BPA-free Tritan Renew (50% recycled), leak-proof cap with a bite valve and a carry handle. Logo printed on the front.",
      tip: "", lean: 0
    }
  };

  // ---------------------------------------------------------------- colours
  // Every colour is its own product ("tee--red"): own photos, stock and print files. They show up once the shop server sells them.
  var COLORS = { black: { name: "Black", dot: "#0b0b0d" }, blue: { name: "Light blue", dot: "#A8CDEB", logo: "black", seam: "white" },
                 red: { name: "Dark red", dot: "#6E1420", logo: "white", seam: "black" }, white: { name: "White", dot: "#FFFFFF", logo: "black", seam: "white" } };
  // piece -> colour -> what its photos show. Made by tools/brand/make_colors.py + the photos of the print company.
  var IN_COLOR = {
    "baggy-sweatpants": { blue: {"views": ["Front", "Back"]}, red: {"views": ["Front", "Back"]}, white: {"views": ["Front", "Back"]} },
    "biker-shorts": { blue: {"views": ["Left side", "Front", "Right side", "Close-up", "Back", "Left back"]}, red: {"views": ["Left side", "Front", "Right side", "Close-up", "Back", "Left back"]}, white: {"views": ["Left side", "Front", "Right side", "Close-up", "Back", "Left back"]} },
    "compression-tee": { blue: {"views": ["On a man · front", "On a man · left", "On a man · right", "On a man · back", "Front", "Back", "Cube on the back of the neck"]}, red: {"views": ["On a man · front", "On a man · left", "On a man · right", "On a man · back", "Front", "Back", "Cube on the back of the neck"]}, white: {"views": ["On a man · front", "On a man · left", "On a man · right", "On a man · back", "Front", "Back", "Cube on the back of the neck"]} },
    "cropped-racerback-tank": { white: {"views": ["Front", "Back"]} },
    "fitted-crop-top": { blue: {"views": ["On a woman · front", "On a woman · left", "On a woman · right", "On a woman · back"]}, red: {"views": ["On a woman · front", "On a woman · left", "On a woman · right", "On a woman · back"]}, white: {"views": ["On a woman · front", "On a woman · left", "On a woman · right", "On a woman · back"]} },
    "gym-bag": { blue: {"views": ["Front", "From the side", "Other side", "From above", "Back"]}, red: {"views": ["Front", "From the side", "Other side", "From above", "Back"]}, white: {"views": ["Front", "From the side", "Other side", "From above", "Back"]} },
    "heavyweight-tee": { white: {"views": ["Front", "Back", "Flat · front", "Left"], "sizes": ["S", "M", "L", "XL"]} },
    "hoodie": { blue: {"views": ["Front", "Back", "Left", "Right"]}, red: {"views": ["Front", "Back", "Left", "Right"]}, white: {"views": ["Front", "Back", "Left", "Right"]} },
    "long-sleeve-compression": { blue: {"views": ["On a man · front", "On a man · back", "On a man · left", "On a man · right"]}, red: {"views": ["On a man · front", "On a man · back", "On a man · left", "On a man · right"]}, white: {"views": ["On a man · front", "On a man · back", "On a man · left", "On a man · right"]} },
    "long-sleeve-crop-top": { blue: {"views": ["On a woman · front", "On a woman · close", "On a woman · back", "On a woman · side", "Logo close-up", "Front", "Back"]}, red: {"views": ["On a woman · front", "On a woman · close", "On a woman · back", "On a woman · side", "Logo close-up", "Front", "Back"]}, white: {"views": ["On a woman · front", "On a woman · close", "On a woman · back", "On a woman · side", "Logo close-up", "Front", "Back"]} },
    "oversized-hoodie": { white: {"views": ["Front", "Back", "Left", "Right"]} },
    "performance-tank": { blue: {"views": ["On a man · front", "On a man · left", "On a man · right", "On a man · back"]}, red: {"views": ["On a man · front", "On a man · left", "On a man · right", "On a man · back"]}, white: {"views": ["On a man · front", "On a man · left", "On a man · right", "On a man · back"]} },
    "pocket-leggings": { blue: {"views": ["Right side", "Right back", "Left side", "Left back", "Logo on the pocket", "Phone pocket", "Front", "Back"]}, red: {"views": ["Right side", "Right back", "Left side", "Left back", "Logo on the pocket", "Phone pocket", "Front", "Back"]}, white: {"views": ["Right side", "Right back", "Left side", "Left back", "Logo on the pocket", "Phone pocket", "Front", "Back"]} },
    "skull-cap": { blue: {"views": ["On a man · front", "On a man · left", "On a man · right", "On a man · back", "Front", "Front · angle", "Back", "From above"]}, red: {"views": ["On a man · front", "On a man · left", "On a man · right", "On a man · back", "Front", "Front · angle", "Back", "From above"]}, white: {"views": ["On a man · front", "On a man · left", "On a man · right", "On a man · back", "Front", "Front · angle", "Back", "From above"]} },
    "sports-bra": { blue: {"views": ["Front", "Front · close", "Back", "Back · close"]}, red: {"views": ["Front", "Front · close", "Back", "Back · close"]}, white: {"views": ["Front", "Front · close", "Back", "Back · close"]} },
    "tee": { red: {"views": ["Front", "Back", "Left", "Right"], "sizes": ["S", "M", "L", "XL"]}, white: {"views": ["Front", "Back", "Left", "Right"]} },
    "women-fitted-tank": { blue: {"views": ["On a woman · front", "On a woman · left", "On a woman · right", "On a woman · back"]}, red: {"views": ["On a woman · front", "On a woman · left", "On a woman · right", "On a woman · back"]}, white: {"views": ["On a woman · front", "On a woman · left", "On a woman · right", "On a woman · back"]} },
    "women-long-sleeve-compression": { blue: {"views": ["On a woman · front", "On a woman · back", "On a woman · left", "On a woman · right"]}, red: {"views": ["On a woman · front", "On a woman · back", "On a woman · left", "On a woman · right"]}, white: {"views": ["On a woman · front", "On a woman · back", "On a woman · left", "On a woman · right"]} }
  };
  Object.keys(IN_COLOR).forEach(function (id) {
    var base = PRODUCTS[id];
    Object.keys(IN_COLOR[id]).forEach(function (c) {
      var v = {}, k, color = COLORS[c];
      for (k in base) v[k] = base[k];
      v.name = base.name + " · " + color.name; v.base = id; v.color = c; v.live = false;
      v.views = IN_COLOR[id][c].views; v.sizes = IN_COLOR[id][c].sizes || base.sizes;
      v.cover = "products/" + id + "--" + c + "/1.jpg"; v.noConcept = true;
      v.spec = color.name + " with a " + color.logo + " logo. " + base.spec.replace(/^(All black(, | )?|Black )/i, "").replace(/faded black/i, "faded white").replace(/black (flatlock )?seams/i, color.seam + " $1seams").replace(/^./, function (x) { return x.toUpperCase(); });
      PRODUCTS[id + "--" + c] = v;
    });
  });
  // The colours you can buy of a piece, black first: [{ id, name, dot }]. Empty when there's only black.
  function colors(id) {
    var base = (PRODUCTS[id] || {}).base || id, out = [{ id: base, name: "Black", dot: COLORS.black.dot }];
    Object.keys(IN_COLOR[base] || {}).forEach(function (c) {
      if (PRODUCTS[base + "--" + c].live) out.push({ id: base + "--" + c, name: COLORS[c].name, dot: COLORS[c].dot });
    });
    return out.length > 1 ? out : [];
  }

  // ---------------------------------------------------------------- helpers
  function euro(c) { return "€" + (c % 100 ? (c / 100).toFixed(2) : String(c / 100)); }
  function esc(t) { var d = document.createElement("div"); d.textContent = t == null ? "" : String(t); return d.innerHTML; }
  // "size M", or "600 ml" for one-size pieces
  function sizeText(id, size) { var p = PRODUCTS[id]; return p && p.one ? p.one : "size " + size; }
  function cm(inches) { return Math.round(inches * 2.54); }
  function kg(lb) { return Math.round(lb * 0.4536); }
  function ft(inches) { return Math.floor(inches / 12) + "'" + (inches % 12) + '"'; }

  // "170–180 cm · 5'7"–5'11"" etc. (null for one-size pieces)
  function stats(size, kind, head) {
    if (head) {
      var h = head[size];
      return h ? { aroundName: "Head", around: h[0] + "–" + h[1] + " cm", aroundIn: (h[0] / 2.54).toFixed(1) + "–" + (h[1] / 2.54).toFixed(1) + " in" } : null;
    }
    var c = CHART[size];
    if (!c) return null;
    var around = kind === "pants" ? c.waist : c.chest;
    return {
      height: cm(c.h[0]) + "–" + cm(c.h[1]) + " cm", heightFt: ft(c.h[0]) + "–" + ft(c.h[1]),
      weight: kg(c.w[0]) + "–" + kg(c.w[1]) + " kg", weightLb: c.w[0] + "–" + c.w[1] + " lb",
      aroundName: kind === "pants" ? "Waist" : "Chest",
      around: cm(around[0]) + "–" + cm(around[1]) + " cm", aroundIn: around[0] + "–" + around[1] + " in"
    };
  }

  /* Best size for a body (height in inches, weight in lb). Height decides the length, weight the width:
     find the size for each (closest middle of the range), then take the bigger one so it is never too short
     or too tight. Almost a tie (0.15) between two neighbours: lean 1 = the bigger one, 0 = the smaller one.
     Returns { size, why } or null. */
  function nearest(p, value, key) {
    var d = p.sizes.map(function (s) {
      var r = CHART[s][key];
      return Math.abs(value - (r[0] + r[1]) / 2) / ((r[1] - r[0]) / 2);
    });
    var i = d.indexOf(Math.min.apply(null, d)), j = p.lean ? i + 1 : i - 1;
    return j >= 0 && j < d.length && d[j] - d[i] < 0.15 ? j : i;
  }
  function findSize(id, hIn, wLb) {
    var p = PRODUCTS[id];
    if (!p || p.head || !(hIn > 48 && hIn < 90) || !(wLb > 66 && wLb < 450)) return null;
    var hi = nearest(p, hIn, "h"), wi = nearest(p, wLb, "w"), i = Math.max(hi, wi);
    var size = p.sizes[i], c = CHART[size], last = p.sizes.length - 1, why;
    if (hi === wi) why = "Your height and weight both point to " + size + ".";
    else if (hi > wi) why = "Your height points to " + size + " and your weight to " + p.sizes[wi] + ": we picked " + size + " so it's long enough. It will fit a bit loose.";
    else why = "Your weight points to " + size + " and your height to " + p.sizes[hi] + ": we picked " + size + " so it isn't tight. It may be a bit long.";
    if (i === last && (wLb > c.w[1] + 10 || hIn > c.h[1] + 1)) why += " " + size + " is our biggest size, so it may fit snug.";
    if (i === 0 && wLb < c.w[0] - 10 && hIn < c.h[0] - 1) why += " " + size + " is our smallest size, so it may fit loose.";
    return { size: size, why: why };
  }

  // ---------------------------------------------------------------- basket (localStorage)
  function load() {
    try {
      var b = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(b) ? b.filter(function (l) {
        return l && PRODUCTS[l.id] && PRODUCTS[l.id].sizes.indexOf(l.size) !== -1 && l.qty >= 1;
      }).map(function (l) { return { id: l.id, size: l.size, qty: Math.min(MAX_EACH, Math.floor(l.qty)) }; }) : [];
    } catch (e) { return []; }
  }
  function save(b) {
    try { localStorage.setItem(KEY, JSON.stringify(b)); } catch (e) { /* private mode: basket lives for this page only */ }
    badge();
  }
  function pieces(b) { return (b || load()).reduce(function (n, l) { return n + l.qty; }, 0); }

  // Add qty of one product+size. Returns "" or a message why not (limits match the shop server).
  function add(id, size, qty) {
    var b = load(), line = null;
    b.forEach(function (l) { if (l.id === id && l.size === size) line = l; });
    var have = line ? line.qty : 0, n = left(id, size);
    if (n !== null && n <= 0) return "Sold out this week. It's back on " + RESTOCK + ".";
    if (n !== null && have + qty > n) return "Only " + n + " left" + (have ? " and " + have + " " + (have === 1 ? "is" : "are") + " already in your basket." : ".");
    if (have + qty > MAX_EACH) return "Max " + MAX_EACH + " of the same size per order.";
    if (pieces(b) + qty > MAX_PIECES) return "Max " + MAX_PIECES + " pieces per order.";
    if (line) line.qty += qty; else b.push({ id: id, size: size, qty: qty });
    save(b);
    return "";
  }
  function setQty(i, qty) {
    var b = load();
    if (!b[i]) return "";
    var others = pieces(b) - b[i].qty, n = left(b[i].id, b[i].size);
    if (n !== null && qty > b[i].qty && qty > n) return n <= 0 ? "Sold out this week. It's back on " + RESTOCK + "." : "Only " + n + " left.";
    if (qty > MAX_EACH) return "Max " + MAX_EACH + " of the same size per order.";
    if (others + qty > MAX_PIECES) return "Max " + MAX_PIECES + " pieces per order.";
    if (qty < 1) b.splice(i, 1); else b[i].qty = qty;
    save(b);
    return "";
  }
  function clear() { save([]); }

  // ---------------------------------------------------------------- stock (5 per size, back every Monday)
  var RESTOCK = "Monday", RESTOCK_AT = 0;          // RESTOCK_AT: next Monday 00:00 (unix seconds, from the server)
  function countdown() {                            // "2d 4h", "5h 12m", "9m"
    if (!RESTOCK_AT) return "";
    var s = Math.max(0, RESTOCK_AT - Date.now() / 1000);
    var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
    return d ? d + "d " + h + "h" : h ? h + "h " + m + "m" : Math.max(1, m) + "m";
  }
  function left(id, size) {                         // null = not known yet (the server hasn't answered)
    var p = PRODUCTS[id];
    return p && p.left && typeof p.left[size] === "number" ? p.left[size] : null;
  }
  function leftText(id, size) {                     // "5 of 5 left" · bottles "5 left" · "Sold out · back Monday"
    var n = left(id, size), p = PRODUCTS[id];
    if (n === null) return "";
    if (n <= 0) return "Sold out · back " + RESTOCK + (RESTOCK_AT ? " · " + countdown() : "");
    return p.one ? n + " left" : n + " of " + ((p.total && p.total[size]) || n) + " left";
  }
  function inBasket(id, size) {
    return load().reduce(function (t, l) { return t + (l.id === id && l.size === size ? l.qty : 0); }, 0);
  }

  function badge() {
    var n = pieces();
    [].forEach.call(document.querySelectorAll("[data-basket-count]"), function (el) {
      el.textContent = n; el.style.display = n ? "" : "none";
    });
  }

  // ---------------------------------------------------------------- shop server
  function call(path, body) {
    return fetch(API + path, body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {})
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok) throw new Error(typeof j.detail === "string" ? j.detail : r.status === 422 ? "Check what you typed and try again." : "Something went wrong. Try again in a minute.");
          return j;
        });
      }, function () { throw new Error("No connection to the store. Try again in a minute."); });
  }
  var statusPromise = null;
  function status() {
    if (!statusPromise) statusPromise = call("/v1/shop/status").then(function (s) {
      (s.products || []).forEach(function (p) {          // the server's prices and sizes win
        if (PRODUCTS[p.id]) {
          PRODUCTS[p.id].price = p.price; PRODUCTS[p.id].sizes = p.sizes; PRODUCTS[p.id].live = true;
          if (p.left) { PRODUCTS[p.id].left = p.left; PRODUCTS[p.id].total = p.total || {}; }
        }
      });
      if (s.restock) RESTOCK = s.restock;
      if (s.restock_at) RESTOCK_AT = s.restock_at;
      if (typeof s.shipping === "number") SHIPPING = s.shipping;
      return s;
    });
    return statusPromise;
  }
  function checkout() {
    var b = load();
    return call("/v1/shop/checkout", { items: b.map(function (l) { return { product: l.id, size: l.size, qty: l.qty }; }) });
  }

  function photos(id) {
    var p = PRODUCTS[id], out = [];
    p.views.forEach(function (label, i) { out.push({ src: BASE + "products/" + id + "/" + (i + 1) + ".jpg", label: label }); });
    if (!p.one && !p.noConcept) out.push({ src: BASE + p.cover, label: "Concept photo" });
    return out;
  }

  window.Shop = {
    API: API, PRODUCTS: PRODUCTS, CHART: CHART, MAX_PIECES: MAX_PIECES, MAX_EACH: MAX_EACH,
    shipping: function () { return SHIPPING; },
    euro: euro, esc: esc, stats: stats, sizeText: sizeText, findSize: findSize, photos: photos, colors: colors, cover: function (id) { return BASE + PRODUCTS[id].cover; },
    load: load, add: add, setQty: setQty, clear: clear, pieces: pieces, badge: badge,
    left: left, leftText: leftText, inBasket: inBasket, restock: function () { return RESTOCK; }, countdown: countdown,
    notifyMe: function (email, id, size) { return call("/v1/shop/notify", { email: email, product: id, size: size }); },
    track: function (no, email) { return call("/v1/shop/track", { no: no, email: email }); },
    subscribe: function (email, consent) { return call("/v1/shop/subscribe", { email: email, consent: !!consent }); },
    confirmList: function (token) { return call("/v1/shop/subscribe/confirm", { token: token }); },
    unsubscribe: function (token) { return call("/v1/shop/unsubscribe", { token: token }); },
    status: status, checkout: checkout
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", badge); else badge();
  window.addEventListener("storage", function (e) { if (e.key === KEY) badge(); });
})();

// FYND Creative Academy - "Pick your craft" 3 x 1 Instagram grid poster
// Builds a layered PSD (vector shapes, live text, smart-object logo) and exports PNG tiles.
#target photoshop
app.displayDialogs = DialogModes.NO;
app.preferences.rulerUnits = Units.PIXELS;
app.preferences.typeUnits = TypeUnits.PIXELS;

var OUT = "/Users/aadhii/FYND-ACADEMY/brochure/instagram/";
var LOGO = "/Users/aadhii/FYND-ACADEMY/assets/logo/fynd-creative-academy-colour.png";
var W = 3240, H = 1440, TILE = 1080;
var C = { ink:"171717", paper:"FEF7EE", gold:"F4BC41", coral:"DE5235", royal:"3153BE", sky:"7FC7E4", olive:"7F982D", white:"FFFFFF" };
var log = [];

function cT(s){ return charIDToTypeID(s); }
function sT(s){ return stringIDToTypeID(s); }
function rgbD(hex){ var d = new ActionDescriptor();
  d.putDouble(cT("Rd  "), parseInt(hex.substr(0,2),16));
  d.putDouble(cT("Grn "), parseInt(hex.substr(2,2),16));
  d.putDouble(cT("Bl  "), parseInt(hex.substr(4,2),16)); return d; }
function solid(hex){ var c = new SolidColor(); c.rgb.hexValue = hex; return c; }
function px(v){ return new UnitValue(v, "px"); }

for (var di = app.documents.length - 1; di >= 0; di--){ if (app.documents[di].name.indexOf("courses-grid-poster") === 0) app.documents[di].close(SaveOptions.DONOTSAVECHANGES); }
var doc = app.documents.add(W, H, 72, "FYND Courses Grid Poster", NewDocumentMode.RGB, DocumentFill.WHITE);

// ---------- helpers ----------
function grp(name, parent){ var g = (parent || doc).layerSets.add(); g.name = name; return g; }
function into(L, g){ try { L.move(g, ElementPlacement.PLACEATBEGINNING); } catch(e){ L.move(g, ElementPlacement.INSIDE); } return L; }

// pts: [x,y] corner, or [x,y,inX,inY,outX,outY]
function pathShape(name, subs, hex, g){
  var spis = [];
  for (var s = 0; s < subs.length; s++){
    var pts = subs[s].pts, arr = [];
    for (var i = 0; i < pts.length; i++){
      var p = pts[i], pp = new PathPointInfo();
      pp.kind = PointKind.CORNERPOINT;
      pp.anchor = [p[0], p[1]];
      // Photoshop's DOM: leftDirection is the outgoing handle, rightDirection the incoming one
      pp.rightDirection = p.length > 2 ? [p[2], p[3]] : [p[0], p[1]];
      pp.leftDirection  = p.length > 4 ? [p[4], p[5]] : [p[0], p[1]];
      arr.push(pp);
    }
    var sp = new SubPathInfo();
    sp.closed = subs[s].closed !== false;
    sp.operation = ShapeOperation.SHAPEADD;
    sp.entireSubPath = arr;
    spis.push(sp);
  }
  var pi = doc.pathItems.add("tmp_" + name, spis);
  pi.select();
  var d = new ActionDescriptor(), ref = new ActionReference();
  ref.putClass(sT("contentLayer")); d.putReference(cT("null"), ref);
  var cl = new ActionDescriptor(), fill = new ActionDescriptor();
  fill.putObject(cT("Clr "), cT("RGBC"), rgbD(hex));
  cl.putObject(cT("Type"), sT("solidColorLayer"), fill);
  d.putObject(cT("Usng"), sT("contentLayer"), cl);
  executeAction(cT("Mk  "), d, DialogModes.NO);
  pi.remove();
  var L = doc.activeLayer; L.name = name;
  if (g) into(L, g);
  return L;
}
var K = 0.5523;
function circlePts(cx, cy, r){ var k = K * r; return [
  [cx, cy - r, cx - k, cy - r, cx + k, cy - r],
  [cx + r, cy, cx + r, cy - k, cx + r, cy + k],
  [cx, cy + r, cx + k, cy + r, cx - k, cy + r],
  [cx - r, cy, cx - r, cy + k, cx - r, cy - k] ]; }
function rrectPts(l, t, r, b, rad){ var k = K * rad; return [
  [l + rad, t, l + rad - k, t, l + rad, t],
  [r - rad, t, r - rad, t, r - rad + k, t],
  [r, t + rad, r, t + rad - k, r, t + rad],
  [r, b - rad, r, b - rad, r, b - rad + k],
  [r - rad, b, r - rad + k, b, r - rad, b],
  [l + rad, b, l + rad, b, l + rad - k, b],
  [l, b - rad, l, b - rad + k, l, b - rad],
  [l, t + rad, l, t + rad, l, t + rad - k] ]; }
function rectPts(l, t, r, b){ return [[l,t],[r,t],[r,b],[l,b]]; }
function circle(name, cx, cy, r, hex, g){ return pathShape(name, [{pts: circlePts(cx, cy, r)}], hex, g); }
function rrect(name, l, t, r, b, rad, hex, g){ return pathShape(name, [{pts: rrectPts(l, t, r, b, rad)}], hex, g); }

// layer style: stroke (outside) + hard offset shadow
function fx(o){
  var d = new ActionDescriptor(), r = new ActionReference();
  r.putProperty(cT("Prpr"), cT("Lefx")); r.putEnumerated(cT("Lyr "), cT("Ordn"), cT("Trgt"));
  d.putReference(cT("null"), r);
  var e = new ActionDescriptor();
  e.putUnitDouble(cT("Scl "), cT("#Prc"), 100);
  if (o.stroke){
    var s = new ActionDescriptor();
    s.putBoolean(cT("enab"), true);
    s.putEnumerated(cT("Styl"), cT("FStl"), cT("OutF"));
    s.putEnumerated(cT("PntT"), cT("FrFl"), cT("SClr"));
    s.putEnumerated(cT("Md  "), cT("BlnM"), cT("Nrml"));
    s.putUnitDouble(cT("Opct"), cT("#Prc"), 100);
    s.putUnitDouble(cT("Sz  "), cT("#Pxl"), o.stroke);
    s.putObject(cT("Clr "), cT("RGBC"), rgbD(o.strokeColor || C.ink));
    e.putObject(cT("FrFX"), cT("FrFX"), s);
  }
  if (o.shadow){
    var h = new ActionDescriptor();
    h.putBoolean(cT("enab"), true);
    h.putEnumerated(cT("Md  "), cT("BlnM"), cT("Nrml"));
    h.putObject(cT("Clr "), cT("RGBC"), rgbD(o.shadowColor || C.ink));
    h.putUnitDouble(cT("Opct"), cT("#Prc"), 100);
    h.putBoolean(cT("uglg"), false);
    h.putUnitDouble(cT("lagl"), cT("#Ang"), 135);
    h.putUnitDouble(cT("Dstn"), cT("#Pxl"), o.shadow);
    h.putUnitDouble(cT("Ckmt"), cT("#Prc"), 0);
    h.putUnitDouble(cT("blur"), cT("#Pxl"), 0);
    h.putUnitDouble(cT("Nose"), cT("#Prc"), 0);
    h.putBoolean(cT("AntA"), false);
    h.putBoolean(sT("layerConceals"), true);
    e.putObject(cT("DrSh"), cT("DrSh"), h);
  }
  d.putObject(cT("T   "), cT("Lefx"), e);
  executeAction(cT("setd"), d, DialogModes.NO);
}
function styled(L, o){ doc.activeLayer = L; fx(o); return L; }

// stroke-only vector line on the active shape layer
function lineStroke(width, hex, dash){
  var d = new ActionDescriptor(), r = new ActionReference();
  r.putEnumerated(sT("contentLayer"), cT("Ordn"), cT("Trgt")); d.putReference(cT("null"), r);
  var cl = new ActionDescriptor(), ss = new ActionDescriptor();
  ss.putInteger(sT("strokeStyleVersion"), 2);
  ss.putBoolean(sT("strokeEnabled"), true);
  ss.putBoolean(sT("fillEnabled"), false);
  ss.putUnitDouble(sT("strokeStyleLineWidth"), cT("#Pxl"), width);
  ss.putUnitDouble(sT("strokeStyleLineDashOffset"), cT("#Pnt"), 0);
  ss.putDouble(sT("strokeStyleMiterLimit"), 100);
  ss.putEnumerated(sT("strokeStyleLineCapType"), sT("strokeStyleLineCapType"), sT(dash ? "strokeStyleButtCap" : "strokeStyleRoundCap"));
  ss.putEnumerated(sT("strokeStyleLineJoinType"), sT("strokeStyleLineJoinType"), sT("strokeStyleRoundJoin"));
  ss.putEnumerated(sT("strokeStyleLineAlignment"), sT("strokeStyleLineAlignment"), sT("strokeStyleAlignCenter"));
  ss.putBoolean(sT("strokeStyleScaleLock"), false);
  ss.putBoolean(sT("strokeStyleStrokeAdjust"), false);
  var dl = new ActionList();
  if (dash) for (var i = 0; i < dash.length; i++) dl.putUnitDouble(cT("#Nne"), dash[i]);
  ss.putList(sT("strokeStyleLineDashSet"), dl);
  ss.putEnumerated(sT("strokeStyleBlendMode"), cT("BlnM"), cT("Nrml"));
  ss.putUnitDouble(sT("strokeStyleOpacity"), cT("#Prc"), 100);
  var sc = new ActionDescriptor(); sc.putObject(cT("Clr "), cT("RGBC"), rgbD(hex));
  ss.putObject(sT("strokeStyleContent"), sT("solidColorLayer"), sc);
  ss.putDouble(sT("strokeStyleResolution"), 72);
  cl.putObject(sT("strokeStyle"), sT("strokeStyle"), ss);
  d.putObject(cT("T   "), sT("shapeStyle"), cl);
  executeAction(cT("setd"), d, DialogModes.NO);
}
function penLine(name, pts, width, hex, dash, g){
  var L = pathShape(name, [{pts: pts, closed: false}], hex, g);
  doc.activeLayer = L; lineStroke(width, hex, dash); return L;
}

function txt(name, str, font, size, hex, o, g){
  o = o || {};
  var L = doc.artLayers.add(); L.kind = LayerKind.TEXT; L.name = name;
  var t = L.textItem;
  t.font = font; t.size = px(size); t.color = solid(hex);
  if (o.tracking != null) t.tracking = o.tracking;
  if (o.leading){ t.useAutoLeading = false; t.leading = px(o.leading); }
  if (o.just) t.justification = o.just;
  t.contents = str;
  t.position = [px(200), px(400)];
  if (g) into(L, g);
  return L;
}
function bx(L){ var b = L.boundsNoEffects; return { l:b[0].value, t:b[1].value, r:b[2].value, b:b[3].value, w:b[2].value-b[0].value, h:b[3].value-b[1].value }; }
function moveTL(L, x, y){ var b = bx(L); L.translate(px(x - b.l), px(y - b.t)); }
function moveC(L, cx, cy){ var b = bx(L); L.translate(px(cx - (b.l + b.w/2)), px(cy - (b.t + b.h/2))); }
function moveTR(L, x, y){ var b = bx(L); L.translate(px(x - b.r), px(y - b.t)); }

function place(file, g){
  var d = new ActionDescriptor();
  d.putPath(cT("null"), new File(file));
  d.putEnumerated(cT("FTcs"), cT("QCSt"), cT("Qcsa"));
  executeAction(cT("Plc "), d, DialogModes.NO);
  var L = doc.activeLayer; if (g) into(L, g); return L;
}
function step(name, fn){ try { fn(); log.push("ok   " + name); } catch(e){ log.push("FAIL " + name + " :: " + e + " (line " + e.line + ")"); } }

// ---------- groups (created bottom -> top) ----------
var gBG = grp("Background");
var gSeam = grp("Seam shapes (cross tiles)");
var gT1 = grp("Tile 1 - Pick your craft");
var gT2 = grp("Tile 2 - Courses 01-03");
var gT3 = grp("Tile 3 - Courses 04-06");
var gGuide = grp("Guides - tile seams (hide before export)");

// ---------- background ----------
step("paper", function(){ pathShape("Paper", [{pts: rectPts(0,0,W,H)}], C.paper, gBG); });
step("grid", function(){
  var subs = [], x, y;
  for (x = 0; x <= W; x += 90) subs.push({pts: rectPts(x - 1, 0, x + 1, H)});
  for (y = 0; y <= H; y += 90) subs.push({pts: rectPts(0, y - 1, W, y + 1)});
  var L = pathShape("Grid 90px", subs, C.ink, gBG); L.opacity = 7;
});

// ---------- seam shapes ----------
step("sun", function(){ styled(circle("Gold sun (tiles 1-2)", 1120, 1250, 290, C.gold, gSeam), {stroke: 8}); });
step("sky", function(){ styled(circle("Sky disc (tiles 2-3)", 2160, 470, 290, C.sky, gSeam), {stroke: 8}); });
step("pen curve", function(){
  var g = grp("Pen-tool curve", gSeam);
  penLine("Curve", [
    [930, 1420, 930, 1420, 1250, 1340],
    [1800, 1385, 1600, 1418, 2000, 1352],
    [2700, 1375, 2500, 1345, 2900, 1405],
    [3260, 1345, 3080, 1420, 3260, 1345]
  ], 9, C.ink, null, g);
  penLine("Handle A", [[1600, 1418], [2000, 1352]], 5, C.ink, [3, 2.4], g);
  penLine("Handle B", [[2500, 1345], [2900, 1405]], 5, C.ink, [3, 2.4], g);
  styled(circle("Handle dot A1", 1600, 1418, 14, C.sky, g), {stroke: 6});
  styled(circle("Handle dot A2", 2000, 1352, 14, C.coral, g), {stroke: 6});
  styled(circle("Handle dot B1", 2500, 1345, 14, C.gold, g), {stroke: 6});
  styled(circle("Handle dot B2", 2900, 1405, 14, C.sky, g), {stroke: 6});
  styled(pathShape("Anchor 1", [{pts: rectPts(1784, 1369, 1816, 1401)}], C.white, g), {stroke: 6});
  styled(pathShape("Anchor 2", [{pts: rectPts(2684, 1359, 2716, 1391)}], C.gold, g), {stroke: 6});
});

// ---------- tile 1 ----------
step("logo", function(){
  var L = place(LOGO, gT1); L.name = "FYND Creative Academy logo";
  var b = bx(L); var s = 360 / b.w * 100; L.resize(s, s, AnchorPosition.TOPLEFT); moveTL(L, 90, 92);
});
step("pill", function(){
  var g = grp("Pill - Admissions open", gT1);
  var t = txt("Admissions open", "Admissions open", "Poppins-Bold", 46, C.ink, {}, g);
  var tb = bx(t), x = 96, y = 262, h = 104, w = tb.w + 140;
  var bg = rrect("Pill", x, y, x + w, y + h, h/2, C.white, g); styled(bg, {stroke: 7, shadow: 10});
  bg.move(t, ElementPlacement.PLACEAFTER);
  var dot = circle("Dot", x + 56, y + h/2, 15, C.coral, g); styled(dot, {stroke: 6});
  moveTL(t, x + 92, y + (h - tb.h)/2 - 2);
  g.rotate(-3, AnchorPosition.MIDDLECENTER);
});
var craftBottom = 900;
step("headline", function(){
  var g = grp("Headline", gT1);
  var a = txt("Pick your", "Pick your", "Didot-Italic", 210, C.ink, {tracking: -20}, g);
  moveTL(a, 92, 430);
  var top = bx(a).b + 60;
  var letters = ["C","R","A","F","T"], cols = [C.coral, C.royal, C.gold, C.olive, C.sky];
  var rot = [-6, 4, -3, 6, -4], jy = [10, -14, 16, -6, 10];
  var size = 300, gap = 4, Ls = [], total = 0, i;
  for (i = 0; i < 5; i++){ Ls[i] = txt("CRAFT - " + letters[i], letters[i], "Poppins-Black", size, cols[i], {}, g); total += bx(Ls[i]).w; }
  var target = 880 - gap * 4 - 18 * 5;            // leave room for outside strokes
  var ns = Math.floor(size * target / total);
  var x = 98;
  for (i = 0; i < 5; i++){
    Ls[i].textItem.size = px(ns);
    moveTL(Ls[i], x, top + jy[i]);
    x += bx(Ls[i]).w + gap + 18;
    styled(Ls[i], {stroke: 9, shadow: 16});
    Ls[i].rotate(rot[i], AnchorPosition.MIDDLECENTER);
  }
  var mb = 0; for (i = 0; i < 5; i++) mb = Math.max(mb, bx(Ls[i]).b); craftBottom = mb;
});
step("subline", function(){
  var t = txt("Subline", "Six learning paths across\rdesign, marketing & tech.", "Poppins-SemiBold", 46, C.ink, {leading: 60}, gT1);
  moveTL(t, 96, craftBottom + 80);
});
step("cta", function(){
  var g = grp("CTA - website", gT1);
  var t = txt("fyndacademy.com", "fyndacademy.com", "Poppins-Bold", 52, C.white, {}, g);
  var tb = bx(t), x = 96, y = 1214, h = 118, w = tb.w + 150;
  var bg = rrect("CTA pill", x, y, x + w, y + h, h/2, C.ink, g); styled(bg, {shadow: 12, shadowColor: C.gold});
  bg.move(t, ElementPlacement.PLACEAFTER);
  circle("CTA dot", x + 58, y + h/2, 15, C.gold, g);
  moveTL(t, x + 96, y + (h - tb.h)/2 - 2);
});

// ---------- course cards ----------
var courses = [
  {n:"01", tag:"DIGITAL",       name:"Digital\rMarketing",  fill:C.coral, ink:C.white},
  {n:"02", tag:"CREATIVE",      name:"Graphic\rDesign",     fill:C.gold,  ink:C.ink},
  {n:"03", tag:"CREATIVE",      name:"Video\rEditing",      fill:C.royal, ink:C.white},
  {n:"04", tag:"TECH",          name:"Web\rDevelopment",    fill:C.sky,   ink:C.ink},
  {n:"05", tag:"DESIGN + TECH", name:"UI / UX\rDesign",     fill:C.olive, ink:C.white},
  {n:"06", tag:"CREATIVE",      name:"Photo-\rgraphy",      fill:C.white, ink:C.ink}
];
var rows = [270, 630, 990], CW = 900, CH = 300;
function card(c, X, Y, parent){
  var g = grp(c.n + " " + c.name.replace("\r", " "), parent);
  styled(rrect("Card", X, Y, X + CW, Y + CH, 46, c.fill, g), {stroke: 7, shadow: 14});
  styled(circle("Badge", X + 140, Y + CH/2, 86, C.white, g), {stroke: 6});
  var num = txt("Number", c.n, "Poppins-Black", 76, C.ink, {tracking: -20}, g); moveC(num, X + 140, Y + CH/2);
  var tag = txt("Tag", c.tag, "Poppins-SemiBold", 27, c.ink, {tracking: 160}, g); moveTL(tag, X + 270, Y + 62); tag.opacity = 85;
  var nm = txt("Course name", c.name, "Poppins-Black", 76, c.ink, {leading: 76, tracking: -10}, g);
  var b = bx(nm); if (b.w > 590){ var s = 590 / b.w * 100; nm.resize(s, s, AnchorPosition.TOPLEFT); }
  moveTL(nm, X + 266, Y + 112);
}
step("tile2 header", function(){
  var g = grp("Header", gT2);
  moveTL(txt("Learning paths", "Learning paths", "Poppins-Bold", 44, C.ink, {}, g), 1170, 112);
  moveTR(txt("Range", "01 " + String.fromCharCode(8212) + " 06", "Poppins-SemiBold", 38, C.ink, {}, g), 2070, 118);
  pathShape("Rule", [{pts: rectPts(1170, 196, 2070, 201)}], C.ink, g);
});
step("tile2 cards", function(){ for (var i = 0; i < 3; i++) card(courses[i], 1170, rows[i], gT2); });
step("tile3 header", function(){
  var g = grp("Header", gT3);
  moveTL(txt("Instagram handle", "@fyndbiz.academy", "Poppins-Bold", 44, C.ink, {}, g), 2250, 112);
  pathShape("Rule", [{pts: rectPts(2250, 196, 2860, 201)}], C.ink, g);
});
step("tile3 cards", function(){ for (var i = 0; i < 3; i++) card(courses[i + 3], 2250, rows[i], gT3); });
step("star sticker", function(){
  var g = grp("Star sticker - Join now", gT3);
  var cx = 3030, cy = 205, ro = 165, ri = 132, n = 16, pts = [];
  for (var i = 0; i < n * 2; i++){ var a = Math.PI * i / n - Math.PI/2, r = (i % 2) ? ri : ro; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
  styled(pathShape("Star", [{pts: pts}], C.gold, g), {stroke: 7, shadow: 10});
  var t = txt("Join now", "Join\rnow", "Poppins-Black", 60, C.ink, {leading: 58, just: Justification.CENTER}, g);
  moveC(t, cx, cy + 4);
  g.rotate(8, AnchorPosition.MIDDLECENTER);
});

// ---------- seam guides ----------
step("guides", function(){
  pathShape("Seam 1080", [{pts: rectPts(1079, 0, 1081, H)}], "FF00AA", gGuide);
  pathShape("Seam 2160", [{pts: rectPts(2159, 0, 2161, H)}], "FF00AA", gGuide);
  gGuide.visible = false;
});

// ---------- tidy, save, export ----------
step("remove white background", function(){
  var last = doc.layers[doc.layers.length - 1];
  if (last.isBackgroundLayer){ last.isBackgroundLayer = false; last.remove(); }
});
step("save psd", function(){
  var o = new PhotoshopSaveOptions(); o.layers = true; o.embedColorProfile = true; o.maximizeCompatibility = true;
  doc.saveAs(new File(OUT + "courses-grid-poster.psd"), o, false, Extension.LOWERCASE);
});
function exportPNG(name, crop){
  var d = doc.duplicate("export", true);
  if (crop) d.crop([px(crop[0]), px(crop[1]), px(crop[2]), px(crop[3])]);
  var o = new PNGSaveOptions(); o.compression = 6;
  d.saveAs(new File(OUT + name), o, true, Extension.LOWERCASE);
  d.close(SaveOptions.DONOTSAVECHANGES);
  app.activeDocument = doc;
}
step("export full", function(){ exportPNG("courses-grid-poster.png"); });
step("export tiles", function(){
  exportPNG("courses-grid-1-left.png",   [0, 0, TILE, H]);
  exportPNG("courses-grid-2-middle.png", [TILE, 0, TILE * 2, H]);
  exportPNG("courses-grid-3-right.png",  [TILE * 2, 0, W, H]);
});
log.join("\n");

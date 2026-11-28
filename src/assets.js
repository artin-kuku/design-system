// KUKU Design System — asset registry
// Every brand asset, addressable by name. Drop the URL into <img src>.
//
// Base path resolution (no import.meta, so this file also compiles as a classic script):
//   1. window.KUKU_ASSET_BASE if set (e.g. a CDN or "/node_modules/@kuku/design-system/assets/")
//   2. otherwise the folder of the currently executing <script> + "../assets/"
//   3. otherwise a package-relative "./assets/" (Vite/webpack rewrite this via the exports map)
function resolveBase() {
  if (typeof window !== "undefined" && window.KUKU_ASSET_BASE) return String(window.KUKU_ASSET_BASE);
  if (typeof document !== "undefined" && document.currentScript && document.currentScript.src) {
    try { return new URL("../assets/", document.currentScript.src).href; } catch (e) { /* fall through */ }
  }
  return "./assets/";
}
const base = resolveBase();
export const assetUrl = (file) => (base.endsWith("/") ? base : base + "/") + file;

/* ---- Logos & wordmarks (always place the file — never typeset "KUKU") ---- */
export const logos = {
  lockup:            assetUrl("logo-lockup.svg"),          // mascot + wordmark, jade — DEFAULT
  lockupWhite:       assetUrl("logo-lockup-white.svg"),    // white, for jade grounds
  lockupAlt:         assetUrl("logo-lockup-alt.svg"),      // alt mascot pose
  lockupJadePng:     assetUrl("logo-lockup-jade.png"),
  wordmarkStackedJade:  assetUrl("wordmark-stacked-jade.png"),   // transparent bg
  wordmarkStackedWhite: assetUrl("wordmark-stacked-white.png"),  // transparent bg
  wordmarkHorizontalJade:  assetUrl("wordmark-horizontal-jade.png"),
  wordmarkHorizontalWhite: assetUrl("wordmark-horizontal-white.png"),
  wordmarkHorizontalSvg:      assetUrl("wordmark-horizontal.svg"),
  wordmarkHorizontalWhiteSvg: assetUrl("wordmark-horizontal-white.svg"),
};

/* ---- Mascot poses (PNG; host figure is SVG) ---- */
export const mascots = {
  host:      assetUrl("mascot-host.svg"),          // the host in the niche — packaging, stickers
  main:      assetUrl("mascot-main.png"),
  thumbsup:  assetUrl("mascot-thumbsup.png"),
  eating:    assetUrl("mascot-eating.png"),
  drinking:  assetUrl("mascot-drinking.png"),
  utensils:  assetUrl("mascot-utensils.png"),
  lockupOnly: assetUrl("mascot-lockup-only.png"),
  white1:    assetUrl("mascot-white-01.png"),
  white2:    assetUrl("mascot-white-02.png"),
  white3:    assetUrl("mascot-white-03.png"),
  white4:    assetUrl("mascot-white-04.png"),
};

/* ---- Approved ornaments for compositions (the three used by the frame system) ---- */
export const ornaments = {
  "flower-1":    assetUrl("ornament-flower-coral-mustard.png"), // coral + mustard rosette
  "tulip-mixed": assetUrl("ornament-tulip-mixed.png"),          // coral + green + mustard tulip
  rose:          assetUrl("icon-rose-mixed.png"),               // coral + mustard + green rose
};

/* ---- Full ornament icon library (decorative, color-locked; NOT UI icons) ---- */
export const icons = {
  paisleyJade:     assetUrl("icon-paisley-jade.png"),
  paisleyMustard:  assetUrl("icon-paisley-mustard.png"),
  tulipMustard:    assetUrl("icon-tulip-mustard.png"),
  tulipStem:       assetUrl("icon-tulip-stem.png"),
  flowerCoral:     assetUrl("icon-flower-coral.png"),
  flowerCoralAlt:  assetUrl("icon-flower-coral-alt.png"),
  roseMixed:       assetUrl("icon-rose-mixed.png"),
  flowerCoralMustard: assetUrl("ornament-flower-coral-mustard.png"),
  flowerMustardCoral: assetUrl("ornament-flower-mustard-coral.png"),
  tulipMixed:      assetUrl("ornament-tulip-mixed.png"),
  png: ["03","04","06","08","09","11","12","13","15","16","18"].reduce((m, n) => (m[`icon${n}`] = assetUrl(`icon-${n}.png`), m), {}),
  svg: ["09","10","11","12","13","14","15","16","17"].reduce((m, n) => (m[`icon${n}`] = assetUrl(`icons/icon-${n}.svg`), m), {}),
};

/* ---- Stickers / badges ---- */
export const stickers = {
  followHost:       assetUrl("sticker-follow-host.png"),   // host in niche · be our guest — @eat.kuku
  bird:             assetUrl("sticker-bird.png"),
  birdFlying:       assetUrl("sticker-bird-flying.png"),
  cartoucheKuku:    assetUrl("sticker-cartouche-kuku.png"),
  cartoucheMustard: assetUrl("sticker-cartouche-mustard.png"),
  flowerMustardCoral: assetUrl("sticker-flower-mustard-coral.png"),
  haveYouGoneKuku:  assetUrl("sticker-have-you-gone-kuku.png"),
  herbSpice:        assetUrl("sticker-herb-spice.png"),
  herbSpiceAlt:     assetUrl("sticker-herb-spice-alt.png"),
  mascot:           assetUrl("sticker-mascot.png"),
  tulipCoral:       assetUrl("sticker-tulip-coral.png"),
  svg: [1,2,3,4,5,6,7,8,9].reduce((m, n) => (m[`sticker${n}`] = assetUrl(`stickers/sticker-${n}.svg`), m), {}),
};

/* ---- Pattern & garden sprites (master tile + cut-outs used in motion) ---- */
export const pattern = {
  tile:            assetUrl("pattern/kuku-pattern-tile.png"),
  tileTransparent: assetUrl("pattern/kuku-pattern-tile-transparent.png"),
  vineBand:        assetUrl("pattern/vine-band.png"),
  vineStems:       assetUrl("pattern/vine-stems.png"),
  vine:            assetUrl("pattern/vine.png"),
  birdFlying:      assetUrl("pattern/bird-coral-flying.png"),
  birdPerched:     assetUrl("pattern/bird-coral-perched.png"),
  cupWrap:         assetUrl("pattern/cup-wrap-vine.png"),
  spineMascotEating:   assetUrl("pattern/spine-mascot-eating.png"),   // 616×4312 grid column for slides — run at 154px down the left edge
  spineMascotThumbsup: assetUrl("pattern/spine-mascot-thumbsup.png"),
};

/* ---- Menu-only art ---- */
export const menuArt = {
  swoosh:            assetUrl("menu/swoosh.svg"),
  dove:              assetUrl("menu/dove-abstract.png"),
  glassCucumberMint: assetUrl("menu/glass-cucumber-mint.png"),
  glassOrangeBlossom:assetUrl("menu/glass-orange-blossom.png"),
  lotus:             assetUrl("menu/lotus.png"),
};

/* ---- Locked sticker sheet (kiss-cut, individual art) + protein rounds ---- */
export const stickerSheet = {
  beOurGuest:  assetUrl("stickers/final/01-be-our-guest.png"),
  cartouche:   assetUrl("stickers/final/02-kuku-cartouche.png"),
  followBird:  assetUrl("stickers/final/03-follow-the-bird.png"),
  cantTalk:    assetUrl("stickers/final/04-cant-talk.png"),
  winking:     assetUrl("stickers/final/05-winking-mascot.png"),
  goneKuku:    assetUrl("stickers/final/06-have-you-gone-kuku.png"),
  sipFollow:   assetUrl("stickers/final/07-sip-follow-repeat.png"),
  flowerbed:   assetUrl("stickers/final/08-flowerbed-taste-the-culture.png"),
  marigold:    assetUrl("stickers/final/09-marigold-mini.png"),
  rosette:     assetUrl("stickers/final/10-rosette-mini.png"),
  tulip:       assetUrl("stickers/final/11-tulip-mini.png"),
};
export const proteinRounds = {
  vegan:   assetUrl("print/stickers/protein/KUKU-S3-1-VEGAN-2.25in-PRINT-1200dpi.png"),
  veggie:  assetUrl("print/stickers/protein/KUKU-S3-2-VEGGIE-2.25in-PRINT-1200dpi.png"),
  chicken: assetUrl("print/stickers/protein/KUKU-S3-3-CHICKEN-2.25in-PRINT-1200dpi.png"),
  beef:    assetUrl("print/stickers/protein/KUKU-S3-4-BEEF-2.25in-PRINT-1200dpi.png"),
  lamb:    assetUrl("print/stickers/protein/KUKU-S3-5-LAMB-2.25in-PRINT-1200dpi.png"),
};

/* ---- Approved social series (reference artwork, 1080×1350 / 2:3) ---- */
export const socialSeries = {
  bulgogiHook:        assetUrl("social/bulgogi-7b-01-hook.png"),
  bulgogiReveal:      assetUrl("social/bulgogi-7b-02-the-reveal.png"),
  bulgogiKoreanHalf:  assetUrl("social/bulgogi-7b-03-korean-half.png"),
  bulgogiPersianHalf: assetUrl("social/bulgogi-7b-04-persian-half.png"),
  bulgogiWhy:         assetUrl("social/bulgogi-7b-05-why-we-made-it.png"),
  slushieArch:        assetUrl("social/poster-slushie-arch.png"),
  slushieDiagonal:    assetUrl("social/poster-slushie-diagonal.png"),
};

/* ---- TOND sub-brand ---- */
export const tond = {
  lotus:        assetUrl("tond/ornament-lotus.svg"),
  azadi:        assetUrl("tond/landmark-azadi.png"),
  pomegranate:  assetUrl("tond/ill-pomegranate.png"),
  guajillo:     assetUrl("tond/ill-guajillo.png"),
  spices:       assetUrl("tond/ill-spices.png"),
  iconIran:     assetUrl("tond/icon-iran.png"),
  iconIndia:    assetUrl("tond/icon-india.png"),
  iconLA:       assetUrl("tond/icon-la.png"),
  stickerBoteh: assetUrl("tond/sticker-mascot-boteh.png"),
};

/* ---- Solid Persian shapes in brand colours (for the ornament grid + cartouche accents) ---- */
export const solidShapes = {
  rosetteGuava:    assetUrl("shape-rosette-guava.png"),
  rosetteMustard:  assetUrl("shape-rosette-mustard.png"),
  rosetteJade:     assetUrl("shape-rosette-jade.png"),
  medallionMustard:assetUrl("shape-medallion-mustard.png"),
  medallionJade:   assetUrl("shape-medallion-jade.png"),
  archMustard:     assetUrl("shape-arch-mustard.png"),
  archJade:        assetUrl("shape-arch-jade.png"),
  mihrabMustard:   assetUrl("shape-mihrab-mustard.png"),      // the host niche
  rosetteMustardCoral: assetUrl("shape-rosette-mustard-coral.png"),
  quatrefoilCream: assetUrl("shape-quatrefoil-cream.png"),
};

/* ---- Cartouche mask shapes (white-on-transparent PNG, use as CSS mask-image) ---- */
export const shapes = {
  boteh:      assetUrl("shapes/boteh.png"),
  mihrab:     assetUrl("shapes/mihrab.png"),
  quatrefoil: assetUrl("shapes/quatrefoil.png"),
  rosette:    assetUrl("shapes/rosette.png"),
};

/* ---- Production templates (SVG dielines) ---- */
export const production = {
  standingSignage: assetUrl("standing-signage.svg"),
  packagingSleeve: assetUrl("packaging-sleeve.svg"),
  paperBag:        assetUrl("paper-bag.svg"),
  logoSquare:      assetUrl("logo-square.png"),          // profile pictures / app icons only
};

/* ---- Photography (real KUKU food / team shots) ---- */
export const photos = {
  chefSamovar:      { src: assetUrl("photos/chef-samovar.jpg"),       kind: "scene" },
  dishAdasi:        { src: assetUrl("photos/dish-adasi.jpg"),         kind: "food" },
  dishBeefBowl:     { src: assetUrl("photos/dish-beef-bowl.jpg"),     kind: "food" },
  dishBeefWrap:     { src: assetUrl("photos/dish-beef-wrap.jpg"),     kind: "food" },
  dishChai:         { src: assetUrl("photos/dish-chai.jpg"),          kind: "food" },
  dishChickenWrap:  { src: assetUrl("photos/dish-chicken-wrap.jpg"),  kind: "food" },
  dishMahicheh:     { src: assetUrl("photos/dish-mahicheh.jpg"),      kind: "food" },
  dishMastOKhiar:   { src: assetUrl("photos/dish-mast-o-khiar.jpg"),  kind: "food" },
  dishSholehZard:   { src: assetUrl("photos/dish-sholeh-zard.jpg"),   kind: "food" },
  dishSpread:       { src: assetUrl("photos/dish-spread.jpg"),        kind: "scene" },
  dishTahchinAlt:   { src: assetUrl("photos/dish-tahchin-alt.jpg"),   kind: "food" },
  dishTahchinChicken: { src: assetUrl("photos/dish-tahchin-chicken.jpg"), kind: "food" },
  fesenjan:         { src: assetUrl("photos/fesenjan.jpg"),           kind: "food" },
  mahichehTulips:   { src: assetUrl("photos/mahicheh-tulips.jpg"),    kind: "food" },
  ownersPortrait:   { src: assetUrl("photos/owners-portrait.jpg"),    kind: "portrait" },
  spreadMahicheh:   { src: assetUrl("photos/spread-mahicheh.jpg"),    kind: "scene" },
  tahchinCloseup:   { src: assetUrl("photos/tahchin-closeup.jpg"),    kind: "food" },
  tahchinPlatter:   { src: assetUrl("photos/tahchin-platter.jpg"),    kind: "food" },
  teamClapping:     { src: assetUrl("photos/team-clapping.jpg"),      kind: "scene" },
  teamPasshole:     { src: assetUrl("photos/team-passhole.jpg"),      kind: "scene" },
  teamCounterTulips:{ src: assetUrl("photos/team-counter-tulips.jpg"),kind: "portrait" },
  teamGroupFour:    { src: assetUrl("photos/team-group-four.jpg"),    kind: "portrait" },
  teamPassDuo:      { src: assetUrl("photos/team-pass-duo.jpg"),      kind: "portrait" },
  cateringTableChef:{ src: assetUrl("photos/catering-table-chef.jpg"),kind: "scene" },
  tahchinCupsCandle:{ src: assetUrl("photos/tahchin-cups-candle.jpg"),kind: "food" },
  dishTahchinStand: { src: assetUrl("photos/dish-tahchin-stand.jpg"), kind: "food" },
  bulgogiTahchinCutout: { src: assetUrl("photos/dish-bulgogi-tahchin-cutout.png"), kind: "cutout" }, // transparent, for seams
  bulgogiTahchinCake:   { src: assetUrl("photos/dish-bulgogi-tahchin-cake.jpg"), kind: "food" },
  offerFamilyStyle:     { src: assetUrl("photos/offer-family-style-tahchin.jpg"), kind: "scene" },  // kuku.catering offer cards (3:2)
  offerBoxedBeefKabob:  { src: assetUrl("photos/offer-boxed-beef-kabob.jpg"),     kind: "food" },
  offerSpecialEvents:   { src: assetUrl("photos/offer-special-events-chef.jpg"),  kind: "scene" },
  cafeStorefront:       { src: assetUrl("photos/cafe-storefront.jpg"),            kind: "scene" },  // kukucafe.com "Visit us"
};

/* ---- Web: files the live sites (kukucafe.com, kuku.catering) use, as served ---- */
export const web = {
  navWordmarkJade:  assetUrl("web/nav-wordmark-jade.png"),   // sticky header, 26–29px tall
  ornRosette320:    assetUrl("web/orn-rosette-320.png"),     // hero medallion + strip tiles
  ornDiamond320:    assetUrl("web/orn-diamond-320.png"),
  ornTulipMixed320: assetUrl("web/orn-tulip-mixed-320.png"),
  stripTulipStem:   assetUrl("web/strip-tulip-stem.svg"),    // accent-strip ornaments keep their own inks
  stripBird:        assetUrl("web/strip-bird.svg"),
  stripFlowerPaisley: assetUrl("web/strip-flower-paisley.svg"),
  pressGoogleWhite:   assetUrl("web/press-google-white.png"),   // reviewers' own logos: never recolour or redraw
  pressGoogleReviews: assetUrl("web/press-google-reviews.png"),
  pressYelp:          assetUrl("web/press-yelp.png"),
  pressInfatuation:   assetUrl("web/press-infatuation.png"),
};

/* ---- Ornament ↔ ground pairing matrix (never mustard-on-mustard / green-on-jade) ---- */
export const ORNAMENT_RULES = {
  cream:   { allowed: ["flower-1", "tulip-mixed", "rose"], fallback: "flower-1" },
  white:   { allowed: ["flower-1", "tulip-mixed", "rose"], fallback: "flower-1" },
  jade:    { allowed: ["flower-1"],                        fallback: "flower-1" },
  mustard: { allowed: ["tulip-mixed", "rose"],             fallback: "tulip-mixed" },
};
export function pickOrnament(ground = "cream", requested) {
  const rule = ORNAMENT_RULES[ground] || ORNAMENT_RULES.cream;
  if (requested && rule.allowed.includes(requested)) return requested;
  return rule.fallback;
}

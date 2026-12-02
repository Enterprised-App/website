import fs from "node:fs";
const base = ["Hero", "Collection grid", "Banner", "Testimonials", "FAQ", "Footer"];
const t = (slug,name,tagline,category,bestFor,tags,examples,styles,extra,pop,fonts) => ({
 slug,name,tagline,category,bestFor,tags,exampleProducts:examples,popularity:pop,
 styles:styles.map(([n,bg,ink,accent])=>({name:n,colors:{bg,ink,accent},fonts})),
 sections:[...base,...extra],
 screenshots:[], previewUrl:`https://demo-${slug}.enterprised.app`,
 performance:null, version:"1.0.0", updatedAt:"2026-12-02",
 changelog:[{version:"1.0.0",date:"2026-12-02",note:"First release."}],
});
const themes = [
 t("zari","Zari","Editorial fashion and ethnic wear storefront","Fashion","A seller of sarees, kurtas or streetwear who wants large, editorial pictures.",["Mobile-first","Quick view","Large catalogue"],["Sarees","Kurta sets","Dupattas"],[["Ivory","#fbf6ee","#2a1a14","#9c2a2a"],["Midnight","#14171f","#f1ece4","#d9a441"]],["Lookbook","Size and colour swatches","Quick view"],5,"Plus Jakarta Sans / Inter"),
 t("kora","Kora","Clean, airy skincare and beauty storefront","Beauty","A skincare or cosmetics brand with routines, ingredients and repeat buyers.",["Mobile-first","Single-product","Hindi-ready"],["Serums","Face wash","Hair oil"],[["Cloud","#f7f9f8","#1c2b2a","#2f7d6d"],["Blush","#fbf3f1","#3a2326","#b4506a"]],["Ingredients","Routine builder","Before/after slot","Subscription-ready product page"],4,"Plus Jakarta Sans / Inter"),
 t("masala","Masala","Warm storefront for snacks, sweets and gift boxes","Food","A food brand that ships regionally and sells festive boxes.",["Mobile-first","Hindi-ready","Quick view"],["Pickles","Mithai boxes","Spice blends"],[["Haldi","#fff8e6","#3b2410","#c2410c"],["Chilli","#fff3ee","#32120c","#a3211c"]],["Pincode delivery checker","Festive banner slot","Bundle builder"],3,"Plus Jakarta Sans / Inter"),
 t("diya","Diya","Gallery-style home decor and gifting storefront","Home and gifts","A decor or gifting seller with a few hero products and festival collections.",["Mobile-first","Mega menu"],["Lamps","Wall art","Gift hampers"],[["Sandal","#faf5ee","#2b2118","#8a5a2b"],["Indigo","#f3f5fa","#1b2440","#3550a0"]],["Gifting message","Wishlist","Festival collections","Gallery product page"],2,"Plus Jakarta Sans / Inter"),
 t("tarang","Tarang","Dense, spec-led electronics and gadgets storefront","Electronics","An electronics seller with a large catalogue, specs and warranty questions.",["Large catalogue","Mega menu","Quick view"],["Earbuds","Chargers","Smart watches"],[["Slate","#f4f6f8","#101828","#2563eb"],["Night","#0d1117","#e6edf3","#58a6ff"]],["Spec tables","Comparison tool","EMI badge slot","Warranty block","Dense filters"],1,"Plus Jakarta Sans / Inter"),
];
for (const th of themes) fs.writeFileSync(`content/themes/${th.slug}.json`, JSON.stringify(th,null,2)+"\n");

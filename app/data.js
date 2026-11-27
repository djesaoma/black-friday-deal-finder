const sourcePopsci = { label: "Popular Science Amazon Black Friday deals, updated Nov 24", url: "https://www.popsci.com/gear/amazon-black-friday-deals-2026/" };
const sourcePopsciGear = { label: "Popular Science best Black Friday deals, Nov 25", url: "https://www.popsci.com/gear/best-black-friday-deals-2026/" };
const source9to5 = { label: "9to5Toys AirPods Pro 3 Black Friday report, Nov 26", url: "https://9to5toys.com/2026/11/26/best-black-friday-deal-already-live-airpods-pro-3/" };
const sourceBestBuy = { label: "Best Buy Black Friday product listing, Nov 27", url: "https://www.bestbuy.com/black-friday" };
const sourceHothardware = { label: "HotHardware, Best Buy Black Friday doorbuster, Nov 20", url: "https://hothardware.com/news/best-buy-doorbuster-deals-slash-sony-wh-1000xm5-all-time-low" };
const sourceWalmart = { label: "Walmart product listing, checked Nov 27", url: "https://www.walmart.com/ip/Apple-AirPods-4/11381374703" };
const amazon = id => "https://www.amazon.com/dp/" + id;
// Keep this editorially checked source order stable for the default listing.
const rows = [
  ["ninja-air-fryer-xl","Ninja Air Fryer XL (5.5-quart)","Amazon",89.99,179.99,"Kitchen","STRONG DEAL","Half-price on a well-known 5.5-quart model; the source calls out the 1,750W five-in-one basket.","B08QKTXT1N",sourcePopsci],
  ["bose-soundlink-micro","Bose SoundLink Micro (2nd Gen)","Amazon",79,129,"Audio","STRONG DEAL","A compact waterproof speaker is $50 under the source’s list price, with 12 hours of battery life.","B0FF4RY23S",sourcePopsci],
  ["breville-barista-express","Breville Barista Express espresso machine","Amazon",494.95,699.95,"Kitchen","STRONG DEAL","A grinder-and-brewer bundle is $205 below its listed price; a meaningful cut for a durable machine.","B00CH9QWOU",sourcePopsci],
  ["dyson-v9","Dyson V9 Motorbar cordless vacuum","Amazon",269.95,599.99,"Home","NEW LOW","Popular Science calls this a new $270 low, a $330 drop, and links the exact V9 listing.","B0HGNPTSMT",sourcePopsciGear],
  ["beats-studio-pro","Beats Studio Pro headphones","Amazon",149,299.99,"Audio","STRONG DEAL","The source describes 40-hour noise-cancelling headphones at roughly half their list price.","B0C8PR4W22",sourcePopsci],
  ["lego-forest-animals","LEGO Creator 3-in-1 Forest Animals: Red Fox","Amazon",34.99,49.99,"Toys","STRONG DEAL","A current LEGO set is 30% below the source’s list price, with a real product link.","B0CGY3VF3K",sourcePopsci],
  ["lego-dried-flowers","LEGO Icons Dried Flower Centerpiece","Amazon",34.99,49.99,"Toys","STRONG DEAL","A display set drops $15 from its cited list price; a clean, straightforward discount.","B0BGQLZ921",sourcePopsci],
  ["melissa-doug-easel","Melissa & Doug deluxe magnetic tabletop easel","Amazon",33.99,57.99,"Toys","STRONG DEAL","The source lists this two-sided tabletop easel $24 below list.","B086WNQRC3",sourcePopsci],
  ["dyson-v10","Dyson Cyclone V10 Origin cordless vacuum","Amazon",328.69,479.99,"Home","STRONG DEAL","A named Dyson model is $151 below the source’s listed usual price.","B0GT2D9ZCR",sourcePopsci],
  ["bissell-hydrosteam","Bissell Revolution HydroSteam Pet carpet cleaner","Amazon",299.99,399.99,"Home","ROUTINE SALE","A real $100 cut, though the source frames it as a standard sale rather than a low.","B0BP8GCN87",sourcePopsci],
  ["tineco-s5","Tineco Floor One S5 wet-dry vacuum","Amazon",189.90,349.99,"Home","STRONG DEAL","The source shows this floor cleaner at 46% below its listed price.","B09P2RKRWX",sourcePopsci],
  ["shark-navigator","Shark Navigator Lift-Away upright vacuum","Amazon",169.99,299.99,"Home","STRONG DEAL","A familiar upright vacuum is $130 under its quoted list price.","B08TT4YHG1",sourcePopsci],
  ["hoover-cleanslate","Hoover CleanSlate XL portable carpet cleaner bundle","Amazon",99.99,159.99,"Home","STRONG DEAL","A portable cleaner drops below $100 with a $60 source-cited saving.","B0F2JB6XWM",sourcePopsci],
  ["dyson-airwrap","Dyson Airwrap i.d. multi-styler set","Amazon",499.99,709.99,"Beauty","STRONG DEAL","The source lists the connected styler $210 under list, a substantial cut.","B0GQD9Y72Z",sourcePopsci],
  ["dyson-airstrait","Dyson Airstrait straightener (Plum and Copper)","Amazon",399,499.99,"Beauty","ROUTINE SALE","A $100 cut on a premium tool, but only 20% off the listed usual price.","B0HDW41TZ7",sourcePopsci],
  ["dyson-supersonic","Dyson Supersonic Nural hair dryer","Amazon",349.99,449.99,"Beauty","ROUTINE SALE","The source documents a clean $100 reduction; the price is not labelled a low.","B0HDVZK5KP",sourcePopsci],
  ["blueair-211","Blueair Blue Pure 211i Max air purifier","Amazon",199.99,349.99,"Home","STRONG DEAL","Large-room HEPA filtration is $150 below list, with the source citing its 3,235 sq ft/hr spec.","B0BN2MGV5H",sourcePopsci],
  ["coway-mighty","Coway Airmega AP-1512HH Mighty air purifier","Amazon",143.99,229.99,"Home","STRONG DEAL","The source gives an exact $86 saving and names the model’s room coverage.","B01728NLRG",sourcePopsci],
  ["casper-pillow","Casper Original Pillow 2-pack (King)","Amazon",119.99,171,"Home","ROUTINE SALE","A two-pack is $51 below the cited list price; a useful but ordinary home markdown.","B08NWHFKNJ",sourcePopsci],
  ["ooni-koda","Ooni Koda 2 propane pizza oven","Amazon",399.16,498.95,"Kitchen","ROUTINE SALE","A current model is $99.79 under its listed price, a modest 20% cut.","B0HF7JX3R6",sourcePopsci],
  ["traeger-pro22","Traeger Pro 22 pellet grill","Amazon",389,549.95,"Kitchen","STRONG DEAL","The source shows a $160.95 cut on a full-size pellet grill.","B07GLK1NC2",sourcePopsci],
  ["osprey-farpoint","Osprey Farpoint 70L travel backpack","Amazon",194.95,275,"Travel","STRONG DEAL","A large travel pack is $80 under its cited usual price.","B0FGXY7GKZ",sourcePopsci],

  ["dji-pocket-3","DJI Osmo Pocket 3 Creator Combo","Amazon",466,629,"Cameras","STRONG DEAL","The Creator Combo includes a wireless mic and is $163 below list.","B0CG19FGQ5",sourcePopsciGear],

  ["roku-qled","Roku 50-inch Select Series QLED TV","Amazon",199.99,299.99,"TV","STRONG DEAL","A 50-inch QLED drops to under $200 with $100 off the source’s list price.","B0FXZ5GVBB",sourcePopsci],
  ["pixel-buds","Google Pixel Buds Pro 2","Amazon",167,229,"Audio","STRONG DEAL","The source lists Google’s ANC earbuds $62 under list.","B0D79ND3N7",sourcePopsci],
  ["apple-watch-se3","Apple Watch SE 3 GPS (40mm)","Amazon",179,249,"Wearables","NEW LOW","9to5Toys calls this current-gen watch an all-time Black Friday low at $179.","B0HJ9ZNRKT",source9to5],
  ["lg-ultragear","LG 27-inch UltraGear QHD IPS gaming monitor","Amazon",229.49,449.99,"Gaming","STRONG DEAL","A 300Hz IPS gaming monitor is nearly half off with the exact model linked by the source.","B0FLLKBNY7",sourcePopsciGear],
  ["instant-pot-pro","Instant Pot Pro 6-quart 10-in-1 pressure cooker","Amazon",99.99,169.99,"Kitchen","STRONG DEAL","A multi-function pressure cooker is $70 below its cited usual price.","B08PQ2KWHS",sourcePopsciGear],
  ["logitech-g305","Logitech G305 Lightspeed wireless gaming mouse","Amazon",27.99,59.99,"Gaming","STRONG DEAL","The source lists the well-known wireless mouse at more than half off.","B08SYJ32T3",sourcePopsci],
  ["sony-xm5-bestbuy","Sony WH-1000XM5 headphones (Black)","Best Buy",169.99,398,"Audio","NEW LOW","HotHardware reports this as the lowest price it has seen; Best Buy lists $169.99 against a $398 comparable value.","J7XSRH5CXG",sourceHothardware],
  ["airpods-pro-3-bestbuy","Apple AirPods Pro 3","Best Buy",149.99,249.99,"Audio","STRONG DEAL","Best Buy’s current doorbuster takes $100 off the $249.99 comparable value.","JJGCQLYK5F",sourceBestBuy],
  ["macbook-air-m5-bestbuy","Apple MacBook Air 13-inch M5 (16GB / 512GB)","Best Buy",999,1299,"Computers","STRONG DEAL","Best Buy lists this exact M5 configuration $300 below its $1,299 comparable value.","JJGCQLK8RP",sourceBestBuy],
  ["switch-2-bundle-bestbuy","Nintendo Switch 2 + Mario Kart World Bundle","Best Buy",499.99,549.99,"Gaming","ROUTINE SALE","The current bundle includes a three-month online membership; Best Buy shows $50 off a $549.99 value.","J7GSL57WWG",sourceBestBuy],
  ["airpods-4-walmart","Apple AirPods 4","Walmart",89,129.99,"Audio","ROUTINE SALE","Walmart’s live product listing shows a $40.99 reduction; a straightforward 32% markdown.","11381374703",sourceWalmart]
];
export const deals = rows.map(([id,name,store,salePrice,usualPrice,category,verdict,evidence,asin,source]) => {
  const rawDiscount = (usualPrice - salePrice) / usualPrice;
  const discount = Math.round(rawDiscount * 100);
  // Preserve source-backed lows; apply the documented discount rule to other entries.
  const checkedVerdict = verdict === "NEW LOW" ? verdict : store === "Amazon" && rawDiscount >= 0.4 ? "STRONG DEAL" : "ROUTINE SALE";
  const storeUrl = store === "Best Buy" ? "https://www.bestbuy.com/product/" + (id === "sony-xm5-bestbuy" ? "sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-black/J7XSRH5CXG" : id === "airpods-pro-3-bestbuy" ? "apple-airpods-pro-3-wireless-active-noise-cancelling-earbuds-with-heart-rate-sensing-feature-white/JJGCQLYK5F" : id === "macbook-air-m5-bestbuy" ? "apple-macbook-air-13-inch-laptop-m5-chip-with-10-core-cpu-and-8-core-gpu-16gb-memory-512gb-ssd-sky-blue/JJGCQLK8RP" : "switch-2-mario-kart-world-bundle/J7GSL57WWG") : store === "Walmart" ? "https://www.walmart.com/ip/Apple-AirPods-4/11381374703" : amazon(asin);
  const sourceUrl = store === "Amazon" ? source.url : id === "sony-xm5-bestbuy" ? source.url : storeUrl;
  return {
    id,name,store,salePrice,usualPrice,discount,category,verdict: checkedVerdict,evidence,
    priceHistory: checkedVerdict === "NEW LOW" ? "The reporting source calls this a new or all-time low." + (store === "Amazon" ? " Amazon’s list-price notice cites purchase or offer history from the past 90 days, but says that value may not reflect the prevailing market price." : "") : store === "Amazon" ? "Amazon’s list-price notice cites purchase or offer history from the past 90 days, but says that value may not reflect the prevailing market price. No price chart was provided." : "The retailer shows a comparison price, but no longer-term market-price history was provided.",
    storeUrl, sourceLabel: source.label, sourceUrl, checkedAt: "2026-11-27",
    compareId: id === "dyson-v9" ? "shark-navigator" : null
  };
});
export const verdictRank = { "NEW LOW": 0, "STRONG DEAL": 1, "ROUTINE SALE": 2, "INFLATED": 3 };
export const categories = [...new Set(deals.map(d => d.category))].sort();
export const stores = [...new Set(deals.map(d => d.store))].sort();

/* =========================================================
   KMA RANCH — site data
   This is the ONE file to edit for weekly updates.
   You can edit it from your phone on GitHub: open the file,
   tap the pencil icon, change the text, tap "Commit changes".
   Status values: "now" (green), "limited" (gold), "soon" (clay).
   ========================================================= */

window.KMA = window.KMA || {};

/* ---------- On the Ranch Today board (Home page) ---------- */
KMA.updated = "Updated [Saturday, Dec 13] by [name]";

KMA.today = [
  { name: "Farm eggs", detail: "By the dozen, [price]", status: "now" },
  { name: "Raw wildflower honey", detail: "1 lb jar, [price]", status: "now" },
  { name: "Goat milk soap", detail: "4 scents, [price] a bar", status: "now" },
  { name: "Beeswax blocks", detail: "By the ounce, [price]", status: "now" },
  { name: "Fall hog shares", detail: "Deposits open, [deposit]", status: "limited", link: "shares.html" },
  { name: "Dried herb and pepper rubs", detail: "Small batch, [price]", status: "limited" },
  { name: "Oyster mushrooms", detail: "Friday harvest, [price]", status: "limited" },
  { name: "Deer processing", detail: "Opens with deer season", status: "soon", link: "shares.html#deer" },
  { name: "Muscadine harvest", detail: "Late summer", status: "soon" },
  { name: "Orchard fruit", detail: "Trees in year two", status: "soon" }
];

/* ---------- Closed loop stations ----------
   "full" = Our Story page (8 stations), "short" = Home page (4). */
KMA.loop = {
  short: [
    { id: "pollinate", label: "Pollinate", icon: "bee",
      caption: "3 hives work the muscadines, young fruit trees and garden." },
    { id: "craft", label: "Craft", icon: "soap",
      caption: "Honey, beeswax, goat milk and herbs become soaps, salves and seasonings." },
    { id: "feed", label: "Feed", icon: "pig",
      caption: "Dairy whey and garden trimmings feed 8 hogs and 100 hens." },
    { id: "enrich", label: "Enrich", icon: "sprout",
      caption: "Composted bedding goes back to the garden and the mushroom logs." }
  ],
  full: [
    { id: "soil", label: "Sun & soil", icon: "sun",
      takes: "Compost, manure, spent mushroom blocks",
      gives: "Grass, garden crops, herbs, peppers",
      buy: "Vegetables, spring starts, seed packets", store: "garden" },
    { id: "bees", label: "Bees", icon: "bee",
      takes: "Nectar and pollen from farm blooms",
      gives: "Pollination, honey, wax, propolis",
      buy: "Honey, comb honey, beeswax, candles", store: "apothecary" },
    { id: "vines", label: "Vines & orchard", icon: "grapes",
      takes: "Pollination, compost",
      gives: "Muscadines, grapes, fruit, pruning cuttings",
      buy: "Fresh muscadines, jelly, grapevine wreaths", store: "garden" },
    { id: "goats", label: "Goats", icon: "goat",
      takes: "Pasture, brush, hay",
      gives: "Milk, kids, manure, brush clearing",
      buy: "Soap, body butter, breeding stock, goat shares", store: "apothecary" },
    { id: "cow", label: "Dairy cow", icon: "cow",
      takes: "Pasture, hay",
      gives: "Milk, cream, whey, a calf each year",
      buy: "Pet-labeled milk now; butter and cheese once licensed", store: "creamery" },
    { id: "kitchen", label: "Kitchen", icon: "soap",
      takes: "Milk, honey, wax, herbs, lard",
      gives: "Soaps, salves, rubs, cheeses, plus whey and scraps",
      buy: "Apothecary goods, rubs and seasonings", store: "apothecary" },
    { id: "hogs", label: "Hogs & hens", icon: "pig",
      takes: "Whey, garden trimmings, kitchen scraps",
      gives: "Pork, eggs, rooted-up ground, rich bedding",
      buy: "Pork shares, farm eggs", store: "smokehouse" },
    { id: "compost", label: "Compost & fungi", icon: "mushroom",
      takes: "Bedding, manure, logs, straw",
      gives: "Mushrooms, finished compost for the soil",
      buy: "Oyster and shiitake mushrooms, grow kits, bagged compost", store: "garden" }
  ]
};

/* ---------- Farm Store products ----------
   store: creamery | apothecary | smokehouse | garden
   img: file name in /images (optional). */
KMA.products = [
  { store: "creamery", name: "Farm eggs", size: "Dozen, 18-pack or 30-egg flat", price: "[price]", status: "now", desc: "From 100 free-ranging hens. Candled and kept cold." },
  { store: "creamery", name: "Whole cow milk (for animals)", size: "Half gallon or gallon glass jar", price: "[price] + jar deposit", status: "now", desc: "Cream-top raw milk sold for pet and livestock use only." },
  { store: "creamery", name: "Raw goat milk (for animals)", size: "Quart or half gallon jar", price: "[price]", status: "now", desc: "Rich Nigerian Dwarf and Nubian milk, labeled for animal use." },
  { store: "creamery", name: "Started pullets", size: "16 to 20 weeks old", price: "[price]", status: "soon", desc: "Raised past the brooder stage and nearly ready to lay." },
  { store: "creamery", name: "Butter and ghee", size: "Small batch", price: "", status: "soon", desc: "Churned from our cow's cream once our dairy license is in place." },
  { store: "creamery", name: "Chevre and marinated feta", size: "Small batch", price: "", status: "soon", desc: "Beginner-friendly goat cheeses we're learning now." },

  { store: "apothecary", name: "Raw wildflower honey", size: "1 lb jar", price: "[price]", status: "now", desc: "Strained, never heated, from our three hives." },
  { store: "apothecary", name: "Comb honey", size: "Cut square", price: "[price]", status: "limited", desc: "Honey still sealed in its wax, cut straight from the frame." },
  { store: "apothecary", name: "Goat milk soap", size: "4 oz bar", price: "[price]", status: "now", desc: "Oatmeal honey, pine and cedarwood, charcoal, or seasonal herb." },
  { store: "apothecary", name: "Beeswax blocks", size: "By the ounce", price: "[price]", status: "now", desc: "Filtered wax for woodworking, leather and DIY candles." },
  { store: "apothecary", name: "Whipped body butter", size: "4 oz jar", price: "[price]", status: "soon", desc: "Goat milk, our beeswax and rendered lard." },
  { store: "apothecary", name: "Working-hands salve", size: "2 oz tin", price: "[price]", status: "soon", desc: "Beeswax with garden calendula and comfrey." },
  { store: "apothecary", name: "Creamed honey", size: "8 oz jar", price: "[price]", status: "soon", desc: "Spreads like butter, no drips." },
  { store: "apothecary", name: "Beeswax taper candles", size: "Pair", price: "[price]", status: "soon", desc: "Hand-dipped in our own wax." },

  { store: "smokehouse", name: "Half hog share", size: "About [X] lb take-home", price: "[deposit] deposit", status: "limited", desc: "You buy the live hog; we deliver it to a licensed processor.", link: "shares.html" },
  { store: "smokehouse", name: "Whole hog share", size: "About [X] lb take-home", price: "[deposit] deposit", status: "limited", desc: "Split it with a friend or fill a chest freezer.", link: "shares.html" },
  { store: "smokehouse", name: "Goat share", size: "Whole goat", price: "[deposit] deposit", status: "limited", desc: "Lean, mild chevon from our own herd.", link: "shares.html" },
  { store: "smokehouse", name: "Deer processing", size: "Per deer", price: "[price]", status: "soon", desc: "Cut, wrap, and pork-blended burger and sausage.", link: "shares.html#deer" },
  { store: "smokehouse", name: "Pork and venison BBQ rub", size: "4 oz jar", price: "[price]", status: "soon", desc: "Our own smoked peppers, garlic and herbs." },

  { store: "garden", name: "Oyster mushrooms", size: "8 oz", price: "[price]", status: "limited", desc: "Blue and pearl oysters, picked the morning of pickup." },
  { store: "garden", name: "Fresh vegetables", size: "Varies by week", price: "[price]", status: "now", desc: "Whatever the garden gives this week." },
  { store: "garden", name: "Grapevine wreath", size: "14 or 18 in", price: "[price]", status: "now", desc: "Twisted by hand from winter vine prunings." },
  { store: "garden", name: "Bagged compost", size: "1 cubic ft", price: "[price]", status: "now", desc: "Aged goat and chicken bedding." },
  { store: "garden", name: "Muscadine jelly", size: "8 oz jar", price: "[price]", status: "soon", desc: "Classic Southern jelly from our vine row." },
  { store: "garden", name: "Fresh muscadines", size: "Quart or peck", price: "[price]", status: "soon", desc: "Late summer into fall." },
  { store: "garden", name: "Shiitake grow kit", size: "Countertop block", price: "[price]", status: "soon", desc: "Grow your own at home." },
  { store: "garden", name: "Spring vegetable starts", size: "4-pack", price: "[price]", status: "soon", desc: "Heirloom tomatoes, peppers and herbs." }
];

/* ---------- Bloom calendar (Bees page) ----------
   flow: low | build | main | winter */
KMA.bloom = [
  { m: "Jan", flow: "winter", note: "Bees cluster in the hive. We leave them alone." },
  { m: "Feb", flow: "low", note: "Red maple and early weeds. Queen starts laying again." },
  { m: "Mar", flow: "build", note: "Fruit tree blossoms and dandelion. Colonies grow fast." },
  { m: "Apr", flow: "main", note: "Clover, blackberry and privet. Main honey flow begins." },
  { m: "May", flow: "main", note: "Peak flow. Spring honey pull at the end of the month." },
  { m: "Jun", flow: "main", note: "Muscadine and grape bloom on our vine row." },
  { m: "Jul", flow: "low", note: "Summer dearth. Garden vegetables keep them busy." },
  { m: "Aug", flow: "low", note: "Hot and dry. We check water every day." },
  { m: "Sep", flow: "build", note: "Goldenrod starts. Bees build winter stores." },
  { m: "Oct", flow: "build", note: "Aster and late goldenrod. Last light honey pull, if any." },
  { m: "Nov", flow: "low", note: "Foraging slows. We heft hives to judge stores." },
  { m: "Dec", flow: "winter", note: "Winter cluster. Quick checks only." }
];

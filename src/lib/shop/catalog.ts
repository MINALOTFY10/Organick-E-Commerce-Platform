/**
 * Demo catalog shared by all six designs.
 *
 * Photos are the shop's own. Names, sizes and prices are demo values written for
 * the previews: they are believable, but they are not real market prices.
 */

import type { Text } from "./lang";

export type CategoryId = "bakery" | "dairy" | "fruit" | "vegetables" | "meat" | "pantry" | "drinks" | "frozen";
export type Moment = "morning" | "noon" | "evening" | "night";

export interface Product {
  slug: string;
  name: Text;
  size: Text;
  price: number;
  /** Price before the offer. */
  was?: number;
  category: CategoryId;
  moments: Moment[];
  about: Text;
  /** Path on the shop's Cloudinary account. */
  photo: string;
}

export const CATEGORIES: { id: CategoryId; name: Text }[] = [
  { id: "bakery", name: { en: "Bakery", ar: "مخبوزات" } },
  { id: "dairy", name: { en: "Dairy and eggs", ar: "ألبان وبيض" } },
  { id: "fruit", name: { en: "Fruit", ar: "فاكهة" } },
  { id: "vegetables", name: { en: "Vegetables", ar: "خضار" } },
  { id: "pantry", name: { en: "Pantry", ar: "بقالة" } },
  { id: "meat", name: { en: "Meat and fish", ar: "لحوم وأسماك" } },
  { id: "drinks", name: { en: "Drinks", ar: "مشروبات" } },
  { id: "frozen", name: { en: "Frozen", ar: "مجمدات" } },
];

const KG: Text = { en: "1 kg", ar: "١ كجم" };
const G500: Text = { en: "500 g", ar: "٥٠٠ جم" };

export const PRODUCTS: Product[] = [
  {
    slug: "whole-wheat-bread", name: { en: "Whole wheat bread", ar: "عيش قمح كامل" }, size: { en: "600 g loaf", ar: "رغيف ٦٠٠ جم" },
    price: 45, category: "bakery", moments: ["morning", "noon"],
    about: { en: "A round loaf with a firm crust and a soft middle. Toasts well for three days.", ar: "رغيف مدور بقشرة متماسكة وقلب طري. يتحمص كويس لحد تلات أيام." },
    photo: "v1767620694/20-_Whole_Wheat_Bread_uomat1.jpg",
  },
  {
    slug: "cardamom-rusk", name: { en: "Cardamom rusk", ar: "بقسماط بالحبهان" }, size: { en: "350 g", ar: "٣٥٠ جم" },
    price: 38, category: "bakery", moments: ["morning", "evening"],
    about: { en: "Baked twice until crisp. Made for dipping in milky tea.", ar: "مخبوز مرتين لحد ما يقرمش. معمول عشان يتغمس في الشاي بلبن." },
    photo: "v1767620690/8-_Cardamom_Rusk_Toast_jsg1it.png",
  },
  {
    slug: "fresh-cow-milk", name: { en: "Fresh cow milk", ar: "لبن بقري طازة" }, size: { en: "1 litre", ar: "١ لتر" },
    price: 48, category: "dairy", moments: ["morning"],
    about: { en: "Full cream milk. Keep it cold and finish it within three days of opening.", ar: "لبن كامل الدسم. احفظه في التلاجة واستخدمه خلال تلات أيام من فتحه." },
    photo: "v1767620696/23-_Fresh_Cow_Milk_1L_kuywsw.jpg",
  },
  {
    slug: "free-range-eggs", name: { en: "Free range eggs", ar: "بيض بلدي" }, size: { en: "12 eggs", ar: "١٢ بيضة" },
    price: 90, was: 105, category: "dairy", moments: ["morning"],
    about: { en: "Brown eggs with deep yellow yolks. A dozen in a carton.", ar: "بيض بني بصفار غامق. دستة في الكرتونة." },
    photo: "v1767620691/7-_Free_Range_Eggs_12_pcs_cf3ilv.png",
  },
  {
    slug: "natural-yogurt", name: { en: "Natural yogurt", ar: "زبادي طبيعي" }, size: { en: "170 g cup", ar: "كوب ١٧٠ جم" },
    price: 14, category: "dairy", moments: ["morning", "night"],
    about: { en: "Plain set yogurt with nothing added. Good with honey and fruit.", ar: "زبادي سادة من غير أي إضافات. حلو مع العسل والفاكهة." },
    photo: "v1767620695/24-_Natural_Yogurt_Cup_mltcr2.jpg",
  },
  {
    slug: "cheddar-block", name: { en: "Cheddar block", ar: "جبنة شيدر" }, size: { en: "200 g", ar: "٢٠٠ جم" },
    price: 85, category: "dairy", moments: ["morning", "evening"],
    about: { en: "Medium cheddar in one piece. Slice it, grate it or melt it.", ar: "شيدر متوسط قطعة واحدة. قطعه أو ابشره أو سيحه." },
    photo: "v1767620713/47-_Cheddar_Cheese_Block_frxg8e.jpg",
  },
  {
    slug: "unsalted-butter", name: { en: "Unsalted butter", ar: "زبدة غير مملحة" }, size: { en: "200 g", ar: "٢٠٠ جم" },
    price: 92, category: "dairy", moments: ["morning"],
    about: { en: "Creamy butter for toast and baking.", ar: "زبدة كريمي للتوست والخبيز." },
    photo: "v1767620713/46-_Unsalted_Butter_pr2q4q.jpg",
  },
  {
    slug: "bananas", name: { en: "Bananas", ar: "موز" }, size: KG,
    price: 38, category: "fruit", moments: ["morning", "noon"],
    about: { en: "Picked slightly firm so they ripen on your counter.", ar: "متقطف وهو ناشف شوية عشان يستوي عندك." },
    photo: "v1767620690/2-_Cavendish_Bananas_sqfopf.png",
  },
  {
    slug: "oranges", name: { en: "Oranges", ar: "برتقال" }, size: KG,
    price: 25, category: "fruit", moments: ["morning"],
    about: { en: "Thin skinned and full of juice. About five in a kilo.", ar: "قشرته رفيعة ومليان عصير. حوالي خمسة في الكيلو." },
    photo: "v1767620697/31-_Valencia_Oranges_b86pnu.jpg",
  },
  {
    slug: "mangoes", name: { en: "Mangoes", ar: "مانجو" }, size: KG,
    price: 75, was: 90, category: "fruit", moments: ["noon", "night"],
    about: { en: "Sweet, smooth and ready to eat. Two or three in a kilo.", ar: "مسكرة وناعمة وجاهزة للأكل. حبتين أو تلاتة في الكيلو." },
    photo: "v1767620697/33-_Alphonso_Mangoes_qyww08.jpg",
  },
  {
    slug: "strawberries", name: { en: "Strawberries", ar: "فراولة" }, size: G500,
    price: 45, category: "fruit", moments: ["morning", "night"],
    about: { en: "Ripe red berries in a tray. Wash them just before eating.", ar: "فراولة حمرا مستوية في طبق. اغسلها قبل الأكل على طول." },
    photo: "v1767620694/18-_Strawberry_Box_bcqg6f.jpg",
  },
  {
    slug: "pomegranates", name: { en: "Pomegranates", ar: "رمان" }, size: KG,
    price: 45, category: "fruit", moments: ["noon"],
    about: { en: "Heavy fruit with dark, sweet seeds.", ar: "حباته تقيلة وبذوره غامقة ومسكرة." },
    photo: "v1767620723/56-_Red_Pomegranates_wndeyn.jpg",
  },
  {
    slug: "watermelon", name: { en: "Watermelon", ar: "بطيخ" }, size: { en: "about 5 kg", ar: "حوالي ٥ كجم" },
    price: 90, category: "fruit", moments: ["noon", "night"],
    about: { en: "One whole melon, chosen for a deep hollow sound.", ar: "بطيخة كاملة، مختارينها على صوتها." },
    photo: "v1767620697/32-_Watermelon_Whole_m9h61y.jpg",
  },
  {
    slug: "medjool-dates", name: { en: "Medjool dates", ar: "بلح مجدول" }, size: G500,
    price: 110, category: "fruit", moments: ["evening", "night"],
    about: { en: "Large, soft dates with a caramel taste.", ar: "بلح كبير وطري بطعم الكراميل." },
    photo: "v1767620723/57-_Medjool_Dates_kboro0.jpg",
  },
  {
    slug: "tomatoes", name: { en: "Tomatoes", ar: "طماطم" }, size: KG,
    price: 20, category: "vegetables", moments: ["morning", "noon"],
    about: { en: "Red and firm, on the vine. For salad or sauce.", ar: "حمرا ومتماسكة بالعنقود. للسلطة أو الصلصة." },
    photo: "v1767620691/4-_Roma_Tomatoes_nsqyln.png",
  },
  {
    slug: "cucumbers", name: { en: "Cucumbers", ar: "خيار" }, size: KG,
    price: 22, category: "vegetables", moments: ["morning", "noon"],
    about: { en: "Crisp and cool, with thin skin you do not need to peel.", ar: "مقرمش وقشرته رفيعة مش محتاج تتقشر." },
    photo: "v1767620698/38-_English_Cucumbers_jouite.jpg",
  },
  {
    slug: "potatoes", name: { en: "Potatoes", ar: "بطاطس" }, size: KG,
    price: 18, category: "vegetables", moments: ["noon", "evening"],
    about: { en: "Good for frying, roasting and mashing.", ar: "تنفع للتحمير والفرن والبيوريه." },
    photo: "v1767620698/35-_White_Potatoes_aopn0h.jpg",
  },
  {
    slug: "red-onions", name: { en: "Red onions", ar: "بصل أحمر" }, size: KG,
    price: 20, category: "vegetables", moments: ["noon"],
    about: { en: "Mild enough to eat raw, sweet when cooked.", ar: "طعمه خفيف ني، ومسكر لما يتطبخ." },
    photo: "v1767620692/14-_Red_Onions_lxn9mg.jpg",
  },
  {
    slug: "bell-peppers", name: { en: "Bell pepper mix", ar: "فلفل ألوان" }, size: G500,
    price: 35, was: 42, category: "vegetables", moments: ["noon", "evening"],
    about: { en: "Red and yellow peppers, thick and sweet.", ar: "فلفل أحمر وأصفر، سميك ومسكر." },
    photo: "v1767620697/36-_Bell_Pepper_Mix_v7nqmj.jpg",
  },
  {
    slug: "garlic", name: { en: "Garlic", ar: "توم" }, size: { en: "250 g", ar: "٢٥٠ جم" },
    price: 30, category: "vegetables", moments: ["noon"],
    about: { en: "Dry, tight bulbs that keep for weeks.", ar: "روس ناشفة ومقفولة بتقعد أسابيع." },
    photo: "v1767620697/34-_Garlic_Bulbs_d2wjdr.jpg",
  },
  {
    slug: "forest-honey", name: { en: "Raw honey", ar: "عسل نحل خام" }, size: G500,
    price: 160, category: "pantry", moments: ["morning", "night"],
    about: { en: "Thick, dark honey. It may set in winter: warm the jar in water.", ar: "عسل تقيل وغامق. ممكن يجمد في الشتا: دفي البرطمان في مية." },
    photo: "v1767620694/22-_Raw_Forest_Honey_500g_gxpdqw.jpg",
  },
  {
    slug: "strawberry-jam", name: { en: "Strawberry jam", ar: "مربى فراولة" }, size: { en: "350 g", ar: "٣٥٠ جم" },
    price: 65, category: "pantry", moments: ["morning"],
    about: { en: "Whole pieces of fruit in a jam that is not too sweet.", ar: "قطع فراولة كاملة في مربى مش مسكرة زيادة." },
    photo: "v1767620713/41-_Strawberry_Jam_Jar_wouofd.jpg",
  },
  {
    slug: "peanut-butter", name: { en: "Crunchy peanut butter", ar: "زبدة فول سوداني" }, size: { en: "340 g", ar: "٣٤٠ جم" },
    price: 110, was: 130, category: "pantry", moments: ["morning", "evening"],
    about: { en: "Roasted peanuts with small crunchy pieces. Stir before use.", ar: "فول سوداني محمص بقطع مقرمشة. قلبها قبل الاستخدام." },
    photo: "v1767620698/40-_Peanut_Butter_Crunchy_qo19ah.jpg",
  },
  {
    slug: "rolled-oats", name: { en: "Rolled oats", ar: "شوفان" }, size: G500,
    price: 70, category: "pantry", moments: ["morning"],
    about: { en: "Cooks in five minutes with milk or water.", ar: "بيستوي في خمس دقايق بلبن أو مية." },
    photo: "v1767620697/28-_Rolled_Oats_lrrnuq.jpg",
  },
  {
    slug: "penne-pasta", name: { en: "Penne pasta", ar: "مكرونة قلم" }, size: { en: "400 g", ar: "٤٠٠ جم" },
    price: 28, category: "pantry", moments: ["noon", "evening"],
    about: { en: "Holds sauce well. Ready in eleven minutes.", ar: "بتمسك الصوص كويس. جاهزة في ١١ دقيقة." },
    photo: "v1767620724/59-_Italian_Penne_Pasta_r3zuq1.jpg",
  },
  {
    slug: "olive-oil", name: { en: "Extra virgin olive oil", ar: "زيت زيتون بكر" }, size: { en: "1 litre", ar: "١ لتر" },
    price: 390, category: "pantry", moments: ["morning", "noon"],
    about: { en: "Green and peppery. Best on salad, foul and white cheese.", ar: "أخضر وطعمه حراق شوية. أحلى حاجة على السلطة والفول والجبنة البيضا." },
    photo: "v1767620694/21-_Extra_Virgin_Olive_Oil_1L_pf5hmk.jpg",
  },
  {
    slug: "whole-chicken", name: { en: "Whole chicken", ar: "فرخة كاملة" }, size: { en: "about 1.2 kg", ar: "حوالي ١٫٢ كجم" },
    price: 165, category: "meat", moments: ["noon"],
    about: { en: "Cleaned, chilled and ready for the oven.", ar: "متنضفة ومبردة وجاهزة للفرن." },
    photo: "v1767620724/55-_Whole_Chicken_ugbsle.jpg",
  },
  {
    slug: "chicken-breast", name: { en: "Chicken breast", ar: "صدور فراخ" }, size: KG,
    price: 230, category: "meat", moments: ["noon", "evening"],
    about: { en: "Boneless fillets, trimmed and chilled.", ar: "فيليه من غير عضم، متنضف ومبرد." },
    photo: "v1767620695/25-_Chicken_Breast_Fillet_gop8cg.jpg",
  },
  {
    slug: "salmon-fillet", name: { en: "Salmon fillet", ar: "فيليه سلمون" }, size: G500,
    price: 620, category: "meat", moments: ["evening"],
    about: { en: "Skin on, bones out. Cook it the day it arrives.", ar: "بالجلد ومن غير شوك. اطبخه في نفس يوم وصوله." },
    photo: "v1767620695/26-_Atlantic_Salmon_Fillet_zmilir.jpg",
  },
  {
    slug: "black-tea", name: { en: "Black tea", ar: "شاي أسود" }, size: { en: "250 g loose leaf", ar: "٢٥٠ جم فرط" },
    price: 75, category: "drinks", moments: ["morning", "evening"],
    about: { en: "Strong loose leaf tea that stands up to milk and mint.", ar: "شاي فرط تقيل يستحمل اللبن والنعناع." },
    photo: "v1767620713/42-_Assam_Black_Tea_pz5isa.jpg",
  },
  {
    slug: "mineral-water", name: { en: "Mineral water", ar: "مية معدنية" }, size: { en: "1.5 litres", ar: "١٫٥ لتر" },
    price: 12, category: "drinks", moments: ["noon", "night"],
    about: { en: "One large bottle.", ar: "إزازة كبيرة." },
    photo: "v1767620714/45-_Mineral_Water_1.5L_kabv9x.jpg",
  },
  {
    slug: "green-peas", name: { en: "Green peas", ar: "بسلة خضرا" }, size: { en: "400 g", ar: "٤٠٠ جم" },
    price: 32, category: "frozen", moments: ["noon", "evening"],
    about: { en: "Frozen soon after picking. Straight from the bag to the pot.", ar: "متجمدة بعد القطف على طول. من الكيس للحلة." },
    photo: "v1767620714/49-_Frozen_Green_Peas_oicnf4.jpg",
  },
  {
    slug: "vanilla-ice-cream", name: { en: "Vanilla ice cream", ar: "آيس كريم فانيليا" }, size: { en: "500 ml", ar: "٥٠٠ مل" },
    price: 95, was: 115, category: "frozen", moments: ["night"],
    about: { en: "Smooth vanilla in a tub for four, or for one.", ar: "فانيليا ناعمة في علبة تكفي أربعة، أو واحد." },
    photo: "v1767620714/48-_Vanilla_Ice_Cream_Tub_wgvyha.jpg",
  },
];

export const findProduct = (slug: string) => PRODUCTS.find((product) => product.slug === slug);
export const inCategory = (id: CategoryId) => PRODUCTS.filter((product) => product.category === id);
export const forMoment = (moment: Moment) => PRODUCTS.filter((product) => product.moments.includes(moment));
export const onOffer = () => PRODUCTS.filter((product) => product.was);
export const categoryName = (id: CategoryId) => CATEGORIES.find((category) => category.id === id)!.name;

/** Same category first, then items bought at the same time of day. */
export function relatedTo(product: Product, count: number): Product[] {
  const others = PRODUCTS.filter((other) => other.slug !== product.slug);
  const close = others.filter((other) => other.category === product.category);
  const sameTime = others.filter(
    (other) => other.category !== product.category && other.moments.some((moment) => product.moments.includes(moment)),
  );
  return [...close, ...sameTime].slice(0, count);
}

const pick = (...slugs: string[]) => slugs.map((slug) => findProduct(slug)!);
export const BREAKFAST = pick(
  "free-range-eggs", "whole-wheat-bread", "fresh-cow-milk", "forest-honey", "oranges", "cheddar-block", "strawberry-jam", "black-tea",
);

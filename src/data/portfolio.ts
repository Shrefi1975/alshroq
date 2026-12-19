export type PortfolioCategoryId =
  | "all"
  | "packaging"
  | "commercial"
  | "signage"
  | "gifts"
  | "exhibitions"
  | "apparel";

export interface PortfolioCategory {
  id: PortfolioCategoryId;
  label: string;
}

export interface PortfolioItem {
  id: string;
  category: Exclude<PortfolioCategoryId, "all">;
  categoryLabel: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const portfolioCategories: PortfolioCategory[] = [
  { id: "all", label: "الكل" },
  { id: "packaging", label: "علب وتغليف" },
  { id: "commercial", label: "مطبوعات تجارية" },
  { id: "signage", label: "لوحات وبنرات" },
  { id: "gifts", label: "هدايا دعائية" },
  { id: "exhibitions", label: "تجهيزات معارض" },
  { id: "apparel", label: "ملابس ومنتجات مطبوعة" },
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: "lofty-line-box",
    category: "packaging",
    categoryLabel: "علب وتغليف",
    title: "بوكس تغليف فاخر بمقبض وشريطة",
    description: "بوكس أبيض مطبوع بالهوية مع ورقة استكرات متناسقة للتغليف.",
    image: "/images/packaging/lofty-line-box.jpeg",
    alt: "بوكس تغليف أبيض بمقبض وشريطة سوداء مع استكرات مطبوعة",
  },
  {
    id: "kraft-restaurant-box",
    category: "packaging",
    categoryLabel: "علب وتغليف",
    title: "علب كرتون كرافت للمطاعم",
    description: "علب طعام كرافت مطبوعة بشعار المطعم لتقديم الوجبات والطلبات.",
    image: "/images/packaging/kraft-restaurant-box.jpeg",
    alt: "علب كرتون كرافت مطبوعة بشعار مطعم",
  },
  {
    id: "moonlight-abaya-pack",
    category: "packaging",
    categoryLabel: "علب وتغليف",
    title: "بكج تغليف متكامل للعبايات",
    description: "كيس ورقي مطبوع مع كروت شكر، استكرات، وبطاقات الهوية التجارية.",
    image: "/images/packaging/moonlight-abaya-pack.jpeg",
    alt: "بكج تغليف متكامل يشمل كيس ورقي وكروت شكر واستكرات",
  },
  {
    id: "pink-cafe-boxes",
    category: "packaging",
    categoryLabel: "علب وتغليف",
    title: "علب مشروبات وقهوة ملونة",
    description: "علب كرتونية ملونة بغطاء بلاستيكي مخصصة للمقاهي والمشروبات.",
    image: "/images/packaging/pink-cafe-boxes.jpeg",
    alt: "علب مشروبات وقهوة ملونة بغطاء مطبوعة بشعار المقهى",
  },
  {
    id: "guess-paper-bags",
    category: "packaging",
    categoryLabel: "علب وتغليف",
    title: "أكياس ورقية مطبوعة بكميات",
    description: "تصنيع وطباعة أكياس ورقية فاخرة بحبل أسود حسب الطلب.",
    image: "/images/packaging/guess-paper-bags.jpeg",
    alt: "كميات من الأكياس الورقية البيضاء المطبوعة بحبل أسود",
  },
  {
    id: "la-touche-ziplock-bag",
    category: "packaging",
    categoryLabel: "علب وتغليف",
    title: "أكياس تغليف بسحاب مطبوعة",
    description: "أكياس تغليف مرنة مزودة بسحاب علوي وطباعة واضحة للشعار.",
    image: "/images/packaging/la-touche-ziplock-bag.jpeg",
    alt: "كيس تغليف أبيض بسحاب مطبوع بالشعار",
  },
  {
    id: "saleh-cars-card",
    category: "commercial",
    categoryLabel: "مطبوعات تجارية",
    title: "كروت أعمال بزوايا دائرية",
    description: "تصميم وطباعة كروت شخصية احترافية بجودة عالية وألوان متناسقة.",
    image: "/images/commercial/saleh-cars-card.jpeg",
    alt: "كرت أعمال أحمر مطبوع لمجموعة صالح للسيارات",
  },
  {
    id: "bubble-cafe-illuminated-sign",
    category: "signage",
    categoryLabel: "لوحات وبنرات",
    title: "لوحة مضيئة وحروف بارزة",
    description: "تصنيع وتركيب واجهات ولوحات مضيئة وحروف بارزة للمقاهي والمتاجر.",
    image: "/images/signage/bubble-cafe-illuminated-sign.jpeg",
    alt: "لوحة مضيئة وحروف بارزة مركبة على واجهة مقهى",
  },
  {
    id: "truck-wrap-campaign",
    category: "signage",
    categoryLabel: "لوحات وبنرات",
    title: "طباعة وتغليف شاحنة دعائي",
    description: "طباعة وتركيب استكرات إعلانية واسعة النطاق للشاحنات والمركبات.",
    image: "/images/signage/truck-wrap-campaign.jpeg",
    alt: "شاحنة مغلفة باستكر إعلاني مطبوع بالكامل",
  },
  {
    id: "katkoot-alwadi-booth",
    category: "exhibitions",
    categoryLabel: "تجهيزات معارض",
    title: "بوب أب وخلفية عرض للمعارض",
    description: "تنفيذ وتركيب خلفيات بوب أب متكاملة للفعاليات والمؤتمرات.",
    image: "/images/exhibitions/katkoot-alwadi-booth.jpeg",
    alt: "خلفية وبوب أب عرض مطبوعة لفعالية كتكوت الوادي",
  },
  {
    id: "flawless-event-backdrop",
    category: "exhibitions",
    categoryLabel: "تجهيزات معارض",
    title: "تجهيز بوث عرض مع طاولة استقبال",
    description: "خلفية فعالية متكاملة مع كاونتر استقبال مطبوع بالهوية.",
    image: "/images/exhibitions/flawless-event-backdrop.jpeg",
    alt: "خلفية فعالية مع طاولة استقبال مطبوعة لمنصة flawless",
  },
  {
    id: "kia-event-wall",
    category: "exhibitions",
    categoryLabel: "تجهيزات معارض",
    title: "جدار خلفية لفعالية ومعرض سيارات",
    description: "تنفيذ جدار عرض ضخم للفعاليات والافتتاحات الرسمية.",
    image: "/images/exhibitions/kia-event-wall.jpeg",
    alt: "جدار خلفية عرض وتجهيز فعالية لشركة سيارات",
  },
  {
    id: "polo-shirt-branded",
    category: "apparel",
    categoryLabel: "ملابس ومنتجات مطبوعة",
    title: "تيشيرت بولو مطبوع ومطرز",
    description: "طباعة وتطريز شعارات الشركات على الزي الموحد والملابس.",
    image: "/images/apparel/polo-shirt-branded.jpeg",
    alt: "تيشيرت بولو كحلي مطرز بشعار شركة",
  },
  {
    id: "embroidered-cap",
    category: "gifts",
    categoryLabel: "هدايا دعائية",
    title: "كاب مطرز بالهوية التجارية",
    description: "تطريز دقيق على الكابات والهدايا الدعائية للشركات والفرق.",
    image: "/images/gifts/embroidered-cap.jpeg",
    alt: "كاب رمادي مطرز بالشعار التجاري",
  },
];

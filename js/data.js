/* Shared data & storage for Liberta Cafe Menu */
const STORAGE_KEY = 'liberta_menu_v1';

const DEFAULT_DATA = {
  cafe: {
    name: 'كافيه ليبيرتا',
    nameEn: 'LIBERTA CAFE',
    tagline: 'حيث يلتقي الذوق بالأصالة',
    phone: '+20 100 000 0000',
    address: 'العنوان هنا - مصر',
    instagram: '#',
    facebook: '#',
    whatsapp: 'https://wa.me/201000000000',
    verse: '﴿ يَا أَيُّهَا الَّذِينَ آمَنُوا كُلُوا مِن طَيِّبَاتِ مَا رَزَقْنَاكُمْ وَاشْكُرُوا لِلَّهِ إِن كُنتُمْ إِيَّاهُ تَعْبُدُونَ ﴾',
    verseRef: 'سورة البقرة - ١٧٢',
    verseAudio: 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/179.mp3',
    verseAudioLabel: 'استماع للآية',
    logo: 'assets/logo.png',
    currency: 'ر.س',
    heroImage: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=90',
    heroTitle: 'تجربة قهوة لا تُنسى',
    heroSubtitle: 'نقدم لكم أجود أنواع القهوة والمشروبات والحلويات بعناية فائقة'
  },
  banners: [
    {
      id: 'b1',
      title: 'عرض الصباح المميز',
      subtitle: 'أي قهوة + كرواسون بسعر خاص',
      image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1600&q=90',
      tag: 'عرض محدود',
      active: true
    },
    {
      id: 'b2',
      title: 'حلويات ليبيرتا',
      subtitle: 'تشكيلة طازجة تُحضر يومياً بكل حب',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=90',
      tag: 'جديد',
      active: true
    },
    {
      id: 'b3',
      title: 'مشروبات باردة منعشة',
      subtitle: 'انتعاش الصيف يبدأ من هنا',
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1600&q=90',
      tag: 'الأكثر طلباً',
      active: true
    }
  ],
  popup: {
    enabled: true,
    title: 'عرض حصري!',
    text: 'احصل على خصم 15% على طلبك الأول اليوم. اطلب الآن واستمتع بتجربة ليبيرتا.',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=90',
    buttonText: 'تصفح المنيو',
    badge: 'حصري'
  },
  categories: [
    { id: 'hot', name: 'مشروبات ساخنة', icon: 'fa-mug-hot', order: 1 },
    { id: 'cold', name: 'مشروبات باردة', icon: 'fa-glass-water', order: 2 },
    { id: 'juice', name: 'عصائر طبيعية', icon: 'fa-lemon', order: 3 },
    { id: 'dessert', name: 'حلويات', icon: 'fa-cookie-bite', order: 4 },
    { id: 'snack', name: 'وجبات خفيفة', icon: 'fa-burger', order: 5 }
  ],
  products: [
    { id: 'p1', name: 'إسبريسو', description: 'قهوة إسبريسو إيطالية أصيلة غنية بالكريما، محضّرة من أجود حبوب الأرابيكا.', price: 45, category: 'hot', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=1200&q=90', badge: 'الأكثر مبيعاً', available: true },
    { id: 'p2', name: 'كابتشينو', description: 'مزيج متوازن من الإسبريسو والحليب المبخر مع رغوة ناعمة حريرية.', price: 60, category: 'hot', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=1200&q=90', badge: '', available: true },
    { id: 'p3', name: 'لاتيه', description: 'إسبريسو مع حليب كريمي غني ولمسة فنية على الوجه.', price: 65, category: 'hot', image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&w=1200&q=90', badge: '', available: true },
    { id: 'p4', name: 'موكا', description: 'قهوة مع شوكولاتة بلجيكية فاخرة وحليب مخفوق وكريمة.', price: 75, category: 'hot', image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=1200&q=90', badge: 'مميز', available: true },
    { id: 'p5', name: 'شاي مغربي', description: 'شاي أخضر بالنعناع الطازج يقدم على الطريقة المغربية الأصيلة.', price: 35, category: 'hot', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=1200&q=90', badge: '', available: true },
    { id: 'p6', name: 'هوت شوكليت', description: 'شوكولاتة ساخنة غنية وكريمية تُدفئ القلب.', price: 70, category: 'hot', image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=1200&q=90', badge: '', available: true },

    { id: 'p7', name: 'آيس لاتيه', description: 'لاتيه بارد منعش مع ثلج وحليب طازج لمذاق صيفي مثالي.', price: 70, category: 'cold', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=1200&q=90', badge: 'الأكثر طلباً', available: true },
    { id: 'p8', name: 'فرابتشينو كراميل', description: 'مشروب مثلج غني بالكراميل والقهوة مع كريمة مخفوقة.', price: 85, category: 'cold', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1200&q=90', badge: '', available: true },
    { id: 'p9', name: 'آيس موكا', description: 'مزيج بارد من القهوة والشوكولاتة والحليب مع الثلج.', price: 80, category: 'cold', image: 'https://images.unsplash.com/photo-1527156231393-7023794f363c?auto=format&fit=crop&w=1200&q=90', badge: '', available: true },
    { id: 'p10', name: 'كولد برو', description: 'قهوة باردة مُخمرة ببطء لمدة 12 ساعة لنكهة سلسة وعميقة.', price: 75, category: 'cold', image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1200&q=90', badge: 'جديد', available: true },
    { id: 'p11', name: 'ميلك شيك شوكولاتة', description: 'ميلك شيك كريمي غني بالشوكولاتة مع كريمة وتزيين فاخر.', price: 85, category: 'cold', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1200&q=90', badge: '', available: true },

    { id: 'p12', name: 'عصير مانجو طبيعي', description: 'مانجو طازجة 100% بدون إضافات، منعشة وغنية.', price: 65, category: 'juice', image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=1200&q=90', badge: 'طازج', available: true },
    { id: 'p13', name: 'عصير فراولة', description: 'فراولة طازجة مع لمسة نعناع منعشة.', price: 60, category: 'juice', image: 'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?auto=format&fit=crop&w=1200&q=90', badge: '', available: true },
    { id: 'p14', name: 'عصير برتقال فريش', description: 'برتقال معصور طازج لحظة الطلب غني بفيتامين C.', price: 55, category: 'juice', image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=1200&q=90', badge: '', available: true },
    { id: 'p15', name: 'كوكتيل ليبيرتا', description: 'مزيج فواكه موسمي خاص من ابتكار ليبيرتا.', price: 80, category: 'juice', image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=1200&q=90', badge: 'توقيع ليبيرتا', available: true },

    { id: 'p16', name: 'تشيز كيك', description: 'تشيز كيك كريمي بطبقة توت طازج وقاعدة بسكويت مقرمشة.', price: 90, category: 'dessert', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=1200&q=90', badge: 'الأكثر مبيعاً', available: true },
    { id: 'p17', name: 'براونيز شوكولاتة', description: 'براونيز غني بالشوكولاتة البلجيكية مع قلب طري.', price: 75, category: 'dessert', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=90', badge: '', available: true },
    { id: 'p18', name: 'مولتن كيك', description: 'كيك شوكولاتة ساخن بقلب سائل يُقدم مع آيس كريم.', price: 95, category: 'dessert', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=1200&q=90', badge: 'مميز', available: true },
    { id: 'p19', name: 'وافل بالعسل', description: 'وافل ذهبي مقرمش مع عسل طبيعي وفواكه طازجة.', price: 85, category: 'dessert', image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=1200&q=90', badge: '', available: true },

    { id: 'p20', name: 'كرواسون زبدة', description: 'كرواسون فرنسي طازج هش بالزبدة الطبيعية.', price: 45, category: 'snack', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=90', badge: '', available: true },
    { id: 'p21', name: 'كلوب ساندويتش', description: 'ساندويتش دجاج مشوي مع خضار طازجة وصوص خاص.', price: 110, category: 'snack', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=1200&q=90', badge: '', available: true },
    { id: 'p22', name: 'بانيني ميكس جبن', description: 'بانيني مقرمش بحشوة مزيج الأجبان الذائبة.', price: 95, category: 'snack', image: 'https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=1200&q=90', badge: 'جديد', available: true }
  ],
  offers: [
    { id: 'o1', title: 'عرض الصباح', desc: 'أي قهوة ساخنة + كرواسون', oldPrice: 105, newPrice: 79, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=90', active: true },
    { id: 'o2', title: 'عرض الصحاب', desc: '2 آيس لاتيه + تشيز كيك', oldPrice: 230, newPrice: 179, image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=90', active: true }
  ],
  theme: {
    dark: true,
    colors: {
      accent: '#fff1d4',
      base: '#4e240f'
    },
    logo: {
      shape: 'plain',
      frame: false,
      navSize: 72,
      heroSize: 180
    }
  }
};

function deepClone(obj){ return JSON.parse(JSON.stringify(obj)); }

/* Published data exported from the admin dashboard overrides the defaults for every visitor. */
(function applyPublishedData(){
  try {
    const p = (typeof window !== 'undefined' && window.LIBERTA_PUBLISHED_DATA) ? window.LIBERTA_PUBLISHED_DATA : null;
    if (!p || typeof p !== 'object' || Array.isArray(p)) return;
    const normalizedTheme = p.theme ? normalizeTheme(p.theme) : DEFAULT_DATA.theme;
    Object.assign(DEFAULT_DATA, deepClone(p));
    DEFAULT_DATA.theme = normalizedTheme;
    // علامة وقت النشر: بتستخدم عشان نقارنها بنسخة المتصفح في loadData().
    if (!DEFAULT_DATA.__publishedAt && p.__publishedAt) DEFAULT_DATA.__publishedAt = p.__publishedAt;
  } catch (e) {
    console.warn('Published data could not be applied', e);
  }
})();

function normalizeTheme(theme) {
  const def = deepClone(DEFAULT_DATA.theme);
  const t = Object.assign({}, def, theme || {});
  t.colors = Object.assign({}, def.colors, (theme && theme.colors) || {});
  t.logo = Object.assign({}, def.logo, (theme && theme.logo) || {});
  t.dark = t.dark !== false;
  t.colors.accent = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(t.colors.accent || '') ? t.colors.accent : def.colors.accent;
  t.colors.base = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(t.colors.base || '') ? t.colors.base : def.colors.base;
  const allowedShapes = ['plain', 'rounded', 'circle', 'square'];
  if (!allowedShapes.includes(t.logo.shape)) t.logo.shape = def.logo.shape;
  t.logo.frame = !!t.logo.frame;
  t.logo.navSize = Math.min(140, Math.max(40, parseInt(t.logo.navSize, 10) || def.logo.navSize));
  t.logo.heroSize = Math.min(320, Math.max(90, parseInt(t.logo.heroSize, 10) || def.logo.heroSize));
  return t;
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return deepClone(DEFAULT_DATA);
    const parsed = JSON.parse(raw);
    // لو النسخة المنشورة أحدث من المحفوظة محلياً، اعتبر المنشورة هي المصدر (ده بيصلح التابلت اللي عنده كاش قديم).
    const publishedAt = Number(DEFAULT_DATA.__publishedAt || 0);
    const savedAt = Number(parsed.__savedAt || 0);
    if (publishedAt > savedAt) {
      const fresh = deepClone(DEFAULT_DATA);
      fresh.theme = normalizeTheme(fresh.theme);
      return fresh;
    }
    // shallow-merge top-level with defaults to tolerate new fields
    const merged = Object.assign(deepClone(DEFAULT_DATA), parsed);
    merged.theme = normalizeTheme(merged.theme);
    // one-time restore of the original brand palette on old saved data
    if (!merged.__brandPaletteRestored) {
      merged.theme.colors = deepClone(DEFAULT_DATA.theme.colors);
      merged.__brandPaletteRestored = true;
    }
    // migrate old defaults
    if (merged.cafe && merged.cafe.logo === 'assets/logo.svg') merged.cafe.logo = 'assets/logo.png';
    if (merged.cafe && (merged.cafe.currency === 'ج.م' || merged.cafe.currency === 'ر.س' || merged.cafe.currency === 'Ø¬.Ù…')) merged.cafe.currency = 'ر.س';
    if (merged.cafe && !merged.cafe.verseAudio) merged.cafe.verseAudio = DEFAULT_DATA.cafe.verseAudio;
    if (merged.cafe && !merged.cafe.verseAudioLabel) merged.cafe.verseAudioLabel = DEFAULT_DATA.cafe.verseAudioLabel;
    return merged;
  } catch (e) {
    console.warn('loadData failed, using defaults', e);
    return deepClone(DEFAULT_DATA);
  }
}

function saveData(data) {
  let serialized;
  try {
    // ختم وقت الحفظ عشان نعرف أي نسخة أحدث: المحلية ولا المنشورة.
    serialized = JSON.stringify(Object.assign({}, data, { __savedAt: Date.now() }));
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (e) {
    // مساحة المتصفح امتلأت — بلّغ بدل ما نرمي استثناء وتفشل العملية.
    try { window.dispatchEvent(new CustomEvent('liberta:storage-error')); } catch (_) {}
    return false;
  }
  // إشعار فوري لكل التبويبات المفتوحة على نفس النطاق عشان المنيو يتحدث تلقائياً.
  try {
    window.dispatchEvent(new CustomEvent('liberta:data-changed'));
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel('liberta_menu_sync');
      ch.postMessage({ type: 'data-changed', t: Date.now() });
      ch.close();
    }
  } catch (e) { /* متصفحات قديمة: حدث storage يكفي */ }
  return true;
}

function resetData() {
  localStorage.removeItem(STORAGE_KEY);
  return deepClone(DEFAULT_DATA);
}

function uid(prefix='id') {
  return prefix + '_' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
}

function getCategoryName(data, id) {
  const c = (data.categories || []).find(x => x.id === id);
  return c ? c.name : 'غير مصنف';
}

function formatPrice(data, value) {
  const n = Number(value) || 0;
  return n + ' ' + (data.cafe.currency || 'ر.س');
}

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}





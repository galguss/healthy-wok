/* Single editable menu model. All prices are in ILS; additions are included. */
window.WOK_MENU = {
  steps: ['ברוכים הבאים', 'בסיס', 'ירקות', 'חלבון', 'רטבים ותוספות', 'שתייה'],
  bases: [
    { id: 'rice', name: 'אורז', image: 'assets/illustrations/rice.webp' },
    { id: 'egg-noodles', name: 'אטריות ביצים', image: 'assets/illustrations/egg-noodles.webp' },
    { id: 'rice-noodles', name: 'אטריות אורז', image: 'assets/illustrations/rice-noodles.webp' },
    { id: 'teff', name: 'פסטה מקמח טף', image: 'assets/illustrations/teff-pasta.webp' }
  ],
  vegetables: [
    { id: 'onion', name: 'בצל לבן' }, { id: 'sprouts', name: 'נבטים' },
    { id: 'zucchini', name: 'קישוא' }, { id: 'spring-onion', name: 'בצל ירוק' },
    { id: 'mushrooms', name: 'פטריות' }, { id: 'carrot', name: 'גזר' },
    { id: 'broccoli', name: 'ברוקולי' }, { id: 'pepper', name: 'פלפל מתוק' },
    { id: 'chili', name: 'פלפל חריף' }, { id: 'red-onion', name: 'בצל סגול' }
  ],
  proteins: [
    { id: 'chicken', name: 'עוף', price: 48, image: 'assets/illustrations/chicken-wok.webp' },
    { id: 'beef', name: 'בקר', price: 54, image: 'assets/illustrations/beef-wok.webp' },
    { id: 'salmon', name: 'סלמון', price: 54, image: 'assets/illustrations/salmon-wok.webp' },
    { id: 'tofu', name: 'טופו / סייטן', price: 45, image: 'assets/illustrations/tofu-wok.webp' }
  ],
  sauces: [
    { id: 'teriyaki', name: 'טריאקי' }, { id: 'peanut', name: 'חמאת בוטנים' },
    { id: 'sweet-chili', name: 'צ׳ילי מתוק' }, { id: 'soy', name: 'סויה וג׳ינג׳ר' }
  ],
  toppings: [
    { id: 'peanuts', name: 'בוטנים קלויים' }, { id: 'sesame', name: 'שומשום קלוי' },
    { id: 'spring-onion', name: 'בצל ירוק' }
  ],
  drinkGroups: [
    { name: 'שתייה מוגזת', note: 'משהו מרענן ליד הווק', items: [
      { id: 'soda', name: 'סודה', price: 10 },
      { id: 'cola', name: 'קוקה קולה', price: 12 },
      { id: 'zero', name: 'קוקה קולה זירו', price: 12 },
      { id: 'fanta', name: 'פאנטה', price: 12 },
      { id: 'malt', name: 'בירה שחורה', price: 12 }
    ] },
    { name: 'שתייה קלה', note: 'לגימה של רעננות', items: [
      { id: 'water', name: 'מים מינרליים', price: 10 },
      { id: 'orange', name: 'מיץ תפוזים', price: 12 },
      { id: 'grape', name: 'מיץ ענבים', price: 12 },
      { id: 'apple', name: 'מיץ תפוחים צלול', price: 12 },
      { id: 'tea', name: 'פיוז תה', price: 12 },
      { id: 'flavored-water', name: 'מים בטעמים', price: 12 }
    ] },
    { name: 'בירות', note: '1/3 ליטר', items: [
      { id: 'bock', name: 'בזלת דאבל בוק', price: 28, image: 'assets/illustrations/beer.webp' },
      { id: 'pilsner', name: 'בזלת פילזנר', price: 28, image: 'assets/illustrations/beer.webp' },
      { id: 'goldstar', name: 'גולדסטאר', price: 25, image: 'assets/illustrations/beer.webp' },
      { id: 'unfiltered', name: 'גולדסטאר לא מסוננת', price: 25 }
    ] }
  ]
};

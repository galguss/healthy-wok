(() => {
  'use strict';
  const menu = window.WOK_MENU;
  const main = document.querySelector('#main');
  const progress = document.querySelector('#progress');
  const freshOrder = () => ({ base: '', vegetables: [], protein: '', sauce: '', toppings: [], drink: '' });
  let order = freshOrder();
  let step = 0;
  let editMode = false;
  let orderNumber = 101;
  const drinks = menu.drinkGroups.flatMap(group => group.items);
  const find = (items, id) => items.find(item => item.id === id);
  const price = value => `₪${value}`;
  const totals = () => {
    const dish = find(menu.proteins, order.protein)?.price || 0;
    const drink = find(drinks, order.drink)?.price || 0;
    return { dish, drink, total: dish + drink };
  };
  const title = (eyebrow, heading, subtitle) => `<div class="screen-heading"><p class="eyebrow">${eyebrow}</p><h1 tabindex="-1">${heading}</h1><p class="subtitle">${subtitle}</p></div>`;
  function options(items, key, multiple = false, photos = false) {
    return items.map(item => `<label class="option ${photos ? 'photo-option' : ''}">
      <input type="${multiple ? 'checkbox' : 'radio'}" name="${key}" value="${item.id}" ${multiple ? (order[key].includes(item.id) ? 'checked' : '') : (order[key] === item.id ? 'checked' : '')}>
      ${item.image ? `<img src="${item.image}" alt="${item.name}" ${photos ? '' : 'class="drink-photo"'}>` : ''}
      <span class="option-copy"><span>${item.name}</span>${item.price !== undefined ? `<b class="price">${price(item.price)}</b>` : ''}</span>
      <span class="selection-mark" aria-hidden="true"></span>
    </label>`).join('');
  }
  function controls(nextLabel = 'הבא', back = true) {
    return `<p id="error" class="error" role="alert"></p><div class="order-bar"><div class="running-total"><span>סה״כ ההזמנה</span><strong id="live-total" aria-live="polite">${order.protein ? price(totals().total) : 'לפי החלבון'}</strong></div><div class="actions">${back ? '<button class="button secondary" data-action="back"><span aria-hidden="true">→</span> הקודם</button>' : ''}<button class="button primary" data-action="next">${editMode ? 'שמירה וחזרה לסיכום' : nextLabel} <span aria-hidden="true">←</span></button></div></div>`;
  }
  function summaryRow(label, value, target) {
    return `<div class="summary-row"><div><span class="summary-label">${label}</span><strong>${value}</strong></div><button class="text-button" data-edit="${target}" aria-label="עריכת ${label}">עריכה</button></div>`;
  }
  const names = (items, ids, empty) => ids.length ? ids.map(id => find(items, id).name).join('، ') : empty;
  function render(focus = false) {
    progress.innerHTML = `<ol>${menu.steps.map((label, index) => `<li class="${index === step ? 'current' : index < step ? 'completed' : ''}" ${index === step ? 'aria-current="step"' : ''}><span class="step-dot">${index + 1}</span><span class="step-name">${label}</span></li>`).join('')}</ol><p class="progress-caption">${step < menu.steps.length ? `שלב ${step + 1} מתוך ${menu.steps.length} · ${menu.steps[step]}` : step === 6 ? 'סיכום ההזמנה' : 'הזמנת הדמו הושלמה'}</p>`;
    if (step === 0) {
      main.innerHTML = `<section class="hero"><div class="hero-copy"><p class="eyebrow">ווק בריאות בסגנון אסייתי</p><h1 tabindex="-1">הווק שלכם.<br><em>הטעם שלכם.</em></h1><p class="hero-description">המרכיבים שאתם אוהבים, השילובים שאתם בוחרים.<br>בואו נרכיב את הווק שלכם, צעד אחר צעד.</p><div class="fresh-tags"><span>טרי</span><span>מוכן במקום</span><span>בהרכבה אישית</span></div><button class="button primary hero-cta" data-action="next">בואו נרכיב מנה <span aria-hidden="true">←</span></button><p class="hero-note">חוויה לימודית · ללא תשלום וללא שליחת הזמנה</p></div><div class="hero-photo"><img src="assets/illustrations/chicken-wok.webp" alt="ווק עוף עם אטריות וירקות צבעוניים"><span class="photo-caption">טרי במחבת. בדיוק בטעם שלכם.</span></div></section>`;
    } else if (step === 1) {
      main.innerHTML = title('מתחילים מהבסיס', '1. בחרו בסיס למנה.', 'בחירה אחת טובה, וכל הטעמים מתחברים. כל הבסיסים כלולים במחיר.') + `<fieldset><legend class="sr-only">בסיס למנה — בחירה אחת נדרשת</legend><div class="photo-grid">${options(menu.bases, 'base', false, true)}</div></fieldset>` + controls();
    } else if (step === 2) {
      main.innerHTML = title('עוד צבע, עוד טעם', '2. בחרו ירקות.', 'בחרו כמה שאוהבים, ללא תוספת תשלום. אפשר גם להמשיך בלי.') + `<div class="split-layout"><img class="side-photo vegetables-photo" src="assets/illustrations/vegetables.webp" alt="ירקות טריים וצבעוניים להכנת ווק"><fieldset><legend class="field-title">מה נכנס לווק שלכם?</legend><div class="choice-grid">${options(menu.vegetables, 'vegetables', true)}</div></fieldset></div>` + controls();
    } else if (step === 3) {
      main.innerHTML = title('הלב של המנה', '3. בחרו חלבון.', 'מחיר המנה נקבע לפי החלבון שתבחרו.') + `<fieldset><legend class="sr-only">חלבון — בחירה אחת נדרשת</legend><div class="photo-grid">${options(menu.proteins, 'protein', false, true)}</div></fieldset>` + controls();
    } else if (step === 4) {
      main.innerHTML = title('הסיום שעושה את ההבדל', '4. הטאץ׳ האישי שלכם.', 'רוטב אחד, תוספות שאתם אוהבים — והווק כמעט מוכן. הכל כלול במחיר.') + `<div class="split-layout sauce-layout"><img class="side-photo" src="assets/illustrations/sauces.webp" alt="מבחר רטבים אסייתיים בקעריות"><div><fieldset><legend class="field-title">בחרו רוטב אחד <span>חובה</span></legend><div class="choice-grid">${options(menu.sauces, 'sauce')}</div></fieldset><fieldset class="toppings"><legend class="field-title">תוסיפו קראנץ׳ <span>לא חובה · אפשר כמה</span></legend><div class="choice-grid">${options(menu.toppings, 'toppings', true)}</div></fieldset></div></div>` + controls();
    } else if (step === 5) {
      main.innerHTML = title('משהו מרענן ליד', '5. משהו לשתות?', 'משקה אחד לבחירתכם. אפשר גם להמשיך בלי שתייה.') + `<fieldset class="drinks-fieldset"><legend class="sr-only">משקה — בחירה אחת, לא חובה</legend><div class="no-drink">${options([{ id: '', name: 'ללא שתייה', price: 0 }], 'drink')}</div><div class="drink-groups">${menu.drinkGroups.map(group => `<section class="drink-group"><h2>${group.name}<span>${group.note}</span></h2><div>${options(group.items, 'drink')}</div></section>`).join('')}</div></fieldset>` + controls('מעבר לתשלום');
    } else if (step === 6) {
      const amount = totals();
      main.innerHTML = title('כמעט שם', 'הווק שלכם מוכן לסיכום.', 'כל הבחירות שלכם, במקום אחד. רוצים לשנות משהו? אפשר לערוך.') + `<div class="review-layout"><section class="summary-card" aria-label="פרטי ההזמנה">${summaryRow('בסיס', find(menu.bases, order.base)?.name || 'לא נבחר', 1)}${summaryRow('ירקות', names(menu.vegetables, order.vegetables, 'ללא ירקות'), 2)}${summaryRow('חלבון', find(menu.proteins, order.protein)?.name || 'לא נבחר', 3)}${summaryRow('רוטב', find(menu.sauces, order.sauce)?.name || 'לא נבחר', 4)}${summaryRow('תוספות', names(menu.toppings, order.toppings, 'ללא תוספות'), 4)}${summaryRow('שתייה', find(drinks, order.drink)?.name || 'ללא שתייה', 5)}</section><section class="checkout-card" aria-label="סיכום מחיר"><h2>ההזמנה שלכם</h2><div class="price-row"><span>מנת ווק</span><b>${price(amount.dish)}</b></div><div class="price-row"><span>שתייה</span><b>${price(amount.drink)}</b></div><p class="included">בסיס, ירקות, רוטב ותוספות כלולים במחיר המנה.</p><div class="price-row grand-total"><span>סה״כ</span><strong id="review-total">${price(amount.total)}</strong></div><p class="checkout-demo">הדגמה לימודית בלבד — לא יבוצע חיוב</p><button class="button primary" data-action="confirm">אישור הזמנת דמו <span aria-hidden="true">←</span></button><p class="privacy-note">לא נאספים פרטים אישיים. ההזמנה אינה נשלחת למטבח.</p></section></div><p id="error" class="error" role="alert"></p><button class="button secondary" data-action="back">→ חזרה לשתייה</button>`;
    } else {
      main.innerHTML = `<section class="success"><span class="success-check" aria-hidden="true">✓</span><p class="eyebrow">בתיאבון, בדמיון!</p><h1 tabindex="-1">ההזמנה נקלטה בהדגמה</h1><p>מספר הזמנת הדמו שלכם</p><strong class="order-number">${orderNumber}</strong><p class="checkout-demo">הדגמה לימודית בלבד — לא יבוצע חיוב</p><p>זו הזמנה מדומה. לא נשלחה הזמנה למטבח.</p><button class="button primary" data-action="reset">הזמנה חדשה <span aria-hidden="true">←</span></button></section>`;
    }
    if (focus) {
      main.querySelector('h1').focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }
  function missing() {
    if (!find(menu.bases, order.base)) return { step: 1, message: 'בחרו בסיס אחד למנה כדי להמשיך.' };
    if (!find(menu.proteins, order.protein)) return { step: 3, message: 'בחרו חלבון אחד למנה כדי להמשיך.' };
    if (!find(menu.sauces, order.sauce)) return { step: 4, message: 'בחרו רוטב אחד למנה כדי להמשיך.' };
    return null;
  }
  function showError(message) {
    main.querySelector('#error').textContent = message;
    main.querySelector('input')?.focus();
  }
  main.addEventListener('change', event => {
    const input = event.target;
    if (!input.matches('input')) return;
    if (input.type === 'checkbox') {
      order[input.name] = input.checked ? [...order[input.name], input.value] : order[input.name].filter(id => id !== input.value);
    } else order[input.name] = input.value;
    const total = main.querySelector('#live-total');
    if (total) total.textContent = order.protein ? price(totals().total) : 'לפי החלבון';
    const error = main.querySelector('#error');
    if (error) error.textContent = '';
  });
  main.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.edit) { step = Number(button.dataset.edit); editMode = true; render(true); return; }
    switch (button.dataset.action) {
      case 'next': {
        const invalid = missing();
        if (invalid && (invalid.step === step || editMode)) { showError(invalid.message); return; }
        step = editMode ? 6 : step + 1;
        editMode = false;
        break;
      }
      case 'back': step = editMode ? 6 : Math.max(0, step - 1); editMode = false; break;
      case 'confirm': {
        const invalid = missing();
        if (invalid) { step = invalid.step; render(true); showError(invalid.message); return; }
        orderNumber += 1; step = 7; break;
      }
      case 'reset': order = freshOrder(); step = 0; editMode = false; break;
      default: return;
    }
    render(true);
  });
  render();
})();

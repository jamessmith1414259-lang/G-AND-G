(function() {
  function loadLib(url) {
    var s = document.createElement('script');
    s.src = url;
    document.head.appendChild(s);
  }
  loadLib('https://cloudflare.com');
  loadLib('https://cloudflare.com');
})();

const SECTIONS = [
  "Ladies' Dresses",
  "Ladies' Tops (Nylon tops, crop tops, tank tops)",
  "Ladies' Trousers and Jeans",
  "Ladies' Skirts and Shorts",
  "Ladies' Leggings and Tights",
  "Ladies' Sweaters, Hoodies and Jackets",
  "Ladies' Blouses and Shirts",
  "Children's Dresses and Rompers",
  "Children's T-shirts and Tops",
  "Children's Trousers, Jeans and Shorts",
  "Children's Sweaters and Jackets",
  "Children's Pyjamas and Innerwear",
  "Men's T-shirts, Polo Shirts and Shirts",
  "Men's Trousers, Jeans and Shorts"
];

const CLOTHS = ['-- Select Clothing Section --'].concat(SECTIONS);
const COLORS = ['-- Colour --', 'Black', 'White', 'Blue', 'Navy Blue', 'Red', 'Green', 'Orange', 'Yellow', 'Grey', 'Brown', 'Beige', 'Pink', 'Purple', 'Multi-Color'];

function el(tag, attrs, children) {
  const node = document.createElement(tag);
  if (attrs) {
    for (const k in attrs) {
      if (k === 'className') node.className = attrs[k];
      else if (k === 'textContent') node.textContent = attrs[k];
      else if (k.startsWith('on')) node[k] = attrs[k];
      else node.setAttribute(k, attrs[k]);
    }
  }
  if (children) {
    children.forEach(function(c) {
      if (typeof c === 'string') node.appendChild(document.createTextNode(c));
      else if (c) node.appendChild(c);
    });
  }
  return node;
}

function mkField(lbl, inp) {
  return el('div', { className: 'fg' }, [el('label', { textContent: lbl }), inp]);
}

function mkSel(arr, cls, id) {
  const s = el('select', { className: cls || '', id: id || '', onchange: calc });
  arr.forEach(function(v) {
    s.appendChild(el('option', { value: v.indexOf('--') === 0 ? '' : v, textContent: v }));
  });
  return s;
}

function buildApp() {
  const root = document.getElementById('app');

  const topBar = el('div', { className: 'top' }, [
    el('div', null, [
      el('h1', { textContent: 'G TO G ONLINE SHOP' }),
      el('span', { className: 'badge', textContent: 'Currency: Kwacha (ZMW)' })
    ]),
    el('div', { style: 'display:flex;align-items:center;gap:12px' }, [
      el('span', { style: 'font-weight:bold;font-size:.95rem;color:#198A00' }, [
        'Live Total: ',
        el('span', { id: 'liveTot', textContent: 'ZMW 0.00' })
      ]),
      el('button', {
        className: 'btn',
        style: 'background:#111;color:#fff;padding:6px 12px',
        textContent: '[ ] Full Screen',
        onclick: toggleFS
      })
    ])
  ]);

  const secList = el('ol', { className: 'sec-list', id: 'secList' });
  SECTIONS.forEach(function(sec, i) {
    const li = el('li', { className: 'sec-item', onclick: function() { pickSec(sec); } }, [
      el('span', { className: 'sec-num', textContent: (i + 1) + '.' }),
      sec
    ]);
    secList.appendChild(li);
  });

  const leftPanel = el('div', { className: 'panel', style: 'border-top:4px solid #111' }, [
    el('div', { className: 'ptitle' }, [
      el('span', { textContent: 'Clothing Sections (Lines 1 – 14)' }),
      el('span', { style: 'color:#EF7D00', textContent: 'Click to Add' })
    ]),
    secList
  ]);

  const metaGrid = el('div', { className: 'meta' }, [
    mkField('Shop Address', el('input', { id: 'sAddr', value: 'Plot 2374, Kelvin Siwale Rd, Lusaka', oninput: calc })),
    mkField('Shop Phone', el('input', { id: 'sPhone', value: '+260 970 000 000', oninput: calc })),
    mkField('Customer Name', el('input', { id: 'cName', placeholder: 'Customer Name', oninput: calc })),
    mkField('Customer Phone', el('input', { id: 'cPhone', placeholder: '0977 000 000', oninput: calc }))
  ]);

  const table = el('table', { className: 'ot' }, [
    el('thead', null, [
      el('tr', null, [
        el('th', { style: 'width:32px', textContent: '#' }),
        el('th', { textContent: 'Clothing Section' }),
        el('th', { style: 'width:130px', textContent: 'Colour' }),
        el('th', { style: 'width:70px', textContent: 'Qty' }),
        el('th', { style: 'width:100px', textContent: 'Price / Cloth' }),
        el('th', { className: 'tr', style: 'width:95px', textContent: 'Subtotal' }),
        el('th', { style: 'width:36px', textContent: '' })
      ])
    ]),
    el('tbody', { id: 'tbody' })
  ]);

  const payGrid = el('div', { className: 'pay' }, [
    mkField('Currency', mkSel(['ZMW', 'K', 'USD'], '', 'curr')),
    mkField('Payment Method', mkSel(['Airtel Money', 'MTN MoMo', 'Zamtel Kwacha', 'Cash', 'Bank Transfer'], '', 'payM')),
    mkField('Delivery Fee', el('input', { type: 'number', id: 'deliv', value: '0', min: '0', oninput: calc })),
    mkField('Discount', el('input', { type: 'number', id: 'disc', value: '0', min: '0', oninput: calc })),
    mkField('Amount Paid', el('input', { type: 'number', id: 'paid', placeholder: '0.00', min: '0', oninput: calc }))
  ]);

  const actGrid = el('div', { className: 'act' }, [
    el('button', {
      className: 'btn',
      style: 'background:#198A00;color:#fff;font-size:.95rem',
      textContent: 'Submit & Create Receipt',
      onclick: openReceipt
    }),
    el('button', {
      className: 'btn',
      style: 'background:#ddd;color:#222',
      textContent: 'Clear / Next',
      onclick: resetAll
    })
  ]);

  const rightPanel = el('div', { className: 'panel', style: 'border-top:4px solid #198A00' }, [
    metaGrid,
    el('div', { className: 'tscroll' }, [table]),
    el('button', { className: 'btn btn-add', textContent: '+ Add Another Type of Cloth', onclick: addRow }),
    payGrid,
    actGrid
  ]);

  const receiptBox = el('div', { id: 'receipt-area', className: 'rbox' }, [
    el('div', { className: 'rh' }, [
      el('h2', { textContent: 'G TO G ONLINE SHOP' }),
      el('p', { id: 'rAddr', textContent: 'Plot 2374, Kelvin Siwale Rd, Lusaka' }),
      el('p', null, ['Tel: ', el('span', { id: 'rPhone', textContent: '+260 970 000 000' })])
    ]),
    el('div', { className: 'rm' }, [
      el('div', null, [el('b', { textContent: 'Receipt No: ' }), el('span', { id: 'rNo' })]),
      el('div', null, [el('b', { textContent: 'Date: ' }), el('span', { id: 'rDate' })]),
      el('div', null, [el('b', { textContent: 'Customer: ' }), el('span', { id: 'rCust', textContent: 'Walk-in Customer' })]),
      el('div', null, [el('b', { textContent: 'Phone: ' }), el('span', { id: 'rCPhone', textContent: 'N/A' })]),
      el('div', null, [el('b', { textContent: 'Payment: ' }), el('span', { id: 'rPay', textContent: 'Airtel Money' })])
    ]),
    el('table', { className: 'rt' }, [
      el('thead', null, [
        el('tr', null, [
          el('th', { textContent: 'Item & Colour' }),
          el('th', { className: 'tr', textContent: 'Qty' }),
          el('th', { className: 'tr', textContent: 'Price' }),
          el('th', { className: 'tr', textContent: 'Total' })
        ])
      ]),
      el('tbody', { id: 'rBody' })
    ]),
    el('div', { className: 'tot' }, [
      el('div', { className: 'frow' }, [el('span', { textContent: 'Total Clothes:' }), el('span', { id: 'rPcs', textContent: '0' })]),
      el('div', { className: 'frow' }, [el('span', { textContent: 'Subtotal:' }), el('span', { id: 'rSub', textContent: 'ZMW 0.00' })]),
      el('div', { className: 'frow' }, [el('span', { textContent: 'Delivery:' }), el('span', { id: 'rDel', textContent: 'ZMW 0.00' })]),
      el('div', { className: 'frow' }, [el('span', { textContent: 'Discount:' }), el('span', { id: 'rDis', textContent: '- ZMW 0.00' })]),
      el('div', { className: 'frow gt' }, [el('span', { textContent: 'TOTAL BILL:' }), el('span', { id: 'rTot', textContent: 'ZMW 0.00' })]),
      el('div', { className: 'frow' }, [el('span', { textContent: 'Amount Paid:' }), el('span', { id: 'rPaid', textContent: 'ZMW 0.00' })]),
      el('div', { className: 'frow' }, [el('b', { id: 'bLbl', textContent: 'Balance Due:' }), el('b', { id: 'rBal', textContent: 'ZMW 0.00' })])
    ]),
    el('div', { className: 'rf' }, [
      el('p', { textContent: 'Thank you for shopping at G to G Online Shop!' }),
      el('p', { textContent: 'Exchange within 48 hours with receipt.' })
    ])
  ]);

  const modal = el('div', { className: 'modal', id: 'recModal' }, [
    el('div', { className: 'mcard' }, [
      el('div', { className: 'mtop' }, [
        el('strong', { style: 'color:#198A00', textContent: 'Official Customer Receipt' }),
        el('button', {
          className: 'btn',
          style: 'background:#eee;color:#222;padding:4px 10px',
          textContent: 'Close X',
          onclick: closeReceipt
        })
      ]),
      el('div', { className: 'rscroll' }, [receiptBox]),
      el('div', { className: 'exp' }, [
        el('button', { className: 'btn', style: 'background:#EF7D00;color:#fff', textContent: 'Save Photo', onclick: saveImg }),
        el('button', { className: 'btn', style: 'background:#DE2010;color:#fff', textContent: 'Save PDF', onclick: savePdf }),
        el('button', { className: 'btn', style: 'background:#111;color:#fff', textContent: 'Print', onclick: function() { window.print(); } })
      ])
    ])
  ]);

  root.appendChild(el('div', { className: 'wrap' }, [topBar, el('div', { className: 'main' }, [leftPanel, rightPanel])]));
  root.appendChild(modal);
}

function pickSec(sec) {
  const rows = document.querySelectorAll('#tbody tr');
  for (let i = 0; i < rows.length; i++) {
    const sel = rows[i].querySelector('.ct');
    if (!sel.value) {
      sel.value = sec;
      rows[i].querySelector('.cq').value = 1;
      rows[i].querySelector('.cp').focus();
      calc();
      return;
    }
  }
  addRow();
  const last = document.querySelector('#tbody tr:last-child');
  last.querySelector('.ct').value = sec;
  last.querySelector('.cq').value = 1;
  last.querySelector('.cp').focus();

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

const COLORS = ['Black', 'White', 'Blue', 'Navy Blue', 'Red', 'Green', 'Orange', 'Yellow', 'Grey', 'Brown', 'Beige', 'Pink', 'Purple', 'Multi-Color'];

function el(tag, props, kids) {
  const n = document.createElement(tag);
  if (props) {
    Object.keys(props).forEach(function(k) {
      if (k === 'className') n.className = props[k];
      else if (k === 'textContent') n.textContent = props[k];
      else if (k.indexOf('on') === 0) n[k] = props[k];
      else n.setAttribute(k, props[k]);
    });
  }
  if (kids) kids.forEach(function(c) { n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
  return n;
}

function field(lbl, inp) {
  return el('div', null, [el('label', { textContent: lbl }), inp]);
}

function init() {
  const root = document.getElementById('app');

  const currSel = el('select', { id: 'curr', onchange: update });
  ['ZMW', 'K', 'USD'].forEach(function(v) { currSel.appendChild(el('option', { value: v, textContent: v })); });

  const fmtSel = el('select', { id: 'sendFormat' });
  fmtSel.appendChild(el('option', { value: 'photo', textContent: 'Send as Photo (PNG Image)' }));
  fmtSel.appendChild(el('option', { value: 'pdf', textContent: 'Send as PDF Document' }));

  const box = el('div', { className: 'box' }, [
    el('h1', { textContent: 'G to G Online Shop' }),
    el('div', { className: 'sub', textContent: 'Fill in the clothing questionnaire & send receipt to Telegram' }),

    el('div', { className: 'grid' }, [
      field('Customer Name', el('input', { id: 'cName', placeholder: 'e.g. Chanda Mwamba', oninput: update })),
      field('Customer Phone', el('input', { id: 'cPhone', placeholder: 'e.g. 0977 000 000', oninput: update })),
      field('Currency', currSel),
      field('Amount Paid', el('input', { type: 'number', id: 'paid', placeholder: '0.00', min: '0', oninput: update }))
    ]),

    el('table', null, [
      el('thead', null, [
        el('tr', null, [
          el('th', { textContent: 'Clothing Section' }),
          el('th', { textContent: 'Colour' }),
          el('th', { style: 'width:65px', textContent: 'Qty' }),
          el('th', { style: 'width:95px', textContent: 'Price' }),
          el('th', { style: 'width:34px', textContent: '' })
        ])
      ]),
      el('tbody', { id: 'tbody' })
    ]),

    el('button', { type: 'button', className: 'btn btn-add', textContent: '+ Add Another Clothing Item', onclick: addRow }),

    el('div', { className: 'tg-box' }, [
      el('div', { className: 'grid' }, [
        field('Telegram Bot Token', el('input', { id: 'botToken', placeholder: '123456:ABC-DEF...' })),
        field('Telegram Chat ID', el('input', { id: 'chatId', placeholder: 'e.g. 987654321' }))
      ]),
      field('Receipt Delivery Method on Telegram', fmtSel),
      el('button', { type: 'button', className: 'btn btn-tg', textContent: 'Submit & Send Receipt to Telegram', onclick: sendToTelegram }),
      el('div', { id: 'status' })
    ]),

    el('div', { id: 'receipt-preview' }, [
      el('div', { className: 'r-head' }, [
        el('strong', { style: 'font-size:1.1rem', textContent: 'G TO G ONLINE SHOP' }),
        el('div', { textContent: 'Lusaka, Zambia' }),
        el('div', null, ['Receipt No: ', el('span', { id: 'rNo' })])
      ]),
      el('div', null, ['Customer: ', el('span', { id: 'rCust', textContent: 'Walk-in' })]),
      el('div', null, ['Phone: ', el('span', { id: 'rPhone', textContent: 'N/A' })]),
      el('div', null, ['Date: ', el('span', { id: 'rDate' })]),
      el('table', { className: 'r-table' }, [
        el('thead', null, [
          el('tr', null, [
            el('th', { textContent: 'Item' }),
            el('th', { className: 'tr', textContent: 'Qty' }),
            el('th', { className: 'tr', textContent: 'Total' })
          ])
        ]),
        el('tbody', { id: 'rBody' })
      ]),
      el('div', { className: 'r-tot' }, [
        el('div', { className: 'row-flex' }, [el('strong', { textContent: 'TOTAL BILL:' }), el('strong', { id: 'rTot', textContent: 'ZMW 0.00' })]),
        el('div', { className: 'row-flex' }, [el('span', { textContent: 'Amount Paid:' }), el('span', { id: 'rPaid', textContent: 'ZMW 0.00' })]),
        el('div', { className: 'row-flex' }, [el('span', { id: 'bLbl', textContent: 'Balance Due:' }), el('span', { id: 'rBal', textContent: 'ZMW 0.00' })])
      ]),
      el('div', { style: 'text-align:center;margin-top:10px', textContent: 'Thank you for shopping with G to G Online Shop!' })
    ])
  ]);

  root.appendChild(box);
  document.getElementById('rNo').textContent = 'GTG-' + Math.floor(100000 + Math.random() * 900000);
  for (let i = 0; i < 3; i++) addRow();
  update();
}

function addRow() {
  const tb = document.getElementById('tbody');
  const tr = el('tr');

  const sSec = el('select', { className: 'sec', onchange: update });
  sSec.appendChild(el('option', { value: '', textContent: '-- Select Cloth --' }));
  SECTIONS.forEach(function(s) { sSec.appendChild(el('option', { value: s, textContent: s })); });

  const sCol = el('select', { className: 'col', onchange: update });
  COLORS.forEach(function(c) { sCol.appendChild(el('option', { value: c, textContent: c })); });

  const iQty = el('input', { type: 'number', className: 'qty', value: '1', min: '1', oninput: update });
  const iPrc = el('input', { type: 'number', className: 'prc', placeholder: '0.00', min: '0', step: '0.01', oninput: update });
  const bDel = el('button', { type: 'button', className: 'btn-del', textContent: 'X', onclick: function() { if (tb.rows.length > 1) { tr.remove(); update(); } } });

  tr.append(
    el('td', null, [sSec]),
    el('td', null, [sCol]),
    el('td', null, [iQty]),
    el('td', null, [iPrc]),
    el('td', null, [bDel])
  );
  tb.appendChild(tr);
}

function fmt(n) {
  return document.getElementById('curr').value + ' ' + Number(n).toFixed(2);
}

function update() {
  document.getElementById('rCust').textContent = document.getElementById('cName').value || 'Walk-in';
  document.getElementById('rPhone').textContent = document.getElementById('cPhone').value || 'N/A';
  document.getElementById('rDate').textContent = new Date().toLocaleString();

  const rb = document.getElementById('rBody');
  rb.innerHTML = '';
  let total = 0;

  document.querySelectorAll('#tbody tr').forEach(function(r) {
    const sec = r.querySelector('.sec').value;
    const col = r.querySelector('.col').value;
    const qty = parseFloat(r.querySelector('.qty').value) || 0;
    const prc = parseFloat(r.querySelector('.prc').value) || 0;
    const sub = qty * prc;

    if (sec || prc > 0) {
      total += sub;
      rb.appendChild(el('tr', null, [
        el('td', { textContent: (sec || 'Item') + ' (' + col + ')' }),
        el('td', { className: 'tr', textContent: String(qty) }),
        el('td', { className: 'tr', textContent: sub.toFixed(2) })
      ]));
    }
  });

  const paid = parseFloat(document.getElementById('paid').value) || 0;
  const bal = total - paid;

  document.getElementById('rTot').textContent = fmt(total);
  document.getElementById('rPaid').textContent = fmt(paid);
  document.getElementById('bLbl').textContent = bal < 0 ? 'Change Due:' : 'Balance Due:';
  document.getElementById('rBal').textContent = fmt(Math.abs(bal));
}

function sendToTelegram() {
  const token = document.getElementById('botToken').value.trim();
  const chatId = document.getElementById('chatId').value.trim();
  const format = document.getElementById('sendFormat').value;
  const status = document.getElementById('status');

  if (!token || !chatId) {
    status.style.color = '#DE2010';
    status.textContent = 'Please enter your Telegram Bot Token and Chat ID.';
    return;
  }
  if (!window.html2canvas || !window.jspdf) {
    status.style.color = '#EF7D00';
    status.textContent = 'Loading receipt tools, please click again in 2 seconds...';
    return;
  }

  status.style.color = '#198A00';
  status.textContent = 'Generating and sending receipt to Telegram...';

  const recEl = document.getElementById('receipt-preview');
  const recNo = document.getElementById('rNo').textContent;

  html2canvas(recEl, { scale: 2 }).then(function(canvas) {
    const formData = new FormData();
    formData.append('chat_id', chatId);
    formData.append('caption', 'Receipt ' + recNo + ' - G to G Online Shop');

    if (format === 'photo') {
      canvas.toBlob(function(blob) {
        formData.append('photo', blob, recNo + '.png');
        postTelegram('https://telegram.org' + token + '/sendPhoto', formData, format, status);
      }, 'image/png');
    } else {
      const pdf = new window.jspdf.jsPDF('p', 'mm', 'a4');
      const w = 110;
      const h = (canvas.height * w) / canvas.width;
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 50, 15, w, h);
      const pdfBlob = pdf.output('blob');
      formData.append('document', pdfBlob, recNo + '.pdf');
      postTelegram('https://telegram.org' + token + '/sendDocument', formData, format, status);
    }
  });
}

function postTelegram(url, formData, format, status) {
  fetch(url, { method: 'POST', body: formData })

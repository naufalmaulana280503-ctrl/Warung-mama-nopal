function toggleTheme() {
  let html = document.documentElement;
  let btn = document.querySelector(`.theme-btn`);
  if (html.getAttribute(`data-theme`) === `dark`) {
    html.removeAttribute(`data-theme`);
    localStorage.setItem(`warungTheme`, `light`);
    btn.innerText = `🌙 Mode Gelap`;
  } else {
    html.setAttribute(`data-theme`, `dark`);
    localStorage.setItem(`warungTheme`, `dark`);
    btn.innerText = `☀️ Mode Terang`;
  }
}

let savedTheme = localStorage.getItem(`warungTheme`);
if (savedTheme === `dark`) {
  document.documentElement.setAttribute(`data-theme`, `dark`);
  window.onload = () => {
    let btn = document.querySelector(`.theme-btn`);
    if (btn) btn.innerText = `☀️ Mode Terang`;
  };
}

function showPage(pageId) {
  let pages = document.querySelectorAll(`.page`);
  pages.forEach((page) => page.classList.remove(`active`));
  document.getElementById(pageId).classList.add(`active`);
  if (pageId === `checkout`) renderCart();
  window.scrollTo({ top: 0, behavior: `smooth` });
}

let sembakoProducts = [
  {
    id: `b01`,
    name: `Telur Ayam 1/4 Kg`,
    price: 8000,
    img: `telur.jpeg`,
    type: `sembako`,
  },
  {
    id: `b02`,
    name: `Indomie Goreng Reguler`,
    price: 3500,
    img: `indomie-goreng.jpeg`,
    type: `sembako`,
  },
  {
    id: `b03`,
    name: `Indomie Goreng Ayam Geprek`,
    price: 3500,
    img: `indomie goreng ayam geprek.jpeg`,
    type: `sembako`,
  },
  {
    id: `b04`,
    name: `Indomie Goreng Aceh`,
    price: 3500,
    img: `indomie goreng aceh.jpeg`,
    type: `sembako`,
  },
  {
    id: `b05`,
    name: `Indomie Goreng Rendang`,
    price: 3500,
    img: `indomie goreng rendang.jpeg`,
    type: `sembako`,
  },
  {
    id: `b06`,
    name: `Indomie Kuah Kari Ayam`,
    price: 3500,
    img: `indomie karie ayam.jpeg`,
    type: `sembako`,
  },
  {
    id: `b07`,
    name: `Indomie Kuah Soto Ayam`,
    price: 3500,
    img: `indomie soto ayam.jpeg`,
    type: `sembako`,
  },
  {
    id: `b08`,
    name: `Sabun Batang`,
    price: 3500,
    img: `Sabun batang.jpeg`,
    type: `sembako`,
  },
  {
    id: `b09`,
    name: `Indomie Ayam Bawang`,
    price: 3500,
    img: `indomie ayam bawang.jpeg`,
    type: `sembako`,
  },
  {
    id: `b010`,
    name: `Margarin ForVita 200g`,
    price: 6500,
    img: `Forvita margarin.jpeg`,
    type: `sembako`,
  },
  {
    id: `b011`,
    name: `Pasta Gigi Pepsodent`,
    price: 6000,
    img: `pasta gigi.jpeg`,
    type: `sembako`,
  },
  {
    id: `b012`,
    name: `Kecap Bango`,
    price: 6000,
    img: `Kecap Bango.jpeg`,
    type: `sembako`,
  },
  {
    id: `b013`,
    name: `Tepung Maizena`,
    price: 6000,
    img: `Tepung maizenaku.jpeg`,
    type: `sembako`,
  },
];

let cart = [];

function updateCartCount() {
  document.getElementById(`cart-count`).innerText = cart.reduce(
    (sum, item) => sum + item.qty,
    0,
  );
}

function saveCart() {
  localStorage.setItem(`warungCart`, JSON.stringify(cart));
  updateCartCount();
}

let savedCart = localStorage.getItem(`warungCart`);
if (savedCart) {
  cart = JSON.parse(savedCart);
  updateCartCount();
}

function showToast(message) {
  let container = document.getElementById(`toast-container`);
  if (!container) {
    container = document.createElement(`div`);
    container.id = `toast-container`;
    document.body.appendChild(container);
  }
  let toast = document.createElement(`div`);
  toast.className = `toast`;
  toast.innerText = message;
  container.appendChild(toast);
  setTimeout(() => toast.classList.add(`show`), 10);
  setTimeout(() => {
    toast.classList.remove(`show`);
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function renderProducts(filterText) {
  let grid = document.getElementById(`sembako-grid`);
  if (!grid) return;
  grid.innerHTML = ``;

  let filtered = sembakoProducts;
  if (filterText) {
    let lowerFilter = filterText.toLowerCase();
    filtered = sembakoProducts.filter((prod) =>
      prod.name.toLowerCase().includes(lowerFilter),
    );
  }

  filtered.forEach((prod) => {
    let card = document.createElement(`div`);
    card.className = `product-card`;
    let img = document.createElement(`img`);
    img.src = prod.img;
    img.alt = prod.name;
    let title = document.createElement(`h3`);
    title.innerText = prod.name;
    title.style.color = `var(--text)`;
    let priceText = document.createElement(`p`);
    priceText.className = `price`;
    priceText.innerText = `Rp ` + prod.price.toLocaleString(`id-ID`);
    let btn = document.createElement(`button`);
    btn.className = `cta-btn`;
    btn.innerText = `Beli`;
    btn.onclick = () => addToCart(prod.id, prod.name, prod.price, prod.type);
    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(priceText);
    card.appendChild(btn);
    grid.appendChild(card);
  });
}

function setupSearch() {
  let grid = document.getElementById(`sembako-grid`);
  if (grid && !document.getElementById(`search-input`)) {
    let searchContainer = document.createElement(`div`);
    searchContainer.className = `search-container`;
    let searchInput = document.createElement(`input`);
    searchInput.type = `text`;
    searchInput.id = `search-input`;
    searchInput.placeholder = `Cari sembako disini...`;
    searchInput.style.background = `var(--input-bg)`;
    searchInput.style.color = `var(--text)`;
    searchInput.onkeyup = (e) => renderProducts(e.target.value);
    searchContainer.appendChild(searchInput);
    grid.parentNode.insertBefore(searchContainer, grid);
  }
}

setupSearch();
renderProducts(``);

function addToCart(id, name, price, type) {
  let existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, name, price, qty: 1, type: type });
  }
  saveCart();
  showToast(name + ` berhasil masuk keranjang!`);
}

function updateQty(id, change) {
  let index = cart.findIndex((item) => item.id === id);
  if (index !== -1) {
    cart[index].qty += change;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveCart();
    renderCart();
  }
}

function createPulsaBtn(
  optionsContainer,
  id,
  name,
  price,
  labelText,
  priceTextLabel,
  itemType,
) {
  let btn = document.createElement(`button`);
  btn.className = `pulsa-btn`;
  btn.onclick = () => addToCart(id, name, price, itemType);
  let strong = document.createElement(`strong`);
  strong.innerText = labelText;
  let br = document.createElement(`br`);
  let text = document.createTextNode(` ` + priceTextLabel);
  btn.appendChild(strong);
  btn.appendChild(br);
  btn.appendChild(text);
  optionsContainer.appendChild(btn);
}

function detectProvider() {
  let input = document.getElementById(`phone-number`).value;
  let info = document.getElementById(`provider-info`);
  let options = document.getElementById(`pulsa-options`);

  if (input.length >= 4) {
    let prefix = input.substring(0, 4);
    let provider = `Tidak Dikenal`;
    let tsel = [`0811`, `0812`, `0813`, `0821`, `0822`, `0852`, `0853`];
    let isat = [`0814`, `0815`, `0816`, `0855`, `0856`, `0857`, `0858`];
    let xl = [`0817`, `0818`, `0819`, `0859`, `0877`, `0878`];
    let axis = [`0831`, `0832`, `0833`, `0838`];
    let tri = [`0895`, `0896`, `0897`, `0898`, `0899`];
    let smart = [
      `0881`,
      `0882`,
      `0883`,
      `0884`,
      `0885`,
      `0886`,
      `0887`,
      `0888`,
      `0889`,
    ];

    if (tsel.includes(prefix)) {
      provider = `Telkomsel`;
    } else if (isat.includes(prefix)) {
      provider = `Indosat`;
    } else if (xl.includes(prefix)) {
      provider = `XL Axiata`;
    } else if (axis.includes(prefix)) {
      provider = `AXIS`;
    } else if (tri.includes(prefix)) {
      provider = `Tri`;
    } else if (smart.includes(prefix)) {
      provider = `Smartfren`;
    }

    if (provider !== `Tidak Dikenal`) {
      info.style.display = `inline-block`;
      info.innerText = `Provider: ` + provider;
      options.classList.remove(`hidden`);
      options.innerHTML = ``;

      let adminFee = 1900;
      let p10Base = 10000;
      let p20Base = 20000;
      let p50Base = 50000;
      let p100Base = 100000;

      createPulsaBtn(
        options,
        `p10`,
        `Pulsa ` + provider + ` 10rb`,
        p10Base + adminFee,
        `Pulsa 10.000`,
        `Rp ` + (p10Base + adminFee).toLocaleString(`id-ID`),
        `digital`,
      );
      createPulsaBtn(
        options,
        `p20`,
        `Pulsa ` + provider + ` 20rb`,
        p20Base + adminFee,
        `Pulsa 20.000`,
        `Rp ` + (p20Base + adminFee).toLocaleString(`id-ID`),
        `digital`,
      );
      createPulsaBtn(
        options,
        `p50`,
        `Pulsa ` + provider + ` 50rb`,
        p50Base + adminFee,
        `Pulsa 50.000`,
        `Rp ` + (p50Base + adminFee).toLocaleString(`id-ID`),
        `digital`,
      );
      createPulsaBtn(
        options,
        `p100`,
        `Pulsa ` + provider + ` 100rb`,
        p100Base + adminFee,
        `Pulsa 100.000`,
        `Rp ` + (p100Base + adminFee).toLocaleString(`id-ID`),
        `digital`,
      );

      let harian1GB = 4200;
      let harian10GB = 7000;
      let mingguan3GB = 9100;
      let mingguan8GB = 15100;
      let bulanan6GB = 21100;
      let bulanan25GB = 83100;

      createPulsaBtn(
        options,
        `d1h`,
        `Data ` + provider + ` 1GB (1 Hari)`,
        harian1GB + adminFee,
        `1GB (1 Hari)`,
        `Rp ` + (harian1GB + adminFee).toLocaleString(`id-ID`),
        `digital`,
      );
      createPulsaBtn(
        options,
        `d10h`,
        `Data ` + provider + ` 10GB Nonstop (1 Hari)`,
        harian10GB + adminFee,
        `10GB Nonstop (1 Hari)`,
        `Rp ` + (harian10GB + adminFee).toLocaleString(`id-ID`),
        `digital`,
      );
      createPulsaBtn(
        options,
        `d3m`,
        `Data ` + provider + ` 3GB (7 Hari)`,
        mingguan3GB + adminFee,
        `3GB (7 Hari)`,
        `Rp ` + (mingguan3GB + adminFee).toLocaleString(`id-ID`),
        `digital`,
      );
      createPulsaBtn(
        options,
        `d8m`,
        `Data ` + provider + ` 8GB Tiktok/YT (7 Hari)`,
        mingguan8GB + adminFee,
        `8GB Sosmed (7 Hari)`,
        `Rp ` + (mingguan8GB + adminFee).toLocaleString(`id-ID`),
        `digital`,
      );
      createPulsaBtn(
        options,
        `d6b`,
        `Data ` + provider + ` 6GB (30 Hari)`,
        bulanan6GB + adminFee,
        `6GB (30 Hari)`,
        `Rp ` + (bulanan6GB + adminFee).toLocaleString(`id-ID`),
        `digital`,
      );
      createPulsaBtn(
        options,
        `d25b`,
        `Data ` + provider + ` 25GB (30 Hari)`,
        bulanan25GB + adminFee,
        `25GB (30 Hari)`,
        `Rp ` + (bulanan25GB + adminFee).toLocaleString(`id-ID`),
        `digital`,
      );
    } else {
      info.style.display = `inline-block`;
      info.innerText = `Nomor Provider Tidak Dikenal`;
      options.classList.add(`hidden`);
    }
  } else {
    info.style.display = `none`;
    options.classList.add(`hidden`);
  }
}

let currentIdPln = ``;
function detectPLN() {
  let input = document.getElementById(`id-pln`).value;
  let detail = document.getElementById(`pln-detail`);
  let tabs = document.getElementById(`pln-tabs`);
  let options = document.getElementById(`pln-options`);

  if (input.length >= 11) {
    currentIdPln = input;
    detail.style.display = `block`;
    detail.innerHTML = ``;

    let card = document.createElement(`div`);
    card.className = `pln-card`;
    let line1 = document.createTextNode(`IDPEL: ` + input);
    let br1 = document.createElement(`br`);
    let line2 = document.createTextNode(`NAMA: MAMA NOPAL / PT GRAHA DUTA P`);
    let br2 = document.createElement(`br`);
    let line3 = document.createTextNode(`TARIF/DAYA: R1 / 1300VA`);

    card.appendChild(line1);
    card.appendChild(br1);
    card.appendChild(line2);
    card.appendChild(br2);
    card.appendChild(line3);
    detail.appendChild(card);

    tabs.classList.remove(`hidden`);
    options.classList.remove(`hidden`);
    switchPLNTab(`token`);
  } else {
    detail.style.display = `none`;
    tabs.classList.add(`hidden`);
    options.classList.add(`hidden`);
  }
}

function switchPLNTab(tabName) {
  document
    .querySelectorAll(`.tab-btn`)
    .forEach((b) => b.classList.remove(`active`));
  if (tabName === `token`)
    document.getElementById(`tab-token`).classList.add(`active`);
  if (tabName === `pascabayar`)
    document.getElementById(`tab-pasca`).classList.add(`active`);
  if (tabName === `nontaglis`)
    document.getElementById(`tab-non`).classList.add(`active`);

  let options = document.getElementById(`pln-options`);
  options.innerHTML = ``;

  if (tabName === `token`) {
    createPulsaBtn(
      options,
      `t20`,
      `Token PLN 20rb (` + currentIdPln + `)`,
      21900,
      `20.000`,
      `Rp 21.900`,
      `digital`,
    );
    createPulsaBtn(
      options,
      `t50`,
      `Token PLN 50rb (` + currentIdPln + `)`,
      51900,
      `50.000`,
      `Rp 51.900`,
      `digital`,
    );
    createPulsaBtn(
      options,
      `t100`,
      `Token PLN 100rb (` + currentIdPln + `)`,
      101900,
      `100.000`,
      `Rp 101.900`,
      `digital`,
    );
    createPulsaBtn(
      options,
      `t200`,
      `Token PLN 200rb (` + currentIdPln + `)`,
      201900,
      `200.000`,
      `Rp 201.900`,
      `digital`,
    );
    createPulsaBtn(
      options,
      `t500`,
      `Token PLN 500rb (` + currentIdPln + `)`,
      501900,
      `500.000`,
      `Rp 501.900`,
      `digital`,
    );
    createPulsaBtn(
      options,
      `t1m`,
      `Token PLN 1 Juta (` + currentIdPln + `)`,
      1001900,
      `1.000.000`,
      `Rp 1.001.900`,
      `digital`,
    );
    createPulsaBtn(
      options,
      `t5m`,
      `Token PLN 5 Juta (` + currentIdPln + `)`,
      5001900,
      `5.000.000`,
      `Rp 5.001.900`,
      `digital`,
    );
    createPulsaBtn(
      options,
      `t10m`,
      `Token PLN 10 Juta (` + currentIdPln + `)`,
      10001900,
      `10.000.000`,
      `Rp 10.001.900`,
      `digital`,
    );
  } else if (tabName === `pascabayar`) {
    createPulsaBtn(
      options,
      `pasca`,
      `Tagihan Pascabayar (` + currentIdPln + `)`,
      152500,
      `Tagihan Bulan Ini`,
      `Rp 152.500`,
      `digital`,
    );
  } else if (tabName === `nontaglis`) {
    createPulsaBtn(
      options,
      `non`,
      `Tagihan Non-Taglis (` + currentIdPln + `)`,
      75000,
      `Tagihan Non-Taglis`,
      `Rp 75.000`,
      `digital`,
    );
  }
}

function renderCart() {
  let summary = document.getElementById(`cart-summary`);
  summary.innerHTML = ``;

  if (cart.length === 0) {
    let p = document.createElement(`p`);
    p.innerText = `Keranjang masih kosong. Yuk belanja dulu!`;
    p.style.color = `var(--text)`;
    summary.appendChild(p);
    return;
  }

  let ul = document.createElement(`ul`);
  ul.style.listStyle = `none`;
  let physicalTotal = 0;
  let digitalTotal = 0;

  cart.forEach((item) => {
    let sub = item.price * item.qty;
    if (item.type === `sembako`) {
      physicalTotal += sub;
    } else {
      digitalTotal += sub;
    }

    let li = document.createElement(`li`);
    li.style.display = `flex`;
    li.style.justifyContent = `space-between`;
    li.style.alignItems = `center`;
    li.style.marginBottom = `10px`;
    li.style.borderBottom = `1px solid var(--border)`;
    li.style.paddingBottom = `10px`;
    li.style.color = `var(--text)`;

    let textDiv = document.createElement(`div`);
    let nameSpan = document.createElement(`strong`);
    nameSpan.innerText = item.name;
    let br = document.createElement(`br`);
    let priceSpan = document.createElement(`span`);
    priceSpan.innerText = `Rp ` + item.price.toLocaleString(`id-ID`);

    textDiv.appendChild(nameSpan);
    textDiv.appendChild(br);
    textDiv.appendChild(priceSpan);

    let qtyDiv = document.createElement(`div`);
    qtyDiv.style.display = `flex`;
    qtyDiv.style.alignItems = `center`;
    qtyDiv.style.gap = `12px`;

    let btnMin = document.createElement(`button`);
    btnMin.innerText = `-`;
    btnMin.style.padding = `5px 12px`;
    btnMin.style.background = `var(--bg)`;
    btnMin.style.color = `var(--text)`;
    btnMin.style.border = `1px solid var(--border)`;
    btnMin.style.borderRadius = `6px`;
    btnMin.style.cursor = `pointer`;
    btnMin.onclick = () => updateQty(item.id, -1);

    let qtySpan = document.createElement(`span`);
    qtySpan.innerText = item.qty;
    qtySpan.style.fontWeight = `bold`;

    let btnPlus = document.createElement(`button`);
    btnPlus.innerText = `+`;
    btnPlus.style.padding = `5px 12px`;
    btnPlus.style.background = `var(--primary)`;
    btnPlus.style.color = `white`;
    btnPlus.style.border = `none`;
    btnPlus.style.borderRadius = `6px`;
    btnPlus.style.cursor = `pointer`;
    btnPlus.onclick = () => updateQty(item.id, 1);

    qtyDiv.appendChild(btnMin);
    qtyDiv.appendChild(qtySpan);
    qtyDiv.appendChild(btnPlus);
    li.appendChild(textDiv);
    li.appendChild(qtyDiv);
    ul.appendChild(li);
  });

  summary.appendChild(ul);

  let tax = Math.round(physicalTotal * 0.11);
  let grandTotal = physicalTotal + digitalTotal + tax;

  let detailDiv = document.createElement(`div`);
  detailDiv.style.marginTop = `20px`;
  detailDiv.style.paddingTop = `15px`;
  detailDiv.style.borderTop = `2px dashed var(--border)`;
  detailDiv.style.textAlign = `right`;

  if (physicalTotal > 0) {
    let subText = document.createElement(`p`);
    subText.innerText =
      `Subtotal Sembako: Rp ` + physicalTotal.toLocaleString(`id-ID`);
    subText.style.color = `var(--text)`;
    let taxText = document.createElement(`p`);
    taxText.innerText =
      `Pajak Sembako (11%): Rp ` + tax.toLocaleString(`id-ID`);
    taxText.style.color = `var(--text)`;
    detailDiv.appendChild(subText);
    detailDiv.appendChild(taxText);
  }

  if (digitalTotal > 0) {
    let digiText = document.createElement(`p`);
    digiText.innerText =
      `Total Pulsa/Token: Rp ` + digitalTotal.toLocaleString(`id-ID`);
    digiText.style.color = `var(--text)`;
    detailDiv.appendChild(digiText);
  }

  let grandText = document.createElement(`h3`);
  grandText.innerText = `Total Bayar: Rp ` + grandTotal.toLocaleString(`id-ID`);
  grandText.style.color = `var(--primary)`;
  grandText.style.marginTop = `10px`;
  grandText.style.fontSize = `18px`;

  detailDiv.appendChild(grandText);
  summary.appendChild(detailDiv);
}

function pilihMetode(btn) {
  document
    .querySelectorAll(`.pay-btn`)
    .forEach((b) => b.classList.remove(`active`));
  btn.classList.add(`active`);
}

function processCheckout() {
  let email = document.getElementById(`checkout-email`).value;
  let isConsentChecked = document.getElementById(`privacy-consent`).checked;
  let activeBtn = document.querySelector(`.pay-btn.active`);

  if (!email) {
    showToast(`Isi email kamu dulu ya!`);
    return;
  }
  if (!isConsentChecked) {
    showToast(`Mohon centang persetujuan kebijakan privasi!`);
    return;
  }
  if (cart.length === 0) {
    showToast(`Keranjang masih kosong, belanja dulu yuk!`);
    return;
  }
  if (!activeBtn) {
    showToast(`Pilih metode pembayaran dulu!`);
    return;
  }

  showToast(`Selesaikan pembayaran tunai/transfer agar resi dikirim.`);

  let paymentMethod = activeBtn.innerText;
  let waNumber = `6288289832451`;
  let textPesan = `Halo Warung Mama Nopal, saya mau order:%0A%0A`;
  let physicalTotal = 0;
  let digitalTotal = 0;

  cart.forEach((item) => {
    let sub = item.price * item.qty;
    if (item.type === `sembako`) {
      physicalTotal += sub;
    } else {
      digitalTotal += sub;
    }
    textPesan +=
      `- ` +
      item.name +
      ` (Jumlah: ` +
      item.qty +
      `) = Rp ` +
      sub.toLocaleString(`id-ID`) +
      `%0A`;
  });

  let tax = Math.round(physicalTotal * 0.11);
  let grandTotal = physicalTotal + digitalTotal + tax;

  textPesan += `%0A`;
  if (physicalTotal > 0) {
    textPesan +=
      `Subtotal Sembako: Rp ` + physicalTotal.toLocaleString(`id-ID`) + `%0A`;
    textPesan +=
      `Pajak Sembako (11%): Rp ` + tax.toLocaleString(`id-ID`) + `%0A`;
  }
  if (digitalTotal > 0) {
    textPesan +=
      `Total Pulsa/Token: Rp ` + digitalTotal.toLocaleString(`id-ID`) + `%0A`;
  }

  textPesan +=
    `*Total Bayar: Rp ` + grandTotal.toLocaleString(`id-ID`) + `*%0A`;
  textPesan += `Metode Pembayaran: ` + paymentMethod + `%0A`;
  textPesan += `Email: ` + email + `%0A%0A`;
  textPesan += `*PENTING:* Saya paham pesanan Token/Resi akan dikirim SETELAH saya melunasi pembayaran tunai / transfer.`;

  let linkWA =
    `https://api.whatsapp.com/send?phone=` + waNumber + `&text=` + textPesan;
  window.open(linkWA, `_blank`);

  cart = [];
  saveCart();
  showPage(`home`);
}

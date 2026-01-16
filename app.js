const API_URL = "https://script.google.com/macros/s/AKfycbzqO8MPv6_Avn-fAHqV4nAmm82pKMshZWBLKDoh75OetdWEm5rdgVgCZg91e4OBONQ/exec";

async function loadProducts() {
  const res = await fetch(`${API_URL}?action=getProducts`);
  const products = await res.json();
  const select = document.getElementById("product");

  products.forEach(p => {
    const opt = document.createElement("option");
    opt.value = p.product_id;
    opt.textContent = `${p.name} - RM${p.sell_price}`;
    opt.dataset.price = p.sell_price;
    select.appendChild(opt);
  });
}

async function loadOrders() {
  const res = await fetch(`${API_URL}?action=getOrders`);
  const orders = await res.json();
  const list = document.getElementById("orders");
  list.innerHTML = "";

  orders.forEach(o => {
    const li = document.createElement("li");
    li.textContent = `${o.customer} - ${o.product_id} x ${o.quantity} = RM${o.total}`;
    list.appendChild(li);
  });
}

async function addOrder() {
  const customer = document.getElementById("customer").value;
  const product = document.getElementById("product");
  const productId = product.value;
  const price = product.selectedOptions[0].dataset.price;
  const quantity = Number(document.getElementById("quantity").value);

  const payload = {
    action: "addOrder",
    customer,
    product_id: productId,
    quantity,
    total: price * quantity
  };

  await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify(payload)
  });

  loadOrders();
}

loadProducts();
loadOrders();

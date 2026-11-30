const API = "http://localhost:3000/api";

async function loadProducts(search = "") {
  const res = await fetch(`${API}/products?search=${encodeURIComponent(search)}`);
  const { items } = await res.json();

  const box = document.getElementById("products");
  box.innerHTML = items.length
    ? items.map((p) => `
      <div class="col-md-4">
        <div class="card rounded-4 h-100 overflow-hidden">
          <div class="img-box">
            <img src="${p.image}" class="card-img-top" alt="${p.name}">
          </div>
          <div class="card-body">
            <h5 class="card-title">${p.name}</h5>
            <p class="card-text">${p.description}</p>
            <p class="fw-bold">${p.price} EGP</p>
            <a href="#" class="btn btn-warning w-100 rounded-5" data-id="${p._id}">Add To Cart</a>
          </div>
        </div>
      </div>`).join("")
    : '<p class="text-center">No products found</p>';
}

loadProducts();

// البحث
document.querySelector('input[type="search"]').addEventListener("input", (e) => {
  loadProducts(e.target.value);
});
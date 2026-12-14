interface Product {
  id: number;
  title: string;
  price: number;
}

const nameInput = document.getElementById("productName") as HTMLInputElement;
const priceInput = document.getElementById("productPrice") as HTMLInputElement;
const addBtn = document.getElementById("addBtn") as HTMLButtonElement;
const productsContainer = document.getElementById(
  "productsContainer",
) as HTMLElement;
const successAlert = document.getElementById("successAlert") as HTMLElement;

let products: Product[] = [];

function getProducts(): Promise<Product[]> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "https://dummyjson.com/products");

    xhr.onload = function () {
      if (xhr.status === 200) {
        const data = JSON.parse(xhr.responseText);
        resolve(data.products);
      } else {
        reject("Error fetching products");
      }
    };

    xhr.onerror = function () {
      reject("Network error");
    };

    xhr.send();
  });
}

function displayProducts(): void {
  let content = "";

  for (let i = 0; i < products.length; i++) {
    content += `
      <div class="col-12 col-md-4">
        <div class="card p-4 shadow-sm h-100 d-flex flex-column justify-content-between">
          <div>
            <h5 class="mb-2">${products[i].title}</h5>
            <p class="text-primary fw-bold">$${products[i].price}</p>
          </div>
          <button onclick="deleteProduct(${i})" class="btn btn-danger w-100">
            Delete
          </button>
        </div>
      </div>
    `;
  }

  productsContainer.innerHTML = content;
}

function addProduct(): void {
  const title = nameInput.value.trim();
  const price = Number(priceInput.value);

  if (!title || !price) {
    return;
  }

  const newProduct: Product = {
    id: Date.now(),
    title: title,
    price: price,
  };

  products.unshift(newProduct);
  localStorage.setItem("products", JSON.stringify(products));
  displayProducts();

  nameInput.value = "";
  priceInput.value = "";

  successAlert.classList.remove("d-none");
  setTimeout(() => {
    successAlert.classList.add("d-none");
  }, 3000);
}

function deleteProduct(index: number): void {
  products.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(products));
  displayProducts();
}

addBtn.addEventListener("click", addProduct);

const savedProducts = localStorage.getItem("products");

if (savedProducts) {
  products = JSON.parse(savedProducts);
  displayProducts();
} else {
  getProducts()
    .then((data) => {
      products = data;
      localStorage.setItem("products", JSON.stringify(products));
      displayProducts();
    })
    .catch((err) => {
      console.log(err);
    });
}

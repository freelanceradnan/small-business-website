const productItem = document.getElementById("product-item");
const modal = document.getElementById("product-modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const closeModal = document.getElementById("close-modal");
const searchInput = document.getElementById("sinput");
const noProduct = document.getElementById("no-product");


function fetchMeals(searchText = "") {
  fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchText}`)
    .then(res => res.json())
    .then(data => {
      if (data.meals) {
        showProducts(data.meals);
        noProduct.style.display = "none";
      } else {
        productItem.innerHTML = "";
        noProduct.style.display = "block";
      }
    })
    .catch(err => {
      console.error(err);
    });
}


fetchMeals();


searchInput.addEventListener("input", () => {
  const searchValue = searchInput.value.trim();
  fetchMeals(searchValue);
});


function showProducts(meals) {
  productItem.innerHTML = "";

  meals.forEach(meal => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
      <h3 class="product-title">${meal.strMeal}</h3>
      <p class="product-details">${meal.strCategory}</p>
      <button class="product-button">Details</button>
    `;

    card.querySelector(".product-button").addEventListener("click", () => {
      openModal(meal);
    });

    productItem.appendChild(card);
  });
}


function openModal(meal) {
  modal.style.display = "flex";
  modalImg.src = meal.strMealThumb;
  modalTitle.innerText = meal.strMeal;
  modalDesc.innerText = meal.strInstructions
    ? meal.strInstructions.slice(0, 300) + "..."
    : "No description available";
}

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});


window.addEventListener("click", e => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

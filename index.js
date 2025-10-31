
        let accessKey = "qIbg6AOh-5MgsRXB2EEIwXu-LS2YL3NM06-KEuADT2I";

        let form = document.getElementById("form");
        let searchInput = document.getElementById("search");
        let searchResult = document.getElementById("search-result");
        let showMoreBtn = document.getElementById("showmorebtn");
        let resetBtn = document.getElementById("resetBtn");
        let lightbox = document.getElementById("lightbox");
        let lightboxImage = document.getElementById("lightbox-image");
        let lightboxCaption = document.getElementById("lightbox-caption");
        let lightboxClose = document.getElementById("lightbox-close");



        let keyword = "";
        let page = 1;

        async function searchImages() {
            keyword = searchInput.value.trim();
            if (!keyword) return;

            let url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}&per_page=12`;

            let response = await fetch(url);
            let data = await response.json();

            if (page === 1) {
                searchResult.innerHTML = "";
            }

            let results = data.results;

            results.forEach((result) => {
                let img = document.createElement("img");
                img.src = result.urls.small;
                img.alt = result.alt_description;
                searchResult.appendChild(img);
            });

            if (results.length > 0) {
                showMoreBtn.style.display = "block";
            } else {
                showMoreBtn.style.display = "none";
            }
        }

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            page = 1;
            searchImages();
        });

        showMoreBtn.addEventListener("click", () => {
            page++;
            searchImages();
        });

        resetBtn.addEventListener("click", () => {
            searchInput.value = "";
            searchResult.innerHTML = "";
            showMoreBtn.style.display = "none";
        });

        searchResult.addEventListener("click", (event) => {
            if (event.target.tagName === "IMG") {
                const clickedImage = event.target;
                lightboxImage.src = clickedImage.src;
                lightboxCaption.textContent = clickedImage.alt || "No description available.";
                lightbox.classList.remove("hidden");
            }
        });

        lightboxClose.addEventListener("click", () => {
            lightbox.classList.add("hidden");
        });

        lightbox.addEventListener("click", (event) => {
            if (event.target === lightbox) {
                lightbox.classList.add("hidden");
            }
        });
   
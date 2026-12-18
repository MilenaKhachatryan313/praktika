
document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");
    const searchToggle = document.getElementById("searchToggle");
    const searchPanel = document.getElementById("searchPanel");
    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");
    const newsGrid = document.getElementById("newsGrid");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const newsCards = document.querySelectorAll(".news-card");
    const noResults = document.getElementById("noResults");
    const backToTop = document.getElementById("backToTop");

    let currentCategory = "All";

    // ԱՄՍԱԹԻՎ
    const dateElement = document.getElementById("currentDate");

    const today = new Date();

    dateElement.textContent = today.toLocaleDateString("hy-AM", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    }).toUpperCase() + " • ՀԱՄԱՇԽԱՐՀԱՅԻՆ ՆՈՐՈՒԹՅՈՒՆՆԵՐ";


    // ԲԱՑԵԼ ԵՎ ՓԱԿԵԼ ՄԵՆՅՈՒՆ
    menuToggle.addEventListener("click", function () {

        navigation.classList.toggle("open");

        menuToggle.textContent =
            navigation.classList.contains("open") ? "✕" : "☰";

    });

    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", function () {

            navigation.classList.remove("open");
            menuToggle.textContent = "☰";

            document.querySelectorAll(".nav-link").forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");

        });

    });


    // ՈՐՈՆՄԱՆ ՊԱՏՈՒՀԱՆ
    searchToggle.addEventListener("click", function () {

        searchPanel.classList.toggle("show");

        if (searchPanel.classList.contains("show")) {
            searchInput.focus();
        }

    });


    // ՆՈՐՈՒԹՅՈՒՆՆԵՐԻ ՖԻԼՏՐԱՑԻԱ
    function filterNews() {

        const searchText = searchInput.value.toLowerCase().trim();

        let visibleCount = 0;

        newsCards.forEach(card => {

            const category = card.dataset.category;

            const title = card.querySelector("h3")
                .textContent.toLowerCase();

            const description = card.querySelector(".news-info p")
                .textContent.toLowerCase();

            const matchesCategory =
                currentCategory === "All" ||
                category === currentCategory;

            const matchesSearch =
                title.includes(searchText) ||
                description.includes(searchText) ||
                category.toLowerCase().includes(searchText);

            if (matchesCategory && matchesSearch) {

                card.classList.remove("hidden");
                visibleCount++;

            } else {

                card.classList.add("hidden");

            }

        });

        noResults.style.display =
            visibleCount === 0 ? "block" : "none";

        newsGrid.style.display =
            visibleCount === 0 ? "none" : "grid";

    }


    // ԿԱՏԵԳՈՐԻԱՆԵՐ
    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            currentCategory = this.dataset.filter;

            filterNews();

        });

    });


    // ՎԵՐՆԱԳՐԻ ՄԵՆՅՈՒԻ ԲԱԺԻՆՆԵՐ
    document.querySelectorAll(".nav-link[data-category]").forEach(link => {

        link.addEventListener("click", function () {

            currentCategory = this.dataset.category;

            filterButtons.forEach(btn => {

                btn.classList.toggle(
                    "active",
                    btn.dataset.filter === currentCategory
                );

            });

            filterNews();

        });

    });


    // ՈՐՈՆՈՒՄ
    searchButton.addEventListener("click", filterNews);

    searchInput.addEventListener("input", filterNews);

    searchInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            filterNews();
        }

    });


    // ՊԱՀՊԱՆԵԼ ՆՈՐՈՒԹՅՈՒՆԸ
    document.querySelectorAll(".save-btn").forEach(button => {

        button.addEventListener("click", function () {

            this.classList.toggle("saved");

            if (this.classList.contains("saved")) {

                this.innerHTML = "♥";
                this.setAttribute("aria-label", "Հեռացնել պահպանվածներից");

            } else {

                this.innerHTML = "♡";
                this.setAttribute("aria-label", "Պահպանել");

            }

        });

    });


    // ՀՈԴՎԱԾԻ ՊԱՏՈՒՀԱՆ
    const modal = document.createElement("div");

    modal.className = "article-modal";

    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" aria-label="Փակել">×</button>
            <span class="modal-category"></span>
            <h2></h2>
            <p></p>
            <div class="modal-footer">
                WORLD PULSE • ՀԱՄԱՇԽԱՐՀԱՅԻՆ ՆՈՐՈՒԹՅՈՒՆՆԵՐ
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    const modalClose = modal.querySelector(".modal-close");

    document.querySelectorAll(".read-more").forEach(link => {

        link.addEventListener("click", function (event) {

            event.preventDefault();

            const card = this.closest(".news-card");

            const title = card.querySelector("h3").textContent;

            const description =
                card.querySelector(".news-info p").textContent;

            const category = card.querySelector(".image-category").textContent;

            modal.querySelector(".modal-category").textContent = category;

            modal.querySelector("h2").textContent = title;

            modal.querySelector(".modal-content > p").textContent =
                description;

            modal.classList.add("active");

            document.body.style.overflow = "hidden";

        });

    });

    function closeModal() {

        modal.classList.remove("active");

        document.body.style.overflow = "";

    }

    modalClose.addEventListener("click", closeModal);

    modal.addEventListener("click", function (event) {

        if (event.target === modal) {
            closeModal();
        }

    });


    // ԲԱԺԱՆՈՐԴԱԳՐՈՒԹՅՈՒՆ
    const newsletterForm =
        document.getElementById("newsletterForm");

    const formMessage =
        document.getElementById("formMessage");

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email =
            document.getElementById("email").value.trim();

        if (email === "") {

            formMessage.textContent = "Խնդրում ենք մուտքագրել ձեր էլեկտրոնային հասցեն։";

            return;

        }

        formMessage.textContent =
            "Շնորհակալություն։ Ձեր գրանցումը հաջողությամբ ընդունվել է։";

        formMessage.style.color = "#269b65";

        newsletterForm.reset();

    });


    // ԱՎԵԼԻՆ ԴԻՏԵԼ
    const loadMore = document.getElementById("loadMore");

    loadMore.addEventListener("click", function () {

        this.textContent = "Դուք դիտել եք բոլոր նորությունները ✓";

        this.disabled = true;

        this.style.opacity = "0.6";

    });


    // ՎԵՐԱԴԱՌՆԱԼ ՎԵՐԵՎ
    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // ՓԱԿԵԼ ՊԱՏՈՒՀԱՆՆԵՐԸ ESC ԿՈՃԱԿՈՎ
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            modal.classList.remove("active");

            document.body.style.overflow = "";

            searchPanel.classList.remove("show");

        }

    });

});

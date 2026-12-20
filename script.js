
// AURELIA RESIDENCE PREMIUM

// FILTROWANIE APARTAMENTÓW

const rooms = document.getElementById("rooms");
const price = document.getElementById("price");
const sort = document.getElementById("sort");
const reset = document.getElementById("reset-filters");
const grid = document.getElementById("apartment-grid");

const cards = Array.from(
    document.querySelectorAll(".apartment-card")
);

const resultsCount = document.getElementById("results-count");
const noResults = document.getElementById("no-results");

function filterApartments() {

    const selectedRooms = rooms.value;
    const selectedPrice = price.value;

    let count = 0;

    cards.forEach(card => {

        const cardRooms = card.dataset.rooms;
        const cardPrice = Number(card.dataset.price);

        const roomsMatch =
            selectedRooms === "all" ||
            cardRooms === selectedRooms;

        const priceMatch =
            selectedPrice === "all" ||
            cardPrice <= Number(selectedPrice);

        const visible = roomsMatch && priceMatch;

        card.hidden = !visible;

        if (visible) {
            count++;
        }
    });

    resultsCount.textContent =
        "Znaleziono apartamentów: " + count;

    noResults.hidden = count !== 0;

    sortApartments();
}

// SORTOWANIE

function sortApartments() {

    const sortedCards = [...cards];

    if (sort.value === "asc") {
        sortedCards.sort((a, b) =>
            Number(a.dataset.price) -
            Number(b.dataset.price)
        );
    }

    if (sort.value === "desc") {
        sortedCards.sort((a, b) =>
            Number(b.dataset.price) -
            Number(a.dataset.price)
        );
    }

    sortedCards.forEach(card => {
        grid.appendChild(card);
    });
}

rooms.addEventListener("change", filterApartments);
price.addEventListener("change", filterApartments);
sort.addEventListener("change", sortApartments);

// RESET FILTRÓW

reset.addEventListener("click", () => {

    rooms.value = "all";
    price.value = "all";
    sort.value = "default";

    filterApartments();
});

// SZCZEGÓŁY APARTAMENTÓW

const modal = document.getElementById("apartment-modal");
const modalTitle = document.getElementById("modal-title");
const modalDetails = document.getElementById("modal-details");
const modalPrice = document.getElementById("modal-price");
const closeModal = document.getElementById("close-modal");
const askApartment = document.getElementById("ask-apartment");

let selectedApartment = "";

document.querySelectorAll(".details-button").forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".apartment-card");

        selectedApartment = button.dataset.name;

        modalTitle.textContent = selectedApartment;

        modalDetails.textContent = Array.from(
            card.querySelectorAll(".apartment-details span")
        ).map(item => item.textContent).join(" | ");

        modalPrice.textContent =
            card.querySelector(".price").textContent;

        modal.showModal();
    });
});

closeModal.addEventListener("click", () => {
    modal.close();
});

// ZAPYTANIE O APARTAMENT

askApartment.addEventListener("click", () => {

    modal.close();

    document.getElementById("message").value =
        "Dzień dobry, interesuje mnie apartament " +
        selectedApartment +
        ". Proszę o więcej informacji.";

    document.getElementById("kontakt").scrollIntoView();
});

// GALERIA ZDJĘĆ

const galleryModal = document.getElementById("gallery-modal");
const galleryPreview = document.getElementById("gallery-preview");
const closeGallery = document.getElementById("close-gallery");

document.querySelectorAll(".gallery-image").forEach((image, index) => {

    image.addEventListener("click", () => {

        galleryPreview.src =
            "./galeria" + (index + 1) + ".jpg";

        galleryPreview.alt =
            image.getAttribute("aria-label")
                .replace("Powiększ zdjęcie", "Zdjęcie");

        galleryModal.showModal();
    });
});

closeGallery.addEventListener("click", () => {
    galleryModal.close();
});

// ZAMYKANIE OKIEN PO KLIKNIĘCIU POZA NIMI

[modal, galleryModal].forEach(dialog => {

    dialog.addEventListener("click", event => {

        if (event.target !== dialog) return;

        const rect = dialog.getBoundingClientRect();

        if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        ) {
            dialog.close();
        }
    });
});

// MENU MOBILNE

const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

function closeMenu() {

    menu.classList.remove("open");

    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Otwórz menu");
}

menuToggle.addEventListener("click", () => {

    const isOpen = menu.classList.toggle("open");

    menuToggle.textContent = isOpen ? "×" : "☰";

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Zamknij menu" : "Otwórz menu"
    );
});

menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMenu();
    }
});

// FORMULARZ DEMONSTRACYJNY

const form = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

form.addEventListener("submit", event => {

    event.preventDefault();

    formMessage.textContent =
        "Formularz działa poprawnie. To wersja demonstracyjna – dane nie zostały wysłane.";

    form.reset();
});

// POWRÓT NA GÓRĘ

const backToTop = document.getElementById("back-to-top");

function updateBackToTop() {

    backToTop.classList.toggle(
        "visible",
        window.scrollY > 500
    );
}

window.addEventListener("scroll", updateBackToTop, {
    passive: true
});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0
    });
});

// URUCHOMIENIE

filterApartments();
updateBackToTop();

// INTERAKTYWNE RZUTY APARTAMENTÓW

const floorPlans = {

    A01: [
        ["Salon + kuchnia", 24, 0, 0, 210, 200],
        ["Sypialnia", 14, 210, 0, 150, 110],
        ["Łazienka", 5, 210, 110, 75, 90],
        ["Hol", 5, 285, 110, 75, 90]
    ],

    A02: [
        ["Salon + kuchnia", 32, 0, 0, 200, 200],
        ["Sypialnia", 18, 200, 0, 160, 80],
        ["Pokój 2", 14, 200, 80, 160, 65],
        ["Łazienka", 7, 200, 145, 90, 55],
        ["Hol", 5, 290, 145, 70, 55]
    ],

    A03: [
        ["Salon + kuchnia", 45, 0, 0, 200, 120],
        ["Sypialnia", 20, 200, 0, 160, 75],
        ["Pokój 2", 16, 200, 75, 160, 70],
        ["Pokój 3", 15, 0, 120, 110, 80],
        ["Łazienka", 9, 110, 120, 90, 80],
        ["Hol", 7, 200, 145, 160, 55]
    ],

    P01: [
        ["Salon + kuchnia", 70, 0, 0, 200, 125],
        ["Sypialnia", 30, 200, 0, 160, 75],
        ["Pokój 2", 22, 200, 75, 160, 65],
        ["Pokój 3", 20, 0, 125, 105, 75],
        ["Gabinet", 16, 105, 125, 95, 75],
        ["Łazienka", 12, 200, 140, 85, 60],
        ["Hol", 10, 285, 140, 75, 60]
    ]
};

// TWORZENIE SEKCJI RZUTU

const floorPlanSection = document.createElement("div");

floorPlanSection.className = "floor-plan-section";

modal.insertBefore(floorPlanSection, askApartment);

// WYŚWIETLANIE RZUTU

function showFloorPlan(apartmentId) {

    const plan = floorPlans[apartmentId];

    if (!plan) {
        floorPlanSection.innerHTML = "";
        return;
    }

    floorPlanSection.innerHTML = `
        <h3>Rzut apartamentu</h3>

        <p class="plan-instruction">
            Kliknij pomieszczenie, aby zobaczyć jego powierzchnię.
        </p>

        <svg class="floor-plan"
            viewBox="-5 -5 370 210"
            xmlns="http://www.w3.org/2000/svg"
            role="group"
            aria-label="Schemat apartamentu">

            ${plan.map((room, index) => `
                <g class="plan-room"
                    data-index="${index}"
                    role="button"
                    tabindex="0"
                    aria-pressed="false"
                    aria-label="${room[0]}, ${room[1]} metrów kwadratowych">

                    <rect
                        x="${room[2] + 2}"
                        y="${room[3] + 2}"
                        width="${room[4] - 4}"
                        height="${room[5] - 4}"
                    />

                    <text
                        x="${room[2] + room[4] / 2}"
                        y="${room[3] + room[5] / 2 - 3}"
                        text-anchor="middle">
                        ${room[0]}
                    </text>

                    <text
                        x="${room[2] + room[4] / 2}"
                        y="${room[3] + room[5] / 2 + 12}"
                        text-anchor="middle">
                        ${room[1]} m²
                    </text>

                </g>
            `).join("")}

        </svg>

        <div class="room-info" aria-live="polite">
            Wybierz pomieszczenie
        </div>

        <p class="plan-disclaimer">
            Schemat demonstracyjny.
            Nie stanowi rzeczywistego rzutu budowlanego.
        </p>
    `;

    const roomElements =
        floorPlanSection.querySelectorAll(".plan-room");

    roomElements.forEach(element => {

        function selectRoom() {

            roomElements.forEach(item => {
                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");
            });

            element.classList.add("active");
            element.setAttribute("aria-pressed", "true");

            const room = plan[Number(element.dataset.index)];

            floorPlanSection.querySelector(".room-info")
                .textContent = room[0] + " — " + room[1] + " m²";
        }

        element.addEventListener("click", selectRoom);

        element.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                selectRoom();
            }
        });
    });
}

// DOPASOWANIE RZUTU DO APARTAMENTU

document.querySelectorAll(".details-button").forEach(button => {

    button.addEventListener("click", () => {

        const apartmentId =
            button.dataset.name.split("–").pop().trim();

        showFloorPlan(apartmentId);
    });
});

// ULUBIONE APARTAMENTY

const favoritesKey = "aurelia-favorites";

let favorites = [];

try {
    const saved = JSON.parse(
        localStorage.getItem(favoritesKey) || "[]"
    );

    favorites = Array.isArray(saved) ? saved : [];
} catch {
    favorites = [];
}

let showOnlyFavorites = false;

// PRZYCISK FILTROWANIA ULUBIONYCH

const favoritesFilter = document.createElement("button");

favoritesFilter.type = "button";
favoritesFilter.className = "favorites-filter";
favoritesFilter.setAttribute("aria-pressed", "false");

grid.before(favoritesFilter);

// ZAPISYWANIE ULUBIONYCH

function saveFavorites() {

    try {
        localStorage.setItem(
            favoritesKey,
            JSON.stringify(favorites)
        );
    } catch {
        console.warn("Zapis ulubionych jest niedostępny.");
    }
}

// AKTUALIZACJA SERDUSZEK

function updateFavorites() {

    cards.forEach(card => {

        const button = card.querySelector(".favorite-button");
        const id = button.dataset.apartment;
        const isFavorite = favorites.includes(id);

        button.classList.toggle("active", isFavorite);

        button.textContent = isFavorite ? "♥" : "♡";

        button.setAttribute(
            "aria-pressed",
            String(isFavorite)
        );

        button.setAttribute(
            "aria-label",
            isFavorite
                ? "Usuń z ulubionych"
                : "Dodaj do ulubionych"
        );
    });

    favoritesFilter.textContent =
        (showOnlyFavorites
            ? "Pokaż wszystkie"
            : "♡ Ulubione") +
        " (" + favorites.length + ")";

    favoritesFilter.classList.toggle(
        "active",
        showOnlyFavorites
    );

    favoritesFilter.setAttribute(
        "aria-pressed",
        String(showOnlyFavorites)
    );
}

// DODAWANIE SERDUSZEK DO KART

cards.forEach(card => {

    const id = card.querySelector(
        ".details-button"
    ).dataset.name;

    const favoriteButton = document.createElement("button");

    favoriteButton.type = "button";
    favoriteButton.className = "favorite-button";
    favoriteButton.dataset.apartment = id;

    card.appendChild(favoriteButton);

    favoriteButton.addEventListener("click", event => {

        event.stopPropagation();

        if (favorites.includes(id)) {

            favorites = favorites.filter(
                item => item !== id
            );

        } else {

            favorites.push(id);
        }

        saveFavorites();
        updateFavorites();
        applyFavoritesFilter();
    });
});

// FILTROWANIE ULUBIONYCH

function applyFavoritesFilter() {

    filterApartments();

    if (showOnlyFavorites) {

        cards.forEach(card => {

            const id = card.querySelector(
                ".favorite-button"
            ).dataset.apartment;

            if (!favorites.includes(id)) {
                card.hidden = true;
            }
        });
    }

    const count = cards.filter(
        card => !card.hidden
    ).length;

    resultsCount.textContent =
        "Znaleziono apartamentów: " + count;

    noResults.hidden = count !== 0;
}

// OBSŁUGA PRZYCISKU ULUBIONYCH

favoritesFilter.addEventListener("click", () => {

    showOnlyFavorites = !showOnlyFavorites;

    updateFavorites();
    applyFavoritesFilter();
});

rooms.addEventListener("change", applyFavoritesFilter);
price.addEventListener("change", applyFavoritesFilter);

reset.addEventListener("click", () => {

    showOnlyFavorites = false;

    updateFavorites();
    applyFavoritesFilter();
});

// URUCHOMIENIE SYSTEMU ULUBIONYCH

updateFavorites();
applyFavoritesFilter();

// PORÓWNYWARKA APARTAMENTÓW

const comparedApartments = new Set();

const comparePanel = document.createElement("section");

comparePanel.className = "compare-panel";
comparePanel.hidden = true;

comparePanel.innerHTML = `
    <div class="compare-header">
        <h2>Porównanie apartamentów</h2>

        <button type="button" class="compare-clear">
            Wyczyść porównanie
        </button>
    </div>

    <p class="compare-count"></p>

    <div class="compare-content"></div>
`;

grid.after(comparePanel);

// FORMATOWANIE CEN

function formatComparePrice(value) {

    return new Intl.NumberFormat("pl-PL", {
        style: "currency",
        currency: "PLN",
        maximumFractionDigits: 0
    }).format(value);
}

// PRZYCISKI PORÓWNYWANIA

cards.forEach(card => {

    const compareButton = document.createElement("button");

    compareButton.type = "button";
    compareButton.className = "compare-button";
    compareButton.textContent = "+ Dodaj do porównania";
    compareButton.setAttribute("aria-pressed", "false");

    card.querySelector(".details-button")
        .after(compareButton);

    compareButton.addEventListener("click", () => {

        if (comparedApartments.has(card)) {

            comparedApartments.delete(card);

        } else {

            comparedApartments.add(card);
        }

        updateComparison();
    });
});

// POBIERANIE DANYCH APARTAMENTU

function getCompareData(card) {

    const details = Array.from(
        card.querySelectorAll(".apartment-details span")
    ).map(item => item.textContent.trim());

    const area = parseFloat(
        (details[0] || "").replace(",", ".")
    );

    const apartmentPrice = Number(card.dataset.price);

    return {

        name: card.querySelector(
            ".details-button"
        ).dataset.name,

        price: formatComparePrice(apartmentPrice),

        area: details[0] || "—",

        rooms: details[1] || "—",

        floor: details[2] || "—",

        pricePerMeter: area > 0
            ? formatComparePrice(apartmentPrice / area)
            : "—"
    };
}

// AKTUALIZACJA PORÓWNYWARKI

function updateComparison() {

    cards.forEach(card => {

        const button = card.querySelector(".compare-button");

        const selected = comparedApartments.has(card);

        button.classList.toggle("active", selected);

        button.textContent = selected
            ? "✓ Dodano do porównania"
            : "+ Dodaj do porównania";

        button.setAttribute(
            "aria-pressed",
            String(selected)
        );
    });

    const selectedCards = Array.from(comparedApartments);

    comparePanel.hidden = selectedCards.length === 0;

    comparePanel.querySelector(".compare-count")
        .textContent =
            "Wybrano apartamentów: " +
            selectedCards.length + " / 4";

    const content = comparePanel.querySelector(
        ".compare-content"
    );

    if (selectedCards.length < 2) {

        content.textContent =
            "Wybierz jeszcze jeden apartament, aby porównać oferty.";

        return;
    }

    const apartments = selectedCards.map(getCompareData);

    const parameters = [
        ["Cena", "price"],
        ["Powierzchnia", "area"],
        ["Liczba pokoi", "rooms"],
        ["Piętro", "floor"],
        ["Cena za m²", "pricePerMeter"]
    ];

    content.innerHTML = `
        <div class="compare-table-wrapper">

            <table class="compare-table">

                <thead>
                    <tr>
                        <th>Parametr</th>

                        ${apartments.map(apartment => `
                            <th>${apartment.name}</th>
                        `).join("")}
                    </tr>
                </thead>

                <tbody>

                    ${parameters.map(parameter => `
                        <tr>

                            <th scope="row">
                                ${parameter[0]}
                            </th>

                            ${apartments.map(apartment => `
                                <td>
                                    ${apartment[parameter[1]]}
                                </td>
                            `).join("")}

                        </tr>
                    `).join("")}

                </tbody>

            </table>

        </div>
    `;
}

// CZYSZCZENIE PORÓWNANIA

comparePanel.querySelector(".compare-clear")
    .addEventListener("click", () => {

        comparedApartments.clear();

        updateComparison();
    });

// URUCHOMIENIE PORÓWNYWARKI

updateComparison();

// KALKULATOR FINANSOWANIA

const financeSection = document.createElement("section");

financeSection.className = "finance-section";
financeSection.id = "finansowanie";

financeSection.innerHTML = `

    <div class="finance-heading">

        <span class="finance-eyebrow">
            AURELIA RESIDENCE / FINANSOWANIE
        </span>

        <h2>Twój apartament. Twoje możliwości.</h2>

        <p>
            Poznaj orientacyjne koszty finansowania
            wybranego apartamentu.
        </p>

    </div>

    <div class="finance-grid">

        <div class="finance-controls">

            <label for="finance-apartment">
                Wybierz apartament
            </label>

            <select id="finance-apartment">

                ${cards.map(card => `
                    <option value="${card.dataset.price}">
                        ${card.querySelector(".details-button").dataset.name}
                    </option>
                `).join("")}

            </select>

            <div class="finance-control">

                <div class="finance-label">

                    <label for="finance-deposit">
                        Wkład własny
                    </label>

                    <strong id="deposit-value">20%</strong>

                </div>

                <input type="range"
                    id="finance-deposit"
                    min="10"
                    max="90"
                    step="5"
                    value="20">

                <span id="deposit-amount"></span>

            </div>

            <div class="finance-control">

                <div class="finance-label">

                    <label for="finance-years">
                        Okres spłaty
                    </label>

                    <strong id="years-value">25 lat</strong>

                </div>

                <input type="range"
                    id="finance-years"
                    min="5"
                    max="35"
                    step="1"
                    value="25">

            </div>

            <div class="finance-control">

                <div class="finance-label">

                    <label for="finance-interest">
                        Przykładowe oprocentowanie
                    </label>

                    <strong id="interest-value">7%</strong>

                </div>

                <input type="range"
                    id="finance-interest"
                    min="3"
                    max="12"
                    step="0.1"
                    value="7">

            </div>

        </div>

        <div class="finance-result">

            <span class="finance-result-label">
                SZACUNKOWA MIESIĘCZNA RATA
            </span>

            <div id="monthly-payment"
                aria-live="polite">
                0 zł
            </div>

            <span class="finance-month">
                miesięcznie
            </span>

            <div class="finance-summary">

                <div>
                    <span>Cena apartamentu</span>
                    <strong id="finance-price"></strong>
                </div>

                <div>
                    <span>Wkład własny</span>
                    <strong id="finance-own"></strong>
                </div>

                <div>
                    <span>Kwota kredytu</span>
                    <strong id="finance-loan"></strong>
                </div>

                <div>
                    <span>Łączna suma rat</span>
                    <strong id="finance-total"></strong>
                </div>

                <div>
                    <span>Łączne odsetki</span>
                    <strong id="finance-cost"></strong>
                </div>

            </div>

            <div class="finance-bar">

                <div id="finance-bar-own"></div>

                <div id="finance-bar-loan"></div>

            </div>

            <div class="finance-legend">

                <span>● Wkład własny</span>

                <span>● Kredyt</span>

            </div>

        </div>

    </div>

    <p class="finance-disclaimer">

        Kalkulator demonstracyjny. Symulacja rat równych
        przy stałym oprocentowaniu. Nie uwzględnia prowizji,
        ubezpieczeń ani dodatkowych kosztów.
        Nie stanowi oferty bankowej.

    </p>
`;

comparePanel.after(financeSection);

// ELEMENTY KALKULATORA

const financeApartment =
    document.getElementById("finance-apartment");

const financeDeposit =
    document.getElementById("finance-deposit");

const financeYears =
    document.getElementById("finance-years");

const financeInterest =
    document.getElementById("finance-interest");

// OBLICZANIE RATY

function calculateFinance() {

    const apartmentPrice =
        Number(financeApartment.value);

    const depositPercent =
        Number(financeDeposit.value);

    const years =
        Number(financeYears.value);

    const interest =
        Number(financeInterest.value);

    const ownMoney =
        apartmentPrice * depositPercent / 100;

    const loan =
        apartmentPrice - ownMoney;

    const months =
        years * 12;

    const monthlyInterest =
        interest / 100 / 12;

    const monthlyPayment =
        monthlyInterest === 0
            ? loan / months
            : loan * monthlyInterest /
              (1 - Math.pow(
                  1 + monthlyInterest,
                  -months
              ));

    const totalPayment =
        monthlyPayment * months;

    const totalInterest =
        totalPayment - loan;

    // AKTUALIZACJA WYNIKÓW

    document.getElementById("deposit-value")
        .textContent = depositPercent + "%";

    document.getElementById("deposit-amount")
        .textContent = formatComparePrice(ownMoney);

    document.getElementById("years-value")
        .textContent = years + " lat";

    document.getElementById("interest-value")
        .textContent = interest.toFixed(1) + "%";

    document.getElementById("monthly-payment")
        .textContent = formatComparePrice(monthlyPayment);

    document.getElementById("finance-price")
        .textContent = formatComparePrice(apartmentPrice);

    document.getElementById("finance-own")
        .textContent = formatComparePrice(ownMoney);

    document.getElementById("finance-loan")
        .textContent = formatComparePrice(loan);

    document.getElementById("finance-total")
        .textContent = formatComparePrice(totalPayment);

    document.getElementById("finance-cost")
        .textContent = formatComparePrice(totalInterest);

    // WYKRES FINANSOWANIA

    document.getElementById("finance-bar-own")
        .style.width = depositPercent + "%";

    document.getElementById("finance-bar-loan")
        .style.width = (100 - depositPercent) + "%";
}

// AUTOMATYCZNA AKTUALIZACJA

[
    financeApartment,
    financeDeposit,
    financeYears,
    financeInterest
].forEach(element => {

    element.addEventListener(
        "input",
        calculateFinance
    );

    element.addEventListener(
        "change",
        calculateFinance
    );
});

// URUCHOMIENIE KALKULATORA

calculateFinance();

// ROZBUDOWANE SZCZEGÓŁY APARTAMENTÓW

const premiumApartments = {

    A01: {
        image: "a01.jpg",
        description:
            "Kameralny apartament łączący elegancję, funkcjonalność i ponadczasowy design.",
        features: [
            "Otwarta strefa dzienna",
            "Elegancka sypialnia",
            "Panoramiczne przeszklenia",
            "Przemyślany układ wnętrza"
        ]
    },

    A02: {
        image: "a02.jpg",
        description:
            "Wyjątkowa przestrzeń dla osób ceniących komfort, nowoczesną architekturę i wyrafinowane wnętrza.",
        features: [
            "Przestronny salon",
            "Dwie sypialnie",
            "Naturalne materiały",
            "Nowoczesna strefa wypoczynkowa"
        ]
    },

    A03: {
        image: "a03.jpg",
        description:
            "Reprezentacyjny apartament oferujący przestronne wnętrza i harmonijne połączenie luksusu z funkcjonalnością.",
        features: [
            "Duża strefa dzienna",
            "Trzy sypialnie",
            "Przestronna kuchnia",
            "Eleganckie wykończenie"
        ]
    },

    P01: {
        image: "a04.jpg",
        description:
            "Ekskluzywny penthouse na najwyższym piętrze, zaprojektowany z myślą o wyjątkowym komforcie i przestrzeni.",
        features: [
            "Reprezentacyjny salon",
            "Prywatna strefa sypialniana",
            "Gabinet",
            "Panoramiczne przeszklenia"
        ]
    }
};

// TWORZENIE PREZENTACJI PREMIUM

const premiumImage = document.createElement("img");

premiumImage.className = "premium-modal-image";

modalTitle.before(premiumImage);

const premiumDetails = document.createElement("div");

premiumDetails.className = "premium-modal-details";

modalPrice.after(premiumDetails);

// PRZYCISK KALKULATORA

const premiumFinanceButton =
    document.createElement("button");

premiumFinanceButton.type = "button";

premiumFinanceButton.className =
    "premium-finance-button";

premiumFinanceButton.textContent =
    "Oblicz orientacyjną ratę →";

askApartment.after(premiumFinanceButton);

let premiumSelectedPrice = 0;

// WYŚWIETLANIE SZCZEGÓŁÓW

document.querySelectorAll(".details-button")
    .forEach(button => {

        button.addEventListener("click", () => {

            const card =
                button.closest(".apartment-card");

            const id =
                button.dataset.name.split("–").pop().trim();

            const apartment = premiumApartments[id];

            if (!apartment) {

                premiumImage.hidden = true;
                premiumDetails.hidden = true;
                premiumFinanceButton.hidden = true;

                return;
            }

            premiumImage.hidden = false;
            premiumDetails.hidden = false;
            premiumFinanceButton.hidden = false;

            premiumImage.src = apartment.image;

            premiumImage.alt =
                "Wizualizacja apartamentu " +
                button.dataset.name;

            const details = Array.from(
                card.querySelectorAll(
                    ".apartment-details span"
                )
            ).map(item => item.textContent.trim());

            const area = parseFloat(
                details[0].replace(",", ".")
            );

            premiumSelectedPrice =
                Number(card.dataset.price);

            const pricePerMeter =
                premiumSelectedPrice / area;

            premiumDetails.innerHTML = `

                <div class="premium-parameters">

                    <div class="premium-parameter">
                        <span>POWIERZCHNIA</span>
                        <strong>${details[0]}</strong>
                    </div>

                    <div class="premium-parameter">
                        <span>LICZBA POKOI</span>
                        <strong>${details[1]}</strong>
                    </div>

                    <div class="premium-parameter">
                        <span>PIĘTRO</span>
                        <strong>${details[2]}</strong>
                    </div>

                    <div class="premium-parameter">
                        <span>CENA ZA M²</span>
                        <strong>
                            ${formatComparePrice(pricePerMeter)}
                        </strong>
                    </div>

                </div>

                <div class="premium-description">

                    <h3>O apartamencie</h3>

                    <p>${apartment.description}</p>

                </div>

                <div class="premium-features">

                    <h3>Najważniejsze atuty</h3>

                    <ul>

                        ${apartment.features.map(feature => `
                            <li>${feature}</li>
                        `).join("")}

                    </ul>

                </div>

                <p class="premium-disclaimer">
                    Fikcyjna oferta demonstracyjna.
                    Wizualizacja wygenerowana przez AI.
                </p>
            `;

            modal.scrollTop = 0;
        });
    });

// PRZEJŚCIE DO KALKULATORA

premiumFinanceButton.addEventListener("click", () => {

    financeApartment.value =
        String(premiumSelectedPrice);

    calculateFinance();

    modal.close();

    financeSection.scrollIntoView({
        behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth",
        block: "start"
    });
});

// ANIMACJE PREMIUM

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

// PASEK POSTĘPU PRZEWIJANIA

const scrollProgress = document.createElement("div");

scrollProgress.className = "scroll-progress";

scrollProgress.setAttribute("aria-hidden", "true");

document.body.appendChild(scrollProgress);

function updateScrollProgress() {

    const scrollHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = scrollHeight > 0
        ? window.scrollY / scrollHeight
        : 0;

    scrollProgress.style.transform =
        "scaleX(" +
        Math.max(0, Math.min(1, progress)) +
        ")";
}

window.addEventListener(
    "scroll",
    updateScrollProgress,
    { passive: true }
);

window.addEventListener(
    "resize",
    updateScrollProgress
);

updateScrollProgress();

// POJAWIANIE SIĘ ELEMENTÓW

const premiumRevealElements = document.querySelectorAll(
    "main section h2, " +
    ".apartment-card, " +
    ".gallery-image, " +
    ".finance-heading, " +
    ".finance-result"
);

if (
    "IntersectionObserver" in window &&
    !reducedMotion.matches
) {

    const premiumObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "premium-visible"
                    );

                    premiumObserver.unobserve(
                        entry.target
                    );
                }
            });
        },

        {
            threshold: 0.08
        }
    );

    premiumRevealElements.forEach(element => {

        element.classList.add("premium-reveal");

        premiumObserver.observe(element);
    });

    // DOSTĘPNOŚĆ ANIMACJI

    reducedMotion.addEventListener("change", event => {

        if (event.matches) {

            premiumObserver.disconnect();

            premiumRevealElements.forEach(element => {

                element.classList.remove(
                    "premium-reveal"
                );
            });
        }
    });
}

// ANIMOWANE NAGŁÓWKI

document.querySelectorAll("main section h2")
    .forEach(heading => {

        heading.classList.add(
            "premium-heading-line"
        );
    });

// AKTUALIZACJA PASKA PO ZMIANIE FILTRÓW

if ("ResizeObserver" in window) {

    const premiumResizeObserver =
        new ResizeObserver(updateScrollProgress);

    premiumResizeObserver.observe(document.body);
}

// INFORMACJA O PROJEKCIE DEMONSTRACYJNYM

const demoNotice = document.createElement("p");

demoNotice.textContent =
    "Aurelia Residence to fikcyjny projekt demonstracyjny. " +
    "Wizualizacje zostały wygenerowane przez AI. " +
    "Ceny i parametry mają charakter przykładowy. " +
    "Formularz nie wysyła danych.";

demoNotice.style.cssText = `
    color: #aaa;
    font-size: 12px;
    line-height: 1.8;
    text-align: center;
    max-width: 850px;
    margin: 20px auto;
    padding: 15px;
`;

document.querySelector("footer").appendChild(demoNotice);

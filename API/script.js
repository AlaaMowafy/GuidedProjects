// Get all elements
let searchInput = document.getElementById("searchInput");
let countryInfo = document.getElementById("countryInfo");
let searchBtn = document.getElementById("searchBtn");

// Event listener
searchBtn.addEventListener("click", searchCountry);

searchInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        searchCountry();
    }
});

// Built-in dataset
const countriesDatabase = [
    {
        name: { common: "Egypt" },
        capital: ["Cairo"],
        population: 104258327,
        region: "Africa",
        flags: { svg: "https://flagcdn.com/eg.svg" }
    },
    {
        name: { common: "Spain" },
        capital: ["Madrid"],
        population: 47351567,
        region: "Europe",
        flags: { svg: "https://flagcdn.com/es.svg" }
    },
    {
        name: { common: "Canada" },
        capital: ["Ottawa"],
        population: 38005238,
        region: "Americas",
        flags: { svg: "https://flagcdn.com/ca.svg" }
    },
    {
        name: { common: "France" },
        capital: ["Paris"],
        population: 67391582,
        region: "Europe",
        flags: { svg: "https://flagcdn.com/fr.svg" }
    },
    {
        name: { common: "Japan" },
        capital: ["Tokyo"],
        population: 125360000,
        region: "Asia",
        flags: { svg: "https://flagcdn.com/jp.svg" }
    },
    {
        name: { common: "Germany" },
        capital: ["Berlin"],
        population: 83240525,
        region: "Europe",
        flags: { svg: "https://flagcdn.com/de.svg" }
    }
];

// Search function built with standard Promise/async structure
function searchCountry() {
    let rawInput = searchInput.value.trim();
    let countryName = rawInput.toLowerCase();

    if (!countryName) {
        showError(`Please Enter Country Name`);
        return;
    }

    countryInfo.innerHTML = `<div class='Loading'>Searching...</div>`;

    // Simulating an asynchronous API fetch using a Promise
    new Promise((resolve, reject) => {
        setTimeout(() => {
            let found = countriesDatabase.find(c => c.name.common.toLowerCase() === countryName);
            if (found) {
                resolve([found]);
            } else {
                reject(new Error('Country Does not exist on this site'));
            }
        }, 300);
    })
    .then(data => {
        displayCountryInfo(data[0]);
    })
    .catch(error => {
        showError(error.message);
    });
}

// Show country data (Zero inline styles)
function displayCountryInfo(country) {
    countryInfo.innerHTML = `
    <div class="country-card">
        <img src="${country.flags.svg}" class="country-flag"/>
        <div class="country-details">
            <h2>${country.name.common}</h2>
            <div class="detail-item">
                <span class="detail-label">Capital:</span>
                <span>${country.capital[0]}</span>
            </div>
             <div class="detail-item">
                <span class="detail-label">Population:</span>
                <span>${country.population.toLocaleString()}</span>
            </div>
             <div class="detail-item">
                <span class="detail-label">Region:</span>
                <span>${country.region}</span>
            </div>
        </div>
    </div>
    `;
}

// Error function 
function showError(message) {
    countryInfo.innerHTML = `<div class="error-message">${message}</div>`;
}
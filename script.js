const currencies = {
    USD: "🇺🇸 США — Доллар",
    EUR: "🇪🇺 Евро",
    KGS: "🇰🇬 Кыргызстан — Сом",
    RUB: "🇷🇺 Россия — Рубль",
    KZT: "🇰🇿 Казахстан — Тенге",
    CNY: "🇨🇳 Китай — Юань",
    GBP: "🇬🇧 Великобритания — Фунт",
    CHF: "🇨🇭 Швейцария — Франк",
    JPY: "🇯🇵 Япония — Иена",
    TRY: "🇹🇷 Турция — Лира",
    CAD: "🇨🇦 Канада — Доллар",
    AED: "🇦🇪 ОАЭ — Дирхам",
    INR: "🇮🇳 Индия — Рупия",
    AUD: "🇦🇺 Австралия — Доллар",
    KRW: "🇰🇷 Южная Корея — Вона",
    SEK: "🇸🇪 Швеция — Крона",
    NOK: "🇳🇴 Норвегия — Крона",
    PLN: "🇵🇱 Польша — Злотый",
    BRL: "🇧🇷 Бразилия — Реал",
    GEL: "🇬🇪 Грузия — Лари",
    AMD: "🇦🇲 Армения — Драм",
    UZS: "🇺🇿 Узбекистан — Сум",
    TJS: "🇹🇯 Таджикистан — Сомони"
};

// Курсы в кыргызских сомах
// Данные на 03.12.2026
// Никакого подключения к интернету!

const rates = {
    USD: 87.4500,
    EUR: 94.9707,
    KGS: 1,
    RUB: 1.0562,
    KZT: 0.1925,
    CNY: 13.1296,
    GBP: 114.7912,
    CHF: 104.5677,
    JPY: 0.54845,
    TRY: 1.7219,
    CAD: 61.3964,
    AED: 23.8095,
    INR: 0.9413,
    AUD: 58.3991,
    KRW: 0.0656,
    SEK: 8.5706,
    NOK: 8.9986,
    PLN: 21.4643,
    BRL: 15.4709,
    GEL: 33.7423,
    AMD: 0.24273,
    UZS: 0.00729,
    TJS: 9.4464
};

// Заполнение списков валют
function fillCurrencies() {
    const from = document.getElementById("from");
    const to = document.getElementById("to");

    from.innerHTML = "";
    to.innerHTML = "";

    for (const code in currencies) {
        const option1 = document.createElement("option");
        option1.value = code;
        option1.textContent = currencies[code];

        const option2 = option1.cloneNode(true);

        from.appendChild(option1);
        to.appendChild(option2);
    }

    from.value = "USD";
    to.value = "KGS";
}

// Конвертация валют
function convertCurrency() {
    const amount = Number(
        document.getElementById("amount").value
    );

    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;

    const result = document.getElementById("result");

    if (!Number.isFinite(amount) || amount < 0) {
        result.textContent = "Введите правильную сумму";
        return;
    }

    const converted = amount * rates[from] / rates[to];

    result.textContent =
        amount + " " + from + " = " +
        converted.toFixed(4) + " " + to;
}

// Таблица курсов
function showRates() {
    const table = document.getElementById("ratesTable");

    table.innerHTML = "";

    for (const code in currencies) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${currencies[code]}</td>
            <td>${code}</td>
            <td>${rates[code].toFixed(4)} KGS</td>
        `;

        table.appendChild(row);
    }
}

// Обновление результата при нажатии

// Автоматический пересчёт
document.getElementById("amount")
    .addEventListener("input", convertCurrency);

document.getElementById("from")
    .addEventListener("change", convertCurrency);

document.getElementById("to")
    .addEventListener("change", convertCurrency);

// Запуск сайта
fillCurrencies();
showRates();
convertCurrency();
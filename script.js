// --- ЗАВДАННЯ 1: Валідація форми регулярними виразами (Варіант 7: поля 1, 2, 4, 6, 8) ---
const form = document.getElementById("validation-form");

const fieldsConfig = [
    {
        id: "pib",
        groupId: "group-pib",
        label: "ПІБ",
        regex: /^[А-ЯІЇЄҐA-Z][а-яіїєґa-z']+\s[А-ЯІЇЄҐA-Z]\.[А-ЯІЇЄҐA-Z]\.$/
    },
    {
        id: "variant",
        groupId: "group-variant",
        label: "Варіант",
        regex: /^\d{2}$/
    },
    {
        id: "phone",
        groupId: "group-phone",
        label: "Телефон",
        regex: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/
    },
    {
        id: "faculty",
        groupId: "group-faculty",
        label: "Факультет",
        regex: /^[А-ЯІЇЄҐA-Z]{4}$/
    },
    {
        id: "address",
        groupId: "group-address",
        label: "Адреса",
        regex: /^м\.\s\d{6}$/
    }
];

form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isAllValid = true;
    const validatedValues = [];

    fieldsConfig.forEach((field) => {
        const input = document.getElementById(field.id);
        const group = document.getElementById(field.groupId);
        const value = input.value.trim();

        if (field.regex.test(value)) {
            group.classList.remove("error");
            group.classList.add("valid");
            validatedValues.push({ label: field.label, value });
        } else {
            group.classList.remove("valid");
            group.classList.add("error");
            isAllValid = false;
        }
    });

    if (isAllValid) {
        const resultWindow = window.open("", "ValidatedDataWindow", "width=420,height=340");
        if (resultWindow) {
            const listHtml = validatedValues
                .map((item) => `<p><strong>${item.label}:</strong> ${item.value}</p>`)
                .join("");

            resultWindow.document.write(`
                <!DOCTYPE html>
                <html lang="uk">
                <head>
                    <meta charset="UTF-8">
                    <title>Введені дані (Варіант 7)</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 24px; line-height: 1.6; }
                        h2 { margin-top: 0; }
                    </style>
                </head>
                <body>
                    <h2>Введені дані</h2>
                    ${listHtml}
                </body>
                </html>
            `);
            resultWindow.document.close();
        }
    }
});

// --- ЗАВДАННЯ 2: Таблиця 6x6 та події для клітинки № 7 ---
const table = document.getElementById("grid-table");
const colorPicker = document.getElementById("color-picker");
const VARIANT_CELL = 7;

function getRandomHexColor() {
    const hex = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");
    return `#${hex}`;
}

let counter = 1;
for (let rowIdx = 0; rowIdx < 6; rowIdx++) {
    const tr = document.createElement("tr");

    for (let colIdx = 0; colIdx < 6; colIdx++) {
        const td = document.createElement("td");
        td.textContent = counter;

        if (counter === VARIANT_CELL) {
            // 1. При наведенні — випадковий колір
            td.addEventListener("mouseover", () => {
                td.style.backgroundColor = getRandomHexColor();
            });

            // 2. При Click — колір з палітри
            td.addEventListener("click", () => {
                td.style.backgroundColor = colorPicker.value;
            });

            // 3. При dblClick (Варіант 7) — зміна кольору рядків таблиці, починаючи з обраного, через один
            td.addEventListener("dblclick", () => {
                const chosenColor = colorPicker.value;
                const allRows = table.querySelectorAll("tr");
                for (let r = rowIdx; r < allRows.length; r += 2) {
                    const cellsInRow = allRows[r].querySelectorAll("td");
                    cellsInRow.forEach((cell) => {
                        cell.style.backgroundColor = chosenColor;
                    });
                }
            });
        }

        tr.appendChild(td);
        counter++;
    }

    table.appendChild(tr);
}
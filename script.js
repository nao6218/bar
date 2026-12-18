
// ==========================
// 遊戲基本資料
// ==========================

let currentOrder = null;
let selectedIngredients = {};
let isMixing = false;
let isServed = false;
let unlockedRecipes = [];

// 裝飾品
const GARNISHES = {
    "lemon": "檸檬片",
    "mint": "薄荷",
    "rosemary": "迷迭香",
    "butterfly-pea": "蝶豆花"
};

// 讀取已解鎖的圖鑑
try {
    unlockedRecipes = JSON.parse(
        localStorage.getItem("unlockedRecipes") || "[]"
    );

    if (!Array.isArray(unlockedRecipes)) {
        unlockedRecipes = [];
    }
} catch {
    unlockedRecipes = [];
}


// ==========================
// 開啟調酒工作台
// ==========================

function openMix() {

    if (isMixing || isServed || !currentOrder) return;

    document.getElementById("mixModal").style.display = "flex";

    document.getElementById("mixOrder").textContent =
        currentOrder.orderText;

    // 配方提示預設隱藏
    document.getElementById("hintBox").style.display = "none";

    updateHint();
}


// ==========================
// 關閉調酒工作台
// ==========================

function closeMix() {

    if (isMixing) return;

    document.getElementById("mixModal").style.display = "none";
}


// ==========================
// 隨機產生客人訂單
// ==========================

function newCustomer() {

    if (isMixing) return;

    // 避免連續出現相同訂單
    const availableRecipes = RECIPES.filter(
        recipe => recipe !== currentOrder
    );

    const pool = availableRecipes.length > 0
        ? availableRecipes
        : RECIPES;

    const randomIndex = Math.floor(
        Math.random() * pool.length
    );

    currentOrder = pool[randomIndex];

    isServed = false;

    // 更新客人對話
    document.getElementById("orderText").textContent =
        currentOrder.orderText;

    document.getElementById("mixOrder").textContent =
        currentOrder.orderText;

    // 隱藏配方提示、成品及裝飾區
    document.getElementById("hintBox").style.display = "none";
    document.getElementById("finishedDrink").style.display = "none";
    document.getElementById("decorationPanel").style.display = "none";

    // 清除上一杯調酒
    document.getElementById("drink-img").removeAttribute("src");
    document.getElementById("drinkName").textContent = "";

    clearGarnishes();

    // 重新顯示調酒按鈕
const mixBtn = document.getElementById("mixBtn");
mixBtn.style.visibility = "visible";
mixBtn.style.pointerEvents = "auto";

    resetMix();
}


// ==========================
// 建立材料加減按鈕
// ==========================

document.querySelectorAll("#mixModal .item").forEach(button => {

    const name = button.querySelector("span").textContent.trim();

    const wrapper = document.createElement("div");

    wrapper.className = "material-wrapper";

    button.parentNode.insertBefore(wrapper, button);

    wrapper.appendChild(button);

    const control = document.createElement("div");

    control.className = "amount-control";

    control.innerHTML = `
        <button class="minus-btn">−</button>
        <span class="amount-number">0</span>
        <button class="plus-btn">+</button>
    `;

    wrapper.appendChild(control);

    // 點擊材料圖片增加份量
    button.addEventListener("click", () => {
        changeAmount(name, 1);
    });

    // 減少材料
    control.querySelector(".minus-btn").addEventListener("click", () => {
        changeAmount(name, -1);
    });

    // 增加材料
    control.querySelector(".plus-btn").addEventListener("click", () => {
        changeAmount(name, 1);
    });
});


// ==========================
// 修改材料數量
// ==========================

function changeAmount(name, amount) {

    if (isMixing || isServed) return;

    selectedIngredients[name] = Math.max(
        0,
        (selectedIngredients[name] || 0) + amount
    );

    if (selectedIngredients[name] === 0) {
        delete selectedIngredients[name];
    }

    updateRecipe();
}


// ==========================
// 更新目前配方
// ==========================

function updateRecipe() {

    const recipeText = document.getElementById("recipe");

    const names = Object.keys(selectedIngredients);

    if (names.length === 0) {

        recipeText.textContent = "目前配方：尚未選擇";

    } else {

        recipeText.textContent =
            "目前配方：" +
            names.map(name =>
                name + " × " + selectedIngredients[name]
            ).join("、");
    }

    // 更新材料數量
    document.querySelectorAll(".material-wrapper").forEach(wrapper => {

        const name = wrapper.querySelector(".item span").textContent.trim();

        const count = selectedIngredients[name] || 0;

        wrapper.querySelector(".amount-number").textContent = count;

        wrapper.querySelector(".minus-btn").disabled = count === 0;
    });

    updateHint();
}


// ==========================
// 重新調製
// ==========================

function resetMix() {

    if (isMixing || isServed) return;

    selectedIngredients = {};

    updateRecipe();
}


// ==========================
// 開啟及關閉右側配方提示
// ==========================

function toggleHint() {

    if (isMixing || isServed) return;

    const box = document.getElementById("hintBox");

    // 已展開：點擊後收起
    if (box.style.display === "block") {

        box.style.display = "none";

    } else {

        // 尚未展開：點擊後顯示
        updateHint();

        box.style.display = "block";
    }
}


// ==========================
// 更新配方提示內容
// ==========================

function updateHint() {

    if (!currentOrder) return;

    const box = document.getElementById("hintBox");

    let html = `
        <h3>${currentOrder.name}</h3>
        <p>目前份量 / 所需份量</p>
    `;

    for (const [name, amount] of Object.entries(currentOrder.ingredients)) {

        const count = selectedIngredients[name] || 0;

        const required = amount.min === amount.max
            ? amount.min
            : amount.min + "～" + amount.max;

        const correct =
            count >= amount.min &&
            count <= amount.max;

        let status = "";

        if (count < amount.min) {

            status = "還差 " + (amount.min - count) + " 份";

        } else if (count > amount.max) {

            status = "多了 " + (count - amount.max) + " 份";

        } else {

            status = "✓ 正確";
        }

        html += `
            <div class="hint-row">

                <span>${name}</span>

                <span class="${correct ? "correct" : "incorrect"}">

                    ${count} / ${required} 份

                    <br>

                    ${status}

                </span>

            </div>
        `;
    }

    // 檢查是否加入多餘材料
    const extra = Object.keys(selectedIngredients).filter(
        name => !(name in currentOrder.ingredients)
    );

    if (extra.length > 0) {

        html += `
            <p class="incorrect">
                多餘材料：${extra.join("、")}
            </p>
        `;
    }

    html += `
        <p>調酒成功後可自由添加裝飾品</p>
    `;

    box.innerHTML = html;
}


// ==========================
// 判斷配方是否正確
// ==========================

function checkRecipe(recipe) {

    const required = recipe.ingredients;

    // 檢查必要材料及份量
    for (const name in required) {

        const amount = selectedIngredients[name] || 0;

        if (
            amount < required[name].min ||
            amount > required[name].max
        ) {
            return false;
        }
    }

    // 檢查多餘材料
    for (const name in selectedIngredients) {

        if (!(name in required)) {
            return false;
        }
    }

    return true;
}


// ==========================
// 完成調酒
// ==========================

function finishMix() {

    if (isMixing || isServed || !currentOrder) return;

    if (Object.keys(selectedIngredients).length === 0) {

        alert("請先選擇調酒材料！");

        return;
    }

    isMixing = true;

    const shaker = document.getElementById("shaker-img");

    // 播放雪克杯動畫
    if (shaker) {
        shaker.classList.add("shaking");
    }

    setTimeout(() => {

        if (shaker) {
            shaker.classList.remove("shaking");
        }

        isMixing = false;

        if (checkRecipe(currentOrder)) {

            // 解鎖圖鑑
            unlockRecipe(currentOrder.name);

            // 關閉調酒工作台
            closeMix();

            // 顯示成品
            showFinishedDrink();

        } else {

            alert(
                "客人：嗯……好像不是我想要的味道。\n" +
                "再試一次吧！"
            );
        }

    }, 1000);
}


// ==========================
// 顯示完成的調酒
// ==========================

function showFinishedDrink() {

    if (!currentOrder) return;

    isServed = true;

    const finishedDrink = document.getElementById("finishedDrink");

    const drinkImg = document.getElementById("drink-img");

    const drinkName = document.getElementById("drinkName");

    // 清除之前的裝飾
    clearGarnishes();

    // 載入成品圖片
    drinkImg.src = currentOrder.image;

    drinkImg.alt = currentOrder.name;

    // 顯示調酒名稱
    drinkName.textContent = currentOrder.name;

    // 顯示成品及右側裝飾區
    finishedDrink.style.display = "block";

    document.getElementById("decorationPanel").style.display = "block";

    // 播放酒杯出現動畫
    drinkImg.style.animation = "none";

    void drinkImg.offsetWidth;

    drinkImg.style.animation = "";

    // 更新客人對話
    document.getElementById("orderText").textContent =
        "太棒了！再幫我的" +
        currentOrder.name +
        "加點裝飾吧！";

    // 暫時隱藏調酒按鈕
const mixBtn = document.getElementById("mixBtn");
mixBtn.style.visibility = "hidden";
mixBtn.style.pointerEvents = "none";
}


// ==========================
// 加入或移除成品裝飾
// ==========================

function addGarnish(type) {

    if (!isServed || isMixing) return;

    if (!(type in GARNISHES)) return;

    const layer = document.getElementById("garnishLayer");

    const existing = layer.querySelector(".garnish-" + type);

    // 已加入的裝飾，再點一次就移除
    if (existing) {

        existing.remove();

        updateGarnishButtons();

        return;
    }

    // 建立裝飾圖片
    const img = document.createElement("img");

    img.src = "images/" + type + ".png";

    img.alt = GARNISHES[type];

    img.className = "garnish-on-drink garnish-" + type;

    // 疊加到酒杯上
    layer.appendChild(img);

    updateGarnishButtons();
}


// ==========================
// 更新裝飾按鈕選取狀態
// ==========================

function updateGarnishButtons() {

    const layer = document.getElementById("garnishLayer");

    document.querySelectorAll(".decoration-grid button").forEach(button => {

        const type = Object.keys(GARNISHES).find(key =>
            button.getAttribute("onclick")?.includes("'" + key + "'")
        );

        const selected = type
            ? Boolean(layer.querySelector(".garnish-" + type))
            : false;

        button.classList.toggle("selected-garnish", selected);

        button.setAttribute("aria-pressed", String(selected));
    });
}


// ==========================
// 清除全部裝飾
// ==========================

function clearGarnishes() {

    document.getElementById("garnishLayer").innerHTML = "";

    updateGarnishButtons();
}


// ==========================
// 完成出餐／下一位客人
// ==========================

function nextCustomer() {

    if (isMixing || !isServed) return;

    document.getElementById("finishedDrink").style.display = "none";
    document.getElementById("decorationPanel").style.display = "none";

    clearGarnishes();

    // 產生下一位客人
    newCustomer();

    // 確保調酒按鈕重新啟用
    const mixBtn = document.getElementById("mixBtn");

    mixBtn.style.visibility = "visible";
    mixBtn.style.pointerEvents = "auto";
}


// ==========================
// 解鎖調酒圖鑑
// ==========================

function unlockRecipe(name) {

    if (!unlockedRecipes.includes(name)) {

        unlockedRecipes.push(name);

        try {

            localStorage.setItem(
                "unlockedRecipes",
                JSON.stringify(unlockedRecipes)
            );

        } catch {

            // 無法儲存時保留本次遊戲紀錄
        }
    }
}


// ==========================
// 開啟調酒圖鑑
// ==========================

function openCollection() {

    if (isMixing) return;

    const list = document.getElementById("collectionList");

    list.innerHTML = "";

    // 計算已解鎖數量
    const unlockedCount = RECIPES.filter(
        recipe => unlockedRecipes.includes(recipe.name)
    ).length;

    document.getElementById("collectionCount").textContent =
        "已解鎖：" + unlockedCount + " / " + RECIPES.length;

    // 建立圖鑑卡片
    RECIPES.forEach(recipe => {

        const card = document.createElement("div");

        card.className = "recipe-card";

        if (unlockedRecipes.includes(recipe.name)) {

            const ingredients = Object.entries(recipe.ingredients)
                .map(([name, amount]) => {

                    const quantity = amount.min === amount.max
                        ? amount.min
                        : amount.min + "～" + amount.max;

                    return name + " × " + quantity;

                }).join("、");

            card.innerHTML = `

                <img src="${recipe.image}"
                     class="collection-drink-img"
                     alt="${recipe.name}">

                <h3>${recipe.name}</h3>

                <p>${recipe.description}</p>

                <p>${ingredients}</p>

            `;

        } else {

            card.classList.add("locked");

            card.innerHTML = `

                <div class="locked-drink">🔒</div>

                <h3>？？？</h3>

                <p>尚未解鎖</p>

            `;
        }

        list.appendChild(card);
    });

    document.getElementById("collectionModal").style.display = "flex";
}


// ==========================
// 關閉調酒圖鑑
// ==========================

function closeCollection() {

    document.getElementById("collectionModal").style.display = "none";
}


// ==========================
// 遊戲開始
// ==========================

newCustomer();

// ==========================
// BGM 音樂控制
// ==========================

const bgm = document.getElementById("bgm");
const bgmBtn = document.getElementById("bgmBtn");

// 預設音量
bgm.volume = 0.4;

// 更新按鈕文字
function updateBGMButton() {
    if (bgm.paused) {
        bgmBtn.textContent = "♫ 播放";
    } else {
        bgmBtn.textContent = "♫ 靜音";
    }
}

// 播放 / 靜音切換
function toggleBGM() {

    if (bgm.paused) {

        bgm.play().then(() => {
            updateBGMButton();
        }).catch(error => {
            console.log("音樂播放失敗：", error);
        });

    } else {

        bgm.pause();
        updateBGMButton();

    }
}

// 嘗試進入網頁時自動播放
bgm.play().then(() => {
    updateBGMButton();
}).catch(() => {
    updateBGMButton();
});

// 瀏覽器阻擋自動播放時，第一次與網頁互動後開始播放
document.addEventListener("pointerdown", function startBGM(event) {

    if (event.target.closest("#bgmBtn")) return;

    if (bgm.paused) {
        bgm.play().then(updateBGMButton).catch(() => {});
    }

}, { once: true });
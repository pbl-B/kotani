
function searchItems() {
    const keyword = document.getElementById("keyword")
        .value.trim().toLowerCase();

    const category = document.getElementById("category").value;

    const cards = document.querySelectorAll(".item-card");

    let count = 0;

    cards.forEach(card => {
        const name = card.dataset.name.toLowerCase();
        const place = card.dataset.place.toLowerCase();
        const itemCategory = card.dataset.category;

        const matchesKeyword =
            name.includes(keyword) || place.includes(keyword);

        const matchesCategory =
            category === "" || itemCategory === category;

        if (matchesKeyword && matchesCategory) {
            card.style.display = "";
            count++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("result-count").textContent =
        count + "件の落とし物";

    document.getElementById("no-result").hidden = count !== 0;
}

// 落とし物登録フォーム
const registerForm = document.getElementById("register-form");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const itemName =
            document.getElementById("item-name").value.trim();

        const foundDate =
            document.getElementById("item-date").value;

        const foundLocation =
            document.getElementById("item-place").value.trim();

        const description =
            document.getElementById("item-description").value.trim();

        if (!itemName || !foundDate || !foundLocation || !description) {
            alert("必須項目を入力してください。");
            return;
        }

        alert(
            "落とし物の登録を受け付けました。\n\n" +
            "※現在は画面確認用の仮登録です。"
        );

        registerForm.reset();
    });
}

// 紛失物登録フォーム
const missingForm = document.getElementById("missing-form");

if (missingForm) {
    missingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const itemName =
            document.getElementById("missing-name").value.trim();

        const lostDate =
            document.getElementById("missing-date").value;

        const lostLocation =
            document.getElementById("missing-place").value.trim();

        const description =
            document.getElementById("missing-description").value.trim();

        if (!itemName || !lostDate || !lostLocation || !description) {
            alert("必須項目を入力してください。");
            return;
        }

        alert(
            "紛失物の登録を受け付けました。\n\n" +
            "※現在は画面確認用の仮登録です。"
        );

        missingForm.reset();
    });
}

// 紛失物一覧の検索
function searchMissingItems() {
    const keyword = document
        .getElementById("missing-keyword")
        .value.trim()
        .toLowerCase();

    const cards = document.querySelectorAll(
        "#missing-item-list .item-card"
    );

    let count = 0;

    cards.forEach(card => {
        const name = card.dataset.name.toLowerCase();
        const place = card.dataset.place.toLowerCase();

        const matches =
            name.includes(keyword) ||
            place.includes(keyword);

        if (matches) {
            card.style.display = "";
            count++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("missing-result-count")
        .textContent = count + "件の紛失物";

    document.getElementById("missing-no-result")
        .hidden = count !== 0;
}

// 紛失物詳細画面
const missingDetailName = document.getElementById("detail-name");

if (missingDetailName) {

    // 仮の紛失物データ
    const missingItems = {
        "1": {
            name: "黒色の財布",
            date: "2026年11月20日",
            place: "学生食堂",
            description: "黒色の二つ折り財布です。"
        },
        "2": {
            name: "ワイヤレスイヤホン",
            date: "2026年11月22日",
            place: "図書館",
            description: "白色のワイヤレスイヤホンです。"
        },
        "3": {
            name: "青色の筆箱",
            date: "2026年11月24日",
            place: "3号館",
            description: "青色の布製の筆箱です。"
        }
    };

    // URLからIDを取得
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const item = missingItems[id];

    if (item) {
        document.getElementById("detail-name").textContent =
            item.name;

        document.getElementById("detail-date").textContent =
            item.date;

        document.getElementById("detail-place").textContent =
            item.place;

        document.getElementById("detail-description").textContent =
            item.description;
    } else {
        document.getElementById("detail-name").textContent =
            "紛失物が見つかりません";

        document.getElementById("detail-date").textContent = "-";
        document.getElementById("detail-place").textContent = "-";
        document.getElementById("detail-description").textContent =
            "指定された紛失物は存在しないか、削除されています。";
    }
}

// 自分の紛失物管理画面
const myReportsList = document.getElementById("myreports-list");

if (myReportsList) {

    // 仮の登録データ
    let myReports = [
        {
            id: 1,
            name: "黒色の財布",
            date: "2026年11月20日",
            place: "学生食堂",
            description: "黒色の二つ折り財布です。",
            status: "searching"
        },
        {
            id: 2,
            name: "ワイヤレスイヤホン",
            date: "2026年11月22日",
            place: "図書館",
            description: "白色のワイヤレスイヤホンです。",
            status: "searching"
        }
    ];

    // HTMLに表示する文字列を安全に変換
    function escapeMyReportHTML(value) {
        return String(value).replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    // 一覧を表示
    function displayMyReports() {
        myReportsList.innerHTML = "";

        myReports.forEach(report => {
            const isResolved = report.status === "resolved";

            const card = document.createElement("div");
            card.className = "myreport-card";

            card.innerHTML = `
                <span class="myreport-status ${isResolved ? "resolved" : ""}">
                    ${isResolved ? "解決済み" : "捜索中"}
                </span>

                <h3>${escapeMyReportHTML(report.name)}</h3>

                <p>紛失日時：
                    ${escapeMyReportHTML(report.date)}
                </p>

                <p>紛失場所：
                    ${escapeMyReportHTML(report.place)}
                </p>

                <p>特徴：
                    ${escapeMyReportHTML(report.description)}
                </p>

                <div class="myreport-actions">
                    <button class="myreport-edit"
                        data-action="edit" data-id="${report.id}"
                        ${isResolved ? "disabled" : ""}>
                        編集
                    </button>

                    <button class="myreport-resolve"
                        data-action="resolve" data-id="${report.id}"
                        ${isResolved ? "disabled" : ""}>
                        解決済みにする
                    </button>

                    <button class="myreport-delete"
                        data-action="delete" data-id="${report.id}">
                        削除
                    </button>
                </div>
            `;

            myReportsList.appendChild(card);
        });

        document.getElementById("myreports-count").textContent =
            "登録件数：" + myReports.length + "件";

        document.getElementById("myreports-empty").hidden =
            myReports.length !== 0;
    }

    // ボタン操作
    myReportsList.addEventListener("click", function(event) {
        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const id = Number(button.dataset.id);
        const action = button.dataset.action;

        const report = myReports.find(item => item.id === id);

        if (!report) return;

        if (action === "edit") {
            const newName = prompt("紛失物の名前を入力してください。", report.name);

            if (newName === null) return;

            if (!newName.trim()) {
                alert("名前を入力してください。");
                return;
            }

            report.name = newName.trim();
            displayMyReports();
        }

        if (action === "resolve") {
            if (confirm("この紛失物を解決済みにしますか？")) {
                report.status = "resolved";
                displayMyReports();
            }
        }

        if (action === "delete") {
            if (confirm("この紛失物の登録を削除しますか？")) {
                myReports = myReports.filter(item => item.id !== id);
                displayMyReports();
            }
        }
    });

    displayMyReports();
}

// 受け取り申請画面
const applicationForm = document.getElementById("application-form");

if (applicationForm) {

    // 表示確認用の落とし物データ
    const applicationItems = {
        "1": {
            name: "黒色の財布",
            place: "学生食堂"
        },
        "2": {
            name: "ワイヤレスイヤホン",
            place: "図書館"
        },
        "3": {
            name: "青色の筆箱",
            place: "3号館"
        }
    };

    // URLから落とし物IDを取得
    const params = new URLSearchParams(window.location.search);
    const itemId = params.get("id");
    const item = applicationItems[itemId];

    if (item) {
        document.getElementById("application-item-name").textContent =
            item.name;

        document.getElementById("application-item-place").textContent =
            "拾得場所：" + item.place;
    } else {
        document.getElementById("application-item-name").textContent =
            "対象の落とし物が見つかりません";

        document.getElementById("application-item-place").textContent =
            "一覧から落とし物を選択してください。";

        applicationForm.querySelector("button[type='submit']").disabled = true;
    }

    // 申請内容を確認画面へ渡す
    applicationForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const preferredDatetime =
            document.getElementById("preferred-datetime").value;

        const message =
            document.getElementById("application-message").value.trim();

        if (!preferredDatetime || !message) {
            alert("必須項目を入力してください。");
            return;
        }

        const applicationData = {
            itemId: itemId,
            itemName: item.name,
            preferredDatetime: preferredDatetime,
            message: message
        };

        sessionStorage.setItem(
            "applicationData",
            JSON.stringify(applicationData)
        );

        location.href = "confirm.html";
    });
}

// 申請内容確認画面
const confirmSubmitButton = document.getElementById("confirm-submit");

if (confirmSubmitButton) {

    // 一時保存した申請内容を取得
    const savedApplication =
        sessionStorage.getItem("applicationData");

    if (!savedApplication) {
        alert("申請情報がありません。最初からやり直してください。");
        location.href = "lostlist.html";
    } else {

        const confirmData = JSON.parse(savedApplication);

        document.getElementById("confirm-item-name").textContent =
            confirmData.itemName;

        document.getElementById("confirm-datetime").textContent =
            confirmData.preferredDatetime.replace("T", " ");

        document.getElementById("confirm-message").textContent =
            confirmData.message;

        // 入力画面に戻る
        document.getElementById("confirm-back").addEventListener(
            "click",
            function() {
                location.href =
                    "application.html?id=" + encodeURIComponent(confirmData.itemId);
            }
        );

        // 申請を確定する
        confirmSubmitButton.addEventListener("click", function() {

            if (!confirm("この内容で受け取り申請を確定しますか？")) {
                return;
            }

            location.href = "complete.html";
        });
    }
}

// ゴミ持ち込みガイドアプリ
let allData = [];

// データ読み込み
async function loadData() {
  const files = ["data/shinjo.json", "data/yamagata.json"];
  const loaded = [];
  for (const file of files) {
    try {
      const res = await fetch(file);
      if (res.ok) {
        loaded.push(await res.json());
      }
    } catch (e) {
      console.warn(`${file} の読み込みをスキップ:`, e);
    }
  }
  allData = loaded;
}

// 曜日名を取得（営業日チェック用）
function getDayKey(date) {
  const days = [
    "sunday", "monday", "tuesday", "wednesday",
    "thursday", "friday", "saturday",
  ];
  return days[date.getDay()];
}

// 当日の閉店時間を取得（土曜日短縮営業対応）
function getCloseTime(facility, date) {
  const dayKey = getDayKey(date || new Date());
  if (dayKey === "saturday" && facility.saturdayCloseTime) {
    return facility.saturdayCloseTime;
  }
  return facility.closeTime;
}

// 施設が今日営業しているかチェック
function checkAvailability(facility) {
  const now = new Date();
  const dayKey = getDayKey(now);

  // 祝日チェック
  if (isHoliday(now) && facility.holidays === "closed") {
    return {
      status: "closed",
      reason: "祝日のため休業",
      nextAvailable: findNextAvailableDate(facility),
    };
  }

  // 曜日チェック
  if (!facility.businessDays[dayKey]) {
    return {
      status: "closed",
      reason: "本日は定休日",
      nextAvailable: findNextAvailableDate(facility),
    };
  }

  // 当日の閉店時間（土曜短縮対応）
  const todayCloseTime = getCloseTime(facility, now);

  // 時間チェック
  const currentTime = formatTime(now);
  if (currentTime < facility.openTime) {
    return {
      status: "closed",
      reason: `まだ開いていません（${facility.openTime}から）`,
      opensToday: true,
      openTime: facility.openTime,
    };
  }

  if (currentTime >= todayCloseTime) {
    return {
      status: "closed",
      reason: "本日の受付は終了しました",
      nextAvailable: findNextAvailableDate(facility),
    };
  }

  // 閉まる30分前チェック
  const closeMinutes = timeToMinutes(todayCloseTime);
  const currentMinutes = timeToMinutes(currentTime);
  const remaining = closeMinutes - currentMinutes;

  if (remaining <= 30) {
    return {
      status: "closing-soon",
      reason: `まもなく受付終了（${todayCloseTime}まで、残り${remaining}分）`,
      closeTime: todayCloseTime,
    };
  }

  return {
    status: "open",
    reason: `受付中（${todayCloseTime}まで）`,
    closeTime: todayCloseTime,
  };
}

// 時間文字列を生成（HH:MM）
function formatTime(date) {
  const h = String(date.getHours()).padStart(2, "0");
  const m = String(date.getMinutes()).padStart(2, "0");
  return `${h}:${m}`;
}

// 時間を分に変換
function timeToMinutes(timeStr) {
  const [h, m] = timeStr.split(":").map(Number);
  return h * 60 + m;
}

// 次の営業日を探す
function findNextAvailableDate(facility) {
  const now = new Date();
  for (let i = 1; i <= 14; i++) {
    const nextDate = new Date(now);
    nextDate.setDate(now.getDate() + i);
    const dayKey = getDayKey(nextDate);

    if (facility.businessDays[dayKey]) {
      if (facility.holidays === "closed" && isHoliday(nextDate)) {
        continue;
      }
      const month = nextDate.getMonth() + 1;
      const day = nextDate.getDate();
      const dayNames = ["日", "月", "火", "水", "木", "金", "土"];
      const dayName = dayNames[nextDate.getDay()];
      return {
        text: `${month}月${day}日（${dayName}）`,
        closeTime: getCloseTime(facility, nextDate),
      };
    }
  }
  return { text: "不明", closeTime: facility.closeTime };
}

// 検索実行
function search(query) {
  if (!query.trim()) return { items: [], cannotAccept: [] };

  const searchTerm = query.trim().toLowerCase();
  const items = [];
  const cannotAccept = [];

  for (const cityData of allData) {
    // 施設の品目を検索
    for (const facility of cityData.facilities) {
      for (const item of facility.items) {
        if (
          item.name.toLowerCase().includes(searchTerm) ||
          item.category.toLowerCase().includes(searchTerm)
        ) {
          const availability = checkAvailability(facility);
          items.push({
            city: cityData.city,
            facility,
            item,
            availability,
          });
        }
      }
    }

    // 受入不可品目を検索
    if (cityData.cannotAccept) {
      for (const ca of cityData.cannotAccept) {
        if (ca.name.toLowerCase().includes(searchTerm)) {
          cannotAccept.push({
            city: cityData.city,
            ...ca,
          });
        }
      }
    }
  }

  return { items, cannotAccept };
}

// 施設の料金表示
function renderFacilityFee(facility, item) {
  // 無料回収品目チェック
  if (facility.freeItems) {
    for (const freeItem of facility.freeItems) {
      if (item.name.includes(freeItem) || item.category.includes("無料回収")) {
        return '<span class="detail-value fee">無料</span>';
      }
    }
  }

  // feePerUnit形式（180円/10kg等）
  if (facility.feePerUnit) {
    const fee = facility.feePerUnit;
    return `<span class="detail-value fee">${fee.price}円 / ${fee.unit}</span>`;
  }

  return '<span class="detail-value fee">要問合せ</span>';
}

// ステータスバッジのクラス名を取得
function getStatusClass(status) {
  if (status === "open") return "status-open";
  if (status === "closing-soon") return "status-closing-soon";
  return "status-closed";
}

// ステータスバッジのテキスト
function getStatusText(availability) {
  if (availability.status === "open") return "持ち込み可";
  if (availability.status === "closing-soon") return "まもなく終了";
  return "本日休み";
}

// 結果をレンダリング
function renderResults(results) {
  const resultsEl = document.getElementById("results");
  const emptyEl = document.getElementById("emptyState");

  if (results.items.length === 0 && results.cannotAccept.length === 0) {
    resultsEl.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon">🔍</div>
        <p>該当するゴミが見つかりませんでした</p>
        <p style="font-size: 13px; margin-top: 8px; color: #aaa;">
          別のキーワードで検索してみてください
        </p>
      </div>
    `;
    emptyEl.classList.add("hidden");
    return;
  }

  emptyEl.classList.add("hidden");

  let html = "";

  // 持ち込み可能な品目
  for (const r of results.items) {
    const statusClass = getStatusClass(r.availability.status);
    const statusText = getStatusText(r.availability);
    const feeHtml = renderFacilityFee(r.facility, r.item);

    // 営業日情報を生成
    const days = r.facility.businessDays;
    const dayLabels = [
      { key: "monday", label: "月" },
      { key: "tuesday", label: "火" },
      { key: "wednesday", label: "水" },
      { key: "thursday", label: "木" },
      { key: "friday", label: "金" },
      { key: "saturday", label: "土" },
      { key: "sunday", label: "日" },
    ];
    const openDays = dayLabels
      .map(d => days[d.key] ? d.label : `<s>${d.label}</s>`)
      .join(" ");

    html += `
      <div class="result-card">
        <div class="result-header">
          <div>
            <span class="result-city">${r.city}</span>
            <div class="result-item-name">${r.item.name}</div>
            <span class="result-category">${r.item.category}</span>
          </div>
          <span class="status-badge ${statusClass}">${statusText}</span>
        </div>

        <div class="result-details">
          <div class="detail-row">
            <span class="detail-label">状況</span>
            <span class="detail-value">${r.availability.reason}</span>
          </div>

          <div class="detail-row">
            <span class="detail-label">準備</span>
            <span class="detail-value preparation">${r.item.preparation || "特になし"}</span>
          </div>

          <div class="detail-row">
            <span class="detail-label">費用</span>
            <div class="detail-value">${feeHtml}</div>
          </div>
        </div>

        ${
          r.availability.nextAvailable
            ? `<div class="next-available">📅 次回持ち込み可能: ${r.availability.nextAvailable.text}（${r.facility.openTime}〜${r.availability.nextAvailable.closeTime}）</div>`
            : ""
        }

        ${r.item.notes ? `<div class="notes">⚠️ ${r.item.notes}</div>` : ""}

        <div class="facility-info">
          <div class="facility-name">📍 ${r.facility.name}</div>
          <div class="facility-type">${r.facility.type || ""}</div>
          <div class="facility-address">${r.facility.address}</div>
          <div class="facility-phone">📞 <a href="tel:${r.facility.phone}">${r.facility.phone}</a></div>
          <div class="facility-hours">🕐 ${r.facility.openTime}〜${r.facility.closeTime}（${openDays}）${r.facility.saturdayCloseTime ? `<br>　 土曜は${r.facility.openTime}〜${r.facility.saturdayCloseTime}` : ""}</div>
          ${r.facility.holidays === "closed" ? '<div class="facility-hours">※ 祝日休業</div>' : ""}
          ${r.facility.closedPeriod ? `<div class="facility-hours">※ 年末年始休業: ${r.facility.closedPeriod}</div>` : ""}
        </div>
      </div>
    `;
  }

  // 受入不可品目
  if (results.cannotAccept.length > 0) {
    for (const ca of results.cannotAccept) {
      html += `
        <div class="result-card cannot-accept">
          <div class="result-header">
            <div>
              <span class="result-city">${ca.city}</span>
              <div class="result-item-name">${ca.name}</div>
              <span class="result-category">受入不可</span>
            </div>
            <span class="status-badge status-cannot">受入不可</span>
          </div>
          <div class="result-details">
            <div class="detail-row">
              <span class="detail-label">理由</span>
              <span class="detail-value">${ca.reason}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">代替</span>
              <span class="detail-value">${ca.alternative}</span>
            </div>
          </div>
        </div>
      `;
    }
  }

  resultsEl.innerHTML = html;
}

// 現在時刻の表示を更新
function updateCurrentTime() {
  const now = new Date();
  const dayNames = ["日", "月", "火", "水", "木", "金", "土"];
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const dayName = dayNames[now.getDay()];
  const time = formatTime(now);
  const holidayText = isHoliday(now) ? "（祝日）" : "";

  document.getElementById("currentTime").textContent =
    `${month}月${day}日（${dayName}）${holidayText} ${time} 現在`;
}

// イベントリスナー設定
function setupEventListeners() {
  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");

  searchBtn.addEventListener("click", () => {
    const query = searchInput.value;
    const results = search(query);
    renderResults(results);
  });

  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const query = searchInput.value;
      const results = search(query);
      renderResults(results);
    }
  });
}

// 初期化
async function init() {
  await loadData();
  setupEventListeners();
  updateCurrentTime();
  // 1分ごとに時刻を更新
  setInterval(updateCurrentTime, 60000);
}

init();

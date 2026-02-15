// ゴミ持ち込みガイドアプリ
let allData = [];
let selectedCity = "all";

// データ読み込み（scriptタグで読み込んだグローバル変数から）
function loadData() {
  allData = [];
  if (typeof SHINJO_DATA !== "undefined") allData.push(SHINJO_DATA);
  if (typeof YAMAGATA_DATA !== "undefined") allData.push(YAMAGATA_DATA);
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

// ひらがな→カタカナ変換
function toKatakana(str) {
  return str.replace(/[\u3041-\u3096]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) + 0x60)
  );
}

// カタカナ→ひらがな変換
function toHiragana(str) {
  return str.replace(/[\u30A1-\u30F6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

// あいまい一致判定（部分一致 + ひらがな/カタカナ相互変換）
function fuzzyMatch(target, searchTerm) {
  const t = target.toLowerCase();
  if (t.includes(searchTerm)) return true;
  if (t.includes(toKatakana(searchTerm))) return true;
  if (t.includes(toHiragana(searchTerm))) return true;
  return false;
}

// 検索実行
function search(query) {
  if (!query.trim()) return { items: [], cannotAccept: [] };

  const searchTerm = query.trim().toLowerCase();
  const itemsMap = new Map();
  const cannotAcceptMap = new Map();

  for (const cityData of allData) {
    // 選択された市でフィルタリング
    if (selectedCity !== "all" && cityData.city !== selectedCity) continue;

    // 施設の品目を検索
    for (const facility of cityData.facilities) {
      for (const item of facility.items) {
        if (
          fuzzyMatch(item.name, searchTerm) ||
          fuzzyMatch(item.category, searchTerm) ||
          (item.reading && fuzzyMatch(item.reading, searchTerm))
        ) {
          const availability = checkAvailability(facility);
          // 同じ市・同じ品目名・同じカテゴリでグループ化
          const key = `${cityData.city}|${item.name}|${item.category}`;
          if (!itemsMap.has(key)) {
            itemsMap.set(key, {
              city: cityData.city,
              item,
              facilities: [],
            });
          }
          itemsMap.get(key).facilities.push({ facility, availability });
        }
      }
    }

    // 受入不可品目を検索（市ごとに重複排除）
    if (cityData.cannotAccept) {
      for (const ca of cityData.cannotAccept) {
        if (fuzzyMatch(ca.name, searchTerm) || (ca.reading && fuzzyMatch(ca.reading, searchTerm))) {
          const key = `${cityData.city}|${ca.name}`;
          if (!cannotAcceptMap.has(key)) {
            cannotAcceptMap.set(key, {
              city: cityData.city,
              ...ca,
            });
          }
        }
      }
    }
  }

  return {
    items: Array.from(itemsMap.values()),
    cannotAccept: Array.from(cannotAcceptMap.values()),
  };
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
    // 最も良い状態の施設を代表として使う（open > saturday > closed）
    const statusOrder = { open: 0, saturday: 1, closed: 2 };
    const sortedFacilities = [...r.facilities].sort(
      (a, b) => (statusOrder[a.availability.status] || 9) - (statusOrder[b.availability.status] || 9)
    );
    const best = sortedFacilities[0];
    const statusClass = getStatusClass(best.availability.status);
    const statusText = getStatusText(best.availability);
    const feeHtml = renderFacilityFee(best.facility, r.item);

    // 施設一覧を生成
    let facilitiesHtml = "";
    for (const f of sortedFacilities) {
      const days = f.facility.businessDays;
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
      const fStatusClass = getStatusClass(f.availability.status);
      const fStatusText = getStatusText(f.availability);

      facilitiesHtml += `
        <div class="facility-info">
          <div class="facility-name">📍 ${f.facility.name} <span class="status-badge ${fStatusClass}" style="font-size:11px;padding:2px 6px;">${fStatusText}</span></div>
          <div class="facility-address">${f.facility.address}</div>
          <div class="facility-phone">📞 <a href="tel:${f.facility.phone}">${f.facility.phone}</a></div>
          <div class="facility-hours">🕐 ${f.facility.openTime}〜${f.facility.closeTime}（${openDays}）${f.facility.saturdayCloseTime ? `<br>　 土曜は${f.facility.openTime}〜${f.facility.saturdayCloseTime}` : ""}</div>
          ${f.facility.holidays === "closed" ? '<div class="facility-hours">※ 祝日休業</div>' : ""}
          ${f.facility.closedPeriod ? `<div class="facility-hours">※ 年末年始休業: ${f.facility.closedPeriod}</div>` : ""}
          ${f.availability.nextAvailable
            ? `<div class="next-available">📅 次回: ${f.availability.nextAvailable.text}（${f.facility.openTime}〜${f.availability.nextAvailable.closeTime}）</div>`
            : ""
          }
        </div>
      `;
    }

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
            <span class="detail-label">準備</span>
            <span class="detail-value preparation">${r.item.preparation || "特になし"}</span>
          </div>

          <div class="detail-row">
            <span class="detail-label">費用</span>
            <div class="detail-value">${feeHtml}</div>
          </div>
        </div>

        ${r.item.notes ? `<div class="notes">⚠️ ${r.item.notes}</div>` : ""}

        ${facilitiesHtml}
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

// 検索を実行して結果を表示
function performSearch() {
  const query = document.getElementById("searchInput").value;
  if (!query.trim()) {
    // 空文字の場合は初期状態に戻す
    document.getElementById("results").innerHTML = "";
    document.getElementById("emptyState").classList.remove("hidden");
    return;
  }
  const results = search(query);
  renderResults(results);
}

// イベントリスナー設定
function setupEventListeners() {
  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");

  searchBtn.addEventListener("click", performSearch);

  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") performSearch();
  });

  // 市切り替えボタン
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedCity = btn.dataset.city;
      // 検索中なら再検索
      if (searchInput.value.trim()) performSearch();
    });
  });
}

// 初期化
function init() {
  loadData();
  setupEventListeners();
  updateCurrentTime();
  // 1分ごとに時刻を更新
  setInterval(updateCurrentTime, 60000);
}

init();

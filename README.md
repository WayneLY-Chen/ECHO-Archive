# 🌊 ECHO — Minimalist Narrative Archive

**ECHO** is a high-end, minimalist digital gallery designed to preserve family history and personal heritage. It features a seamless horizontal navigation, museum-grade aesthetics, and a hidden management system for real-time curation.

> 「過去的記憶，在時間中輕輕迴響。」

---

## ✨ 專案特色 (Features)

*   🌊 **回響式平滑滾動 (Fluid Navigation)**：採用具備物理慣性的水平滑行技術，讓瀏覽歷史像在冰面上滑行一樣順暢。
*   🎨 **博物館級美學 (Museum Aesthetic)**：純白極簡設計、Playfair Display 經典襯線體，為您的家族照片提供最高級的展示空間。
*   🖼️ **即時影像濾鏡 (Real-time Filters)**：內建專業級黑白、懷舊感與亮度調節，輕鬆將現代照片轉化為時光紀錄。
*   🛠️ **隱藏版管理中心 (Archive Manager)**：管理介面收在標題底下，不佔用版面；無須資料庫即可在前端即時修改所有數據，修改結果存在瀏覽器的 localStorage。（它是**藏起來**，不是上鎖——沒有密碼，詳見下方說明。）
*   📱 **響應式與跨語言 (Responsive & Multi-lang)**：支援中英文切換，並在各種設備上保持極致的對比感。

---

## 🚀 快速開始 (Quick Start)

這是一個為 **「套版使用」** 而設計的 React 專案：

1.  **安裝依賴**：
    ```bash
    npm install
    ```
2.  **啟動開發伺服器**：
    ```bash
    npm run dev
    ```

---

## 🔐 如何編輯我的檔案？ (How to Edit?)

為了保持頁面的純淨與敘事感，我們將管理中心隱藏在 **「核心標題」** 之中：

1.  進入主畫面後，將滑鼠移至 **中央大標題** (例如：Modern Records)。
2.  **長按標題 1.5 秒**。
3.  螢幕會進入深色模式並開啟「檔案管理中心」。
4.  在這裡您可以：
    *   貼上您自己的圖片連結 (URL)。
    *   調整濾鏡比例。
    *   即時預覽修改後的成果。

### ⚠️ 這個「隱藏」不是權限控管

管理中心**沒有密碼**。長按 1.5 秒就會打開，而且標題本身帶著一行提示文字
（`長按標題以進行編輯`），滑鼠停上去就會顯示——任何看到這一頁的人都打得開它。

**這在目前的設計下不會造成問題**，因為這個專案沒有伺服器也沒有帳號：所有修改
都存在**訪客自己瀏覽器的 localStorage** 裡。別人打開管理中心，改到的只是他自己
那一份副本，看不到也動不到您的資料，重新整理別人的瀏覽器也不會受影響。換句話
說，它是一個「不要讓編輯介面擋住敘事」的版面決定，不是一道安全防線。

**拿這份專案當範本往下做之前請注意**：一旦您替它接上後端、資料庫或任何共用
儲存空間，這個長按就會變成一個沒有任何驗證的寫入入口。那時候必須自己補上真正
的登入機制——不要因為它「藏得很隱密」就當成已經保護好了。

---

## 🛠️ 技術棧 (Tech Stack)

*   **React** - 核心架構
*   **Framer Motion** - 頂級動畫與物理捲動
*   **Lucide React** - 精緻圖標
*   **Vanilla CSS** - 極簡設計規範

---

## ⚖️ 授權 (License)

本專案採用 **MIT License**。您可以自由地修改、分發並用於您的個人或商業計畫中，唯請保留原作者權利聲明。

---

> 製作一份屬於您的時間線。讓記憶不再只是數據，而是能被觸摸的「回響」。

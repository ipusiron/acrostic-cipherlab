(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.I18n = api;
})(typeof window !== "undefined" ? window : null, function (root) {
  "use strict";

  const translations = {
    "表示言語を英語に切り替える": "Switch the display language to English",
    "行ごとの文字位置をたどり、隠れたメッセージと抽出根拠を確認する学習ツール": "A learning tool for tracing character positions, hidden messages, and extraction evidence",
    "抽出方法": "Extraction methods",
    "アクロスティック": "Acrostic",
    "拡張アクロスティック": "Extended Acrostic",
    "Unicode比較ラボ": "Unicode Comparison Lab",
    "入力テキスト": "Input Text",
    "複数行のテキストを入力してください": "Enter text on multiple lines",
    "Unicode正規化": "Unicode normalization",
    "正規化しない": "Do not normalize",
    "行頭の空白を無視する": "Ignore leading whitespace",
    "抽出する": "Extract",
    "抽出結果": "Extraction Result",
    "抽出された文字列がここに表示されます": "The extracted text appears here",
    "結果をコピー": "Copy result",
    "コピー": "Copy",
    "コピー完了": "Copied",
    "失敗": "Failed",
    "クリア": "Clear",
    "抽出の追跡表": "Extraction Trace",
    "基本抽出の追跡表": "Basic extraction trace",
    "拡張抽出の追跡表": "Extended extraction trace",
    "行": "Line",
    "処理": "Action",
    "位置": "Position",
    "文字": "Character",
    "理由": "Reason",
    "抽出モード": "Extraction mode",
    "行頭から n 文字目": "nth character from start",
    "行末から前に n 文字目": "nth character from end",
    "句読点前の n 文字目": "nth character before punctuation",
    "対象の句読点": "Target punctuation",
    "n の値": "Value of n",
    "採用": "Selected",
    "除外": "Excluded",
    "空行": "Empty line",
    "空白だけの行": "Whitespace-only line",
    "対象の句読点なし": "Target punctuation not found",
    "指定位置まで文字がない": "Line is too short for the selected position",
    "採用 {selected} 行・除外 {excluded} 行": "{selected} selected / {excluded} excluded",
    "エラー: 位置は1から10,000までの整数を入力してください": "Error: enter an integer from 1 to 10,000 for the position",
    "エラー: 入力は100,000 UTF-16コード単位以内にしてください": "Error: limit the input to 100,000 UTF-16 code units",
    "エラー: 入力は2,000行以内にしてください": "Error: limit the input to 2,000 lines",
    "Unicodeの数え方を比較": "Compare Unicode Counting Methods",
    "同じ見た目でも、UTF-16コード単位・コードポイント・書記素クラスタでは文字数が異なることがあります。": "The same visible text can have different lengths in UTF-16 code units, code points, and grapheme clusters.",
    "このブラウザーでは書記素クラスタで分割します": "This browser segments text into grapheme clusters",
    "このブラウザーではコードポイント単位へフォールバックします": "This browser falls back to Unicode code points",
    "学習用サンプル": "Learning samples",
    "絵文字": "Emoji",
    "結合文字": "Combining marks",
    "行頭空白": "Leading whitespace",
    "互換文字": "Compatibility characters",
    "比較するテキスト": "Text to compare",
    "サンプルを選ぶか、複数行のテキストを入力してください": "Choose a sample or enter text on multiple lines",
    "分割表示する行": "Line to segment",
    "行頭から抽出する位置": "Position to extract from the start",
    "比較する": "Compare",
    "行ごとの文字数": "Character Counts by Line",
    "行ごとのUnicode文字数": "Unicode counts by line",
    "原文": "Source",
    "コードポイント": "Code points",
    "書記素": "Graphemes",
    "NFC変化": "NFC changed",
    "NFKC変化": "NFKC changed",
    "あり": "Yes",
    "なし": "No",
    "選択行の分割": "Selected Line Segmentation",
    "書記素クラスタ": "Grapheme clusters",
    "空の行です": "This line is empty",
    "正規化・空白処理による抽出差": "Extraction Differences by Normalization and Whitespace",
    "正規化と空白処理の抽出比較": "Extraction comparison by normalization and whitespace",
    "条件": "Condition",
    "正規化なし・空白を保持": "No normalization; preserve whitespace",
    "正規化なし・行頭空白を無視": "No normalization; ignore leading whitespace",
    "NFC・行頭空白を無視": "NFC; ignore leading whitespace",
    "NFKC・行頭空白を無視": "NFKC; ignore leading whitespace",
    "{lines}行を比較・選択行は{line}行目": "Compared {lines} lines; selected line {line}",
    "エラー: 分割表示する行は入力範囲内で指定してください": "Error: select a line within the input range",
    "結果の違いは文字の数え方や前処理の差を示すだけで、隠しメッセージの存在や作成者の意図を証明しません。": "Differences only show the effects of counting and preprocessing; they do not prove a hidden message or authorial intent.",
    "位置探索": "Position Scanner",
    "行頭・行末の位置を一括探索": "Scan Start and End Positions",
    "指定した範囲をまとめて抽出し、候補文字列と対象行に対するカバー率を比較します。": "Extract a range of positions and compare candidate strings with their coverage of eligible lines.",
    "位置探索サンプル": "Position scanner samples",
    "行頭にCODE": "CODE at the start",
    "行末にSAFE": "SAFE at the end",
    "不ぞろいな行": "Uneven line lengths",
    "探索するテキスト": "Text to scan",
    "探索する最大位置": "Maximum position to scan",
    "最低カバー率（%）": "Minimum coverage (%)",
    "探索方向": "Scan directions",
    "行頭から": "From the start",
    "行末から": "From the end",
    "探索する": "Scan",
    "条件に合う候補がありません。": "No candidates match these conditions.",
    "位置探索の候補一覧": "Position scanner candidates",
    "方向": "Direction",
    "行頭": "Start",
    "行末": "End",
    "候補文字列": "Candidate",
    "カバー率": "Coverage",
    "採用／対象": "Selected / eligible",
    "追跡": "Trace",
    "追跡表で確認": "Open trace",
    "候補文字列とカバー率は、指定した位置規則の結果です。意味のある文字列に見えても、隠しメッセージの存在や作成者の意図を証明しません。": "Candidates and coverage are results of the selected position rules. Even a meaningful-looking string does not prove a hidden message or authorial intent.",
    "候補 {count}件・対象 {eligible}行・対象外 {ignored}行": "{count} candidates / {eligible} eligible lines / {ignored} ignored lines",
    "エラー: 最大位置は1から100までの整数を入力してください": "Error: enter an integer from 1 to 100 for the maximum position",
    "エラー: 最低カバー率は0から100までで指定してください": "Error: set minimum coverage from 0 to 100",
    "エラー: 探索方向を1つ以上選んでください": "Error: select at least one scan direction",
    "🔗 GitHubリポジトリはこちら（": "🔗 GitHub repository (",
    "）": ")"
  };
  const originals = new WeakMap();
  const originalAttributes = new WeakMap();
  const attrs = ["aria-label", "placeholder", "title"];
  let language = "ja";

  function t(value) {
    return language === "en" && translations[value] ? translations[value] : value;
  }

  function translateDocument(next) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!originals.has(node)) originals.set(node, node.nodeValue);
      const original = originals.get(node);
      const trimmed = original.trim();
      node.nodeValue = next === "en" && translations[trimmed]
        ? original.replace(trimmed, translations[trimmed])
        : original;
    }
    document.querySelectorAll("[aria-label], [placeholder], [title]").forEach(element => {
      if (!originalAttributes.has(element)) originalAttributes.set(element, {});
      const saved = originalAttributes.get(element);
      attrs.forEach(attr => {
        if (!element.hasAttribute(attr)) return;
        if (!saved[attr]) saved[attr] = element.getAttribute(attr);
        element.setAttribute(attr, next === "en" ? t(saved[attr]) : saved[attr]);
      });
    });
    const toggle = document.getElementById("language-toggle");
    toggle.textContent = next === "en" ? "日本語" : "English";
    toggle.setAttribute("aria-label", next === "en" ? "Switch the display language to Japanese" : "表示言語を英語に切り替える");
    document.documentElement.lang = next;
  }

  function setLanguage(next, persist = true) {
    language = next === "en" ? "en" : "ja";
    translateDocument(language);
    if (persist) {
      try { root.localStorage.setItem("acrostic-cipherlab-language", language); } catch { /* 保存なしで継続 */ }
    }
    root.dispatchEvent(new CustomEvent("languagechange", { detail: { language } }));
  }

  function init() {
    let saved;
    try { saved = root.localStorage.getItem("acrostic-cipherlab-language"); } catch { /* 既定値を使う */ }
    setLanguage(saved === "en" ? "en" : "ja", false);
    document.getElementById("language-toggle").addEventListener("click", () => setLanguage(language === "ja" ? "en" : "ja"));
  }

  if (root && root.document) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  }
  return { t, setLanguage, getLanguage: () => language, translations };
});

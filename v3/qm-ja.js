// QM の Web の画面を日本語にする台本（QM 0.1.20 = commit ff2f9054 の文）。
// 本体の環境変数 WEB_UI_ANALYTICS に {"module":"https://<共通の置き場>/qm-ja.js"} を書くと、サインイン後の画面が読み込み、
// createAnalytics() を呼ぶ（plugins/web-ui/src/product-analytics.ts）。会社の情報は持たず、外へは何も送らない。
// 文字のノードの .data と一部の属性だけを書き換え、ノードは差し替えない（Lit の更新を壊さないため）。
// 訳し漏れは英語のまま出るだけ。文の場所は QM の plugins/web-ui/src のファイル名で注記する。

const EXACT = new Map(Object.entries({
  // onboarding-welcome.ts（最初の案内）
  "Welcome to QM!": "ようこそ",
  "Where to start": "はじめに",
  "Ideas for": "おすすめ:",
  "Connect your accounts": "アカウントをつなぐ",
  "It’s many times more useful with maximal context.": "つなぐ物が多いほど、頼める事が増えます。",
  "Welcome to": "ようこそ",
  "QM, your agent harness.": "AI の社員です。",
  "The easiest way to get up and running:": "いちばん簡単な始め方:",
  "Connect your apps": "アプリをつなぐ",
  "Loading your available apps…": "使えるアプリを読み込んでいます…",
  "Check again": "もう一度確かめる",
  "Opening": "開いています",
  "Cancel": "取り消す",
  "Back to QM": "戻る",
  "Confirming access…": "接続を確かめています…",
  "Confirming access before marking it connected.": "つながったと表示する前に、接続を確かめています。",
  "Sign-in cancelled": "サインインを取り消しました",
  "You cancelled authorization. You can try again whenever you’re ready.": "許可を取り消しました。いつでもやり直せます。",
  "This connection attempt has expired": "この接続の試みは期限が切れました",
  "That sign-in expired": "サインインの期限が切れました",
  "Choose an app below to start again.": "下からアプリを選んで、やり直してください。",
  "Couldn’t confirm the connection": "接続を確かめられませんでした",
  "We couldn’t confirm an active connection yet. Try checking again, or restart authorization.": "まだ接続を確かめられません。もう一度確かめるか、許可をやり直してください。",
  "Try again": "やり直す",
  "Retry": "やり直す",
  "Could not check Slack setup.": "Slack の設定を確かめられませんでした。",
  "Slack status unavailable": "Slack の状態を取れません",
  "Could not finish checking connected apps.": "つないだアプリを確かめ終えられませんでした。",
  "Could not check connected apps. Please try again.": "つないだアプリを確かめられませんでした。もう一度試してください。",
  "Could not check connected apps.": "つないだアプリを確かめられませんでした。",
  "Could not finish loading apps. Please try again.": "アプリを読み込み終えられませんでした。もう一度試してください。",
  "App connections are unavailable right now. Please try again.": "今はアプリをつなげません。もう一度試してください。",
  "Could not load apps. Please try again.": "アプリを読み込めませんでした。もう一度試してください。",
  "Could not open authorization. Please try again.": "許可の画面を開けませんでした。もう一度試してください。",
  "Could not start authorization. Please try again.": "許可を始められませんでした。もう一度試してください。",
  "QM needs to be added to your company’s Slack workspace before you can link your account. Ask an administrator to finish setup.": "アカウントをつなぐ前に、会社の Slack に AI の社員を入れる必要があります。管理者に設定を頼んでください。",
  // onboarding-slack.ts
  "Add to Slack": "Slack に入れる",
  "Checking Slack…": "Slack を確かめています…",
  "Connecting Slack": "Slack をつないでいます",
  "Opening Slack…": "Slack を開いています…",
  "QM added to Slack": "Slack に入れました",
  "Your team can now work with QM in Slack.": "チームの人が Slack で頼めるようになりました。",
  "Could not check the Slack installation. Try again.": "Slack への導入を確かめられませんでした。もう一度試してください。",
  "Could not open your browser. Please try again.": "ブラウザを開けませんでした。もう一度試してください。",
  "Could not start Slack installation. Please try again.": "Slack への導入を始められませんでした。もう一度試してください。",
  "Choose your company’s own workspace, not a shared community one.": "共有のコミュニティでなく、自社のワークスペースを選んでください。",
  // welcome-about.ts（見出しだけ。紹介の場面の例は英語のまま）
  "← Back to welcome": "← はじめにへ戻る",
  "What is this?": "これは何？",
  "A virtual employee in Slack": "Slack にいる AI の社員",
  "Multiplayer work on web, desktop and iOS": "Web・デスクトップ・iOS で一緒に使える",
  // settings.ts（設定の画面）
  "Settings": "設定",
  "Settings sections": "設定の項目",
  "General": "全般",
  "Plan": "プラン",
  "Appearance": "見た目",
  "Theme": "テーマ",
  "Light": "明るい",
  "Dark": "暗い",
  "System": "端末に合わせる",
  "Import theme file": "テーマのファイルを読み込む",
  "Replace theme file": "テーマのファイルを替える",
  "Remove imported theme": "読み込んだテーマを外す",
  "When QM opens": "開いたとき",
  "Reopen the conversations you had open last time, or start on a new chat.": "前回開いていた会話を開き直すか、新しい会話から始めます。",
  "Last session": "前回の会話",
  "New chat": "新しい会話",
  "Pin my last message": "自分の最後のメッセージを固定",
  "Keeps your latest message at the top of the chat while you scroll its reply.": "返事を読み進める間、自分の最新のメッセージを上に固定します。",
  "Pinned": "固定",
  "Off": "オフ",
  "Sending while QM is working": "作業中に送ったとき",
  "Steer folds your message into the running task instead of waiting for it to finish.": "「割り込む」は、終わるのを待たずに今の作業へメッセージを足します。",
  "Queue": "待たせる",
  "Steer": "割り込む",
  "Sidebar conversations": "左の並びに出す会話",
  "Web only hides the Slack channels and DMs the agent also works in.": "「Web だけ」は、AI が加わっている Slack のチャンネルと DM を隠します。",
  "All conversations": "すべての会話",
  "Web only": "Web だけ",
  "Sidebar grouping": "左の並びのまとめ方",
  "By activity lists every conversation newest first instead of under its scope.": "「新しい順」は、場所ごとにまとめず、全部の会話を新しい順に並べます。",
  "By scope": "場所ごと",
  "By activity": "新しい順",
  "AI access": "AI の使い方",
  "Use company access or your own subscription.": "会社の契約か、自分の契約を使います。",
  "Connection settings": "接続の設定",
  "Desktop app": "デスクトップのアプリ",
  "Download for Mac": "Mac 用をダウンロード",
  "Account": "アカウント",
  "Not signed in": "サインインしていません",
  "Sign out": "サインアウト",
  // admin/sections.ts（管理の画面の並び）
  "Organization": "会社",
  "Logs": "記録",
  "Artifacts": "作った物",
  "My spend": "自分の費用",
  "Onboarding": "最初の案内",
  "Governance": "決まり",
  "Models": "モデル",
  "Credentials": "鍵",
  "Customize": "カスタマイズ",
  "Connectors": "つなぎ先",
  "Users": "利用者",
  "Keychain": "鍵の保管",
  "User": "利用者",
  "Spend": "費用",
  "Egress": "外への通信",
  "Sessions": "会話",
  "Files": "ファイル",
  "Memory": "記憶",
  "Errors": "エラー",
  "Audit": "監査",
  "Skills": "スキル",
  "Crons": "定期実行",
  "Apps": "アプリ",
  "Judgments": "判定",
  "Ack emoji": "受け付けの絵文字",
  "Network request failed.": "通信に失敗しました。",
  // admin/spend.ts・spend-chart.ts（費用）
  "First day": "最初の日",
  "Last day": "最後の日",
  "Apply": "適用",
  "Cache hit": "キャッシュの利用",
  "Export CSV": "CSV で書き出す",
  "Spend over time": "費用の推移",
  "No model calls recorded in this window.": "この期間にモデルの呼び出しはありません。",
  "Nothing to chart yet.": "まだ表に出す物がありません。",
  "Spend per person": "人ごとの費用",
  "Live is interactive conversation. Background is work nobody is typing into: crons, loops, swarms, webhooks and monitors.": "「会話」は人と話している分、「裏の作業」は人が打っていない分（定期実行・繰り返し・Webhook・見張り）です。",
  "No spend recorded in this window.": "この期間の費用はありません。",
  "Shared scopes": "共有の場所",
  "Channels, groups and teams are billed to the scope, not to a speaker. These rows plus the people above make up the org total.": "チャンネル・グループ・チームの費用は、話した人でなくその場所に付きます。この表と上の人ごとの表を足すと会社の合計になります。",
  "No shared-scope spend in this window.": "この期間の共有の場所の費用はありません。",
  "Spend per cron": "定期実行ごとの費用",
  "Private cron": "非公開の定期実行",
  "No cron spend in this window.": "この期間の定期実行の費用はありません。",
  "Spend by model": "モデルごとの費用",
  "Same org spend, split by the model recorded on each call. Unknown model covers calls without a model ID.": "同じ会社の費用を、呼び出しごとのモデルで分けた物です。「不明なモデル」はモデルの ID が無い呼び出しです。",
  "Unknown model": "不明なモデル",
  "No model breakdown available in this window.": "この期間のモデルごとの内訳はありません。",
  "Total spend": "費用の合計",
  "Average / day": "1日の平均",
  "Spend over time by category in US dollars.": "種類ごとの費用の推移（米ドル）。",
  // admin/users.ts（利用者）
  "Failed to load": "読み込めませんでした",
  "Failed to load.": "読み込めませんでした。",
  "Could not update admin access": "管理の権限を変えられませんでした",
  "Remove failed": "外せませんでした",
  "Reactivate failed": "戻せませんでした",
  "Revoke failed": "取り消せませんでした",
  "Invite failed": "招待できませんでした",
  "Added": "追加しました",
  "Make admin": "管理者にする",
  "Make owner": "オーナーにする",
  "The last owner cannot be revoked.": "最後のオーナーは取り消せません。",
  "The last admin cannot be revoked.": "最後の管理者は取り消せません。",
  "The last owner cannot be removed.": "最後のオーナーは外せません。",
  "Hide offboarded": "外した人を隠す",
  "Email": "メール",
  "Role": "役割",
  "Member": "メンバー",
  "Owner": "オーナー",
  "Admin": "管理者",
  "Send invite": "招待を送る",
  "Copy invite link": "招待のリンクを写す",
  "Last seen": "最後に使った日時",
  "No users match.": "当てはまる利用者はいません。",
  "Access granted by email. Revoking ends access to this instance.": "メールで許可した人です。取り消すと使えなくなります。",
  "Invited by": "招待した人",
  "No expiration": "期限なし",
  "No invitations yet.": "まだ招待はありません。",
  // admin/settings.ts（会社の設定・soul）
  "Maximum length reached": "長さの上限です",
  "Unsaved changes": "保存していない変更があります",
  "Could not save.": "保存できませんでした。",
  "Saved, but the latest version could not be refreshed.": "保存しましたが、最新の版を読み直せませんでした。",
  "Restore SOUL version": "soul の版を戻す",
  "The saved instructions from this revision will replace the current SOUL.": "この版の指示で、今の soul を置き換えます。",
  "Version": "版",
  "This does not erase history. A new revision will be created, and future turns will use it immediately.": "履歴は消えません。新しい版を作り、次の依頼からすぐ使います。",
  "Restore version": "この版に戻す",
  "Restore failed.": "戻せませんでした。",
  "Restored, but the latest version could not be refreshed.": "戻しましたが、最新の版を読み直せませんでした。",
  "Enabled models": "使えるモデル",
  "Add a model": "モデルを足す",
  "Search models…": "モデルを探す…",
  "Remove": "外す",
  "Organization SOUL": "会社の soul",
  "Standing instructions": "いつも守る指示",
  "No saved instructions": "保存した指示はありません",
  "No scope-specific instructions": "場所ごとの指示はありません",
  "Saved version": "保存した版",
  "No saved revision": "保存した版はありません",
  "Draft valid": "下書きは使えます",
  "Saved revision": "保存した版",
  "Current draft": "今の下書き",
  "No draft changes": "下書きに変更はありません",
  "Instructions will be cleared": "指示を空にします",
  "SOUL version history": "soul の版の履歴",
  "Version history": "版の履歴",
  "Author unavailable": "書いた人は不明",
  "Time unavailable": "日時は不明",
  "History begins with the next saved revision.": "履歴は次に保存した版から残ります。",
  // admin/user-detail.ts
  "Keychain is not enabled.": "鍵の保管は使っていません。",
  "Failed to load credentials and grants.": "鍵と許可を読み込めませんでした。",
  "No credentials registered.": "登録した鍵はありません。",
  "No grants.": "許可はありません。",
  "Personal workspace": "個人の作業場所",
  "No sign-ins.": "サインインはありません。",
  "Reset (re-run on next DM)": "やり直す（次の DM でもう一度案内する）",
  "Mark completed": "済みにする",
  "Mark dismissed": "閉じたことにする",
  // 左の並び・会話の一覧・入力欄（shell.ts・sessions.ts・contexts.ts・browse.ts・chat.ts・composer.ts。12/3 荻原の画面で英語のまま出た所から）
  "Search": "検索",
  "Browse": "一覧",
  "New session": "新しい会話",
  "Create New Chat": "新しい会話",
  "Show more": "もっと見る",
  "Show less": "閉じる",
  "Personal": "自分だけ",
  "Web chat": "Web の会話",
  "Inbox": "受信箱",
  "Projects": "プロジェクト",
  "Chats": "会話",
  "Conversations": "会話",
  "People": "メンバー",
  "Bots": "ボット",
  "Rename": "名前を変える",
  "Copy link": "リンクをコピー",
  "Share conversation": "会話を共有",
  "Stop": "止める",
  "Done": "完了",
  "Close": "閉じる",
  "Queued": "順番待ち",
  "Attach files": "ファイルを添付",
  "Scroll to bottom": "いちばん下へ",
  "Copy message": "メッセージをコピー",
  "Approval needed": "承認が要ります",
  "Back to chats": "会話の一覧へ戻る",
  "View all": "すべて見る",
  "Pick a conversation, or start a new chat.": "会話を選ぶか、新しい会話を始めてください。",
  "Show more conversations": "会話をもっと見る",
  "Loading conversations...": "会話を読み込んでいます…",
  "No conversations yet.": "まだ会話はありません。",
  "Queue a message for after this turn…": "この返事の後に送るメッセージを書く…",
  "Sending your decision…": "決めた内容を送っています…",
}));

// 変数を含む文（文字のノードの全体に当たる物だけ）
const PATTERNS = [
  // onboarding-welcome.ts 571（「Welcome to」「QM, your agent harness.」と別のノードで来る）
  [
    /^Use it to research customers, build tools, and automate the everyday work of running (.+)\.$/,
    (_m, co) => `顧客の調べもの、道具づくり、${co === "your company" ? "会社" : co}の日々の業務の自動化に使えます。`,
  ],
  [/^Invite sent to (.+)$/, (_m, who) => `${who} に招待を送りました`],
  [/^Totals as of (.+)$/, (_m, at) => `${at} 時点の合計`],
  [/^UTC, up to (.+)$/, (_m, n) => `UTC・最大 ${n}`],
  [/^Organization · (.+)$/, (_m, v) => `会社 · ${v}`],
  [/^(Credentials|Grants|Sign-ins) \((\d+)\)$/, (_m, k, n) => `${{ Credentials: "鍵", Grants: "許可", "Sign-ins": "サインイン" }[k]}（${n}）`],
  [/^just now$/, () => "たった今"],
  [/^(\d+)m ago$/, (_m, n) => `${n}分前`],
  [/^(\d+)h ago$/, (_m, n) => `${n}時間前`],
  [/^(\d+)d ago$/, (_m, n) => `${n}日前`],
  [/^Today$/, () => "今日"],
  [/^Yesterday$/, () => "昨日"],
];

// 訳さない所: 会話の本文・入力欄・エディタ・コード
// （入力欄の中身は文字のノードでないので触らない。入力欄の placeholder は訳す）
// 会話の行（[data-entry-seqs]）は、画面がスクロールの位置を本文の文字で探し直すので丸ごと除く（transcript-viewport.ts。Codex 12/3）
const SKIP = "qm-markdown, .message-bubble, [data-entry-seqs], [contenteditable], .cm-editor, code, pre, script, style";
const ATTRS = ["placeholder", "title", "aria-label"];

export function translate(s) {
  if (typeof s !== "string") return undefined;
  const t = s.trim();
  if (!t || t.length > 300) return undefined;
  let hit = EXACT.get(t);
  if (hit === undefined) {
    for (const [re, fn] of PATTERNS) {
      if (re.test(t)) {
        hit = t.replace(re, fn);
        break;
      }
    }
  }
  if (hit === undefined || hit === t) return undefined;
  const lead = s.slice(0, s.indexOf(t));
  return lead + hit + s.slice(lead.length + t.length);
}

function skipped(el) {
  return !el || !!el.closest?.(SKIP);
}

function textNode(n) {
  if (skipped(n.parentElement) || n.parentElement?.closest("textarea")) return;
  const next = translate(n.data);
  if (next !== undefined) n.data = next;
}

function element(el) {
  if (skipped(el)) return;
  for (const a of ATTRS) {
    const v = el.getAttribute?.(a);
    if (v) {
      const next = translate(v);
      if (next !== undefined) el.setAttribute(a, next);
    }
  }
}

// 「これは何？」の画面のタイルのうち、ConQ の置き場でまだ使えない機能の4枚を隠す（welcome-about-tiles.ts 228〜231。荻原 12/4: 使えるようにしたら1枚ずつ戻す・台帳 T-292〜T-295）
const HIDE_TILES = new Set(["Browser use", "Computer use", "Any model", "Agent swarms"]);
const hidden = [];

function hide(el) {
  if (el.style.display === "none") return;
  hidden.push([el, el.style.display]);
  el.style.display = "none";
}

function hideTiles(root) {
  if (!root.querySelectorAll) return;
  const tiles = [...(root.matches?.(".tile") ? [root] : []), ...root.querySelectorAll(".tile")];
  for (const tile of tiles) {
    const b = tile.querySelector(":scope > b");
    if (!b || !HIDE_TILES.has(b.textContent.trim())) continue;
    hide(tile);
    // 全部を隠した並びは、並びの入れ物ごと隠す（空の余白を残さない）
    const box = tile.parentElement;
    if (box?.matches(".tiles") && [...box.children].every((c) => c.style.display === "none")) hide(box.closest(".welcome-beat") ?? box);
  }
}

function walk(root) {
  if (root.nodeType === 3) return textNode(root);
  hideTiles(root);
  if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
  if (root.nodeType === 1) {
    if (skipped(root)) return;
    element(root);
  }
  const doc = root.ownerDocument || root;
  const it = doc.createTreeWalker(root, 5 /* ELEMENT | TEXT */, {
    acceptNode: (n) => (n.nodeType === 1 && n.matches(SKIP) ? 2 /* REJECT */ : 1),
  });
  for (let n = it.nextNode(); n; n = it.nextNode()) {
    if (n.nodeType === 3) textNode(n);
    else element(n);
  }
}

export function createAnalytics() {
  const doc = globalThis.document;
  if (!doc) return {};
  const origLang = doc.documentElement.lang;
  doc.documentElement.lang = "ja";
  const title = () => {
    const next = translate(doc.title);
    if (next !== undefined) doc.title = next;
  };
  const origConfirm = globalThis.confirm;
  const origAlert = globalThis.alert;
  globalThis.confirm = (m) => origConfirm.call(globalThis, translate(String(m ?? "")) ?? m);
  globalThis.alert = (m) => origAlert.call(globalThis, translate(String(m ?? "")) ?? m);

  walk(doc.body);
  title();
  const obs = new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === "characterData") textNode(r.target);
      else if (r.type === "attributes") element(r.target);
      else for (const n of r.addedNodes) walk(n);
    }
    title();
  });
  obs.observe(doc.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  return {
    page() {},
    // サインアウト・認証の切り替えで QM が呼ぶ（product-analytics.ts 32〜40）。差し替えた物を全部戻す
    stop() {
      obs.disconnect();
      globalThis.confirm = origConfirm;
      globalThis.alert = origAlert;
      doc.documentElement.lang = origLang;
      for (const [el, display] of hidden.splice(0)) el.style.display = display;
    },
  };
}

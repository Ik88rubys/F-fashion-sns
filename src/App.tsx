import { useMemo, useState } from "react";
import {
  Bell,
  Bookmark,
  Compass,
  Heart,
  Home,
  MessageCircle,
  Plus,
  Search,
  Send,
  Shirt,
  SlidersHorizontal,
  Sparkles,
  UserRound,
} from "lucide-react";
import { isSupabaseConfigured } from "./lib/supabase";

type Post = {
  id: number;
  name: string;
  handle: string;
  location: string;
  caption: string;
  tags: string[];
  time: string;
  palette: string;
  look: string;
  likes: number;
  comments: number;
};

const initialPosts: Post[] = [
  {
    id: 1,
    name: "REN",
    handle: "@ren.archive",
    location: "TOKYO, JP",
    caption: "レイヤードのバランス。シンプルだけど、シルエットで遊ぶ。",
    tags: ["minimal", "street", "dailyfit"],
    time: "12 min ago",
    palette: "look-sand",
    look: "LOOK 001",
    likes: 248,
    comments: 18,
  },
  {
    id: 2,
    name: "MIO",
    handle: "@mio___",
    location: "SAPPORO, JP",
    caption: "今日の主役は古着で見つけたジャケット。",
    tags: ["vintage", "menswear", "japan"],
    time: "38 min ago",
    palette: "look-slate",
    look: "LOOK 002",
    likes: 186,
    comments: 12,
  },
  {
    id: 3,
    name: "KAI",
    handle: "@kai.form",
    location: "SEOUL, KR",
    caption: "形と素材感。色数を絞って、ディテールを楽しむ。",
    tags: ["monochrome", "archive", "ootd"],
    time: "1 hour ago",
    palette: "look-olive",
    look: "LOOK 003",
    likes: 312,
    comments: 26,
  },
];

const navItems = [
  { label: "ホーム", en: "HOME", icon: Home },
  { label: "見つける", en: "DISCOVER", icon: Compass },
  { label: "RADAR", en: "RADAR", icon: Sparkles },
  { label: "通知", en: "ACTIVITY", icon: Bell },
  { label: "メッセージ", en: "MESSAGES", icon: MessageCircle },
  { label: "マイページ", en: "PROFILE", icon: UserRound },
];

function App() {
  const [activeNav, setActiveNav] = useState("ホーム");
  const [feedTab, setFeedTab] = useState("おすすめ");
  const [liked, setLiked] = useState<number[]>([]);
  const [saved, setSaved] = useState<number[]>([]);
  const [query, setQuery] = useState("");

  const posts = useMemo(
    () =>
      initialPosts.filter((post) => {
        const text = [post.name, post.handle, post.caption, ...post.tags].join(" ").toLowerCase();
        return text.includes(query.toLowerCase());
      }),
    [query],
  );

  const toggle = (list: number[], id: number, setter: (value: number[]) => void) => {
    setter(list.includes(id) ? list.filter((item) => item !== id) : [...list, id]);
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand-mark" onClick={() => setActiveNav("ホーム")} aria-label="F home">
          F<span>.</span>
        </button>
        <p className="sidebar-kicker">FASHION COMMUNITY</p>
        <nav className="side-nav" aria-label="メインナビゲーション">
          {navItems.map(({ label, en, icon: Icon }) => (
            <button
              className={`nav-link ${activeNav === label ? "active" : ""}`}
              key={label}
              onClick={() => setActiveNav(label)}
            >
              <Icon size={19} strokeWidth={1.7} />
              <span>{label}</span>
              <small>{en}</small>
            </button>
          ))}
        </nav>
        <button className="create-button" onClick={() => setActiveNav("投稿")}>
          <Plus size={18} /> 投稿を作成
        </button>
        <div className="sidebar-bottom">
          <div className="user-avatar">F</div>
          <div><strong>YOUR ACCOUNT</strong><span>プロフィールを設定</span></div>
          <SlidersHorizontal size={17} />
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="mobile-brand">F<span>.</span></div>
          <div className="topbar-title">
            <span className="eyebrow">YOUR DAILY FASHION JOURNAL</span>
            <h1>{activeNav === "ホーム" ? "フィード" : activeNav}</h1>
          </div>
          <div className="topbar-actions">
            <label className="search-box">
              <Search size={17} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="スタイル・ユーザーを検索" />
              <kbd>⌘ K</kbd>
            </label>
            <button className="icon-button" aria-label="通知"><Bell size={19} /></button>
            <button className="profile-dot" aria-label="プロフィール">F</button>
          </div>
        </header>

        <div className="content-grid">
          <section className="feed-column">
            <div className="welcome-panel">
              <div>
                <span className="eyebrow light">STYLE IS PERSONAL.</span>
                <h2>今日の服から、<br />人とつながる。</h2>
                <p>Find your style. Discover your people.</p>
              </div>
              <div className="welcome-index">F. / 001</div>
            </div>

            <div className="feed-toolbar">
              <div className="feed-tabs" role="tablist" aria-label="フィードの種類">
                {["おすすめ", "フォロー中", "新着"].map((tab) => (
                  <button key={tab} className={feedTab === tab ? "selected" : ""} onClick={() => setFeedTab(tab)}>
                    {tab}
                  </button>
                ))}
              </div>
              <button className="filter-button"><SlidersHorizontal size={16} /> フィルター</button>
            </div>

            {activeNav !== "ホーム" && (
              <div className="notice-panel">
                <Sparkles size={18} />
                <div><strong>{activeNav} は開発中です</strong><span>この画面は次の実装ステップで機能を追加します。</span></div>
              </div>
            )}

            <div className="post-list">
              {posts.map((post, index) => {
                const isLiked = liked.includes(post.id);
                const isSaved = saved.includes(post.id);
                return (
                  <article className="post-card" key={post.id}>
                    <div className="post-head">
                      <div className="post-avatar">{post.name.slice(0, 1)}</div>
                      <div className="post-user">
                        <strong>{post.name}</strong><span>{post.handle} · {post.location}</span>
                      </div>
                      <span className="post-time">{post.time}</span>
                    </div>
                    <div className={`post-visual ${post.palette}`}>
                      <div className="visual-topline"><span>F. COMMUNITY</span><span>NO. 0{index + 1}</span></div>
                      <div className="visual-shape shape-one" />
                      <div className="visual-shape shape-two" />
                      <div className="visual-caption"><span>{post.look}</span><strong>THE<br />DAILY<br />FORM.</strong></div>
                      <div className="visual-bottomline"><span>PERSONAL STYLE ARCHIVE</span><span>F.</span></div>
                    </div>
                    <div className="post-actions">
                      <div className="action-group">
                        <button className={isLiked ? "action active-like" : "action"} onClick={() => toggle(liked, post.id, setLiked)} aria-label="いいね">
                          <Heart size={20} fill={isLiked ? "currentColor" : "none"} />
                          <span>{post.likes + (isLiked ? 1 : 0)}</span>
                        </button>
                        <button className="action" aria-label="コメント"><MessageCircle size={20} /><span>{post.comments}</span></button>
                        <button className="action" aria-label="シェア"><Send size={19} /></button>
                      </div>
                      <button className={isSaved ? "action saved" : "action"} onClick={() => toggle(saved, post.id, setSaved)} aria-label="保存">
                        <Bookmark size={20} fill={isSaved ? "currentColor" : "none"} />
                      </button>
                    </div>
                    <p className="post-caption"><strong>{post.name}</strong> {post.caption}</p>
                    <div className="post-tags">{post.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div>
                  </article>
                );
              })}
              {posts.length === 0 && <div className="empty-state">一致する投稿がありません。別のキーワードで検索してください。</div>}
            </div>
          </section>

          <aside className="right-column">
            <section className="side-card profile-card">
              <span className="eyebrow">YOUR SPACE</span>
              <div className="profile-large">F.</div>
              <h3>Welcome to F.</h3>
              <p>自分らしいスタイルを記録して、世界のファッションとつながろう。</p>
              <button className="outline-button" onClick={() => setActiveNav("マイページ")}>プロフィールを設定 <UserRound size={15} /></button>
            </section>
            <section className="side-card trend-card">
              <div className="card-heading"><div><span className="eyebrow">WHAT'S TRENDING</span><h3>トレンドタグ</h3></div><Sparkles size={18} /></div>
              {["#minimalstyle", "#vintage", "#streetwear", "#archivefashion", "#dailyfit"].map((tag, i) => (
                <button className="trend-row" key={tag} onClick={() => setQuery(tag.replace("#", ""))}>
                  <span>0{i + 1}</span><strong>{tag}</strong><small>{[2.4, 1.8, 1.2, 0.9, 0.7][i]}k posts</small>
                </button>
              ))}
            </section>
            <section className="side-card quote-card">
              <span className="eyebrow">F. MANIFESTO / 01</span>
              <p>Fashion isn't about fitting in.<br /><em>It's about finding your form.</em></p>
              <span className="quote-sign">F.</span>
            </section>
            <footer className="side-footer">ABOUT · GUIDELINES · PRIVACY<br />© 2026 F. COMMUNITY</footer>
          </aside>
        </div>
      </main>

      <nav className="mobile-nav" aria-label="モバイルナビゲーション">
        {navItems.filter((item) => ["ホーム", "見つける", "通知", "マイページ"].includes(item.label)).map(({ label, icon: Icon }) => (
          <button key={label} className={activeNav === label ? "active" : ""} onClick={() => setActiveNav(label)}>
            <Icon size={20} /><span>{label}</span>
          </button>
        ))}
        <button onClick={() => setActiveNav("投稿")}><Plus size={21} /><span>投稿</span></button>
      </nav>

      {!isSupabaseConfigured && (
        <div className="dev-indicator"><span /> DEMO MODE · Supabase未接続</div>
      )}
    </div>
  );
}

export default App;
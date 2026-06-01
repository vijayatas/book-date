import { useState, useEffect, useCallback } from "react";

// ─── Open Library ────────────────────────────────────────────────────────────
const OL_SEARCH = "https://openlibrary.org/search.json";
const OL_COVER  = "https://covers.openlibrary.org/b/id/";



const MOOD_QUERIES = {
  "I want to escape":       { q: "fantasy magical adventure",         subject: "fantasy" },
  "I need a good cry":      { q: "emotional moving heartbreaking",    subject: "fiction" },
  "I want to learn":        { q: "nonfiction science history memoir", subject: "nonfiction" },
  "I need a laugh":         { q: "funny humorous comedy fiction",     subject: "humor" },
  "I feel restless":        { q: "thriller suspense gripping dark",   subject: "thriller" },
  "I want something cozy":  { q: "cozy heartwarming feel-good",       subject: "fiction" },
  "I want to feel brave":   { q: "inspirational courage true story",  subject: "biography" },
  "Surprise me":            { q: "bestseller award winning",          subject: "" },
};
const GENRE_SUBJECTS = { fiction:"fiction", nonfiction:"nonfiction", kids:"juvenile_fiction", any:"" };

async function searchOpenLibrary(mood, genre) {
  const moodConfig = MOOD_QUERIES[mood] || MOOD_QUERIES["Surprise me"];
  const subject = genre !== "any" ? GENRE_SUBJECTS[genre] : moodConfig.subject;
  let url = `${OL_SEARCH}?`;
  if (subject) url += `subject=${encodeURIComponent(subject)}&`;
  url += `q=${encodeURIComponent(moodConfig.q)}&fields=key,title,author_name,first_publish_year,number_of_pages_median,cover_i,subject,first_sentence&limit=20&language=eng`;
  const res  = await fetch(url);
  const data = await res.json();
  const valid = (data.docs || []).filter(b => b.title && b.author_name?.length && b.cover_i);
  if (!valid.length) return null;
  return valid[Math.floor(Math.random() * Math.min(valid.length, 10))];
}

// ─── Your Personal Book Library ──────────────────────────────────────────────
// Add any book here. moods[] controls when it appears. ownerPick: true adds a badge.
// To add a book: copy any block, paste below it, fill in the details.
const MY_BOOKS = [

  // ── NON-FICTION ─────────────────────────────────────────────────────────────

  {
    title:     "The Power of Your Subconscious Mind",
    author:    "Joseph Murphy",
    year:      1963,
    pages:     320,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I want to feel brave", "I want to learn", "Surprise me", "I want something cozy"],
    desc:      "A timeless guide to unlocking the hidden potential of your mind. Murphy shows how your subconscious thoughts shape every aspect of your life — and how to reprogram them for success, health, and happiness.",
    cover:     null,
  },

  {
    title:     "Atomic Habits",
    author:    "James Clear",
    year:      2018,
    pages:     320,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I want to learn", "I feel restless", "I want to feel brave", "Surprise me"],
    desc:      "Tiny changes, remarkable results. Clear reveals how habits are the compound interest of self-improvement — and gives you a proven framework to build good ones, break bad ones, and master the tiny behaviours that lead to extraordinary outcomes.",
    cover:     null,
  },

  {
    title:     "The Art of Winning Without Fighting — Shaolin",
    author:    "Shifu Yan Lei",
    year:      2010,
    pages:     256,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I want to feel brave", "I feel restless", "I want to learn", "Surprise me"],
    desc:      "Ancient Shaolin wisdom distilled into modern life lessons. This book teaches that true strength is not about conflict — it's about discipline, inner calm, and moving through the world with clarity and purpose.",
    cover:     null,
  },

  {
    title:     "Life's Amazing Secrets",
    author:    "Gaur Gopal Das",
    year:      2018,
    pages:     208,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I want something cozy", "I want to feel brave", "I want to learn", "I need a good cry", "Surprise me"],
    desc:      "A monk, a billionaire, and a traffic jam. In this warm and witty book, Gaur Gopal Das uses everyday moments to reveal profound truths about balance, relationships, purpose, and the art of living a truly fulfilling life.",
    cover:     null,
  },

  // ── KIDS ────────────────────────────────────────────────────────────────────

  {
    title:     "Diary of a Wimpy Kid",
    author:    "Jeff Kinney",
    year:      2007,
    pages:     224,
    genre:     "kids",
    ownerPick: true,
    moods:     ["I need a laugh", "I want something cozy", "Surprise me"],
    desc:      "Greg Heffley navigates the chaos of middle school through hilariously honest diary entries and stick-figure cartoons. Painfully relatable, endlessly funny — perfect for kids and adults who remember being kids.",
    cover:     null,
  },

  {
    title:     "Diary of a Wimpy Kid: Rodrick Rules",
    author:    "Jeff Kinney",
    year:      2008,
    pages:     224,
    genre:     "kids",
    ownerPick: true,
    moods:     ["I need a laugh", "I want something cozy", "Surprise me"],
    desc:      "Greg is back — and this time his older brother Rodrick knows a secret that could ruin his life. The second book in the series is even funnier than the first.",
    cover:     null,
  },

  {
    title:     "Diary of a Wimpy Kid: The Last Straw",
    author:    "Jeff Kinney",
    year:      2009,
    pages:     224,
    genre:     "kids",
    ownerPick: true,
    moods:     ["I need a laugh", "I want something cozy", "Surprise me"],
    desc:      "Greg's dad is determined to toughen him up — and military school is suddenly on the table. Greg must find a way to survive yet another year of family chaos and middle school madness.",
    cover:     null,
  },

  {
    title:     "Charlotte's Web",
    author:    "E.B. White",
    year:      1952,
    pages:     192,
    genre:     "kids",
    ownerPick: true,
    moods:     ["I need a good cry", "I want something cozy", "Surprise me"],
    desc:      "A spider named Charlotte weaves words into her web to save her beloved pig friend Wilbur from a terrible fate. A quiet, beautiful story about friendship, loyalty, and what it means to truly care for someone.",
    cover:     null,
  },

  {
    title:     "I Am Rebel",
    author:    "Yaël Hassan",
    year:      2019,
    pages:     176,
    genre:     "kids",
    ownerPick: true,
    moods:     ["I want to feel brave", "I feel restless", "Surprise me"],
    desc:      "The story of a young girl who refuses to accept the world as it is — and decides to change it. A bold, empowering read for children who dare to think differently and stand up for what's right.",
    cover:     null,
  },

  // ── FROM YOUR SHELF (Image 1) ────────────────────────────────────────────────

  {
    title:     "Becoming",
    author:    "Michelle Obama",
    year:      2018,
    pages:     448,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I want to feel brave", "I want to learn", "I need a good cry", "Surprise me"],
    desc:      "An intimate, powerful memoir by the former First Lady of the United States. Michelle Obama chronicles her journey from the South Side of Chicago to the White House — a story of identity, resilience, and the courage to become who you truly are.",
    cover:     null,
  },

  {
    title:     "The 5 AM Club",
    author:    "Robin Sharma",
    year:      2018,
    pages:     336,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I want to feel brave", "I feel restless", "I want to learn", "Surprise me"],
    desc:      "Own your morning, elevate your life. Robin Sharma reveals a morning routine used by the world's most successful people — the legendary 20/20/20 formula that will transform your productivity, health, and inner peace.",
    cover:     null,
  },

  {
    title:     "Make Your Own Map",
    author:    "Kathryn Bishop",
    year:      2021,
    pages:     256,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I want to learn", "I feel restless", "I want to feel brave", "Surprise me"],
    desc:      "A bold guide for women who refuse to follow someone else's career path. Bishop shows how to chart your own course, make unconventional choices, and build a working life that is authentically yours.",
    cover:     null,
  },

  {
    title:     "Spiritual Anatomy",
    author:    "Daaji",
    year:      2023,
    pages:     312,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I want something cozy", "I want to learn", "I want to feel brave", "Surprise me"],
    desc:      "A profound exploration of meditation, chakras, and the journey to the centre of the self. Daaji maps the inner landscape of the human spirit, showing how meditation can unlock deeper layers of consciousness and lasting inner peace.",
    cover:     null,
  },

  {
    title:     "The Courage to Be Happy",
    author:    "Ichiro Kishimi & Fumitake Koga",
    year:      2019,
    pages:     304,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I want something cozy", "I want to feel brave", "I need a good cry", "Surprise me"],
    desc:      "The sequel to The Courage to Be Disliked, continuing the Socratic dialogue on Adlerian psychology. This book tackles education, love, and what it truly means to live a happy and meaningful life on your own terms.",
    cover:     null,
  },

  {
    title:     "The Psychology of Money",
    author:    "Morgan Housel",
    year:      2020,
    pages:     256,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I want to learn", "I feel restless", "Surprise me"],
    desc:      "Timeless lessons on wealth, greed, and happiness. Housel argues that financial success is less about what you know and more about how you behave — blending storytelling with sharp insight into why we make the money decisions we do.",
    cover:     null,
  },

  {
    title:     "Celebrating Silence",
    author:    "Sri Sri Ravi Shankar",
    year:      2001,
    pages:     192,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I want something cozy", "I want to learn", "Surprise me"],
    desc:      "A collection of wisdom talks and meditations that invite you to slow down and discover the peace that lives within silence. Sri Sri Ravi Shankar gently guides readers toward a life of greater calm, joy, and spiritual awareness.",
    cover:     null,
  },

  {
    title:     "Shaolin: How to Win Without Fighting",
    author:    "Bernhard Moestl",
    year:      2009,
    pages:     224,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I want to feel brave", "I feel restless", "I want to learn", "Surprise me"],
    desc:      "Drawing on ancient Shaolin philosophy, this book reveals how to navigate conflict, pressure, and competition without aggression. A masterclass in using inner strength, calm, and strategy to overcome any challenge.",
    cover:     null,
  },

  {
    title:     "Mindset",
    author:    "Carol S. Dweck",
    year:      2006,
    pages:     276,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I want to learn", "I want to feel brave", "I feel restless", "Surprise me"],
    desc:      "The groundbreaking book on the power of believing you can improve. Dweck's research shows that the view you adopt of yourself profoundly affects the way you lead your life — and how a growth mindset can transform your potential.",
    cover:     null,
  },

  {
    title:     "How to Talk to Anyone",
    author:    "Leil Lowndes",
    year:      1999,
    pages:     320,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I want to learn", "I feel restless", "I need a laugh", "Surprise me"],
    desc:      "92 little tricks for big success in relationships. Lowndes gives you the precise words, techniques, and body language secrets to make an instant connection with anyone — at work, at parties, or in life.",
    cover:     null,
  },

  {
    title:     "The Monk Who Sold His Ferrari",
    author:    "Robin Sharma",
    year:      1997,
    pages:     198,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I want something cozy", "I want to feel brave", "I want to learn", "Surprise me"],
    desc:      "A fable about fulfilling your dreams and reaching your destiny. A high-powered lawyer's burnout leads him on a spiritual journey to the Himalayas — and back with life-changing lessons on purpose, discipline, and joy.",
    cover:     null,
  },

  {
    title:     "Deep Work",
    author:    "Cal Newport",
    year:      2016,
    pages:     296,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I want to learn", "I feel restless", "I want to feel brave", "Surprise me"],
    desc:      "Rules for focused success in a distracted world. Newport argues that the ability to focus without distraction is the superpower of the 21st century — and gives you a rigorous training regimen to cultivate it.",
    cover:     null,
  },

  // ── FROM YOUR SHELF (Image 2) ────────────────────────────────────────────────

  {
    title:     "The Hidden Hindu Trilogy",
    author:    "Akshat Gupta",
    year:      2022,
    pages:     960,
    genre:     "fiction",
    ownerPick: true,
    moods:     ["I want to escape", "I want to learn", "I feel restless", "Surprise me"],
    desc:      "A gripping mythological thriller trilogy that weaves ancient Hindu wisdom with a modern mystery. When an immortal man is discovered, a team embarks on a journey that unravels secrets spanning thousands of years — rewriting everything we thought we knew about human history.",
    cover:     null,
  },

  {
    title:     "The Naga Warriors Vol. 1",
    author:    "Akshat Gupta",
    year:      2023,
    pages:     304,
    genre:     "fiction",
    ownerPick: true,
    moods:     ["I want to escape", "I feel restless", "I want to feel brave", "Surprise me"],
    desc:      "The first book in an epic saga of the legendary Naga warriors — guardians of an ancient secret. Packed with mythology, action, and spiritual depth, it's a thrilling ride through India's forgotten warrior heritage.",
    cover:     null,
  },

  {
    title:     "The Naga Warriors Vol. 2",
    author:    "Akshat Gupta",
    year:      2023,
    pages:     304,
    genre:     "fiction",
    ownerPick: true,
    moods:     ["I want to escape", "I feel restless", "I want to feel brave", "Surprise me"],
    desc:      "The saga continues. As the Naga warriors face their greatest challenge yet, loyalties are tested and ancient prophecies begin to unfold. Even more gripping than the first volume.",
    cover:     null,
  },

  {
    title:     "Build, Don't Talk",
    author:    "Raj Shamani",
    year:      2023,
    pages:     224,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I want to feel brave", "I feel restless", "I want to learn", "Surprise me"],
    desc:      "A no-nonsense guide to entrepreneurship from one of India's most followed young creators. Raj Shamani cuts through the noise with raw, practical advice on building a business, finding your purpose, and doing the work that matters.",
    cover:     null,
  },

  {
    title:     "The Mountain Is You",
    author:    "Brianna Wiest",
    year:      2020,
    pages:     232,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I need a good cry", "I want to feel brave", "I want something cozy", "Surprise me"],
    desc:      "A transformative book about self-sabotage — why we get in our own way and how to stop. Wiest helps you identify the emotional blocks holding you back and turn your greatest obstacle into your greatest strength.",
    cover:     null,
  },

  {
    title:     "Energize Your Mind",
    author:    "Gaur Gopal Das",
    year:      2022,
    pages:     208,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I want something cozy", "I want to learn", "I want to feel brave", "Surprise me"],
    desc:      "A practical guide to mastering your mental and emotional wellbeing. Gaur Gopal Das blends ancient wisdom with modern science to show you how to declutter your mind, build resilience, and live with more energy and joy.",
    cover:     null,
  },

  {
    title:     "The Subtle Art of Not Giving a F*ck",
    author:    "Mark Manson",
    year:      2016,
    pages:     224,
    genre:     "nonfiction",
    ownerPick: true,
    moods:     ["I need a laugh", "I feel restless", "I want to feel brave", "Surprise me"],
    desc:      "A counterintuitive approach to living a good life. Manson argues that improving our lives hinges not on positivity, but on learning to focus only on what truly matters — and letting go of everything else with refreshing bluntness.",
    cover:     null,
  },
];

// Merge personal books into fallback pool — used when OL returns nothing
const FALLBACKS = MY_BOOKS;

// ─── Blend personal books with Open Library results ───────────────────────────
// Returns a personal book matching the mood/genre, or null if none found
function pickPersonalBook(mood, genre) {
  let pool = MY_BOOKS.filter(b => {
    const moodMatch  = b.moods.includes(mood);
    const genreMatch = genre === "any" || b.genre === genre;
    return moodMatch && genreMatch;
  });
  // Fallback: genre only
  if (!pool.length && genre !== "any") pool = MY_BOOKS.filter(b => b.genre === genre);
  // Fallback: mood only
  if (!pool.length) pool = MY_BOOKS.filter(b => b.moods.includes(mood));
  if (!pool.length) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

const genreColors = {
  fiction:    { bg:"#120d24", accent:"#a78bfa", light:"#ede9fe", tag:"Fiction" },
  nonfiction: { bg:"#0a1a14", accent:"#34d399", light:"#d1fae5", tag:"Non-Fiction" },
  kids:       { bg:"#1a0f08", accent:"#fb923c", light:"#ffedd5", tag:"Kids" },
  unknown:    { bg:"#111827", accent:"#60a5fa", light:"#dbeafe", tag:"Book" },
};

const moods = [
  { label:"I want to escape",      emoji:"🌙" },
  { label:"I need a good cry",     emoji:"😢" },
  { label:"I want to learn",       emoji:"🔭" },
  { label:"I need a laugh",        emoji:"😂" },
  { label:"I feel restless",       emoji:"⚡" },
  { label:"I want something cozy", emoji:"☕" },
  { label:"I want to feel brave",  emoji:"🦁" },
  { label:"Surprise me",           emoji:"🎲" },
];

// ── Change this to your own password ─────────────────────────────────────────
const OWNER_PASSWORD = "bookdate2024";

function detectGenre(subjects=[], selectedGenre) {
  if (selectedGenre && selectedGenre !== "any") return selectedGenre;
  const s = subjects.join(" ").toLowerCase();
  if (s.includes("juvenile") || s.includes("children")) return "kids";
  if (s.includes("nonfiction") || s.includes("biography") || s.includes("history")) return "nonfiction";
  return "fiction";
}
function coverUrl(id, size="M") { return id ? `${OL_COVER}${id}-${size}.jpg` : null; }

// ── Reusable mini book card ───────────────────────────────────────────────────
function MiniCard({ b, onClick, badge }) {
  const gc = genreColors[b.genre] || genreColors.unknown;
  return (
    <div onClick={onClick} style={{
      background:`linear-gradient(145deg,${gc.bg},rgba(255,255,255,0.02))`,
      border:`1px solid ${gc.accent}33`, borderRadius:18,
      padding:"20px 18px", cursor: onClick ? "pointer" : "default",
      transition:"all 0.25s", position:"relative", overflow:"hidden",
    }}
    onMouseEnter={e=>{ if(onClick){ e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.borderColor=`${gc.accent}66`; }}}
    onMouseLeave={e=>{ e.currentTarget.style.transform=""; e.currentTarget.style.borderColor=`${gc.accent}33`; }}>
      {badge && (
        <div style={{position:"absolute",top:12,right:12,background:`${gc.accent}22`,border:`1px solid ${gc.accent}55`,color:gc.light,fontSize:"0.6rem",padding:"2px 8px",borderRadius:20,letterSpacing:"0.1em",textTransform:"uppercase",fontFamily:"'DM Sans',sans-serif"}}>
          {badge}
        </div>
      )}
      <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
        {b.coverM || b.cover
          ? <img src={b.coverM||b.cover} alt={b.title} style={{width:42,height:62,objectFit:"cover",borderRadius:5,flexShrink:0,boxShadow:"0 4px 14px rgba(0,0,0,0.4)"}} />
          : <div style={{width:42,height:62,background:`${gc.accent}20`,borderRadius:5,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.3rem"}}>📖</div>
        }
        <div style={{minWidth:0}}>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"0.98rem",lineHeight:1.3,marginBottom:4}}>{b.title}</div>
          <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.72rem",opacity:0.45,marginBottom: b.ownerNote ? 8 : 0}}>{b.author}</div>
          {b.ownerNote && (
            <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.78rem",opacity:0.65,fontStyle:"italic",lineHeight:1.5,borderLeft:`2px solid ${gc.accent}55`,paddingLeft:8}}>
              "{b.ownerNote}"
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BookDate() {
  const [screen,        setScreen]        = useState("home");
  const [selectedMood,  setSelectedMood]  = useState(null);
  const [selectedGenre, setSelectedGenre] = useState("any");
  const [book,          setBook]          = useState(null);
  const [loading,       setLoading]       = useState(false);
  const [error,         setError]         = useState(null);
  const [shelf,         setShelf]         = useState([]);
  const [shelfOpen,     setShelfOpen]     = useState(false);
  const [coverLoaded,   setCoverLoaded]   = useState(false);
  const [searchInput,   setSearchInput]   = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searching,     setSearching]     = useState(false);

  // ── Owner / admin state ──────────────────────────────────────────────────
  const [ownerRecs,     setOwnerRecs]     = useState([]);
  const [isOwner,       setIsOwner]       = useState(false);
  const [pwInput,       setPwInput]       = useState("");
  const [pwError,       setPwError]       = useState(false);
  const [showPwModal,   setShowPwModal]   = useState(false);
  // Add-book form
  const [addSearch,     setAddSearch]     = useState("");
  const [addResults,    setAddResults]    = useState([]);
  const [addSearching,  setAddSearching]  = useState(false);
  const [addNote,       setAddNote]       = useState("");
  const [addGenre,      setAddGenre]      = useState("fiction");
  const [addPicked,     setAddPicked]     = useState(null);
  const [addSaving,     setAddSaving]     = useState(false);
  const [addSuccess,    setAddSuccess]    = useState(false);

  // Load persisted data
  useEffect(() => {
    try { setShelf(JSON.parse(localStorage.getItem("bookdate-shelf") || "[]")); } catch {}
    try { setOwnerRecs(JSON.parse(localStorage.getItem("bookdate-owner-recs") || "[]")); } catch {}
    try { if (sessionStorage.getItem("bookdate-owner") === "1") setIsOwner(true); } catch {}
  }, []);

  const saveShelf = s => {
    setShelf(s);
    try { localStorage.setItem("bookdate-shelf", JSON.stringify(s)); } catch {}
  };
  const saveOwnerRecs = r => {
    setOwnerRecs(r);
    try { localStorage.setItem("bookdate-owner-recs", JSON.stringify(r)); } catch {}
  };

  const handleLogin = () => {
    if (pwInput === OWNER_PASSWORD) {
      setIsOwner(true);
      setPwError(false);
      setShowPwModal(false);
      setPwInput("");
      try { sessionStorage.setItem("bookdate-owner", "1"); } catch {}
      setScreen("owner");
    } else {
      setPwError(true);
    }
  };

  const fetchBook = useCallback(async (mood, genre) => {
    setLoading(true); setError(null); setCoverLoaded(false);

    // ── Priority order ────────────────────────────────────────────────────────
    // 1. Always try Open Library first (primary source, ~80% of results)
    // 2. If OL succeeds: 15% chance to also surface a personal pick instead
    //    (keeps the app feeling personal without drowning out OL results)
    // 3. If OL fails / returns nothing: show a personal/curated pick
    // 4. Last resort: random book from MY_BOOKS hardcoded list

    try {
      const result = await searchOpenLibrary(mood, genre);

      if (result) {
        // OL succeeded — small chance (15%) to blend in a personal pick
        const personalBook = pickPersonalBook(mood, genre);
        if (personalBook && Math.random() < 0.15) {
          setBook({ ...personalBook, isPersonal: true });
        } else {
          setBook({
            title:      result.title,
            author:     result.author_name?.[0] || "Unknown Author",
            cover:      coverUrl(result.cover_i, "L"),
            coverM:     coverUrl(result.cover_i, "M"),
            year:       result.first_publish_year,
            pages:      result.number_of_pages_median,
            desc:       Array.isArray(result.first_sentence)
                          ? result.first_sentence[0]
                          : (result.first_sentence?.value || "A remarkable book waiting to be discovered."),
            genre:      detectGenre(result.subject || [], genre),
            olKey:      result.key,
            olLink:     `https://openlibrary.org${result.key}`,
            isPersonal: false,
          });
        }
      } else {
        // OL returned nothing — fall back to personal/curated picks
        const personalBook = pickPersonalBook(mood, genre);
        if (personalBook) {
          setBook({ ...personalBook, isPersonal: true });
          setError("Open Library had no results — showing a curated pick instead.");
        } else {
          const fb = FALLBACKS[Math.floor(Math.random() * FALLBACKS.length)];
          setBook({ ...fb, isPersonal: true });
          setError("Showing a curated pick — Open Library didn't return results.");
        }
      }
    } catch {
      // Network error — fall back gracefully
      const personalBook = pickPersonalBook(mood, genre);
      if (personalBook) {
        setBook({ ...personalBook, isPersonal: true });
        setError("Couldn't reach Open Library. Showing a personal pick instead.");
      } else {
        const fb = FALLBACKS[Math.floor(Math.random() * FALLBACKS.length)];
        setBook({ ...fb, isPersonal: true });
        setError("Couldn't reach Open Library. Showing a personal pick instead.");
      }
    }

    setLoading(false); setScreen("result");
  }, []);

  const handleSearch = async () => {
    if (!searchInput.trim()) return;
    setSearching(true); setSearchResults([]);
    try {
      const res  = await fetch(`${OL_SEARCH}?q=${encodeURIComponent(searchInput)}&fields=key,title,author_name,first_publish_year,cover_i,number_of_pages_median&limit=8&language=eng`);
      const data = await res.json();
      setSearchResults((data.docs||[]).filter(b=>b.title&&b.author_name?.length));
    } catch { setSearchResults([]); }
    setSearching(false);
  };

  const handleAddSearch = async () => {
    if (!addSearch.trim()) return;
    setAddSearching(true); setAddResults([]); setAddPicked(null);
    try {
      const res  = await fetch(`${OL_SEARCH}?q=${encodeURIComponent(addSearch)}&fields=key,title,author_name,first_publish_year,cover_i,number_of_pages_median&limit=6&language=eng`);
      const data = await res.json();
      setAddResults((data.docs||[]).filter(b=>b.title&&b.author_name?.length));
    } catch { setAddResults([]); }
    setAddSearching(false);
  };

  const handleAddBook = () => {
    if (!addPicked) return;
    setAddSaving(true);
    const newRec = {
      title:  addPicked.title,
      author: addPicked.author_name?.[0] || "Unknown",
      cover:  coverUrl(addPicked.cover_i, "L"),
      coverM: coverUrl(addPicked.cover_i, "M"),
      year:   addPicked.first_publish_year,
      pages:  addPicked.number_of_pages_median,
      genre:  addGenre,
      olLink: `https://openlibrary.org${addPicked.key}`,
      ownerNote: addNote.trim(),
      addedAt: new Date().toLocaleDateString(),
      id: Date.now(),
    };
    saveOwnerRecs([newRec, ...ownerRecs]);
    setAddPicked(null); setAddResults([]); setAddSearch(""); setAddNote(""); setAddGenre("fiction");
    setAddSaving(false); setAddSuccess(true);
    setTimeout(() => setAddSuccess(false), 2500);
  };

  const removeRec = id => saveOwnerRecs(ownerRecs.filter(r => r.id !== id));

  const openBook = raw => {
    setCoverLoaded(false);
    setBook({ title:raw.title, author:raw.author_name?.[0]||"Unknown", cover:coverUrl(raw.cover_i,"L"), coverM:coverUrl(raw.cover_i,"M"), year:raw.first_publish_year, pages:raw.number_of_pages_median, desc:"Tap 'View on Open Library' to read more.", genre:"fiction", olKey:raw.key, olLink:`https://openlibrary.org${raw.key}` });
    setScreen("result");
  };

  const addToShelf = () => { if (!book || shelf.find(b=>b.title===book.title)) return; saveShelf([...shelf, {...book, savedAt:new Date().toLocaleDateString()}]); };
  const onShelf = book && shelf.find(b=>b.title===book.title);
  const gc = book ? (genreColors[book.genre]||genreColors.unknown) : genreColors.unknown;

  const navItems = [["home","Home"],["mood","Find a Book"],["search","Search"],["picks","Owner's Picks"]];

  return (
    <div style={{ minHeight:"100vh", background: screen==="result"&&book ? gc.bg : "#0b0914", fontFamily:"'Georgia',serif", color:"#f0ece4", transition:"background 1s ease", position:"relative", overflowX:"hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0} body{margin:0}
        .btn{background:transparent;border:1px solid rgba(240,236,228,0.3);color:#f0ece4;padding:10px 24px;border-radius:40px;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:0.8rem;letter-spacing:0.07em;transition:all 0.25s;text-transform:uppercase}
        .btn:hover{background:rgba(240,236,228,0.1);border-color:rgba(240,236,228,0.7);transform:translateY(-1px)}
        .btn:disabled{opacity:0.3;pointer-events:none}
        .btn-danger{border-color:rgba(248,113,113,0.4);color:#fca5a5}
        .btn-danger:hover{background:rgba(248,113,113,0.1);border-color:#f87171}
        .mood-card{background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:18px 14px;cursor:pointer;transition:all 0.25s;text-align:center}
        .mood-card:hover{background:rgba(255,255,255,0.07);border-color:rgba(255,255,255,0.25);transform:translateY(-2px)}
        .mood-card.active{background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.5)}
        .pill{background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.12);border-radius:40px;padding:8px 20px;cursor:pointer;transition:all 0.25s;font-family:'DM Sans',sans-serif;font-size:0.76rem;letter-spacing:0.06em;text-transform:uppercase;color:#ccc5b8}
        .pill:hover,.pill.active{background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.45);color:#f0ece4}
        .fade-in{animation:fadeUp 0.55s cubic-bezier(0.22,1,0.36,1) forwards}
        @keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
        .spin{animation:spin 1s linear infinite}
        @keyframes spin{to{transform:rotate(360deg)}}
        .cover-img{transition:opacity 0.5s;border-radius:8px;box-shadow:0 20px 60px rgba(0,0,0,0.5)}
        input[type=text],input[type=password],textarea{background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.14);border-radius:12px;padding:11px 16px;color:#f0ece4;font-family:'DM Sans',sans-serif;font-size:0.88rem;outline:none;width:100%;transition:border 0.2s}
        input[type=text]::placeholder,input[type=password]::placeholder,textarea::placeholder{color:rgba(240,236,228,0.28)}
        input[type=text]:focus,input[type=password]:focus,textarea:focus{border-color:rgba(240,236,228,0.4)}
        textarea{resize:vertical;min-height:72px;border-radius:12px}
        select{background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.14);border-radius:12px;padding:11px 14px;color:#f0ece4;font-family:'DM Sans',sans-serif;font-size:0.85rem;outline:none;cursor:pointer}
        .search-result{display:flex;gap:12px;align-items:center;padding:12px;border-radius:12px;cursor:pointer;transition:background 0.2s}
        .search-result:hover{background:rgba(255,255,255,0.06)}
        .pick-result{display:flex;gap:12px;align-items:center;padding:12px 14px;border-radius:10px;cursor:pointer;transition:all 0.2s;border:1px solid transparent}
        .pick-result:hover{background:rgba(255,255,255,0.05);border-color:rgba(255,255,255,0.1)}
        .pick-result.selected{background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.25)}
        ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-track{background:transparent} ::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.15);border-radius:4px}
        .modal-bg{position:fixed;inset:0;background:rgba(0,0,0,0.7);backdrop-filter:blur(12px);z-index:300;display:flex;align-items:center;justify-content:center}
        .modal{background:#1a1628;border:1px solid rgba(255,255,255,0.14);border-radius:24px;padding:36px;width:min(420px,90vw);box-shadow:0 30px 80px rgba(0,0,0,0.6)}
        .success-toast{position:fixed;bottom:32px;left:50%;transform:translateX(-50%);background:#1a3a28;border:1px solid #34d39966;color:#6ee7b7;padding:12px 28px;border-radius:40px;font-family:'DM Sans',sans-serif;font-size:0.82rem;letter-spacing:0.06em;z-index:400;animation:fadeUp 0.4s ease}
      `}</style>

      {/* ── PASSWORD MODAL ─────────────────────────────────────────────────── */}
      {showPwModal && (
        <div className="modal-bg" onClick={()=>setShowPwModal(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.6rem",marginBottom:6}}>Owner Access</div>
            <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.82rem",opacity:0.45,marginBottom:24}}>Enter your password to manage personal recommendations.</div>
            <input type="password" placeholder="Password" value={pwInput}
              onChange={e=>{setPwInput(e.target.value);setPwError(false);}}
              onKeyDown={e=>e.key==="Enter"&&handleLogin()}
              style={{marginBottom:12,borderColor:pwError?"#f87171":undefined}} />
            {pwError && <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.78rem",color:"#fca5a5",marginBottom:12}}>Incorrect password. Try again.</div>}
            <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
              <button className="btn" onClick={()=>setShowPwModal(false)}>Cancel</button>
              <button className="btn" style={{borderColor:"rgba(167,139,250,0.6)",color:"#ede9fe"}} onClick={handleLogin}>Enter →</button>
            </div>
          </div>
        </div>
      )}

      {/* ── SUCCESS TOAST ─────────────────────────────────────────────────── */}
      {addSuccess && <div className="success-toast">✓ Book added to your picks!</div>}

      {/* ── NAV ───────────────────────────────────────────────────────────── */}
      <nav style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"18px 28px",borderBottom:"1px solid rgba(255,255,255,0.07)",position:"sticky",top:0,zIndex:50,background:"rgba(11,9,20,0.88)",backdropFilter:"blur(16px)" }}>
        <div onClick={()=>{setScreen("home");setBook(null);setSelectedMood(null);setSearchResults([]);}} style={{cursor:"pointer"}}>
          <span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.35rem",letterSpacing:"0.05em"}}>📖 Book Date</span>
        </div>
        <div style={{display:"flex",gap:18,alignItems:"center",flexWrap:"wrap"}}>
          {navItems.map(([s,label])=>(
            <span key={s} onClick={()=>{ if(s==="owner"){ if(isOwner) setScreen("owner"); else setShowPwModal(true); } else { setScreen(s);setBook(null); }}}
              style={{ fontFamily:"'DM Sans',sans-serif",fontSize:"0.72rem",letterSpacing:"0.1em",textTransform:"uppercase",cursor:"pointer",color:screen===s?"#f0ece4":"#6b6357",borderBottom:screen===s?"1px solid #f0ece4":"1px solid transparent",paddingBottom:2,transition:"all 0.2s" }}>
              {label}{s==="picks"&&ownerRecs.length>0&&<span style={{marginLeft:5,opacity:0.5}}>{ownerRecs.length}</span>}
            </span>
          ))}
          {/* Shelf */}
          <div style={{position:"relative"}}>
            <button className="btn" style={{padding:"7px 14px",fontSize:"0.7rem"}} onClick={()=>setShelfOpen(o=>!o)}>
              My Shelf {shelf.length>0&&<span style={{marginLeft:5,background:"rgba(255,255,255,0.12)",borderRadius:20,padding:"1px 6px",fontSize:"0.68rem"}}>{shelf.length}</span>}
            </button>
            {shelfOpen && (
              <div style={{position:"absolute",right:0,top:"calc(100% + 10px)",background:"#1a1628",border:"1px solid rgba(255,255,255,0.12)",borderRadius:18,padding:20,width:300,zIndex:100,boxShadow:"0 24px 70px rgba(0,0,0,0.6)",maxHeight:380,overflowY:"auto"}}>
                <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.05rem",marginBottom:14,opacity:0.8}}>My Shelf</div>
                {shelf.length===0
                  ? <div style={{opacity:0.3,fontSize:"0.82rem",fontFamily:"'DM Sans',sans-serif"}}>No books saved yet.</div>
                  : shelf.map((b,i)=>(
                    <div key={i} style={{display:"flex",gap:10,alignItems:"center",padding:"9px 0",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
                      {b.coverM ? <img src={b.coverM} alt="" style={{width:30,height:44,objectFit:"cover",borderRadius:4,flexShrink:0}} /> : <div style={{width:30,height:44,background:"rgba(255,255,255,0.08)",borderRadius:4,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.9rem"}}>📖</div>}
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"0.88rem",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{b.title}</div>
                        <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.7rem",opacity:0.4}}>{b.author}</div>
                      </div>
                      <button onClick={()=>saveShelf(shelf.filter((_,j)=>j!==i))} style={{background:"none",border:"none",color:"rgba(255,255,255,0.2)",cursor:"pointer",fontSize:"0.9rem",padding:4}}>✕</button>
                    </div>
                  ))
                }
              </div>
            )}
          </div>
          {isOwner && (
            <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.68rem",opacity:0.35,letterSpacing:"0.06em",cursor:"pointer"}}
              onClick={()=>{ setIsOwner(false); try{sessionStorage.removeItem("bookdate-owner");}catch{} }}>
              Sign out
            </span>
          )}
        </div>
      </nav>

      {/* ── HOME ──────────────────────────────────────────────────────────── */}
      {screen==="home" && (
        <div style={{maxWidth:760,margin:"0 auto",padding:"72px 24px 80px",position:"relative",zIndex:2}}>
          <div className="fade-in">
            <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.68rem",letterSpacing:"0.22em",textTransform:"uppercase",opacity:0.3,marginBottom:18}}>
              Powered by Open Library · Millions of real books
            </div>
            <h1 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(3rem,9vw,5.8rem)",lineHeight:1.05,marginBottom:22,background:"linear-gradient(140deg,#f0ece4 20%,#7c6f5a)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
              What will you<br/><em>read</em> tonight?
            </h1>
            <p style={{fontFamily:"'DM Sans',sans-serif",fontWeight:300,fontSize:"1rem",lineHeight:1.85,opacity:0.5,maxWidth:460,margin:"0 auto 44px"}}>
              Choose your mood, browse the owner's personal picks, or let the universe decide.
            </p>
            <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
              <button className="btn" style={{fontSize:"0.9rem",padding:"12px 32px"}} onClick={()=>setScreen("mood")}>Find My Book →</button>
              <button className="btn" onClick={()=>{ const r=moods[Math.floor(Math.random()*moods.length)]; setSelectedMood(r); fetchBook(r.label,"any"); }}>🎲 Surprise Me</button>
              <button className="btn" onClick={()=>setScreen("search")}>🔍 Search Books</button>
            </div>
          </div>

          {/* Owner picks preview on homepage */}
          {ownerRecs.length>0 && (
            <div className="fade-in" style={{animationDelay:"0.15s",marginTop:64}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:20}}>
                <div>
                  <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.68rem",letterSpacing:"0.18em",textTransform:"uppercase",opacity:0.35,marginBottom:4}}>Curated by the owner</div>
                  <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.6rem"}}>Personal Picks</h3>
                </div>
                <span onClick={()=>setScreen("picks")} style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.75rem",opacity:0.4,cursor:"pointer",letterSpacing:"0.06em",textTransform:"uppercase",borderBottom:"1px solid rgba(255,255,255,0.2)",paddingBottom:2}}>
                  See all →
                </span>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:14}}>
                {ownerRecs.slice(0,3).map(b=>(
                  <MiniCard key={b.id} b={b} badge="Owner's Pick" />
                ))}
              </div>
            </div>
          )}

          {/* Genre cards */}
          <div className="fade-in" style={{animationDelay:"0.2s",display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginTop:56}}>
            {Object.entries(genreColors).filter(([k])=>k!=="unknown").map(([genre,colors])=>(
              <div key={genre} style={{background:`${colors.bg}dd`,border:`1px solid ${colors.accent}33`,borderRadius:18,padding:"26px 18px",cursor:"pointer",transition:"all 0.25s"}}
                onClick={()=>{setSelectedGenre(genre);setScreen("mood");}}>
                <div style={{fontSize:"1.9rem",marginBottom:8}}>{genre==="fiction"?"✨":genre==="nonfiction"?"🌍":"⭐"}</div>
                <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.1rem",color:colors.light,marginBottom:4}}>{colors.tag}</div>
                <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.7rem",opacity:0.3,letterSpacing:"0.06em"}}>Millions of books</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── MOOD ──────────────────────────────────────────────────────────── */}
      {screen==="mood" && (
        <div style={{maxWidth:760,margin:"0 auto",padding:"56px 24px",position:"relative",zIndex:2}}>
          <div className="fade-in" style={{textAlign:"center",marginBottom:40}}>
            <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.68rem",letterSpacing:"0.18em",textTransform:"uppercase",opacity:0.3,marginBottom:10}}>How are you feeling?</div>
            <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(2rem,5vw,3rem)"}}>Choose your mood</h2>
          </div>
          <div className="fade-in" style={{animationDelay:"0.1s",display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))",gap:11,marginBottom:40}}>
            {moods.map(m=>(
              <div key={m.label} className={`mood-card ${selectedMood?.label===m.label?"active":""}`} onClick={()=>setSelectedMood(m)}>
                <div style={{fontSize:"1.8rem",marginBottom:7}}>{m.emoji}</div>
                <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.78rem",lineHeight:1.45,opacity:0.85}}>{m.label}</div>
              </div>
            ))}
          </div>
          <div className="fade-in" style={{animationDelay:"0.18s",textAlign:"center"}}>
            <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.68rem",letterSpacing:"0.16em",textTransform:"uppercase",opacity:0.3,marginBottom:12}}>Genre preference</div>
            <div style={{display:"flex",gap:9,justifyContent:"center",flexWrap:"wrap",marginBottom:32}}>
              {[["any","✦ Any"],["fiction","✨ Fiction"],["nonfiction","🌍 Non-Fiction"],["kids","⭐ Kids"]].map(([g,label])=>(
                <button key={g} className={`pill ${selectedGenre===g?"active":""}`} onClick={()=>setSelectedGenre(g)}>{label}</button>
              ))}
            </div>
            <button className="btn" disabled={!selectedMood} style={{fontSize:"0.9rem",padding:"12px 36px"}}
              onClick={()=>{ if(selectedMood) fetchBook(selectedMood.label,selectedGenre); }}>
              {selectedMood?`Find my book ${selectedMood.emoji}`:"Pick a mood first"}
            </button>
          </div>
        </div>
      )}

      {/* ── SEARCH ────────────────────────────────────────────────────────── */}
      {screen==="search" && (
        <div style={{maxWidth:620,margin:"0 auto",padding:"56px 24px",position:"relative",zIndex:2}}>
          <div className="fade-in" style={{textAlign:"center",marginBottom:32}}>
            <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(2rem,5vw,3rem)",marginBottom:8}}>Search any book</h2>
            <p style={{fontFamily:"'DM Sans',sans-serif",fontWeight:300,opacity:0.4,fontSize:"0.88rem"}}>Title, author, or topic</p>
          </div>
          <div className="fade-in" style={{animationDelay:"0.1s",display:"flex",gap:9,marginBottom:20}}>
            <input type="text" placeholder="e.g. Harry Potter, Toni Morrison…" value={searchInput} onChange={e=>setSearchInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleSearch()} />
            <button className="btn" style={{flexShrink:0}} onClick={handleSearch} disabled={searching}>{searching?"…":"Search"}</button>
          </div>
          {searching && <div style={{textAlign:"center",padding:36,opacity:0.35,fontFamily:"'DM Sans',sans-serif",fontSize:"0.82rem"}}>Searching Open Library…</div>}
          {searchResults.length>0 && (
            <div className="fade-in" style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:18,overflow:"hidden"}}>
              {searchResults.map((r,i)=>(
                <div key={i} className="search-result" onClick={()=>openBook(r)}>
                  {r.cover_i ? <img src={coverUrl(r.cover_i,"S")} alt="" style={{width:34,height:50,objectFit:"cover",borderRadius:4,flexShrink:0}} /> : <div style={{width:34,height:50,background:"rgba(255,255,255,0.08)",borderRadius:4,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>📖</div>}
                  <div>
                    <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1rem"}}>{r.title}</div>
                    <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.72rem",opacity:0.4}}>{r.author_name?.[0]} {r.first_publish_year?`· ${r.first_publish_year}`:""}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── OWNER'S PICKS (public view) ───────────────────────────────────── */}
      {screen==="picks" && (
        <div style={{maxWidth:800,margin:"0 auto",padding:"56px 24px 80px",position:"relative",zIndex:2}}>
          <div className="fade-in" style={{textAlign:"center",marginBottom:44}}>
            <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.68rem",letterSpacing:"0.18em",textTransform:"uppercase",opacity:0.3,marginBottom:10}}>Curated by the owner</div>
            <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(2rem,5vw,3.2rem)",marginBottom:12}}>Personal Picks</h2>
            <p style={{fontFamily:"'DM Sans',sans-serif",fontWeight:300,opacity:0.4,fontSize:"0.88rem",maxWidth:440,margin:"0 auto"}}>
              Books I've read and genuinely loved — with my own notes on each.
            </p>
            {isOwner && (
              <button className="btn" style={{marginTop:20,borderColor:"rgba(167,139,250,0.5)",color:"#ede9fe"}} onClick={()=>setScreen("owner")}>
                ✏️ Manage Picks
              </button>
            )}
          </div>
          {ownerRecs.length===0 ? (
            <div style={{textAlign:"center",opacity:0.3,fontFamily:"'DM Sans',sans-serif",fontSize:"0.88rem",padding:60}}>
              No picks added yet.{!isOwner&&<> <span style={{cursor:"pointer",borderBottom:"1px solid rgba(255,255,255,0.2)"}} onClick={()=>setShowPwModal(true)}>Owner login</span> to add some.</>}
            </div>
          ) : (
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:14}}>
              {ownerRecs.map(b=>(
                <MiniCard key={b.id} b={b} badge={b.addedAt} />
              ))}
            </div>
          )}
          {!isOwner && ownerRecs.length===0 && null}
          {!isOwner && (
            <div style={{textAlign:"center",marginTop:40}}>
              <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.72rem",opacity:0.25,cursor:"pointer",letterSpacing:"0.08em"}} onClick={()=>setShowPwModal(true)}>
                Owner? Log in →
              </span>
            </div>
          )}
        </div>
      )}

      {/* ── OWNER ADMIN PANEL ─────────────────────────────────────────────── */}
      {screen==="owner" && isOwner && (
        <div style={{maxWidth:820,margin:"0 auto",padding:"52px 24px 80px",position:"relative",zIndex:2}}>
          <div className="fade-in" style={{marginBottom:40}}>
            <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.68rem",letterSpacing:"0.18em",textTransform:"uppercase",opacity:0.3,marginBottom:8}}>Owner Panel</div>
            <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(1.8rem,5vw,3rem)"}}>Manage Your Picks</h2>
          </div>

          {/* ── Add a book ── */}
          <div className="fade-in" style={{animationDelay:"0.1s",background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:22,padding:"28px 24px",marginBottom:40}}>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.4rem",marginBottom:20}}>+ Add a Book</div>

            {/* Step 1: search */}
            <div style={{marginBottom:16}}>
              <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.7rem",letterSpacing:"0.12em",textTransform:"uppercase",opacity:0.4,marginBottom:8}}>1. Search Open Library</div>
              <div style={{display:"flex",gap:9}}>
                <input type="text" placeholder="Search by title or author…" value={addSearch} onChange={e=>setAddSearch(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleAddSearch()} />
                <button className="btn" style={{flexShrink:0}} onClick={handleAddSearch} disabled={addSearching}>{addSearching?"…":"Search"}</button>
              </div>
            </div>

            {/* Step 2: pick from results */}
            {addResults.length>0 && (
              <div style={{marginBottom:16}}>
                <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.7rem",letterSpacing:"0.12em",textTransform:"uppercase",opacity:0.4,marginBottom:8}}>2. Select the book</div>
                <div style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:14,overflow:"hidden",maxHeight:260,overflowY:"auto"}}>
                  {addResults.map((r,i)=>(
                    <div key={i} className={`pick-result ${addPicked?.title===r.title?"selected":""}`} onClick={()=>setAddPicked(r)}>
                      {r.cover_i ? <img src={coverUrl(r.cover_i,"S")} alt="" style={{width:30,height:44,objectFit:"cover",borderRadius:4,flexShrink:0}} /> : <div style={{width:30,height:44,background:"rgba(255,255,255,0.08)",borderRadius:4,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.9rem"}}>📖</div>}
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"0.95rem",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.title}</div>
                        <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.72rem",opacity:0.4}}>{r.author_name?.[0]} {r.first_publish_year?`· ${r.first_publish_year}`:""}</div>
                      </div>
                      {addPicked?.title===r.title && <span style={{color:"#a78bfa",fontSize:"1rem",flexShrink:0}}>✓</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: genre + note */}
            {addPicked && (
              <div style={{marginBottom:20}}>
                <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.7rem",letterSpacing:"0.12em",textTransform:"uppercase",opacity:0.4,marginBottom:8}}>3. Add your note & genre</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 160px",gap:10,marginBottom:10}}>
                  <textarea placeholder={`Why do you love "${addPicked.title}"? Your personal note shown to readers…`} value={addNote} onChange={e=>setAddNote(e.target.value)} />
                  <select value={addGenre} onChange={e=>setAddGenre(e.target.value)}>
                    <option value="fiction">Fiction</option>
                    <option value="nonfiction">Non-Fiction</option>
                    <option value="kids">Kids</option>
                  </select>
                </div>
                <button className="btn" style={{borderColor:"rgba(52,211,153,0.5)",color:"#6ee7b7"}} disabled={addSaving} onClick={handleAddBook}>
                  {addSaving?"Saving…":"✓ Add to My Picks"}
                </button>
              </div>
            )}
          </div>

          {/* ── Current picks ── */}
          <div className="fade-in" style={{animationDelay:"0.2s"}}>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.4rem",marginBottom:18}}>
              Your Picks ({ownerRecs.length})
            </div>
            {ownerRecs.length===0
              ? <div style={{opacity:0.3,fontFamily:"'DM Sans',sans-serif",fontSize:"0.85rem",padding:"30px 0"}}>No picks yet. Add one above.</div>
              : <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:12}}>
                  {ownerRecs.map(b=>(
                    <div key={b.id} style={{position:"relative"}}>
                      <MiniCard b={b} />
                      <button className="btn btn-danger" style={{position:"absolute",top:10,right:10,padding:"4px 10px",fontSize:"0.65rem"}} onClick={()=>removeRec(b.id)}>
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
            }
          </div>
        </div>
      )}

      {/* ── LOADING ───────────────────────────────────────────────────────── */}
      {loading && (
        <div style={{position:"fixed",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",zIndex:200,background:"rgba(11,9,20,0.9)",backdropFilter:"blur(10px)"}}>
          <div className="spin" style={{width:34,height:34,border:"2px solid rgba(255,255,255,0.1)",borderTopColor:"rgba(255,255,255,0.7)",borderRadius:"50%",marginBottom:16}} />
          <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.8rem",opacity:0.45,letterSpacing:"0.1em"}}>Searching Open Library…</div>
        </div>
      )}

      {/* ── RESULT ────────────────────────────────────────────────────────── */}
      {screen==="result" && book && !loading && (
        <div style={{maxWidth:680,margin:"0 auto",padding:"48px 24px 80px",position:"relative",zIndex:2}}>
          {error && <div style={{background:"rgba(255,200,100,0.07)",border:"1px solid rgba(255,200,100,0.2)",borderRadius:12,padding:"9px 16px",marginBottom:18,fontFamily:"'DM Sans',sans-serif",fontSize:"0.76rem",color:"#fde68a"}}>⚠ {error}</div>}
          <div className="fade-in" style={{background:`linear-gradient(145deg,${gc.bg},rgba(255,255,255,0.02))`,border:`1px solid ${gc.accent}33`,borderRadius:26,overflow:"hidden",boxShadow:`0 0 100px ${gc.accent}18,0 40px 80px rgba(0,0,0,0.5)`}}>
            <div style={{position:"absolute",top:-70,right:-70,width:220,height:220,borderRadius:"50%",background:`radial-gradient(circle,${gc.accent}22 0%,transparent 70%)`,pointerEvents:"none"}} />
            <div style={{display:"flex",gap:0,flexWrap:"wrap"}}>
              <div style={{width:170,flexShrink:0,background:`linear-gradient(160deg,${gc.accent}18,transparent)`,display:"flex",alignItems:"center",justifyContent:"center",padding:"32px 20px",minHeight:260}}>
                {book.cover
                  ? <img src={book.cover} alt={book.title} className="cover-img" style={{width:"100%",maxWidth:120,opacity:coverLoaded?1:0}} onLoad={()=>setCoverLoaded(true)} onError={e=>{e.target.style.display="none";}} />
                  : <div style={{width:100,height:148,background:`${gc.accent}20`,border:`1px solid ${gc.accent}44`,borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"2.5rem"}}>📖</div>
                }
                {book.cover&&!coverLoaded&&<div style={{width:100,height:148,background:`${gc.accent}15`,borderRadius:7}} />}
              </div>
              <div style={{flex:1,padding:"32px 28px 32px 8px",minWidth:0}}>
                <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:12}}>
                  <div style={{display:"inline-block",background:`${gc.accent}1a`,border:`1px solid ${gc.accent}44`,color:gc.light,fontSize:"0.63rem",padding:"3px 11px",borderRadius:20,letterSpacing:"0.12em",textTransform:"uppercase",fontFamily:"'DM Sans',sans-serif"}}>
                    {gc.tag}{book.year?` · ${book.year}`:""}
                  </div>
                  {book.isPersonal && book.ownerPick && (
                    <div style={{display:"inline-block",background:"rgba(251,191,36,0.12)",border:"1px solid rgba(251,191,36,0.35)",color:"#fcd34d",fontSize:"0.63rem",padding:"3px 11px",borderRadius:20,letterSpacing:"0.12em",textTransform:"uppercase",fontFamily:"'DM Sans',sans-serif"}}>
                      ★ Owner's Pick
                    </div>
                  )}
                </div>
                <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(1.4rem,4vw,2rem)",lineHeight:1.2,marginBottom:5}}>{book.title}</h2>
                <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.8rem",opacity:0.4,marginBottom:18}}>by {book.author}{book.pages?` · ${book.pages} pages`:""}</div>
                <p style={{fontFamily:"'DM Sans',sans-serif",fontWeight:300,fontSize:"0.9rem",lineHeight:1.8,opacity:0.68,marginBottom:20}}>{book.desc}</p>
                {selectedMood&&<div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.72rem",opacity:0.38,display:"flex",alignItems:"center",gap:7}}><span>Matched to</span><span style={{background:"rgba(255,255,255,0.07)",padding:"2px 10px",borderRadius:20}}>{selectedMood.emoji} {selectedMood.label}</span></div>}
              </div>
            </div>
          </div>
          <div className="fade-in" style={{animationDelay:"0.14s",display:"flex",gap:9,justifyContent:"center",flexWrap:"wrap",marginTop:24}}>
            <button className="btn" style={{borderColor:onShelf?gc.accent:undefined,color:onShelf?gc.light:undefined}} onClick={addToShelf}>{onShelf?"✓ On Your Shelf":"+ Save to Shelf"}</button>
            <button className="btn" onClick={()=>{ if(selectedMood) fetchBook(selectedMood.label,selectedGenre); else { const r=moods[Math.floor(Math.random()*moods.length)]; fetchBook(r.label,"any"); }}}>🔄 Try Another</button>
            {book.olLink&&<a href={book.olLink} target="_blank" rel="noopener noreferrer" style={{textDecoration:"none"}}><button className="btn">🌐 Open Library</button></a>}
            <button className="btn" onClick={()=>setScreen("mood")}>← Change Mood</button>
          </div>
          <div style={{marginTop:36,textAlign:"center",fontFamily:"'DM Sans',sans-serif",fontSize:"0.66rem",opacity:0.18,letterSpacing:"0.08em"}}>Book data from Open Library (openlibrary.org)</div>
        </div>
      )}
    </div>
  );
}

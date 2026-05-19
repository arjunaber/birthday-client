import { useState, useEffect, useRef } from "react";
import "./App.css";

// ─── Page 1: 3D Flower ───────────────────────────────────────────
function FlowerPage({ onNext }) {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [petals] = useState(() => Array.from({ length: 12 }, (_, i) => i));

  const handleClick = () => {
    setClicked(true);
    setTimeout(() => onNext(), 900);
  };

  return (
    <div className={`page page-flower ${clicked ? "page-exit-bloom" : ""}`}>
      {/* Floating sparkles */}
      {Array.from({ length: 18 }).map((_, i) => (
        <div key={i} className={`sparkle sparkle-${i}`} />
      ))}

      <div className="flower-wrapper">
        <div
          className={`flower-scene ${hovered ? "flower-hover" : ""} ${clicked ? "flower-clicked" : ""}`}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={handleClick}
        >
          {/* 3D Flower */}
          <div className="flower-3d">
            {/* Outer petals layer */}
            {petals.map((i) => (
              <div
                key={`outer-${i}`}
                className="petal petal-outer"
                style={{ "--petal-i": i, "--total": 12 }}
              />
            ))}
            {/* Inner petals layer */}
            {petals.slice(0, 8).map((i) => (
              <div
                key={`inner-${i}`}
                className="petal petal-inner"
                style={{ "--petal-i": i, "--total": 8 }}
              />
            ))}
            {/* Core */}
            <div className="flower-core">
              <div className="flower-core-inner" />
              <div className="flower-core-glow" />
            </div>
            {/* Stem */}
            <div className="flower-stem">
              <div className="leaf leaf-left" />
              <div className="leaf leaf-right" />
            </div>
          </div>
        </div>

        <div className={`click-text ${hovered ? "click-text-pulse" : ""}`}>
          <span className="click-icon">✦</span>
          <span>Click Me</span>
          <span className="click-icon">✦</span>
        </div>
        <p className="flower-subtitle">a little something just for you, love</p>
      </div>
    </div>
  );
}

// ─── Page 2: Poem ────────────────────────────────────────────────
function PoemPage({ onNext }) {
  const [visible, setVisible] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);

  const poem = [
    "there's a girl who carries spring in her laugh,",
    "who makes the world feel warmer just by walking through it —",
    "and that girl is you.",
    "",
    "you bloom quietly, brilliantly,",
    "the way roses don't ask permission",
    "to be breathtaking.",
    "",
    "every room you enter",
    "holds its breath for a moment,",
    "the way the sky does",
    "right before the most stunning sunset.",
    "",
    "keep blooming, love.",
    "you are already the poem",
    "everyone else is trying to write. 🌸",
  ];

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t1);
  }, []);

  useEffect(() => {
    if (!visible) return;
    if (lineIndex < poem.length) {
      const delay = poem[lineIndex] === "" ? 200 : 420;
      const t = setTimeout(() => setLineIndex((p) => p + 1), delay);
      return () => clearTimeout(t);
    }
  }, [visible, lineIndex]);

  const handleNext = () => {
    setLeaving(true);
    setTimeout(() => onNext(), 900);
  };

  return (
    <div
      className={`page page-poem ${visible ? "page-poem-in" : ""} ${leaving ? "page-exit-scatter" : ""}`}
    >
      <div className="poem-bg-orb orb-1" />
      <div className="poem-bg-orb orb-2" />
      <div className="poem-bg-orb orb-3" />

      <div className="poem-container">
        <div className="poem-deco-top">✦ ── ✦ ── ✦</div>
        <div className="poem-text">
          {poem.slice(0, lineIndex).map((line, i) =>
            line === "" ? (
              <br key={i} />
            ) : (
              <p
                key={i}
                className="poem-line"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {line}
              </p>
            ),
          )}
        </div>
        <div className="poem-deco-bottom">✦ ── ✦ ── ✦</div>

        {lineIndex >= poem.length && (
          <button className="next-btn" onClick={handleNext}>
            continue the magic ✨
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Page 3: Birthday Collage ─────────────────────────────────────
function BirthdayPage({ onNext }) {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [imgs] = useState(() => {
    // Grid 5 kolom x 2 baris = 10 slot, tersebar merata
    const cols = 5;
    const rows = 2;
    const cellW = 100 / cols;
    const cellH = 50 / rows; // pakai 50% atas layar, bawah untuk teks

    return Array.from({ length: 10 }, (_, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      return {
        src: `public/img/img${i + 1}.jpeg`,
        id: i,
        rotate: (Math.random() - 0.5) * 16,
        // Posisi di tengah cell + sedikit random
        x: cellW * col + cellW * 0.1 + Math.random() * cellW * 0.5,
        y: cellH * row + cellH * 0.05 + Math.random() * cellH * 0.3,
        scale: 0.9 + Math.random() * 0.15,
        delay: Math.random() * 0.6,
        zIndex: Math.floor(Math.random() * 5) + 1,
      };
    });
  });

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleNext = () => {
    setLeaving(true);
    setTimeout(() => onNext(), 900);
  };

  return (
    <div
      className={`page page-birthday ${visible ? "page-birthday-in" : ""} ${leaving ? "page-exit-scatter" : ""}`}
    >
      <div className="birthday-bg-hearts">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className={`heart-float heart-float-${i}`}>
            🌸
          </div>
        ))}
      </div>

      {/* Scattered photos */}
      <div className="collage-area">
        {imgs.map((img) => (
          <div
            key={img.id}
            className="photo-card"
            style={{
              left: `${img.x}%`,
              top: `${img.y}%`,
              transform: `rotate(${img.rotate}deg) scale(${img.scale})`,
              zIndex: img.zIndex,
              animationDelay: `${img.delay}s`,
            }}
          >
            <img src={img.src} alt={`memory ${img.id + 1}`} />
            <div className="photo-shine" />
          </div>
        ))}
      </div>

      {/* Overlay text */}
      <div className="birthday-overlay">
        <div className="birthday-text-box">
          <div className="bday-tag">✦ happy birthday ✦</div>
          <h1 className="bday-name">Alya</h1>
          <div className="bday-age">
            <span className="age-num">23</span>
            <span className="age-label">years of being extraordinary</span>
          </div>
          <button className="next-btn bday-btn" onClick={handleNext}>
            there's more, love →
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Page 4: Second Poem ─────────────────────────────────────────
function SecondPoemPage({ onNext }) {
  const [visible, setVisible] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);

  const poem = [
    "twenty-three",
    "is the number of times the universe",
    "got everything right",
    "before deciding to make you.",
    "",
    "it's the sum of every laugh you've given freely,",
    "every time you chose kindness",
    "when no one was watching,",
    "every quiet brave thing",
    "you thought no one noticed —",
    "but the stars did. 🌟",
    "",
    "you are not just a year older.",
    "you are a year deeper,",
    "a year more radiant,",
    "a year more wonderfully you. 💕",
  ];

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!visible) return;
    if (lineIndex < poem.length) {
      const delay = poem[lineIndex] === "" ? 200 : 430;
      const t = setTimeout(() => setLineIndex((p) => p + 1), delay);
      return () => clearTimeout(t);
    }
  }, [visible, lineIndex]);

  const handleNext = () => {
    setLeaving(true);
    setTimeout(() => onNext(), 900);
  };

  return (
    <div
      className={`page page-poem page-poem2 ${visible ? "page-poem-in" : ""} ${leaving ? "page-exit-scatter" : ""}`}
    >
      <div className="poem-bg-orb orb-4" />
      <div className="poem-bg-orb orb-5" />

      <div className="poem-container">
        <div className="poem-deco-top">🌸 ── ✦ ── 🌸</div>
        <div className="poem-text">
          {poem.slice(0, lineIndex).map((line, i) =>
            line === "" ? (
              <br key={i} />
            ) : (
              <p
                key={i}
                className="poem-line"
                style={{ animationDelay: `${i * 0.04}s` }}
              >
                {line}
              </p>
            ),
          )}
        </div>
        <div className="poem-deco-bottom">🌸 ── ✦ ── 🌸</div>

        {lineIndex >= poem.length && (
          <button className="next-btn" onClick={handleNext}>
            and one last thing... 🎀
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Page 5: Wishes ──────────────────────────────────────────────
function WishesPage({ onNext }) {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const wishes = [
    {
      icon: "🌸",
      text: "May every day ahead feel like the first warm day of spring — full of possibility and light.",
    },
    {
      icon: "✨",
      text: "May you always find your way back to joy, even on the days it feels far away.",
    },
    {
      icon: "💕",
      text: "May the love you give so freely come back to you a thousand times over.",
    },
    {
      icon: "🌙",
      text: "May your dreams be brave, your rest be deep, and your mornings be kind.",
    },
    {
      icon: "🦋",
      text: "May this year be the chapter where everything you've been building finally, beautifully blooms.",
    },
  ];

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleNext = () => {
    setLeaving(true);
    setTimeout(() => onNext(), 900);
  };

  return (
    <div
      className={`page page-wishes ${visible ? "page-wishes-in" : ""} ${leaving ? "page-exit-scatter" : ""}`}
    >
      <div className="wishes-bg-orb w-orb-1" />
      <div className="wishes-bg-orb w-orb-2" />

      <div className="wishes-container">
        <div className="wishes-header">
          <div className="wishes-tag">from my heart to yours</div>
          <h2 className="wishes-title">my wishes for you, Alya</h2>
        </div>

        <div className="wishes-list">
          {wishes.map((w, i) => (
            <div
              key={i}
              className="wish-card"
              style={{ animationDelay: `${0.2 + i * 0.15}s` }}
            >
              <span className="wish-icon">{w.icon}</span>
              <p className="wish-text">{w.text}</p>
            </div>
          ))}
        </div>

        <button className="next-btn wishes-btn" onClick={handleNext}>
          and finally... 🎬
        </button>
      </div>
    </div>
  );
}

// ─── Page 6: Video ───────────────────────────────────────────────
function VideoPage() {
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [currentImg, setCurrentImg] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const audioRef = useRef(null);
  const intervalRef = useRef(null);

  const totalDuration = 68; // detik
  const imgs = Array.from(
    { length: 10 },
    (_, i) => `public/img/img${i + 1}.jpeg`,
  );
  // Setiap foto tampil 6.8 detik (68 / 10), tapi bisa acak urutannya
  const [shuffled] = useState(() => {
    const arr = [...imgs];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  });

  const secPerImg = totalDuration / shuffled.length; // 6.8s per foto

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handlePlay = () => {
    setPlaying(true);
    setSeconds(0);
    setCurrentImg(0);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    }
  };

  useEffect(() => {
    if (!playing) return;
    intervalRef.current = setInterval(() => {
      setSeconds((s) => {
        const next = s + 0.1;
        if (next >= totalDuration) {
          clearInterval(intervalRef.current);
          setPlaying(false);
          return totalDuration;
        }
        setCurrentImg(Math.floor(next / secPerImg) % shuffled.length);
        return next;
      });
    }, 100);
    return () => clearInterval(intervalRef.current);
  }, [playing]);

  const progress = Math.min((seconds / totalDuration) * 100, 100);

  return (
    <div className={`page page-video ${visible ? "page-video-in" : ""}`}>
      <div className="video-bg-orb v-orb-1" />
      <div className="video-bg-orb v-orb-2" />

      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className={`video-petal video-petal-${i}`}>
          🌸
        </div>
      ))}

      {/* Audio — taruh lagu di public/video/song.mp3 */}
      <audio ref={audioRef} src="public/video/song.mp3" />

      <div className="video-container">
        <div className="video-header">
          <div className="video-tag">✦ a little surprise ✦</div>
          <h2 className="video-title">this one's for you</h2>
          <p className="video-subtitle">press play whenever you're ready 🌸</p>
        </div>

        {/* Slideshow frame */}
        <div className="video-frame slideshow-frame">
          <img
            key={currentImg}
            src={shuffled[currentImg]}
            alt={`memory ${currentImg + 1}`}
            className="slideshow-img"
          />
          <div className="video-frame-deco" />

          {/* Progress bar */}
          {playing && (
            <div className="slideshow-progress">
              <div
                className="slideshow-bar"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}

          {/* Play button overlay */}
          {!playing && (
            <button className="slideshow-play-btn" onClick={handlePlay}>
              {seconds >= totalDuration ? "replay 🌸" : "▶ play"}
            </button>
          )}
        </div>

        <div className="video-footer">
          <p className="video-closing">
            happy 23rd birthday, Alya. 🌸
            <br />
            <span>the world is so much lovelier because you're in it.</span>
          </p>
          <div className="video-hearts">
            {["💕", "🌸", "✨", "💗", "🌷", "💫"].map((h, i) => (
              <span
                key={i}
                className="video-heart"
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                {h}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── App Shell ───────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState(0);

  const pages = [
    <FlowerPage key={0} onNext={() => setPage(1)} />,
    <PoemPage key={1} onNext={() => setPage(2)} />,
    <BirthdayPage key={2} onNext={() => setPage(3)} />,
    <SecondPoemPage key={3} onNext={() => setPage(4)} />,
    <WishesPage key={4} onNext={() => setPage(5)} />,
    <VideoPage key={5} />,
  ];

  return <div className="app">{pages[page]}</div>;
}

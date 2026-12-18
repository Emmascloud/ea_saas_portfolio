from pathlib import Path

page_path = Path("app/page.tsx")
page = page_path.read_text(encoding="utf-8")

# Correct every GitHub profile link
page = page.replace(
    "https://github.com/DbTosine234",
    "https://github.com/Emmascloud"
)

# Improve visible website wording
replacements = {
    "FULL-STACK SOFTWARE ENGINEER": "FULL STACK SOFTWARE ENGINEER",
    "full-stack software engineer": "full stack software engineer",
    "AI-powered": "AI powered",
    "day-to-day": "daily",
    "role-aware": "with role based access",
    "multi-tenant": "multi tenant",
    "student-focused": "student focused",
    "evidence-led": "evidence based",
    "due-diligence": "due diligence",
    "mobile-first": "mobile friendly",
    "product-minded": "product focused",
    "real-world": "everyday",
    "third-party": "external",
    "—": ", ",
}

for old, new in replacements.items():
    page = page.replace(old, new)

page_path.write_text(page, encoding="utf-8")

# Improve desktop colours without changing mobile styling
css_path = Path("app/globals.css")
css = css_path.read_text(encoding="utf-8")

desktop_css = r"""

/* Premium desktop visual refinement */
@media (min-width: 901px) {
  :root {
    --bg: #0b1222;
    --panel: #151f35;
    --panel2: #1b2944;
    --text: #f7f9ff;
    --muted: #b1bdd2;
    --line: rgba(178,199,242,.19);
    --blue: #7898ff;
    --cyan: #62e8e2;
    --violet: #b49aff;
  }

  body {
    background:
      radial-gradient(ellipse at 82% 7%,
        rgba(74,112,220,.19), transparent 34rem),
      radial-gradient(ellipse at 8% 42%,
        rgba(43,173,190,.09), transparent 31rem),
      #0b1222;
  }

  .nav-wrap {
    background: rgba(10,17,32,.94);
    border-bottom-color: rgba(177,198,244,.2);
  }

  .hero {
    min-height: 730px;
  }

  .hero-art:before {
    background: radial-gradient(
      ellipse,
      rgba(91,132,255,.27),
      rgba(91,227,223,.07) 42%,
      transparent 70%
    );
  }

  .orbit {
    border-color: rgba(151,181,255,.2);
  }

  .core-card {
    background: linear-gradient(
      145deg,
      rgba(39,57,96,.97),
      rgba(17,29,52,.98)
    );
    border-color: rgba(157,184,255,.42);
  }

  .float-chip {
    background: rgba(24,39,66,.96);
    border-color: rgba(158,187,255,.3);
  }

  .intro-band {
    background: linear-gradient(
      105deg,
      #1d2e4e,
      #12213a 58%,
      #162b43
    );
    border-color: rgba(165,190,245,.2);
  }

  .intro-inner>p:last-child,
  .heading-note {
    color: #b4c0d5;
  }

  .project-card {
    background: linear-gradient(145deg,#18243b,#111b30);
    border-color: rgba(166,190,244,.2);
    box-shadow: 0 18px 48px rgba(0,0,0,.18);
  }

  .project-card:hover {
    border-color: rgba(113,157,255,.58);
    box-shadow: 0 24px 60px rgba(0,0,0,.27);
  }

  .project-visual {
    background: #202e49;
  }

  .project-visual img {
    opacity: 1;
  }

  .project-topline {
    color: #aab9d3;
  }

  .project-info>p {
    color: #b0bdd2;
  }

  .tag-row span,
  .stack-tags span {
    color: #d1dcf3;
    background: rgba(112,147,230,.14);
    border-color: rgba(139,169,240,.2);
  }

  .stack-card {
    background: linear-gradient(
      145deg,
      rgba(29,45,74,.94),
      rgba(17,28,48,.96)
    );
    border-color: rgba(166,190,244,.2);
    box-shadow: 0 15px 40px rgba(0,0,0,.14);
  }

  .approach-section {
    background: linear-gradient(
      110deg,
      #172746,
      #101c33 58%,
      #1a2b49
    );
    border-color: rgba(165,190,245,.2);
  }

  .contact-card {
    background: linear-gradient(
      115deg,
      #20345b,
      #142643 60%,
      #1d3850
    );
    border-color: rgba(139,177,255,.36);
    box-shadow: 0 24px 70px rgba(0,0,0,.2);
  }

  .contact-copy {
    color: #c1cde0;
  }

  .section-kicker,
  .eyebrow {
    color: #b0bfd8;
  }

  .hero-lead {
    color: #c0cbe0;
  }

  .hero-meta {
    color: #9eacc5;
  }
}
"""

if "Premium desktop visual refinement" not in css:
    css_path.write_text(css + "\n" + desktop_css, encoding="utf-8")

print("Portfolio corrections applied successfully.")
print("GitHub profile: https://github.com/Emmascloud")
print("Desktop colour refinement added.")

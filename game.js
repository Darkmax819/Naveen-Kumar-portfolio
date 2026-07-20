(() => {
  "use strict";

  const views = ["home", "about", "skills", "work", "education"];
  const content = {
    home: {
      eyebrow: "WELCOME, TRAVELER",
      title: "Building <em>useful</em><br />things with code.",
      copy: "I’m Naveen Kumar D., an aspiring backend and software developer who enjoys designing reliable APIs, solving logic problems, and learning by building.",
      body: `
        <div class="home-tiles">
          <div class="metric-tile"><strong>FOCUS_01</strong><span>Backend systems</span></div>
          <div class="metric-tile"><strong>FOCUS_02</strong><span>Thoughtful APIs</span></div>
          <div class="metric-tile"><strong>FOCUS_03</strong><span>Playful projects</span></div>
        </div>`
    },
    about: {
      eyebrow: "PROFILE // DEVELOPER",
      title: "Curious mind.<br /><em>Practical</em> builder.",
      copy: "An enthusiastic fresher with a strong interest in software and backend development.",
      body: `
        <div class="text-block">
          <p>I like working where clear logic meets real-world usefulness: applications, databases, and APIs that solve a problem cleanly.</p>
          <p>My projects move from role-based ride booking to chess-inspired game rules and IoT automation. Each one is an excuse to learn the system underneath the surface.</p>
        </div>`
    },
    skills: {
      eyebrow: "MODULE // TOOLKIT",
      title: "The tools in<br />my <em>inventory.</em>",
      copy: "A growing technical toolkit for backend work, systems thinking, and full-stack experiments.",
      body: `
        <div class="skill-grid">
          <article class="skill-block"><h3>LANGUAGES</h3><p>C# · JavaScript · Shell Script</p></article>
          <article class="skill-block"><h3>FRAMEWORKS</h3><p>.NET Core · ASP.NET Core</p></article>
          <article class="skill-block"><h3>DATA</h3><p>MySQL · SQL Server</p></article>
          <article class="skill-block"><h3>PLATFORMS</h3><p>Git · Linux · Docker · AWS Cloud</p></article>
          <article class="skill-block"><h3>NETWORKING</h3><p>TCP/IP · Subnetting · DNS · DHCP</p></article>
          <article class="skill-block"><h3>GAME DEV</h3><p>Godot 4.x · GDScript · OOP</p></article>
        </div>`
    },
    work: {
      eyebrow: "MODULE // PROJECT ARCHIVE",
      title: "Things I’ve<br /><em>brought</em> to life.",
      copy: "Select a project, inspect the build, then move to the next challenge.",
      body: `<div class="project-stage"><article class="project-card" id="projectCard"></article><div class="project-controls"><button type="button" id="projectBack" aria-label="Previous project">←</button><button type="button" id="projectNext" aria-label="Next project">→</button></div></div>`
    },
    education: {
      eyebrow: "MODULE // LOGBOOK",
      title: "Learning in<br /><em>public.</em>",
      copy: "A compact record of formal study, hands-on practice, and topics I keep exploring.",
      body: `
        <div class="log-list">
          <article class="log-entry"><span class="log-year">2024–25</span><div><h3>Master of Computer Applications</h3><p>Cambridge Institute of Technology University, Krishnarajapuram, Bengaluru.</p></div></article>
          <article class="log-entry"><span class="log-year">2020–23</span><div><h3>Bachelor of Computer Applications</h3><p>Sindhi College, Kempapura, Bangalore.</p></div></article>
          <article class="log-entry"><span class="log-year">FIELD LOG</span><div><h3>Programming Intern · 10 Seconds, Bangalore</h3><p>Hands-on C and C++ training covering control flow, arrays, pointers, OOP, file handling, problem solving, communication, and teamwork.</p></div></article>
          <article class="log-entry"><span class="log-year">SIDE QUESTS</span><div><h3>AI in Video Games · Python · Network Security</h3><p>Presented a seminar on intelligent NPC behaviours and pathfinding. Also completed Python and Network Security learning programs.</p></div></article>
        </div>`
    }
  };

  const projects = [
    {
      index: "PROJECT_01 // BACKEND",
      name: "CityRide",
      text: "A full-stack, role-based ride booking system for Admin, Driver, and User workflows. It uses secure JWT authentication, BCrypt password protection, and RESTful ride request, completion, and booking-history APIs.",
      tech: "ASP.NET CORE WEB API · JWT · BCRYPT · REST · SQL"
    },
    {
      index: "PROJECT_02 // GAME SYSTEMS",
      name: "Puzzception",
      text: "A logic-driven 2D puzzle game built around grid state management and chess-inspired movement. Knight, Rook, and Bishop behaviours use OOP principles, with validation for boundaries, obstructions, and rules.",
      tech: "GODOT 4.X · GDSCRIPT · 2D GRIDS · OOP"
    },
    {
      index: "PROJECT_03 // IOT",
      name: "Smart Home",
      text: "A cost-conscious IoT home automation system that enables remote monitoring and control of appliances through an Arduino Uno and ESP8266 Wi-Fi module.",
      tech: "ARDUINO UNO · ESP8266 · GOOGLE SPREADSHEET"
    }
  ];

  const navButtons = [...document.querySelectorAll(".nav-button")];
  const screen = document.getElementById("screen");
  const eyebrow = document.getElementById("screenEyebrow");
  const title = document.getElementById("screenTitle");
  const copy = document.getElementById("screenCopy");
  const body = document.getElementById("screenContent");
  const moduleCode = document.getElementById("moduleCode");
  const moduleProgress = document.getElementById("moduleProgress");
  const cycleButton = document.getElementById("cycleButton");
  const soundToggle = document.getElementById("soundToggle");
  let activeView = "home";
  let projectIndex = 0;
  let soundEnabled = false;
  let audioContext;

  function playTone(kind = "move") {
    if (!soundEnabled || !(window.AudioContext || window.webkitAudioContext)) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioContext ||= new AudioContextClass();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const now = audioContext.currentTime;
    oscillator.type = kind === "project" ? "square" : "triangle";
    oscillator.frequency.setValueAtTime(kind === "project" ? 520 : 330, now);
    oscillator.frequency.exponentialRampToValueAtTime(kind === "project" ? 760 : 430, now + .08);
    gain.gain.setValueAtTime(.0001, now);
    gain.gain.exponentialRampToValueAtTime(.035, now + .012);
    gain.gain.exponentialRampToValueAtTime(.0001, now + .12);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + .13);
  }

  function renderProject() {
    const project = projects[projectIndex];
    const card = document.getElementById("projectCard");
    if (!card) return;
    card.innerHTML = `<span class="project-index">${project.index}</span><h2>${project.name}</h2><p>${project.text}</p><p class="tech-line">${project.tech}</p>`;
  }

  function bindProjectControls() {
    const back = document.getElementById("projectBack");
    const next = document.getElementById("projectNext");
    if (!back || !next) return;
    back.addEventListener("click", () => {
      projectIndex = (projectIndex - 1 + projects.length) % projects.length;
      renderProject();
      playTone("project");
    });
    next.addEventListener("click", () => {
      projectIndex = (projectIndex + 1) % projects.length;
      renderProject();
      playTone("project");
    });
  }

  function setView(view, shouldFocus = false) {
    if (!content[view]) return;
    activeView = view;
    const data = content[view];
    const index = views.indexOf(view);
    eyebrow.textContent = data.eyebrow;
    title.innerHTML = data.title;
    copy.textContent = data.copy;
    body.innerHTML = data.body;
    moduleCode.textContent = `MODULE_${String(index + 1).padStart(2, "0")}`;
    moduleProgress.textContent = `${String(index + 1).padStart(2, "0")} / ${String(views.length).padStart(2, "0")}`;
    navButtons.forEach((button) => button.classList.toggle("is-active", button.dataset.view === view));
    if (view === "work") {
      renderProject();
      bindProjectControls();
    }
    screen.classList.remove("is-changing");
    void screen.offsetWidth;
    screen.classList.add("is-changing");
    if (shouldFocus) screen.focus({ preventScroll: true });
    playTone();
  }

  function moveView(direction) {
    const nextIndex = (views.indexOf(activeView) + direction + views.length) % views.length;
    setView(views[nextIndex], true);
  }

  navButtons.forEach((button) => button.addEventListener("click", () => setView(button.dataset.view, true)));
  cycleButton.addEventListener("click", () => moveView(1));
  document.querySelector(".brand").addEventListener("click", () => setView("home", true));
  window.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") { event.preventDefault(); moveView(1); }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") { event.preventDefault(); moveView(-1); }
    if (event.key === "Enter" && document.activeElement === screen) { event.preventDefault(); moveView(1); }
  });
  soundToggle.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggle.setAttribute("aria-pressed", String(soundEnabled));
    soundToggle.innerHTML = `<span aria-hidden="true">${soundEnabled ? "♫" : "·"}</span> SFX`;
    playTone("project");
  });
  document.getElementById("year").textContent = new Date().getFullYear();
  setView("home");
})();

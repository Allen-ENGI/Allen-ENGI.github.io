/* =====================================================================
   PROJECTS.JS — the ONE place your project list lives.

   index.html (home page) and projects.html both read this file, so you
   only ever edit the list here. Nothing to copy into two places.

   TO ADD A PROJECT
     1. Copy the Project/template folder, rename it (e.g. Project/Koopman),
        and put its photos in that folder's images/ folder.
     2. Copy one block below, paste it at the TOP of the list, edit the text,
        and put a comma after the closing brace.
          title / description / tags : what the card shows
          image         : a photo from that project's images/ folder (optional;
                          without it the card gets a plain colored panel)
          imagePosition : which part of the photo to keep when cropped (optional)
          meta          : small line next to the tags, e.g. "June 2026 · Solo"
          url           : Project/<folder>/index.html   (match the folder name exactly)
          featured      : true  = also shown on the home page ("Selected work")
                          false = only on the Projects page
   ===================================================================== */

const projects = [

  // ---- ready to fill in: delete the "//" at the start of each line ----
  // {
  //   title: "Koopman",
  //   description: "One plain sentence about what it is.",
  //   tags: ["Tag one", "Tag two"],
  //   image: "Project/koopman/images/photo.jpg",
  //   meta: "Month 2026 · Solo",
  //   url: "Project/koopman/index.html",
  //   featured: true
  // },

  {
    title: "F.R.P.S.",
    description: "Enable a robot to plan safe, collision-aware motions in a changing workspace.",
    tags: ["ROS", "MoveIt", "Computer Vision"],
    image: "Project/FRPS/images/arm.jpg",
    imagePosition: "50% 60%",
    meta: "July 2026 · Team of 4",
    url: "Project/FRPS/index.html",
    featured: true
  },
  {
    title: "Custom 3D Lidar Scanner",
    description: "Turn a cheap 2D Lidar into a 3D scanner with a custom mechanical design and firmware.",
    tags: ["Mechanical", "Firmware", "Electronics"],
    image: "Project/3Dlidar/images/assemble.jpg",
    meta: "June 2026 · Solo",
    url: "Project/3Dlidar/index.html",
    featured: true
  },
  {
    title: "Newton3 Robot",
    description: "McMaster University Advanced Sumobot Competition.",
    tags: ["Control", "IR", "Ultrasonic"],
    image: "Project/Sumobot/images/reward.jpg",
    meta: "January 2024 · Team of 4",
    url: "Project/Sumobot/index.html",
    featured: true
  },
  {
    title: "Corne Keyboard",
    description: "Soldering, assembling, and flashing firmware for a custom mechanical keyboard.",
    tags: ["Mechanical", "Firmware", "Electronics"],
    image: "Project/CorneKeyboard/images/soldering.jpg",
    imagePosition: "60% 50%",
    meta: "June 2026 · Solo",
    url: "Project/CorneKeyboard/index.html",
    featured: false
  },
];


/* ---------------------------------------------------------------------
   Everything below draws the cards. You normally never need to edit it.
   Each page calls:  renderProjects({ onlyFeatured: true })  (home page)
                     renderProjects({ onlyFeatured: false }) (projects page)
   --------------------------------------------------------------------- */
function renderProjects(opts) {
  const onlyFeatured = !!(opts && opts.onlyFeatured);
  const list = document.getElementById('project-list');
  if (!list) return;
  const shown = onlyFeatured ? projects.filter(p => p.featured) : projects;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  const countEl = document.getElementById('project-count');
  if (countEl) countEl.textContent = shown.length ? shown.length + (shown.length === 1 ? ' project' : ' projects') : '';
  const emptyNote = document.getElementById('empty-note');
  if (emptyNote && !shown.length) emptyNote.style.display = 'block';
  const moreNote = document.getElementById('more-note');
  if (moreNote && shown.length) moreNote.style.display = 'block';

  shown.forEach((p, i) => {
    const el = p.url ? document.createElement('a') : document.createElement('div');
    // On the home page the first card is wide; everywhere else all cards are half-width
    el.className = 'card ' + (onlyFeatured && i === 0 ? 'feature' : 'half') + (p.image ? '' : ' noimg');
    if (p.url) {
      el.href = p.url;
      // Only external links (https://...) open in a new tab; your own project pages open in the same tab
      if (/^https?:\/\//.test(p.url)) { el.target = '_blank'; el.rel = 'noopener'; }
    }
    el.innerHTML = `
      ${p.image ? `<img src="${p.image}" alt="${esc(p.title)}" loading="lazy"${p.imagePosition ? ` style="object-position:${p.imagePosition}"` : ''}>` : ''}
      ${p.url ? '<span class="go">↗</span>' : ''}
      <div class="txt">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.description)}</p>
        <div class="meta">${p.meta ? `<b>${esc(p.meta)}</b>` : ''}${p.tags.map(t => `<span class="pill">${esc(t)}</span>`).join('')}</div>
      </div>`;
    list.appendChild(el);
  });
}

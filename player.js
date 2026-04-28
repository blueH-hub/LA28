/* Heard in LA — persistent audio player (UI mock).
 * Injects a fixed bottom bar on every page with a "now tuned in" track,
 * play/pause/skip controls, and an animated equalizer.
 * No real audio is loaded — it's a visual representation of the live system.
 */
(function () {
  if (document.getElementById('player')) return; // avoid double-inject

  const html = `
    <div id="player" class="player-bar playing">
      <div class="live-pulse-bg relative">
        <div class="flex items-center gap-3 md:gap-4 px-3 md:px-6 py-3">
          <button id="player-toggle" type="button" class="w-10 h-10 md:w-12 md:h-12 bg-pink flex items-center justify-center text-white hover:bg-white hover:text-pink transition shrink-0" aria-label="Play / pause">
            <svg id="icon-play" class="w-5 h-5 hidden" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            <svg id="icon-pause" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>
          </button>

          <div id="player-eq" class="eq text-pink hidden md:flex shrink-0 h-5">
            <span class="eq-bar"></span><span class="eq-bar"></span><span class="eq-bar"></span><span class="eq-bar"></span><span class="eq-bar"></span>
          </div>

          <div class="flex-1 min-w-0">
            <p class="text-[9px] md:text-[10px] tracking-[0.28em] uppercase text-white/50 font-bold mb-0.5 flex items-center gap-2">
              <span class="hidden sm:inline">Now Tuned In</span>
              <span class="sm:hidden">Live</span>
              <span class="live-dot"></span>
            </p>
            <p class="font-display uppercase text-sm md:text-base truncate">
              <span id="player-track">Mariachi Los Camperos</span>
              <span class="text-white/50 ml-2 normal-case font-sans text-xs md:text-sm">
                · <span id="player-where">Boyle Heights</span> · <span id="player-genre">Mariachi</span>
              </span>
            </p>
          </div>

          <div class="hidden sm:flex items-center gap-1 shrink-0">
            <button id="player-prev" type="button" class="w-9 h-9 flex items-center justify-center text-white/70 hover:text-pink transition" aria-label="Previous track">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/></svg>
            </button>
            <button id="player-next" type="button" class="w-9 h-9 flex items-center justify-center text-white/70 hover:text-pink transition" aria-label="Next track">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6h2v12h-2z"/></svg>
            </button>
          </div>

          <button id="player-close" type="button" class="w-8 h-8 flex items-center justify-center text-white/40 hover:text-white transition shrink-0" aria-label="Hide player">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" d="M6 6l12 12M6 18L18 6"/></svg>
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', html);

  const tracks = [
    { artist: 'Mariachi Los Camperos',   where: 'Boyle Heights',  genre: 'Mariachi' },
    { artist: 'Marcus Johnson Quartet',  where: 'Leimert Park',   genre: 'Jazz' },
    { artist: 'Tiny Desk: Local Lineup', where: 'Echo Park',       genre: 'Indie' },
    { artist: 'K-Tigers Dance Crew',      where: 'Koreatown',      genre: 'K-Pop' },
    { artist: 'DJ Soulection',           where: 'Venice Beach',    genre: 'Electronic' },
    { artist: 'Cumbia Night',            where: 'East LA',         genre: 'Latin' },
    { artist: 'Hip Hop Open Mic',        where: 'Compton',         genre: 'Hip Hop' },
  ];

  let i = 0;
  let playing = true;

  const player = document.getElementById('player');
  const eq = document.getElementById('player-eq');
  const iconPlay = document.getElementById('icon-play');
  const iconPause = document.getElementById('icon-pause');
  const trackEl = document.getElementById('player-track');
  const whereEl = document.getElementById('player-where');
  const genreEl = document.getElementById('player-genre');

  function render() {
    const t = tracks[i];
    trackEl.textContent = t.artist;
    whereEl.textContent = t.where;
    genreEl.textContent = t.genre;
  }
  function setPlaying(p) {
    playing = p;
    eq.classList.toggle('paused', !p);
    iconPlay.classList.toggle('hidden', p);
    iconPause.classList.toggle('hidden', !p);
    player.classList.toggle('playing', p);
  }

  document.getElementById('player-toggle').addEventListener('click', () => setPlaying(!playing));
  document.getElementById('player-next').addEventListener('click', () => { i = (i + 1) % tracks.length; render(); setPlaying(true); });
  document.getElementById('player-prev').addEventListener('click', () => { i = (i - 1 + tracks.length) % tracks.length; render(); setPlaying(true); });
  document.getElementById('player-close').addEventListener('click', () => {
    player.classList.add('hidden-state');
    document.body.style.paddingBottom = '0';
  });

  render();
  setPlaying(true);
})();

// ==================== BOARD DATA ====================
const BOARD_DATA = [
  { id: 0,  name: 'BAŞLANGIÇ',   type: 'go',          price: 0    },
  { id: 1,  name: 'Şişli', type: 'property', price: 600,  color: 'brown',    group: [1,3],     rents: [100, 300, 900, 1600, 2500, 2500],  mortgage: 300 },
  { id: 2,  name: 'ŞANS',         type: 'chance',      price: 0    },
  { id: 3,  name: 'Mecidiyeköy', type: 'property', price: 600,  color: 'brown',    group: [1,3],   rents: [200, 600, 1800, 3200, 4500, 4500], mortgage: 300 },
  { id: 4,  name: 'Gelir Vergisi',type: 'tax',         price: 2000 },
  { id: 5,  name: 'Tramvay',      type: 'government',  price: 2000, mortgage: 1000, group: [5,12,15,25,28,35] },
  { id: 6,  name: 'Anadolu Hisarı', type: 'property', price: 1000, color: 'lightblue', group: [6,8,9], rents: [300, 900, 2700, 4000, 5500, 5500], mortgage: 500 },
  { id: 7,  name: 'ŞANS',         type: 'chance',      price: 0    },
  { id: 8,  name: 'Beylerbeyi',   type: 'property', price: 1000, color: 'lightblue', group: [6,8,9], rents: [400, 1000, 3000, 4500, 6000, 6000], mortgage: 600 },
  { id: 9,  name: 'Üsküdar',      type: 'property', price: 1200, color: 'lightblue', group: [6,8,9], rents: [500, 1200, 3200, 4800, 6500, 6500], mortgage: 600 },
  { id: 10, name: 'KODES',        type: 'jail',        price: 0    },
  { id: 11, name: 'Ortaköy',      type: 'property', price: 1400, color: 'pink',    group: [11,13,14], rents: [500, 1400, 3500, 5200, 7000, 7000], mortgage: 700 },
  { id: 12, name: 'Telekom',      type: 'government',  price: 1500, mortgage: 750,  group: [5,12,15,25,28,35] },
  { id: 13, name: 'Beşiktaş',     type: 'property', price: 1400, color: 'pink',    group: [11,13,14], rents: [550, 1500, 3800, 5500, 7500, 7500], mortgage: 700 },
  { id: 14, name: 'Taksim',       type: 'property', price: 1600, color: 'pink',    group: [11,13,14], rents: [600, 1600, 4000, 5800, 8000, 8000], mortgage: 800 },
  { id: 15, name: 'Havaalanı',    type: 'government',  price: 2000, mortgage: 1000, group: [5,12,15,25,28,35] },
  { id: 16, name: 'Ataköy',       type: 'property', price: 1800, color: 'orange',  group: [16,18,19], rents: [700, 1800, 4500, 6500, 9000, 9000], mortgage: 900 },
  { id: 17, name: 'FON',          type: 'community',   price: 0    },
  { id: 18, name: 'Yeşilköy',     type: 'property', price: 1800, color: 'orange',  group: [16,18,19], rents: [700, 1800, 4500, 6500, 9000, 9000], mortgage: 900 },
  { id: 19, name: 'Bahçeşehir',   type: 'property', price: 2000, color: 'orange',  group: [16,18,19], rents: [800, 2000, 5000, 7200, 10000, 10000], mortgage: 1000 },
  { id: 20, name: 'OTOPARK',      type: 'free',        price: 0    },
  { id: 21, name: 'Ataşehir',     type: 'property', price: 2200, color: 'red',     group: [21,23,24], rents: [900, 2200, 5500, 8000, 11000, 11000], mortgage: 1100 },
  { id: 22, name: 'ŞANS',         type: 'chance',      price: 0    },
  { id: 23, name: 'Bostancı Sahilyolu', type: 'property', price: 2200, color: 'red', group: [21,23,24], rents: [900, 2200, 5500, 8000, 11000, 11000], mortgage: 1100 },
  { id: 24, name: 'Bağdat Caddesi',     type: 'property', price: 2400, color: 'red', group: [21,23,24], rents: [1000, 2400, 6000, 8800, 12000, 12000], mortgage: 1200 },
  { id: 25, name: 'Deniz Hatları', type: 'government',  price: 2000, mortgage: 1000, group: [5,12,15,25,28,35] },
  { id: 26, name: 'Teşvikiye',    type: 'property', price: 2600, color: 'yellow', group: [26,27,29], rents: [1100, 2600, 6500, 9500, 13000, 13000], mortgage: 1300 },
  { id: 27, name: 'Nişantaşı',    type: 'property', price: 2600, color: 'yellow', group: [26,27,29], rents: [1100, 2600, 6500, 9500, 13000, 13000], mortgage: 1300 },
  { id: 28, name: 'Doğalgaz',     type: 'government',  price: 1500, mortgage: 750,  group: [5,12,15,25,28,35] },
  { id: 29, name: 'Maçka',        type: 'property', price: 2800, color: 'yellow', group: [26,27,29], rents: [1200, 2800, 7000, 10500, 14000, 14000], mortgage: 1400 },
  { id: 30, name: 'KODESE GİT',   type: 'goto_jail',   price: 0    },
  { id: 31, name: 'Emirgan',      type: 'property', price: 3000, color: 'green',   group: [31,32,34], rents: [1300, 3000, 7500, 11500, 15000, 15000], mortgage: 1500 },
  { id: 32, name: 'Bebek',        type: 'property', price: 3000, color: 'green',   group: [31,32,34], rents: [1300, 3000, 7500, 11500, 15000, 15000], mortgage: 1500 },
  { id: 33, name: 'FON',          type: 'community',   price: 0    },
  { id: 34, name: 'Yeniköy',      type: 'property', price: 3200, color: 'green',   group: [31,32,34], rents: [1400, 3200, 8000, 12500, 16500, 16500], mortgage: 1600 },
  { id: 35, name: 'Metro',        type: 'government',  price: 2000, mortgage: 1000, group: [5,12,15,25,28,35] },
  { id: 36, name: 'ŞANS',         type: 'chance',      price: 0    },
  { id: 37, name: 'Levent',       type: 'property', price: 3500, color: 'darkblue', group: [37,39], rents: [1500, 3500, 8500, 13500, 18000, 18000], mortgage: 1750 },
  { id: 38, name: 'Lüks Vergisi', type: 'tax',         price: 1000 },
  { id: 39, name: 'Etiler',       type: 'property', price: 4000, color: 'darkblue', group: [37,39], rents: [1700, 4000, 9500, 15000, 20000, 20000], mortgage: 2000 },
];

const BUILDING_COST_HOUSE = 500;
const BUILDING_COST_HOTEL = 2500;

const PLAYER_COLORS = ['#e53935', '#1e88e5', '#43a047', '#fb8c00'];
const COLOR_PALETTE = ['#e53935', '#1e88e5', '#43a047', '#fb8c00', '#8e24aa', '#00acc1'];
const SHAPES = [
  { id: 'circle', label: '●', clipPath: '' },
  { id: 'triangle', label: '▲', clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' },
  { id: 'diamond', label: '♦', clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' },
  { id: 'pentagon', label: '⬠', clipPath: 'polygon(50% 0%, 100% 38%, 81% 100%, 19% 100%, 0% 38%)' },
  { id: 'hexagon', label: '⬡', clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' },
  { id: 'star', label: '★', clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' },
];

const CHANCE_CARDS = [
  { text: 'Başlangıç noktasına gel. (Giriş yap ve 2M TL al).',                      effect: { type: 'move', target: 0, collectGo: true } },
  { text: 'Yeniköy\'e ilerle. Başlangıç noktasından geçersen 2M TL al.',             effect: { type: 'move', target: 34, collectGo: true } },
  { text: 'Taksim Meydanı\'na ilerle. Başlangıç noktasından geçersen 2M TL al.',     effect: { type: 'move', target: 14, collectGo: true } },
  { text: 'En yakın Ulaşım Hanesine git. Sahibiyse kirasını iki katı öde.',          effect: { type: 'nearestTransport' } },
  { text: 'En yakın Kamu Kuruluşuna git. Sahibiyse gelen zarın 10 katını öde.',      effect: { type: 'nearestUtility' } },
  { text: '3 hane geri git.',                                                         effect: { type: 'moveBack', steps: 3 } },
  { text: 'Doğruca Kodese git. Başlangıç noktasından geçme, 2M TL maaş alma.',       effect: { type: 'jail' } },
  { text: 'Kodesten ücretsiz çıkış kartı. İhtiyacınız olana kadar saklanabilir.',    effect: { type: 'jailCard' } },
  { text: 'Okul taksidini öde. Bankaya 250K TL öde.',                                effect: { type: 'money', amount: -250 } },
  { text: 'Aşırı hız cezası yedin. Bankaya 250K TL öde.',                            effect: { type: 'money', amount: -250 } },
  { text: 'Bütün mülklerine genel onarım yap. Her ev için 250K, her otel için 1M öde.', effect: { type: 'repair' } },
  { text: 'Hisse senedi ve döviz satışından kazandın. Bankadan 500K TL al.',         effect: { type: 'money', amount: 500 } },
  { text: 'Konut kredisi faiz iadesi aldın. Bankadan 500K TL al.',                   effect: { type: 'money', amount: 500 } },
  { text: 'Yönetim kurulu başkanlığından danışmanlık ücreti aldın. Bankadan 250K TL al.', effect: { type: 'money', amount: 250 } },
  { text: 'Belediyeden otopark ücreti iadesi. Bankadan 100K TL al.',                  effect: { type: 'money', amount: 100 } },
  { text: 'Mülklerinden birinin stopaj iadesi geldi. Bankadan 200K TL al.',           effect: { type: 'money', amount: 200 } },
];

const COMMUNITY_CARDS = [
  { text: 'Büyük bir amcanızdan miras kaldı. Bankadan 1M TL al.',                                   effect: { type: 'money', amount: 1000 } },
  { text: 'Hisse senetleriniz değer kazandı ve kar payı aldınız. Bankadan 500K TL al.',              effect: { type: 'money', amount: 500 } },
  { text: 'Hayat sigortası poliçenizin vadesi doldu. Bankadan 250K TL al.',                          effect: { type: 'money', amount: 250 } },
  { text: 'Gelir vergisi iadesi aldınız. Bankadan 250K TL al.',                                     effect: { type: 'money', amount: 250 } },
  { text: 'Banka lehinize bir hata yaptı. Bankadan 750K TL al.',                                    effect: { type: 'money', amount: 750 } },
  { text: 'Katıldığınız yerel güzellik yarışmasında ikinci oldunuz. Bankadan 750K TL al.',           effect: { type: 'money', amount: 750 } },
  { text: 'Yıl boyu biriktirdiğiniz tatil fonu vadesi doldu. Bankadan 1M TL al.',                    effect: { type: 'money', amount: 1000 } },
  { text: 'Düzenlediğiniz halk konserinin bilet gelirleri toplandı. Bankadan 500K TL al.',           effect: { type: 'money', amount: 500 } },
  { text: 'Bugün senin doğum günün! Diğer her oyuncudan 250K TL al.',                               effect: { type: 'birthday', amount: 250 } },
  { text: 'Özel hastane masraflarınızı ödeyin. Bankaya 250K TL öde.',                                effect: { type: 'money', amount: -250 } },
  { text: 'Doktor muayene ücretini ödeyin. Bankaya 500K TL öde.',                                    effect: { type: 'money', amount: -500 } },
  { text: 'Yıllık mülk sigorta priminizi ödeyin. Bankaya 500K TL öde.',                              effect: { type: 'money', amount: -500 } },
  { text: 'Belediyenin sokak geliştirme çalışması için vergi ödeyin. Her ev için 500K, her otel için 1M TL öde.', effect: { type: 'repair', houseCost: 500, hotelCost: 1000 } },
  { text: 'Üniversite dönem harcını ödeyin. Bankaya 250K TL öde.',                                   effect: { type: 'money', amount: -250 } },
  { text: 'Başlangıç noktasına gel. (Giriş yap ve 2M TL al).',                                       effect: { type: 'move', target: 0, collectGo: true } },
  { text: 'Doğruca Kodese git. Başlangıç noktasından geçme, 2M TL maaş alma.',                        effect: { type: 'jail' } },
];

// ==================== WEB SOCKET CLIENT ====================

const WS_URL = (location.protocol === 'https:' ? 'wss:' : 'ws:') + '//' + location.host;
let ws = null;
let playerId = null;
let roomCode = null;
let gameState = null;
let playerTokens = [];

function connect() {
  if (ws) try { ws.close(); } catch(e) {}
  setStatus('Sunucuya bağlanılıyor...');
  ws = new WebSocket(WS_URL);

  ws.onopen = () => {
    setStatus('Bağlandı. Oda oluşturun veya bir odaya katılın.');
  };

  ws.onclose = () => {
    setStatus('Bağlantı koptu. Sayfayı yenileyin.');
    document.getElementById('room-lobby').style.display = 'none';
    document.getElementById('connection-form').style.display = 'block';
  };

  ws.onerror = () => {
    setStatus('Sunucu hatası!');
  };

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    handleMessage(msg);
  };
}

function send(msg) {
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(msg));
  }
}

function setStatus(text) {
  document.getElementById('connection-status').textContent = text;
}

// ==================== MESSAGE HANDLER ====================

function handleMessage(msg) {
  switch (msg.type) {
    case 'room_created':
      roomCode = msg.roomCode;
      playerId = msg.playerId;
      document.getElementById('connection-form').style.display = 'none';
      showLobby(msg.players);
      break;

    case 'room_joined':
      roomCode = msg.roomCode;
      playerId = msg.playerId;
      document.getElementById('connection-form').style.display = 'none';
      showLobby(msg.players);
      break;

    case 'player_list':
      updateLobbyPlayers(msg.players);
      break;

    case 'state_update':
      gameState = msg.state;
      renderGame();
      break;

    case 'game_over':
      gameState = msg.state;
      renderGame();
      showGameOver(msg.winnerId, msg.winnerName, msg.winnerColor, msg.winnerMoney);
      break;

    case 'go_to_lobby':
      document.getElementById('game-over').style.display = 'none';
      document.getElementById('game-container').style.display = 'none';
      document.getElementById('start-screen').style.display = 'flex';
      document.getElementById('connection-form').style.display = 'block';
      document.getElementById('room-lobby').style.display = 'none';
      setStatus('Bağlandı. Oda oluşturun veya bir odaya katılın.');
      break;

    case 'go_to_room_lobby':
      document.getElementById('game-over').style.display = 'none';
      document.getElementById('game-container').style.display = 'none';
      document.getElementById('start-screen').style.display = 'flex';
      document.getElementById('connection-form').style.display = 'none';
      document.getElementById('room-lobby').style.display = 'block';
      gameState = null;
      showLobby(msg.players);
      break;

    case 'left_room':
      document.getElementById('room-lobby').style.display = 'none';
      document.getElementById('connection-form').style.display = 'block';
      gameState = null;
      setStatus('Bağlandı. Oda oluşturun veya bir odaya katılın.');
      break;

    case 'error':
      alert(msg.message);
      break;
  }
}

// ==================== LOBBY ====================

function showLobby(players) {
  document.getElementById('room-code-label').textContent = roomCode;
  document.getElementById('room-lobby').style.display = 'block';
  document.getElementById('room-code-badge').textContent = 'Oda: ' + roomCode;
  updateLobbyPlayers(players);

  const isHost = playerId === 0;
  document.getElementById('start-game-btn').style.display = isHost ? 'inline-block' : 'none';
  document.getElementById('lobby-status').textContent = isHost ? 'Oyuncuları bekliyor...' : 'Oda sahibinin başlatmasını bekleyin...';
}

function esc(str) {
  const d = document.createElement('div');
  d.appendChild(document.createTextNode(str));
  return d.innerHTML;
}

function updateLobbyPlayers(players) {
  const container = document.getElementById('lobby-players');
  container.innerHTML = players.map(p =>
    '<div style="display:flex;align-items:center;gap:8px;padding:4px 8px;margin:4px 0">' +
    '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:' + p.color + '"></span>' +
    '<span style="color:' + (p.connected ? '#e0d5b0' : 'rgba(224,213,176,0.4)') + '">' + esc(p.name) + '</span>' +
    '<span style="font-size:11px;color:' + (p.connected ? 'rgba(76,175,80,0.7)' : 'rgba(244,67,54,0.7)') + '">' + (p.connected ? '●' : '○') + '</span>' +
    '</div>'
  ).join('');
}

// ==================== RENDER BOARD ====================
const POS_TO_GRID = {};

(function buildGridMap() {
  POS_TO_GRID[0]  = { row: 11, col: 11 };
  for (let i = 1; i <= 9; i++)  POS_TO_GRID[i] = { row: 11, col: 11 - i };
  POS_TO_GRID[10] = { row: 11, col: 1 };
  for (let i = 11; i <= 19; i++) POS_TO_GRID[i] = { row: 11 - (i - 10), col: 1 };
  POS_TO_GRID[20] = { row: 1, col: 1 };
  for (let i = 21; i <= 29; i++) POS_TO_GRID[i] = { row: 1, col: 1 + (i - 20) };
  POS_TO_GRID[30] = { row: 1, col: 11 };
  for (let i = 31; i <= 39; i++) POS_TO_GRID[i] = { row: 1 + (i - 30), col: 11 };
})();

function buildBoard() {
  const board = document.getElementById('board');
  if (board.children.length > 0) return;
  board.innerHTML = '';
  for (let i = 0; i < 40; i++) {
    const sq = BOARD_DATA[i];
    const grid = POS_TO_GRID[i];
    const isCorner = [0, 10, 20, 30].includes(i);
    const div = document.createElement('div');
    div.className = 'square';
    div.dataset.pos = i;
    div.style.gridRow = grid.row;
    div.style.gridColumn = grid.col;
    if (isCorner) div.classList.add('corner');
    if (i >= 11 && i <= 19) div.classList.add('side-left');
    if (i >= 31 && i <= 39) div.classList.add('side-right');
    if (i >= 21 && i <= 29) div.classList.add('top-row');
    if (sq.type === 'chance') div.classList.add('chance');
    if (sq.type === 'community') div.classList.add('community');
    if (sq.type === 'tax') div.classList.add('tax');
    if (sq.type === 'jail') div.classList.add('jail');
    if (sq.type === 'go') div.classList.add('go');
    if (sq.type === 'free') div.classList.add('free');
    if (sq.type === 'goto_jail') div.classList.add('goto_jail');
    if (['property', 'railroad', 'utility', 'government'].includes(sq.type)) {
      div.classList.add('has-bar');
      const bar = document.createElement('div');
      bar.className = 'color-bar';
      if (sq.color) bar.classList.add(sq.color);
      if (sq.type === 'railroad') bar.classList.add('railroad');
      if (sq.type === 'utility') bar.classList.add('utility');
      if (sq.type === 'government') bar.classList.add('government');
      div.appendChild(bar);
    }
    const content = document.createElement('div');
    content.className = 'sq-content';
    const nameEl = document.createElement('div');
    nameEl.className = 'sq-name';
    nameEl.textContent = sq.name;
    content.appendChild(nameEl);
    if (sq.price > 0) {
      const priceEl = document.createElement('div');
      priceEl.className = 'sq-price';
      priceEl.textContent = formatPrice(sq.price);
      content.appendChild(priceEl);
    }
    div.appendChild(content);
    const tokensDiv = document.createElement('div');
    tokensDiv.className = 'tokens';
    div.appendChild(tokensDiv);
    if (sq.rents) {
      const tip = document.createElement('div');
      tip.className = 'sq-tooltip';
      tip.innerHTML = `
        <div class="tip-name">${sq.name}</div>
        <div class="tip-row"><span>Satın Alma</span><span>${formatPrice(sq.price)}</span></div>
        <div class="tip-row"><span>İpotek</span><span>${formatPrice(sq.mortgage)}</span></div>
        <div class="tip-divider"></div>
        <div class="tip-row"><span>Boş Arazi</span><span>Kira yok</span></div>
        <div class="tip-row"><span>1 Ev</span><span>${formatPrice(sq.rents[0])}</span></div>
        <div class="tip-row"><span>2 Ev</span><span>${formatPrice(sq.rents[1])}</span></div>
        <div class="tip-row"><span>3 Ev</span><span>${formatPrice(sq.rents[2])}</span></div>
        <div class="tip-row"><span>4 Ev</span><span>${formatPrice(sq.rents[3])}</span></div>
        <div class="tip-row tip-hotel"><span>Otel</span><span>${formatPrice(sq.rents[4])}</span></div>
        <div class="tip-divider"></div>
        <div class="tip-row tip-build"><span>Ev Maliyeti</span><span>${formatPrice(BUILDING_COST_HOUSE)}</span></div>
        <div class="tip-row tip-build"><span>Otel Maliyeti</span><span>${formatPrice(BUILDING_COST_HOTEL)}</span></div>
      `;
      div.appendChild(tip);
    } else if (sq.type === 'government') {
      const tip = document.createElement('div');
      tip.className = 'sq-tooltip';
      tip.innerHTML = `
        <div class="tip-name">${sq.name}</div>
        <div class="tip-row"><span>Satın Alma</span><span>${formatPrice(sq.price)}</span></div>
        <div class="tip-row"><span>İpotek</span><span>${formatPrice(sq.mortgage)}</span></div>
        <div class="tip-divider"></div>
        <div class="tip-row"><span>Sahip Olunan</span><span>Kira</span></div>
        <div class="tip-row"><span>1 Tane</span><span>${formatPrice(500)}</span></div>
        <div class="tip-row"><span>2 Tane</span><span>${formatPrice(1000)}</span></div>
        <div class="tip-row"><span>3 Tane</span><span>${formatPrice(2000)}</span></div>
        <div class="tip-row"><span>4 Tane</span><span>${formatPrice(4000)}</span></div>
        <div class="tip-row"><span>5 Tane</span><span>${formatPrice(8000)}</span></div>
        <div class="tip-row"><span>6 Tane</span><span>${formatPrice(16000)}</span></div>
      `;
      div.appendChild(tip);
    }
    board.appendChild(div);
  }
  const center = document.createElement('div');
  center.className = 'board-center';
  const chanceList = CHANCE_CARDS.map(c => '<li>' + c.text + '</li>').join('');
  const communityList = COMMUNITY_CARDS.map(c => '<li>' + c.text + '</li>').join('');
  center.innerHTML = `
    <div class="center-title">MONOPOLY</div>
    <div class="center-sub">İstanbul</div>
    <div class="center-decor">
      <div class="deck-label">
        ŞANS<br><small>▼</small>
        <div class="deck-tooltip"><ul>${chanceList}</ul></div>
      </div>
      <div class="deck-label">
        FON<br><small>▼</small>
        <div class="deck-tooltip"><ul>${communityList}</ul></div>
      </div>
    </div>
  `;
  board.appendChild(center);
  center.querySelectorAll('.deck-label').forEach(label => {
    label.addEventListener('click', (e) => {
      const tooltip = label.querySelector('.deck-tooltip');
      if (!tooltip) return;
      const isVisible = tooltip.classList.contains('visible');
      center.querySelectorAll('.deck-tooltip.visible').forEach(t => t.classList.remove('visible'));
      if (!isVisible) tooltip.classList.add('visible');
      e.stopPropagation();
    });
  });
  document.addEventListener('click', () => {
    center.querySelectorAll('.deck-tooltip.visible').forEach(t => t.classList.remove('visible'));
  });
}

// ==================== RENDER GAME ====================

function formatPrice(amount) {
  if (amount >= 1000) {
    const val = amount / 1000;
    if (Math.floor(val) === val) return '$' + val + 'M';
    return '$' + val.toFixed(1) + 'M';
  }
  return '$' + amount + 'K';
}

function renderGame() {
  if (!gameState) return;
  document.getElementById('start-screen').style.display = 'none';
  document.getElementById('game-over').style.display = 'none';
  document.getElementById('game-container').style.display = 'flex';
  document.getElementById('room-code-badge').textContent = 'Oda: ' + roomCode;

  buildBoard();
  initTokens();
  renderTokens();
  renderBuildings();
  renderDice();
  renderPlayers();
  renderTurnIndicator();
  renderControls();
  renderLog();
}

function initTokens() {
  playerTokens = [];
  for (const player of gameState.players) {
    const token = document.createElement('div');
    token.className = 'token shape-' + player.shape;
    token.dataset.player = player.id;
    token.style.backgroundColor = player.color;
    token.title = player.name;
    playerTokens[player.id] = token;
  }
}

function renderTokens() {
  document.querySelectorAll('.square .token').forEach(t => t.remove());
  document.querySelectorAll('.square .owner-dot').forEach(d => d.remove());
  for (const player of gameState.players) {
    if (player.isEliminated) continue;
    const sq = document.querySelector(`.square[data-pos="${player.position}"]`);
    if (!sq) continue;
    const tokensDiv = sq.querySelector('.tokens');
    const token = playerTokens[player.id];
    if (!token) continue;
    tokensDiv.appendChild(token);
  }
  for (let i = 0; i < 40; i++) {
    const sq = BOARD_DATA[i];
    if (!['property', 'railroad', 'utility', 'government'].includes(sq.type)) continue;
    const owner = gameState.players.find(p => p.properties.includes(i));
    if (!owner) continue;
    const squareEl = document.querySelector(`.square[data-pos="${i}"]`);
    if (!squareEl) continue;
    const dot = document.createElement('div');
    dot.className = 'owner-dot' + (gameState.mortgagedProps.includes(i) ? ' mortgaged' : '');
    dot.style.backgroundColor = owner.color;
    squareEl.appendChild(dot);
  }
}

function renderBuildings() {
  for (let i = 0; i < 40; i++) {
    const bld = gameState.propertyBuildings[i] || { houses: 0, hotels: 0 };
    const el = document.querySelector(`.square[data-pos="${i}"]`);
    if (!el) continue;
    let container = el.querySelector('.buildings');
    if (!bld.houses && !bld.hotels) {
      if (container) container.remove();
      continue;
    }
    if (!container) {
      container = document.createElement('div');
      container.className = 'buildings';
      el.appendChild(container);
    }
    container.innerHTML = '';
    for (let h = 0; h < bld.houses; h++) {
      const d = document.createElement('div');
      d.className = 'sq-building house';
      container.appendChild(d);
    }
    for (let h = 0; h < bld.hotels; h++) {
      const d = document.createElement('div');
      d.className = 'sq-building hotel';
      container.appendChild(d);
    }
  }
}

function renderDice() {
  if (!gameState) return;
  const face1 = document.querySelector('#dice1 .dice-face');
  const face2 = document.querySelector('#dice2 .dice-face');
  if (face1) face1.innerHTML = diceDots(gameState.diceValues[0]);
  if (face2) face2.innerHTML = diceDots(gameState.diceValues[1]);
}

function diceDots(value) {
  const positions = {
    1: ['c'], 2: ['tl','br'], 3: ['tl','c','br'],
    4: ['tl','tr','bl','br'], 5: ['tl','tr','c','bl','br'], 6: ['tl','tr','ml','mr','bl','br'],
  };
  const map = { tl:'top:9px;left:9px', tr:'top:9px;right:9px', c:'top:50%;left:50%;transform:translate(-50%,-50%)',
    bl:'bottom:9px;left:9px', br:'bottom:9px;right:9px', ml:'top:50%;left:9px;transform:translateY(-50%)',
    mr:'top:50%;right:9px;transform:translateY(-50%)' };
  return (positions[value] || []).map(p => `<div class="dice-dot" style="${map[p]}"></div>`).join('');
}

const PROP_COLORS = {
  brown: '#8B4513', lightblue: '#87CEEB', pink: '#FF69B4', orange: '#FF8C00',
  red: '#DC143C', yellow: '#FFD700', green: '#228B22', darkblue: '#00008B',
  railroad: '#666', utility: '#999', government: '#555',
};

function renderPlayers() {
  if (!gameState) return;
  const panel = document.getElementById('players-panel');
  panel.innerHTML = gameState.players.map((p, i) => {
    const propsHtml = p.properties.length > 0
      ? p.properties.map(id => {
          const sq = BOARD_DATA[id];
          const color = PROP_COLORS[sq.color] || '#888';
          return `<span class="prop-chip" style="background:${color}">${sq.name}${gameState.mortgagedProps.includes(id) ? ' (M)' : ''}</span>`;
        }).join(' ')
      : '<span class="prop-chip empty">Mülk yok</span>';
    const cls = [];
    if (i === gameState.currentPlayerIndex && !gameState.gameOver) cls.push('active');
    if (p.isEliminated) cls.push('eliminated');
    return `
      <div class="player-card ${cls.join(' ')}">
        <div class="pc-color shape-${p.shape}" style="background:${p.color}"></div>
        <div class="pc-info">
          <div class="pc-name">${esc(p.name)}${p.isInJail ? ' 🔒' : ''}${p.hasJailCard ? ' 🃏' : ''}${p.isEliminated ? ' (İflas)' : ''}</div>
          <div class="pc-money">${formatPrice(p.money)}</div>
          <div class="pc-props">${propsHtml}</div>
        </div>
      </div>`;
  }).join('');
}

function renderTurnIndicator() {
  if (!gameState) return;
  const cp = gameState.players[gameState.currentPlayerIndex];
  const el = document.getElementById('turn-player-name');
  el.textContent = cp.name;
  el.style.color = cp.color;
}

function renderControls() {
  const rollBtn = document.getElementById('roll-btn');
  const useJailCardBtn = document.getElementById('use-jail-card-btn');
  const buyBtn = document.getElementById('buy-btn');
  const passBtn = document.getElementById('pass-btn');
  const buildHouseBtn = document.getElementById('build-house-btn');
  const buildHotelBtn = document.getElementById('build-hotel-btn');
  const sellHouseBtn = document.getElementById('sell-house-btn');
  const sellHotelBtn = document.getElementById('sell-hotel-btn');
  const mortgageBtn = document.getElementById('mortgage-btn');
  const unmortgageBtn = document.getElementById('unmortgage-btn');
  const endBtn = document.getElementById('end-turn-btn');
  const dice1 = document.getElementById('dice1');
  const dice2 = document.getElementById('dice2');

  rollBtn.style.display = 'none';
  useJailCardBtn.style.display = 'none';
  buyBtn.style.display = 'none';
  passBtn.style.display = 'none';
  buildHouseBtn.style.display = 'none';
  buildHotelBtn.style.display = 'none';
  sellHouseBtn.style.display = 'none';
  sellHotelBtn.style.display = 'none';
  mortgageBtn.style.display = 'none';
  unmortgageBtn.style.display = 'none';
  endBtn.style.display = 'none';

  if (!gameState || gameState.gameOver) return;
  if (gameState.currentPlayerIndex !== playerId) {
    endBtn.textContent = 'Bekleniyor...';
    endBtn.style.display = 'inline-block';
    endBtn.style.pointerEvents = 'none';
    endBtn.style.opacity = '0.4';
    return;
  }
  endBtn.style.pointerEvents = 'auto';
  endBtn.style.opacity = '1';

  if (dice1) dice1.classList.remove('rolling');
  if (dice2) dice2.classList.remove('rolling');

  const cp = gameState.players[playerId];

  switch (gameState.phase) {
    case 'roll':
      rollBtn.style.display = 'inline-block';
      if (cp.isInJail && cp.hasJailCard) {
        useJailCardBtn.style.display = 'inline-block';
      }
      break;
    case 'buy-decision':
      buyBtn.style.display = 'inline-block';
      passBtn.style.display = 'inline-block';
      break;
    case 'build': {
      const pos = cp.position;
      const sq = BOARD_DATA[pos];
      const bld = gameState.propertyBuildings[pos] || { houses: 0, hotels: 0 };
      buildHouseBtn.style.display = (sq.type === 'property' && bld.houses < 4 && cp.money >= BUILDING_COST_HOUSE) ? 'inline-block' : 'none';
      buildHotelBtn.style.display = (sq.type === 'property' && bld.hotels < 2 && bld.houses >= 4 && cp.money >= BUILDING_COST_HOTEL) ? 'inline-block' : 'none';
      endBtn.textContent = 'Sırayı Bitir';
      endBtn.style.display = 'inline-block';
      break;
    }
    case 'end':
      endBtn.textContent = 'Sırayı Bitir';
      endBtn.style.display = 'inline-block';
      const pos = cp.position;
      const sq = BOARD_DATA[pos];
      const bld = gameState.propertyBuildings[pos] || { houses: 0, hotels: 0 };
      if (cp.properties.includes(pos)) {
        if (bld.houses > 0) sellHouseBtn.style.display = 'inline-block';
        if (bld.hotels > 0) sellHotelBtn.style.display = 'inline-block';
        if (gameState.mortgagedProps.includes(pos)) {
          unmortgageBtn.style.display = cp.money >= Math.ceil(sq.mortgage * 1.1) ? 'inline-block' : 'none';
        } else {
          mortgageBtn.style.display = sq.mortgage && bld.houses === 0 && bld.hotels === 0 ? 'inline-block' : 'none';
        }
      }
      break;
  }
}

function renderLog() {
  if (!gameState) return;
  const container = document.getElementById('log-entries');
  container.innerHTML = gameState.log.map(entry =>
    `<div class="log-entry ${entry.type}">▸ ${entry.text}</div>`
  ).join('');
}

// ==================== ACTIONS ====================

function perform(type) {
  send({ type });
}

// ==================== GAME OVER ====================

function showGameOver(winnerId, winnerName, winnerColor, winnerMoney) {
  document.getElementById('winner-display').innerHTML =
    `<span style="display:inline-block;width:24px;height:24px;border-radius:50%;background:${winnerColor};vertical-align:middle;margin-right:8px;"></span>
    ${winnerName} Kazandı! <br><small style="font-size:16px;color:#4caf50;">${formatPrice(winnerMoney)}</small>`;
  document.getElementById('game-over').style.display = 'flex';
}

// ==================== EVENT HANDLERS ====================

function getMyColor() {
  const sel = document.querySelector('#my-color-picks .color-swatch.selected');
  return sel ? sel.dataset.color : PLAYER_COLORS[0];
}

function getMyShape() {
  const sel = document.querySelector('#my-shape-picks .shape-option.selected');
  return sel ? sel.dataset.shape : 'circle';
}

function setupEventHandlers() {
  document.getElementById('create-room-btn').addEventListener('click', () => {
    const name = document.getElementById('player-name-input').value.trim() || 'Oyuncu';
    send({ type: 'create_room', playerName: name, playerColor: getMyColor(), playerShape: getMyShape() });
  });

  document.getElementById('join-room-btn').addEventListener('click', () => {
    const code = document.getElementById('room-code-input').value.trim().toUpperCase();
    const name = document.getElementById('player-name-input').value.trim() || 'Oyuncu';
    if (!code) return alert('Oda kodu girin.');
    send({ type: 'join_room', roomCode: code, playerName: name, playerColor: getMyColor(), playerShape: getMyShape() });
  });

  document.getElementById('room-code-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(roomCode).catch(() => {});
  });

  document.getElementById('start-game-btn').addEventListener('click', () => {
    send({ type: 'start_game' });
  });

  document.getElementById('roll-btn').addEventListener('click', () => perform('roll_dice'));
  document.getElementById('use-jail-card-btn').addEventListener('click', () => perform('use_jail_card'));
  document.getElementById('buy-btn').addEventListener('click', () => perform('buy_property'));
  document.getElementById('pass-btn').addEventListener('click', () => perform('pass_buy'));
  document.getElementById('build-house-btn').addEventListener('click', () => perform('build_house'));
  document.getElementById('build-hotel-btn').addEventListener('click', () => perform('build_hotel'));
  document.getElementById('sell-house-btn').addEventListener('click', () => perform('sell_house'));
  document.getElementById('sell-hotel-btn').addEventListener('click', () => perform('sell_hotel'));
  document.getElementById('mortgage-btn').addEventListener('click', () => perform('mortgage'));
  document.getElementById('unmortgage-btn').addEventListener('click', () => perform('unmortgage'));
  document.getElementById('end-turn-btn').addEventListener('click', () => perform('end_turn'));

  document.getElementById('restart-btn').addEventListener('click', () => {
    send({ type: 'restart_game' });
  });

  document.getElementById('menu-restart').addEventListener('click', () => {
    const h = document.getElementById('hamburger');
    if (h) h.classList.remove('open');
    perform('restart_game');
  });

  document.getElementById('menu-mainmenu').addEventListener('click', () => {
    document.getElementById('hamburger').classList.remove('open');
    send({ type: 'leave_room' });
  });

  document.addEventListener('keydown', (e) => {
    if (!gameState || gameState.gameOver) return;
    if (gameState.currentPlayerIndex !== playerId) return;
    switch (e.key.toLowerCase()) {
      case 'r': if (gameState.phase === 'roll') perform('roll_dice'); break;
      case 'k': if (gameState.phase === 'roll') perform('use_jail_card'); break;
      case 'b': if (gameState.phase === 'buy-decision') perform('buy_property'); break;
      case 'p': if (gameState.phase === 'buy-decision') perform('pass_buy'); break;
      case 'e': if (gameState.phase === 'end' || gameState.phase === 'build') perform('end_turn'); break;
      case 'h': if (gameState.phase === 'build') perform('build_house'); break;
      case 'o': if (gameState.phase === 'build') perform('build_hotel'); break;
    }
  });

  const hamburger = document.getElementById('hamburger');
  if (hamburger) {
    hamburger.addEventListener('click', (e) => {
      hamburger.classList.toggle('open');
      e.stopPropagation();
    });
    document.addEventListener('click', () => hamburger.classList.remove('open'));
    hamburger.querySelector('.hamburger-menu').addEventListener('click', (e) => e.stopPropagation());
  }
}

// ==================== INIT ====================

function initColorShapePickers() {
  const colorContainer = document.getElementById('my-color-picks');
  if (colorContainer) {
    colorContainer.innerHTML = '';
    COLOR_PALETTE.forEach((c, i) => {
      const swatch = document.createElement('div');
      swatch.className = 'color-swatch' + (i === 0 ? ' selected' : '');
      swatch.style.backgroundColor = c;
      swatch.dataset.color = c;
      swatch.addEventListener('click', () => {
        colorContainer.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('selected'));
        swatch.classList.add('selected');
      });
      colorContainer.appendChild(swatch);
    });
  }
  const shapeContainer = document.getElementById('my-shape-picks');
  if (shapeContainer) {
    shapeContainer.innerHTML = '';
    SHAPES.forEach((s, i) => {
      const sp = document.createElement('div');
      sp.className = 'shape-option' + (i === 0 ? ' selected' : '');
      sp.dataset.shape = s.id;
      sp.style.clipPath = s.clipPath || 'none';
      sp.addEventListener('click', () => {
        shapeContainer.querySelectorAll('.shape-option').forEach(x => x.classList.remove('selected'));
        sp.classList.add('selected');
      });
      shapeContainer.appendChild(sp);
    });
  }
}

function init() {
  connect();
  setupEventHandlers();
  initColorShapePickers();
}

document.addEventListener('DOMContentLoaded', init);

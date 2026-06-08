const { WebSocketServer } = require('ws');
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

// ==================== BOARD DATA ====================
const BOARD_DATA = [
  { id: 0,  name: 'BAŞLANGIÇ',   type: 'go',          price: 0    },
  { id: 1,  name: 'Şişli', type: 'property', price: 600,  color: 'brown',    rents: [100, 300, 900, 1600, 2500, 2500],  mortgage: 300 },
  { id: 2,  name: 'ŞANS',         type: 'chance',      price: 0    },
  { id: 3,  name: 'Mecidiyeköy', type: 'property', price: 600,  color: 'brown',    rents: [200, 600, 1800, 3200, 4500, 4500], mortgage: 300 },
  { id: 4,  name: 'Gelir Vergisi',type: 'tax',         price: 2000 },
  { id: 5,  name: 'Tramvay',      type: 'government',  price: 2000, mortgage: 1000 },
  { id: 6,  name: 'Anadolu Hisarı', type: 'property', price: 1000, color: 'lightblue', rents: [300, 900, 2700, 4000, 5500, 5500], mortgage: 500 },
  { id: 7,  name: 'ŞANS',         type: 'chance',      price: 0    },
  { id: 8,  name: 'Beylerbeyi',   type: 'property', price: 1000, color: 'lightblue', rents: [400, 1000, 3000, 4500, 6000, 6000], mortgage: 600 },
  { id: 9,  name: 'Üsküdar',      type: 'property', price: 1200, color: 'lightblue', rents: [500, 1200, 3200, 4800, 6500, 6500], mortgage: 600 },
  { id: 10, name: 'KODES',        type: 'jail',        price: 0    },
  { id: 11, name: 'Ortaköy',      type: 'property', price: 1400, color: 'pink',    rents: [500, 1400, 3500, 5200, 7000, 7000], mortgage: 700 },
  { id: 12, name: 'Telekom',      type: 'government',  price: 1500, mortgage: 750 },
  { id: 13, name: 'Beşiktaş',     type: 'property', price: 1400, color: 'pink',    rents: [550, 1500, 3800, 5500, 7500, 7500], mortgage: 700 },
  { id: 14, name: 'Taksim',       type: 'property', price: 1600, color: 'pink',    rents: [600, 1600, 4000, 5800, 8000, 8000], mortgage: 800 },
  { id: 15, name: 'Havaalanı',    type: 'government',  price: 2000, mortgage: 1000 },
  { id: 16, name: 'Ataköy',       type: 'property', price: 1800, color: 'orange',  rents: [700, 1800, 4500, 6500, 9000, 9000], mortgage: 900 },
  { id: 17, name: 'FON',          type: 'community',   price: 0    },
  { id: 18, name: 'Yeşilköy',     type: 'property', price: 1800, color: 'orange',  rents: [700, 1800, 4500, 6500, 9000, 9000], mortgage: 900 },
  { id: 19, name: 'Bahçeşehir',   type: 'property', price: 2000, color: 'orange',  rents: [800, 2000, 5000, 7200, 10000, 10000], mortgage: 1000 },
  { id: 20, name: 'OTOPARK',      type: 'free',        price: 0    },
  { id: 21, name: 'Ataşehir',     type: 'property', price: 2200, color: 'red',     rents: [900, 2200, 5500, 8000, 11000, 11000], mortgage: 1100 },
  { id: 22, name: 'ŞANS',         type: 'chance',      price: 0    },
  { id: 23, name: 'Bostancı Sahilyolu', type: 'property', price: 2200, color: 'red', rents: [900, 2200, 5500, 8000, 11000, 11000], mortgage: 1100 },
  { id: 24, name: 'Bağdat Caddesi',     type: 'property', price: 2400, color: 'red', rents: [1000, 2400, 6000, 8800, 12000, 12000], mortgage: 1200 },
  { id: 25, name: 'Deniz Hatları', type: 'government',  price: 2000, mortgage: 1000 },
  { id: 26, name: 'Teşvikiye',    type: 'property', price: 2600, color: 'yellow', rents: [1100, 2600, 6500, 9500, 13000, 13000], mortgage: 1300 },
  { id: 27, name: 'Nişantaşı',    type: 'property', price: 2600, color: 'yellow', rents: [1100, 2600, 6500, 9500, 13000, 13000], mortgage: 1300 },
  { id: 28, name: 'Doğalgaz',     type: 'government',  price: 1500, mortgage: 750 },
  { id: 29, name: 'Maçka',        type: 'property', price: 2800, color: 'yellow', rents: [1200, 2800, 7000, 10500, 14000, 14000], mortgage: 1400 },
  { id: 30, name: 'KODESE GİT',   type: 'goto_jail',   price: 0    },
  { id: 31, name: 'Emirgan',      type: 'property', price: 3000, color: 'green',   rents: [1300, 3000, 7500, 11500, 15000, 15000], mortgage: 1500 },
  { id: 32, name: 'Bebek',        type: 'property', price: 3000, color: 'green',   rents: [1300, 3000, 7500, 11500, 15000, 15000], mortgage: 1500 },
  { id: 33, name: 'FON',          type: 'community',   price: 0    },
  { id: 34, name: 'Yeniköy',      type: 'property', price: 3200, color: 'green',   rents: [1400, 3200, 8000, 12500, 16500, 16500], mortgage: 1600 },
  { id: 35, name: 'Metro',        type: 'government',  price: 2000, mortgage: 1000 },
  { id: 36, name: 'ŞANS',         type: 'chance',      price: 0    },
  { id: 37, name: 'Levent',       type: 'property', price: 3500, color: 'darkblue', rents: [1500, 3500, 8500, 13500, 18000, 18000], mortgage: 1750 },
  { id: 38, name: 'Lüks Vergisi', type: 'tax',         price: 1000 },
  { id: 39, name: 'Etiler',       type: 'property', price: 4000, color: 'darkblue', rents: [1700, 4000, 9500, 15000, 20000, 20000], mortgage: 2000 },
];

const BUILDING_COST_HOUSE = 500;
const BUILDING_COST_HOTEL = 2500;

const TRANSPORT_POSITIONS = [5, 15, 25, 35];
const UTILITY_POSITIONS = [12, 28];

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

// ==================== ROOM SYSTEM ====================

const rooms = new Map();

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  let code;
  do {
    code = '';
    for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
  } while (rooms.has(code));
  return code;
}

class Room {
  constructor(code, hostWs) {
    this.code = code;
    this.players = [];
    this.gameState = null;
    this.actionResolvers = [];
    this.started = false;
    this.hostId = 0;
    this.chanceDeck = [];
    this.communityDeck = [];
    this.propertyBuildings = {};
    this.mortgagedProps = new Set();
  }

  broadcast(data, excludeWs = null) {
    const msg = JSON.stringify(data);
    for (const p of this.players) {
      if (p.ws && p.ws !== excludeWs && p.ws.readyState === 1) {
        p.ws.send(msg);
      }
    }
  }

  sendTo(playerId, data) {
    const p = this.players.find(x => x.id === playerId);
    if (p && p.ws && p.ws.readyState === 1) {
      p.ws.send(JSON.stringify(data));
    }
  }

  getPlayerList() {
    return this.players.map(p => ({
      id: p.id,
      name: p.name,
      color: p.color,
      shape: p.shape,
      connected: p.ws && p.ws.readyState === 1,
    }));
  }

  addPlayer(ws, name, color, shape) {
    const id = this.players.length;
    this.players.push({
      id, ws, name, color, shape,
      money: 50000,
      position: 0,
      properties: [],
      isInJail: false,
      jailRolls: 0,
      hasJailCard: false,
      isEliminated: false,
    });
    return id;
  }

  removePlayer(playerId) {
    this.players = this.players.filter(p => p.id !== playerId);
  }

  currentPlayer() {
    if (!this.gameState) return null;
    return this.players[this.gameState.currentPlayerIndex];
  }

  waitForAction(playerId, ...actionTypes) {
    return new Promise(resolve => {
      this.actionResolvers.push({ playerId, actionTypes, resolve });
    });
  }

  resolveAction(playerId, action) {
    const idx = this.actionResolvers.findIndex(r =>
      r.playerId === playerId && r.actionTypes.includes(action.type)
    );
    if (idx !== -1) {
      const [resolver] = this.actionResolvers.splice(idx, 1);
      resolver.resolve(action);
      return true;
    }
    return false;
  }

  clearActions() {
    for (const r of this.actionResolvers) {
      r.resolve({ type: 'cancelled' });
    }
    this.actionResolvers = [];
  }

  getBuildings(pos) {
    return this.propertyBuildings[pos] || { houses: 0, hotels: 0 };
  }

  isMortgaged(pos) {
    return this.mortgagedProps.has(pos);
  }

  isBuildable(pos) {
    const sq = BOARD_DATA[pos];
    if (sq.type !== 'property') return false;
    const bld = this.getBuildings(pos);
    const player = this.currentPlayer();
    if (!player) return false;
    if (bld.houses < 4 && player.money >= BUILDING_COST_HOUSE) return true;
    if (bld.houses >= 4 && bld.hotels < 2 && player.money >= BUILDING_COST_HOTEL) return true;
    return false;
  }

  getFreeProperties(player) {
    return player.properties.filter(id => !this.isMortgaged(id));
  }

  getTotalLiquidationValue(player) {
    let total = player.money;
    for (const propId of player.properties) {
      if (this.isMortgaged(propId)) continue;
      const sq = BOARD_DATA[propId];
      const bld = this.getBuildings(propId);
      total += bld.houses * Math.floor(BUILDING_COST_HOUSE / 2);
      total += bld.hotels * Math.floor(BUILDING_COST_HOTEL / 2);
      total += sq.mortgage;
    }
    return total;
  }

  autoLiquidate(player, targetAmount) {
    if (player.money >= targetAmount) return true;
    const ownedProps = [...player.properties];
    for (const propId of ownedProps) {
      if (player.money >= targetAmount) break;
      const bld = this.getBuildings(propId);
      while (bld.hotels > 0 && player.money < targetAmount) {
        bld.hotels--;
        bld.houses = 4;
        player.money += Math.floor(BUILDING_COST_HOTEL / 2);
        this.addLog(player.name + ' ' + BOARD_DATA[propId].name + '\'deki oteli sattı.', 'hotel');
      }
    }
    for (const propId of ownedProps) {
      if (player.money >= targetAmount) break;
      const bld = this.getBuildings(propId);
      while (bld.houses > 0 && player.money < targetAmount) {
        bld.houses--;
        player.money += Math.floor(BUILDING_COST_HOUSE / 2);
        this.addLog(player.name + ' ' + BOARD_DATA[propId].name + '\'deki evi sattı.', 'buy');
      }
    }
    for (const propId of ownedProps) {
      if (player.money >= targetAmount) break;
      if (this.isMortgaged(propId)) continue;
      const sq = BOARD_DATA[propId];
      const bld = this.getBuildings(propId);
      if (bld.houses > 0 || bld.hotels > 0) continue;
      this.mortgagedProps.add(propId);
      player.money += sq.mortgage;
      this.addLog(player.name + ' ' + sq.name + '\'i ipotek etti.', 'buy');
    }
    return player.money >= targetAmount;
  }

  addLog(text, type = '') {
    if (!this.gameState) return;
    this.gameState.log.unshift({ text, type });
    if (this.gameState.log.length > 100) this.gameState.log.pop();
  }

  getState() {
    return {
      players: this.players.map(p => ({
        id: p.id, name: p.name, color: p.color, shape: p.shape,
        money: p.money, position: p.position, properties: [...p.properties],
        isInJail: p.isInJail, jailRolls: p.jailRolls, hasJailCard: p.hasJailCard,
        isEliminated: p.isEliminated,
      })),
      currentPlayerIndex: this.gameState.currentPlayerIndex,
      diceValues: this.gameState.diceValues,
      phase: this.gameState.phase,
      gameOver: this.gameState.gameOver,
      propertyBuildings: JSON.parse(JSON.stringify(this.propertyBuildings)),
      mortgagedProps: [...this.mortgagedProps],
      log: this.gameState.log.slice(0, 50),
      rolling: this.gameState.rolling,
      hotelBlocked: this.gameState.hotelBlocked,
    };
  }

  startGame() {
    this.propertyBuildings = {};
    this.mortgagedProps = new Set();
    this.chanceDeck = shuffleArray([...CHANCE_CARDS]);
    this.communityDeck = shuffleArray([...COMMUNITY_CARDS]);

    for (const p of this.players) {
      p.money = 50000;
      p.position = 0;
      p.properties = [];
      p.isInJail = false;
      p.jailRolls = 0;
      p.hasJailCard = false;
      p.isEliminated = false;
    }

    this.gameState = {
      currentPlayerIndex: 0,
      diceValues: [1, 1],
      phase: 'roll',
      gameOver: false,
      rolling: false,
      hotelBlocked: false,
      log: [],
    };

    this.started = true;
    this.addLog('Oyun başladı! İlk sıra: ' + this.players[0].name);
    this.broadcast({ type: 'state_update', state: this.getState() });
    this.runTurn().catch(e => { if (e !== 'cancelled') console.error('runTurn error:', e); });
  }

  async runTurn() {
    const player = this.currentPlayer();
    if (!player || this.gameState.gameOver) return;

    this.gameState.phase = 'roll';
    this.gameState.diceValues = [1, 1];
    this.gameState.rolling = false;
    this.gameState.hotelBlocked = false;
    this.broadcast({ type: 'state_update', state: this.getState() });

    if (player.isInJail && player.hasJailCard) {
    }

    while (true) {
      const action = await this.waitForAction(player.id, 'roll_dice', 'use_jail_card');
      if (action.type === 'cancelled') return;
      if (action.type === 'use_jail_card' && player.isInJail && player.hasJailCard) {
        player.hasJailCard = false;
        player.isInJail = false;
        player.jailRolls = 0;
        this.addLog(player.name + ' Kodesten Çıkış Kartını kullandı!', 'event');
        this.broadcast({ type: 'state_update', state: this.getState() });
        continue;
      }
      break;
    }

    await this.rollAndMove();
  }

  async rollAndMove() {
    const player = this.currentPlayer();
    if (!player) return;

    if (player.isInJail) {
      player.jailRolls++;
      if (player.jailRolls >= 2) {
        player.isInJail = false;
        player.jailRolls = 0;
        this.addLog(player.name + ' 2 tur sonunda hapisten çıkıyor!', 'event');
      } else {
        this.addLog(player.name + ' hapiste kalıyor (' + player.jailRolls + '. tur).', 'event');
        this.gameState.phase = 'end';
        this.broadcast({ type: 'state_update', state: this.getState() });
        await this.endTurnPhase(player);
        return;
      }
    }

    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    this.gameState.diceValues = [d1, d2];
    const steps = d1 + d2;

    this.addLog(player.name + ' zar attı: ' + d1 + '+' + d2 + ' = ' + steps, 'event');
    this.broadcast({ type: 'state_update', state: this.getState() });

    const startPos = player.position;
    for (let i = 0; i < steps; i++) {
      player.position = (player.position + 1) % 40;
      if (player.position === 0) {
        player.money += 2000;
        this.addLog(player.name + ' BAŞLANGIÇ\'tan geçti, $2.000 aldı.', 'event');
      }
      this.broadcast({ type: 'state_update', state: this.getState() });
      await sleep(150);
    }

    this.addLog(player.name + ' ' + BOARD_DATA[startPos].name + ' → ' + BOARD_DATA[player.position].name, 'event');

    await this.handleSquare(player);

    if (!this.gameState.gameOver && d1 === d2 && !player.isEliminated) {
      this.addLog(player.name + ' çift zar attı! Tekrar zar atıyor.', 'event');
      this.gameState.phase = 'roll';
      this.broadcast({ type: 'state_update', state: this.getState() });
      await this.runTurn();
    } else {
      await this.endTurnPhase(player);
    }
  }

  async handleSquare(player) {
    const sq = BOARD_DATA[player.position];
    switch (sq.type) {
      case 'go':
      case 'jail':
      case 'free':
        if (sq.type === 'go') this.addLog(player.name + ' BAŞLANGIÇ\'ta!', 'event');
        else if (sq.type === 'jail') this.addLog(player.name + ' Hapis ziyareti.', 'event');
        else this.addLog(player.name + ' Boş Alan\'da dinleniyor.', 'event');
        this.gameState.phase = 'end';
        this.broadcast({ type: 'state_update', state: this.getState() });
        break;

      case 'property':
      case 'government':
      case 'utility': {
        if (sq.price === 0) { this.gameState.phase = 'end'; break; }
        const owner = this.players.find(p => p !== player && p.properties.includes(sq.id));
        if (owner) {
          let rent = 0;
          if (this.isMortgaged(sq.id)) {
            rent = 0;
          } else if (sq.type === 'government') {
            const govCount = this.getFreeProperties(owner).filter(id => BOARD_DATA[id].type === 'government').length;
            rent = govCount === 0 ? 0 : 500 * (1 << (govCount - 1));
          } else if (sq.type === 'utility') {
            const utilCount = this.getFreeProperties(owner).filter(id => BOARD_DATA[id].type === 'utility').length;
            const dt = this.gameState.diceValues[0] + this.gameState.diceValues[1];
            rent = utilCount === 2 ? dt * 10 : dt * 4;
          } else {
            const bld = this.getBuildings(sq.id);
            rent = 0;
            if (bld.houses > 0) rent += sq.rents[Math.min(bld.houses - 1, 3)];
            if (bld.hotels > 0) rent += sq.rents[4 + Math.min(bld.hotels - 1, 1)];
          }
          this.addLog(sq.name + ', ' + owner.name + ' sahibi. Kira: $' + rent, 'rent');
          await this.payMoney(player, owner, rent);
          this.gameState.phase = 'end';
        } else if (!player.properties.includes(sq.id) && player.money >= sq.price) {
          this.addLog(sq.name + ' satın alınabilir. Fiyat: $' + sq.price, 'buy');
          this.gameState.phase = 'buy-decision';
          this.broadcast({ type: 'state_update', state: this.getState() });
          const action = await this.waitForAction(player.id, 'buy_property', 'pass_buy');
          if (action.type === 'cancelled') return;
          if (action.type === 'buy_property') {
            player.money -= sq.price;
            player.properties.push(sq.id);
            this.addLog(player.name + ' ' + sq.name + ' satın aldı ($' + sq.price + ').', 'buy');
          } else {
            this.addLog(player.name + ' satın almayı reddetti.', 'event');
          }
          if (sq.type === 'property' && player.money >= BUILDING_COST_HOUSE && this.isBuildable(sq.id)) {
            this.gameState.phase = 'build';
            this.broadcast({ type: 'state_update', state: this.getState() });
            await this.buildPhase(player, sq);
          } else {
            this.gameState.phase = 'end';
          }
        } else if (player.properties.includes(sq.id)) {
          this.addLog(player.name + ' kendi mülkünde (' + sq.name + ').', 'event');
          if (sq.type === 'property' && this.isBuildable(sq.id)) {
            this.gameState.phase = 'build';
            this.broadcast({ type: 'state_update', state: this.getState() });
            await this.buildPhase(player, sq);
          }
          this.gameState.phase = 'end';
        } else {
          this.addLog(sq.name + ' için yeterli para yok.', 'rent');
          this.gameState.phase = 'end';
        }
        this.broadcast({ type: 'state_update', state: this.getState() });
        break;
      }

      case 'tax': {
        const taxAmount = sq.id === 4 ? 200 : 100;
        this.addLog(player.name + ' vergi ödedi: $' + taxAmount + ' (' + sq.name + ')', 'rent');
        if (player.money >= taxAmount) {
          player.money -= taxAmount;
        } else {
          if (!this.attemptDebtPayment(player, null, taxAmount)) {
            this.eliminatePlayer(player);
          }
        }
        this.gameState.phase = 'end';
        this.broadcast({ type: 'state_update', state: this.getState() });
        break;
      }

      case 'chance':
        await this.drawCard(player, 'chance');
        this.gameState.phase = 'end';
        this.broadcast({ type: 'state_update', state: this.getState() });
        break;

      case 'community':
        await this.drawCard(player, 'community');
        this.gameState.phase = 'end';
        this.broadcast({ type: 'state_update', state: this.getState() });
        break;

      case 'goto_jail':
        this.addLog(player.name + ' HAPİSE gidiyor!', 'event');
        player.position = 10;
        player.isInJail = true;
        player.jailRolls = 0;
        this.gameState.phase = 'end';
        this.broadcast({ type: 'state_update', state: this.getState() });
        break;
    }
  }

  async buildPhase(player, sq) {
    let hotelBuiltThisTurn = false;
    while (true) {
      this.gameState.phase = 'build';
      this.broadcast({ type: 'state_update', state: this.getState() });
      const action = await this.waitForAction(player.id, 'build_house', 'build_hotel', 'end_turn');
      if (action.type === 'cancelled') return;
      if (action.type === 'end_turn') break;
      if (action.type === 'build_house' && this.canBuildHouse(sq.id)) {
        if (!this.propertyBuildings[sq.id]) this.propertyBuildings[sq.id] = { houses: 0, hotels: 0 };
        this.propertyBuildings[sq.id].houses++;
        player.money -= BUILDING_COST_HOUSE;
        this.addLog(player.name + ' ' + sq.name + '\'e ev dikti ($' + BUILDING_COST_HOUSE + ').', 'buy');
        if (this.propertyBuildings[sq.id].houses >= 4) break;
        continue;
      }
      if (action.type === 'build_hotel' && !hotelBuiltThisTurn && this.canBuildHotel(sq.id)) {
        if (!this.propertyBuildings[sq.id]) this.propertyBuildings[sq.id] = { houses: 0, hotels: 0 };
        this.propertyBuildings[sq.id].hotels++;
        player.money -= BUILDING_COST_HOTEL;
        this.addLog(player.name + ' ' + sq.name + '\'e otel dikti ($' + BUILDING_COST_HOTEL + ').', 'hotel');
        hotelBuiltThisTurn = true;
        break;
      }
      this.broadcast({ type: 'state_update', state: this.getState() });
    }
    this.gameState.phase = 'end';
  }

  canBuildHouse(pos) {
    const sq = BOARD_DATA[pos];
    if (sq.type !== 'property') return false;
    const bld = this.getBuildings(pos);
    if (bld.houses >= 4) return false;
    return this.currentPlayer() && this.currentPlayer().money >= BUILDING_COST_HOUSE;
  }

  canBuildHotel(pos) {
    const sq = BOARD_DATA[pos];
    if (sq.type !== 'property') return false;
    const bld = this.getBuildings(pos);
    if (bld.hotels >= 2) return false;
    if (bld.houses < 4) return false;
    return this.currentPlayer() && this.currentPlayer().money >= BUILDING_COST_HOTEL;
  }

  async endTurnPhase(player) {
    this.gameState.phase = 'end';
    this.broadcast({ type: 'state_update', state: this.getState() });

    while (true) {
      const action = await this.waitForAction(player.id, 'end_turn', 'sell_house', 'sell_hotel', 'mortgage', 'unmortgage');
      if (action.type === 'cancelled') return;
      if (action.type === 'end_turn') break;
    }

    const nextIdx = this.nextActivePlayerIndex(this.gameState.currentPlayerIndex);
    if (nextIdx < 0) return;
    this.gameState.currentPlayerIndex = nextIdx;
    this.addLog('Sıra: ' + this.players[nextIdx].name);
    this.runTurn().catch(e => { if (e !== 'cancelled') console.error('runTurn error:', e); });
  }

  nextActivePlayerIndex(from) {
    let idx = from;
    for (let i = 0; i < this.players.length; i++) {
      idx = (idx + 1) % this.players.length;
      if (!this.players[idx].isEliminated) return idx;
    }
    return -1;
  }

  attemptDebtPayment(player, creditor, amount) {
    const totalValue = this.getTotalLiquidationValue(player);
    if (totalValue < amount) {
      if (creditor) {
        creditor.money += player.money;
        for (const propId of player.properties) {
          delete this.propertyBuildings[propId];
          this.mortgagedProps.delete(propId);
          if (!creditor.properties.includes(propId)) {
            creditor.properties.push(propId);
          }
        }
      }
      player.money = 0;
      player.properties = [];
      this.eliminatePlayer(player);
      return false;
    }
    this.autoLiquidate(player, amount);
    const paid = Math.min(player.money, amount);
    player.money -= paid;
    if (creditor) {
      creditor.money += paid;
      this.addLog(player.name + ' → ' + creditor.name + ' $' + paid + ' ödedi (varlık satışı ile).', 'rent');
    } else {
      this.addLog(player.name + ' $' + paid + ' ödedi (varlık satışı ile).', 'rent');
    }
    return true;
  }

  async payMoney(fromPlayer, toPlayer, amount) {
    if (fromPlayer.money >= amount) {
      fromPlayer.money -= amount;
      toPlayer.money += amount;
      this.addLog(fromPlayer.name + ' → ' + toPlayer.name + ' $' + amount + ' ödedi.', 'rent');
    } else {
      const totalValue = this.getTotalLiquidationValue(fromPlayer);
      if (totalValue < amount) {
        toPlayer.money += fromPlayer.money;
        for (const propId of fromPlayer.properties) {
          delete this.propertyBuildings[propId];
          this.mortgagedProps.delete(propId);
          if (!toPlayer.properties.includes(propId)) {
            toPlayer.properties.push(propId);
          }
        }
        fromPlayer.money = 0;
        fromPlayer.properties = [];
        this.eliminatePlayer(fromPlayer);
      } else {
        this.autoLiquidate(fromPlayer, amount);
        const paid = Math.min(fromPlayer.money, amount);
        fromPlayer.money -= paid;
        toPlayer.money += paid;
        this.addLog(fromPlayer.name + ' → ' + toPlayer.name + ' $' + paid + ' ödedi (varlık satışı ile).', 'rent');
      }
    }
    this.broadcast({ type: 'state_update', state: this.getState() });
  }

  eliminatePlayer(player) {
    player.isEliminated = true;
    for (const propId of player.properties) {
      delete this.propertyBuildings[propId];
      this.mortgagedProps.delete(propId);
    }
    player.properties = [];
    player.money = 0;
    this.addLog(player.name + ' İFLAS etti!', 'eliminate');

    const activePlayers = this.players.filter(p => !p.isEliminated);
    if (activePlayers.length === 1) {
      this.endGame(activePlayers[0]);
    }
  }

  endGame(winner) {
    this.gameState.gameOver = true;
    this.clearActions();
    this.broadcast({ type: 'game_over', winnerId: winner.id, winnerName: winner.name, winnerColor: winner.color, winnerMoney: winner.money, state: this.getState() });
  }

  async drawCard(player, type) {
    const deck = type === 'chance' ? this.chanceDeck : this.communityDeck;
    const label = type === 'chance' ? 'ŞANS' : 'FON';

    if (deck.length === 0) {
      if (type === 'chance') this.chanceDeck = shuffleArray([...CHANCE_CARDS]);
      else this.communityDeck = shuffleArray([...COMMUNITY_CARDS]);
    }
    const card = deck.pop();

    let effectText = '';
    switch (card.effect.type) {
      case 'money': {
        const amt = card.effect.amount;
        if (amt >= 0) {
          player.money += amt;
          effectText = '$' + amt + ' alındı.';
        } else {
          const cost = Math.abs(amt);
          if (player.money >= cost) {
            player.money -= cost;
            effectText = '$' + cost + ' ödendi.';
          } else {
            this.attemptDebtPayment(player, null, cost);
            effectText = '$' + cost + ' ödendi (varlık satışı ile).';
          }
        }
        break;
      }
      case 'birthday': {
        let total = 0;
        for (const p of this.players) {
          if (p === player || p.isEliminated) continue;
          const pay = Math.min(p.money, card.effect.amount);
          p.money -= pay;
          total += pay;
        }
        player.money += total;
        effectText = 'Toplam $' + total + ' alındı.';
        break;
      }
      case 'move': {
        const oldPos = player.position;
        player.position = card.effect.target;
        if (card.effect.collectGo && (card.effect.target <= oldPos)) {
          player.money += 2000;
          effectText = 'Başlangıç\'tan geçildi, 2M TL alındı. ' + BOARD_DATA[card.effect.target].name + '\'e varıldı.';
        } else {
          effectText = BOARD_DATA[card.effect.target].name + '\'e varıldı.';
        }
        break;
      }
      case 'jail':
        player.position = 10;
        player.isInJail = true;
        player.jailRolls = 0;
        effectText = 'Kodese gidildi.';
        break;
      case 'jailCard':
        player.hasJailCard = true;
        effectText = 'Kodesten Ücretsiz Çıkış Kartı alındı!';
        break;
      case 'moveBack':
        player.position = (player.position - card.effect.steps + 40) % 40;
        effectText = card.effect.steps + ' hane geri gidildi.';
        break;
      case 'nearestTransport': {
        const pos = player.position;
        let target = -1;
        for (const t of TRANSPORT_POSITIONS) { if (t > pos) { target = t; break; } }
        if (target < 0) target = TRANSPORT_POSITIONS[0];
        const passedGo = target < pos;
        player.position = target;
        if (passedGo) player.money += 2000;
        const sqT = BOARD_DATA[target];
        const ownerT = this.players.find(p => p !== player && p.properties.includes(target));
        if (ownerT) {
          const govCount = this.getFreeProperties(ownerT).filter(id => BOARD_DATA[id].type === 'government').length;
          const baseRent = govCount === 0 ? 0 : 500 * (1 << (govCount - 1));
          effectText = (passedGo ? 'Başlangıç\'tan geçildi. ' : '') + sqT.name + '\'e varıldı. ' + ownerT.name + ' sahibi. Çift kira: $' + (baseRent * 2);
          this.addLog(player.name + ' (' + label + '): ' + card.text, 'card');
          this.broadcast({ type: 'state_update', state: this.getState() });
          await this.payMoney(player, ownerT, baseRent * 2);
          return;
        } else if (!player.properties.includes(target) && player.money >= sqT.price) {
          effectText = (passedGo ? 'Başlangıç\'tan geçildi. ' : '') + sqT.name + '\'e varıldı. Satın alındı: $' + sqT.price;
          player.money -= sqT.price;
          player.properties.push(sqT.id);
          this.addLog(player.name + ' ' + sqT.name + ' satın aldı ($' + sqT.price + ').', 'buy');
          this.addLog(player.name + ' (' + label + '): ' + card.text, 'card');
          return;
        } else {
          effectText = (passedGo ? 'Başlangıç\'tan geçildi. ' : '') + sqT.name + '\'e varıldı.';
        }
        break;
      }
      case 'nearestUtility': {
        const pos2 = player.position;
        let target2 = -1;
        for (const u of UTILITY_POSITIONS) { if (u > pos2) { target2 = u; break; } }
        if (target2 < 0) target2 = UTILITY_POSITIONS[0];
        const passedGo2 = target2 < pos2;
        player.position = target2;
        if (passedGo2) player.money += 2000;
        const sqU = BOARD_DATA[target2];
        const ownerU = this.players.find(p => p !== player && p.properties.includes(target2));
        if (ownerU) {
          const diceTotal = this.gameState.diceValues[0] + this.gameState.diceValues[1] || 7;
          const rentAmt = diceTotal * 10;
          effectText = (passedGo2 ? 'Başlangıç\'tan geçildi. ' : '') + sqU.name + '\'e varıldı. ' + ownerU.name + ' sahibi. Zar×10: $' + rentAmt;
          this.addLog(player.name + ' (' + label + '): ' + card.text, 'card');
          this.broadcast({ type: 'state_update', state: this.getState() });
          await this.payMoney(player, ownerU, rentAmt);
          return;
        } else if (!player.properties.includes(target2) && player.money >= sqU.price) {
          effectText = (passedGo2 ? 'Başlangıç\'tan geçildi. ' : '') + sqU.name + '\'e varıldı. Satın alındı: $' + sqU.price;
          player.money -= sqU.price;
          player.properties.push(sqU.id);
          this.addLog(player.name + ' ' + sqU.name + ' satın aldı ($' + sqU.price + ').', 'buy');
          this.addLog(player.name + ' (' + label + '): ' + card.text, 'card');
          return;
        } else {
          effectText = (passedGo2 ? 'Başlangıç\'tan geçildi. ' : '') + sqU.name + '\'e varıldı.';
        }
        break;
      }
      case 'repair': {
        let houseCount = 0, hotelCount = 0;
        for (const propId of player.properties) {
          const bld = this.getBuildings(propId);
          houseCount += bld.houses || 0;
          hotelCount += bld.hotels || 0;
        }
        const houseCost = card.effect.houseCost || 250;
        const hotelCost = card.effect.hotelCost || 1000;
        const cost = houseCount * houseCost + hotelCount * hotelCost;
        if (player.money >= cost) {
          player.money -= cost;
          effectText = houseCount + ' ev x $' + houseCost + ' + ' + hotelCount + ' otel x $' + hotelCost + ' = $' + cost + ' ödendi.';
        } else {
          this.attemptDebtPayment(player, null, cost);
          effectText = houseCount + ' ev x $' + houseCost + ' + ' + hotelCount + ' otel x $' + hotelCost + ' = $' + cost + ' ödendi (varlık satışı ile).';
        }
        break;
      }
    }
    this.addLog(player.name + ' (' + label + '): ' + card.text, 'card');
    if (player.money < 0) this.eliminatePlayer(player);
    this.broadcast({ type: 'state_update', state: this.getState() });
  }
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

// ==================== HTTP + WEB SOCKET SERVER ====================

const server = http.createServer((req, res) => {
  let filePath = req.url === '/' ? '/index.html' : decodeURIComponent(req.url);
  const fullPath = path.join(__dirname, filePath);
  const ext = path.extname(fullPath);
  if (!MIME[ext]) {
    res.writeHead(404); res.end('Not found');
    return;
  }
  fs.readFile(fullPath, (err, data) => {
    if (err) {
      res.writeHead(404); res.end('Not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': MIME[ext] });
    res.end(data);
  });
});

const wss = new WebSocketServer({ server });

server.listen(PORT, () => {
  console.log('Monopoly server running on http://localhost:' + PORT);
});

wss.on('connection', (ws) => {
  let currentRoom = null;
  let playerId = null;

  ws.on('message', (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch {
      return;
    }

    switch (msg.type) {
      case 'create_room': {
        if (currentRoom) return;
        const code = generateRoomCode();
        const room = new Room(code, ws);
        rooms.set(code, room);
        currentRoom = room;
        playerId = room.addPlayer(ws, msg.playerName || 'Oyuncu 1', msg.playerColor || '#e53935', msg.playerShape || 'circle');
        ws.send(JSON.stringify({ type: 'room_created', roomCode: code, playerId, players: room.getPlayerList() }));
        break;
      }

      case 'join_room': {
        if (currentRoom) return;
        const room = rooms.get(msg.roomCode);
        if (!room) { ws.send(JSON.stringify({ type: 'error', message: 'Oda bulunamadı!' })); return; }
        if (room.started) { ws.send(JSON.stringify({ type: 'error', message: 'Oyun çoktan başlamış!' })); return; }
        currentRoom = room;
        playerId = room.addPlayer(ws, msg.playerName || 'Oyuncu ' + (room.players.length + 1), msg.playerColor || '#1e88e5', msg.playerShape || 'circle');
        ws.send(JSON.stringify({ type: 'room_joined', roomCode: msg.roomCode, playerId, players: room.getPlayerList() }));
        room.broadcast({ type: 'player_list', players: room.getPlayerList() }, ws);
        break;
      }

      case 'start_game': {
        if (!currentRoom || currentRoom.players.length < 2) {
          ws.send(JSON.stringify({ type: 'error', message: 'En az 2 oyuncu gerekli!' }));
          return;
        }
        if (playerId !== 0) {
          ws.send(JSON.stringify({ type: 'error', message: 'Sadece oda sahibi başlatabilir!' }));
          return;
        }
        currentRoom.startGame();
        break;
      }

      case 'restart_game': {
        if (!currentRoom) return;
        currentRoom.clearActions();
        currentRoom.gameState = null;
        currentRoom.started = false;
        currentRoom.broadcast({ type: 'go_to_room_lobby', players: currentRoom.getPlayerList() });
        break;
      }

      case 'leave_room': {
        if (!currentRoom) return;
        currentRoom.removePlayer(playerId);
        if (currentRoom.players.length === 0) {
          rooms.delete(currentRoom.code);
        } else {
          currentRoom.broadcast({ type: 'player_list', players: currentRoom.getPlayerList() });
        }
        currentRoom = null;
        ws.send(JSON.stringify({ type: 'left_room' }));
        break;
      }

      default: {
        if (!currentRoom || !currentRoom.gameState || currentRoom.gameState.gameOver) return;
        const player = currentRoom.players.find(p => p.id === playerId);
        if (!player || player.isEliminated) return;
        if (playerId !== currentRoom.gameState.currentPlayerIndex) {
          ws.send(JSON.stringify({ type: 'error', message: 'Sıra sende değil!' }));
          return;
        }

        switch (msg.type) {
          case 'roll_dice':
          case 'use_jail_card':
            currentRoom.resolveAction(playerId, msg);
            break;

          case 'buy_property':
          case 'pass_buy':
            currentRoom.resolveAction(playerId, msg);
            break;

          case 'build_house':
          case 'build_hotel':
          case 'end_turn':
            currentRoom.resolveAction(playerId, msg);
            break;

          case 'sell_house': {
            const pos = player.position;
            const bld = currentRoom.getBuildings(pos);
            if (bld.houses > 0 && bld.hotels === 0 && player.properties.includes(pos)) {
              bld.houses--;
              player.money += Math.floor(BUILDING_COST_HOUSE / 2);
              currentRoom.addLog(player.name + ' ' + BOARD_DATA[pos].name + '\'deki evi sattı ($' + Math.floor(BUILDING_COST_HOUSE / 2) + ').', 'buy');
              currentRoom.broadcast({ type: 'state_update', state: currentRoom.getState() });
            }
            break;
          }
          case 'sell_hotel': {
            const pos = player.position;
            const bld = currentRoom.getBuildings(pos);
            if (bld.hotels > 0 && player.properties.includes(pos)) {
              bld.hotels--;
              bld.houses = 4;
              player.money += Math.floor(BUILDING_COST_HOTEL / 2);
              currentRoom.addLog(player.name + ' ' + BOARD_DATA[pos].name + '\'deki oteli sattı ($' + Math.floor(BUILDING_COST_HOTEL / 2) + ').', 'hotel');
              currentRoom.broadcast({ type: 'state_update', state: currentRoom.getState() });
            }
            break;
          }
          case 'mortgage': {
            const sq = BOARD_DATA[player.position];
            if (player.properties.includes(sq.id) && !currentRoom.isMortgaged(sq.id) && sq.mortgage) {
              const bld = currentRoom.getBuildings(sq.id);
              if (bld.houses === 0 && bld.hotels === 0) {
                currentRoom.mortgagedProps.add(sq.id);
                player.money += sq.mortgage;
                currentRoom.addLog(player.name + ' ' + sq.name + '\'i ipotek etti ($' + sq.mortgage + ').', 'buy');
                currentRoom.broadcast({ type: 'state_update', state: currentRoom.getState() });
              }
            }
            break;
          }
          case 'unmortgage': {
            const sq = BOARD_DATA[player.position];
            if (player.properties.includes(sq.id) && currentRoom.isMortgaged(sq.id)) {
              const cost = Math.ceil(sq.mortgage * 1.1);
              if (player.money >= cost) {
                player.money -= cost;
                currentRoom.mortgagedProps.delete(sq.id);
                currentRoom.addLog(player.name + ' ' + sq.name + '\'in ipoteğini çözdü ($' + cost + ').', 'buy');
                currentRoom.broadcast({ type: 'state_update', state: currentRoom.getState() });
              }
            }
            break;
          }
        }
      }
    }
  });

  ws.on('close', () => {
    if (currentRoom) {
      const pName = currentRoom.players.find(p => p.id === playerId)?.name || 'Bir oyuncu';
      currentRoom.addLog(pName + ' oyundan ayrıldı.', 'eliminate');
      const wasCurrentTurn = currentRoom.gameState && !currentRoom.gameState.gameOver && currentRoom.gameState.currentPlayerIndex === playerId;
      currentRoom.removePlayer(playerId);

      if (currentRoom.players.length === 0) {
        rooms.delete(currentRoom.code);
      } else {
        currentRoom.clearActions();
        currentRoom.broadcast({ type: 'player_list', players: currentRoom.getPlayerList() });
        if (wasCurrentTurn && currentRoom.gameState && !currentRoom.gameState.gameOver) {
          const nextIdx = currentRoom.nextActivePlayerIndex(currentRoom.gameState.currentPlayerIndex);
          if (nextIdx < 0) {
            currentRoom.gameState.gameOver = true;
            currentRoom.broadcast({ type: 'game_over', winnerId: currentRoom.players[0].id, winnerName: currentRoom.players[0].name, winnerColor: currentRoom.players[0].color, winnerMoney: currentRoom.players[0].money, state: currentRoom.getState() });
          } else {
            currentRoom.gameState.currentPlayerIndex = nextIdx;
            currentRoom.addLog('Sıra: ' + currentRoom.players[nextIdx].name);
            currentRoom.runTurn().catch(e => { if (e !== 'cancelled') console.error('runTurn error:', e); });
          }
        }
      }
    }
  });
});

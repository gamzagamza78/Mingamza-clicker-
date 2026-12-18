const express = require('express');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const DATA_FILE = path.join(__dirname, 'db.json');
const GACHA_CONFIG = JSON.parse(fs.readFileSync(path.join(__dirname, 'gacha_config.json'), 'utf8'));

const GRADE_REWARDS = {
  rare: 1,
  epic: 1,
  legendary: 5,
  secret: 100,
  limited: 300,
  eternal: 800
};

const CLICKER_GRADES = {
  ballpen: 'rare', cushion: 'rare', mat: 'rare',
  glacier: 'epic', penguin: 'epic', aircon: 'rare', towel: 'rare', chair: 'rare',
  pudding: 'epic', dubai: 'legendary', cookie: 'rare', cupcake: 'epic',
  sandwich: 'rare', canjuice: 'rare', acorn: 'legendary', sakura: 'epic',
  clover: 'rare', heart: 'rare', star: 'rare', cloud: 'rare',
  dog: 'epic', cat: 'epic', rabbit: 'epic', crown: 'legendary',
  book: 'rare', crayon: 'rare', pencil: 'rare', eraser: 'rare',
  palette: 'epic', scissors: 'epic', phone: 'epic', tv: 'epic',
  moktak: 'epic', socks: 'rare', clothes: 'rare', soccer: 'rare',
  piano: 'legendary', single: 'rare', quad: 'rare', macaron: 'epic',
  giant26: 'legendary', eggsushi: 'epic', strawberrysandwich: 'epic', eggtart: 'epic', lemon: 'rare', firework: 'legendary', shrimpsushi: 'epic', moneyenvelope: 'legendary', solarsystem: 'eternal', pluto: 'epic', neptune: 'epic', uranus: 'epic', saturn: 'legendary', jupiter: 'legendary', mars: 'epic', earth: 'legendary', venus: 'epic', mercury: 'epic', stairs: 'rare', bull: 'epic', housefly: 'rare', fruitfly: 'rare', mosquito: 'rare', webfootoctopus: 'epic', mackerel: 'rare', snakehead: 'epic', reevesturtle: 'epic', cruciancarp: 'rare', divingbeetle: 'rare', waterstrider: 'rare', mantisshrimp: 'legendary', swan: 'epic', duck: 'rare', loach: 'rare', carp: 'epic', bluecrab: 'epic', seal: 'epic', palmleaf: 'rare', rakkyo: 'rare', razorclam: 'rare', crayfish: 'epic', redpanda: 'legendary', seaangel: 'legendary', sunfish: 'epic', dumbooctopus: 'legendary', harpseal: 'epic', axolotl: 'legendary', halibut: 'epic', flounder: 'epic', shrimp_cl: 'rare', luckyturtle: 'legendary', seahorse: 'epic', stingray: 'epic', starfish: 'rare', dolphin: 'epic', mermaid: 'secret', snowcrab: 'legendary', cockle: 'rare', mussel: 'rare', oyster: 'epic', seasquirt: 'epic', seafoodstew: 'legendary', seaweed: 'rare', sweetpotato: 'rare', potato: 'rare', greenonion: 'rare', whaleshark: 'legendary', shark: 'legendary', coral: 'epic', otterholdingclam: 'legendary', parrot: 'epic', octopus: 'epic', napacabbage: 'rare', carrot: 'rare', ferriswheel: 'legendary', pearlshell: 'legendary', strawberrylatte_cl: 'epic', matchalatte: 'epic', cookiesncream: 'epic', mouse_animal: 'rare', cheese: 'rare', catpaw4: 'epic', chocolate8: 'epic', cat9: 'legendary', mbti4: 'epic', pastel4: 'epic', snackbag: 'rare', soysauce: 'rare', cookietin: 'epic', whale_cl: 'legendary', cherry_cl: 'rare', mammoth_cl: 'legendary', beachball: 'rare', beach: 'legendary', wave_cl: 'epic', icetray8: 'epic', banknote: 'legendary', jeans: 'rare', brick: 'rare', plate: 'rare', alien: 'legendary', ufo: 'legendary', lockkey: 'epic', melonpanturtle: 'legendary', tomatoturtle: 'legendary', turtle: 'epic', waterdrop: 'rare', jellyfish: 'epic', moneygarden: 'eternal', walnutcake: 'epic', chickinegg: 'legendary', saltbread: 'epic', lunchbox: 'epic', egg: 'rare', tangerine_cl: 'rare', waffle: 'epic', pancake: 'epic', bungeoppang: 'epic', shampoo: 'rare', toilet: 'rare', flyingsquirrel: 'legendary', bed: 'epic', watermelon: 'rare', bubbletea: 'epic', threeclover_cl: 'rare', suitcase: 'epic', friedchicken: 'epic', pizza: 'epic', feather: 'rare', lightning: 'epic', cheetah: 'legendary', hammer: 'rare', ribbon_cl: 'rare', camera: 'epic', clock: 'rare', toast: 'rare', hardcandy: 'rare', giantfrog: 'legendary', giantstrawberry: 'legendary', giantmintchoco: 'legendary', riverotter: 'epic', seaotter: 'legendary', earphones: 'epic', lamp: 'rare', fan: 'rare', squirrel: 'epic', guineapig: 'epic', greengrape: 'rare', grape_cl: 'rare', sunflower: 'epic', ramen: 'epic', pill: 'rare', fish: 'rare', calculator: 'rare', perfume: 'legendary', glasses: 'rare', triangle_shape: 'rare', circle_shape: 'rare', hamburger: 'epic', pillow: 'rare', blanket: 'rare', shoppingbag: 'rare', snail: 'rare', waterglass: 'rare', chicken_bird: 'rare', strawberry_cl: 'rare', hamster: 'epic', mochi: 'rare', melonsoda: 'epic', creamsoda: 'epic', mintchoco: 'epic', cottoncandy_cl: 'epic', dumplingsteamer: 'epic', deliverybox: 'rare', mushroomstew: 'epic', creamstew: 'epic',
  taegeukgi: 'limited', taegeukgi_art: 'limited', christmas6: 'limited', car: 'limited',
  santa: 'limited', snowman: 'limited', rudolph: 'limited', xmastree: 'limited',
  soap: 'epic', monkey: 'epic', wings: 'legendary', unicorn: 'secret',
  tteokguk: 'limited', childrensbear: 'eternal', dokdosealion: 'limited',
  polarbear: 'secret', rainbowstar: 'secret', plant26: 'secret',
  eternal26: 'eternal'
};

const DEX_REQUIRED_IDS = Object.keys(CLICKER_GRADES).filter(
  (id) => !['rainbowstar', 'plant26', 'eternal26'].includes(id)
);

const PLANT_ITEM_IDS = ['three_clover', 'four_clover', 'gold_clover', 'diamond_clover', 'rainbow_clover'];

function loadDB() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ users: {} }, null, 2));
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function saveDB(db) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2));
}

function getOrCreateUser(db, userId) {
  if (!db.users[userId]) {
    db.users[userId] = {
      userId,
      version: 1,
      clovers: 0,
      totalCloversEarned: 0,
      totalClicks: 0,
      plantClickCarry: 0,
      plantCoins: 0,
      ownedClickers: {
        pudding: 1, single: 1, ballpen: 1, cushion: 1, pokeball: 1,
        mat: 1, glacier: 1, penguin: 1, aircon: 1, towel: 1, chair: 1
      },
      ownedPlants: {},
      clickerCounts: {},
      dexRewardClaimed: false,
      plantRewardClaimed: false,
      dailyClaimDate: null,
      dailyStreak: 0,
      shopCarSpawned: false,
      acqLogs: []
    };
  }
  return db.users[userId];
}

function checkCompletionRewards(user) {
  const unlocked = [];
  if (!user.dexRewardClaimed) {
    const allOwned = DEX_REQUIRED_IDS.every((id) => (user.ownedClickers[id] || 0) > 0);
    if (allOwned) {
      user.dexRewardClaimed = true;
      user.ownedClickers.rainbowstar = (user.ownedClickers.rainbowstar || 0) + 1;
      user.acqLogs.unshift({ text: '🌈 [도감 완성 보상] 레인보우별 클릭커 (시크릿) 획득!', at: new Date().toISOString() });
      unlocked.push('rainbowstar');
    }
  }
  if (!user.plantRewardClaimed) {
    const allPlants = PLANT_ITEM_IDS.every((id) => (user.ownedPlants[id] || 0) > 0);
    if (allPlants) {
      user.plantRewardClaimed = true;
      user.ownedClickers.plant26 = (user.ownedClickers.plant26 || 0) + 1;
      user.acqLogs.unshift({ text: '🌿 [식물 도감 완성 보상] 26구 식물 클릭커 (시크릿) 획득!', at: new Date().toISOString() });
      unlocked.push('plant26');
    }
  }
  return unlocked;
}

app.post('/api/click', (req, res) => {
  const { userId, clickerId, clicks } = req.body;
  if (!userId || !Number.isInteger(clicks) || clicks < 1 || clicks > 50) {
    return res.status(400).json({ error: 'INVALID_CLICK_BATCH' });
  }
  const db = loadDB();
  const user = getOrCreateUser(db, userId);
  const nowKst = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Seoul' }));
  const kMonth = nowKst.getMonth() + 1;
  const kDay = nowKst.getDate();
  if (clickerId === 'tteokguk' && !(kMonth === 1 && kDay >= 1 && kDay <= 31)) {
    return res.status(403).json({ error: 'SEASONAL_EXPIRED_TTEOKGUK' });
  }
  if (clickerId === 'childrensbear' && !(kMonth === 5 && kDay === 5)) {
    return res.status(403).json({ error: 'SEASONAL_EXPIRED_CHILDRENSBEAR' });
  }
  if (clickerId === 'dokdosealion' && !((kMonth === 10 && kDay >= 25) || (kMonth === 11 && kDay <= 25))) {
    return res.status(403).json({ error: 'SEASONAL_EXPIRED_DOKDOSEALION' });
  }
  if ((user.ownedClickers[clickerId] || 0) < 1) {
    return res.status(403).json({ error: 'CLICKER_NOT_OWNED' });
  }

  const grade = CLICKER_GRADES[clickerId] || 'rare';
  const perClick = GRADE_REWARDS[grade] || 1;
  const gainedClovers = clicks * perClick;

  user.clovers += gainedClovers;
  user.totalCloversEarned += gainedClovers;
  user.totalClicks += clicks;
  user.clickerCounts[clickerId] = (user.clickerCounts[clickerId] || 0) + clicks;

  const totalForPlant = (user.plantClickCarry || 0) + clicks;
  const gainedPlantCoins = Math.floor(totalForPlant / 2);
  user.plantClickCarry = totalForPlant % 2;
  user.plantCoins += gainedPlantCoins;

  const roll = crypto.randomInt(0, 10000) / 10000;
  if (roll < 0.01) user.shopCarSpawned = true;

  user.version += 1;
  saveDB(db);
  res.json({ ok: true, gainedClovers, gainedPlantCoins, user });
});

app.post('/api/gacha/general', (req, res) => {
  const { userId } = req.body;
  const db = loadDB();
  const user = getOrCreateUser(db, userId);
  const cost = GACHA_CONFIG.generalGacha.cost;
  if (user.clovers < cost) return res.status(400).json({ error: 'INSUFFICIENT_CLOVERS' });

  user.clovers -= cost;
  const r = crypto.randomInt(0, 1000000) / 1000000;
  let grade = 'rare';
  if (r < 0.005) grade = 'secret';
  else if (r < 0.105) grade = 'legendary';
  else if (r < 0.355) grade = 'epic';

  const pool = GACHA_CONFIG.generalGacha.pools[grade];
  const wonId = pool[crypto.randomInt(0, pool.length)];
  user.ownedClickers[wonId] = (user.ownedClickers[wonId] || 0) + 1;
  user.acqLogs.unshift({ text: `🎰 [일반 가챠] ${wonId} (${grade}) 획득`, at: new Date().toISOString() });
  const rewards = checkCompletionRewards(user);
  user.version += 1;
  saveDB(db);
  res.json({ ok: true, wonId, grade, rewards, user });
});

app.post('/api/gacha/eternal26', (req, res) => {
  const { userId } = req.body;
  const db = loadDB();
  const user = getOrCreateUser(db, userId);
  const cost = GACHA_CONFIG.eternal26Gacha.cost;
  if (user.clovers < cost) return res.status(400).json({ error: 'INSUFFICIENT_CLOVERS' });

  user.clovers -= cost;
  const roll = crypto.randomInt(0, 100000); // 0.001% resolution
  const won = roll < 28; // 28 / 100000 = 0.028%

  if (won) {
    user.ownedClickers.eternal26 = (user.ownedClickers.eternal26 || 0) + 1;
    user.acqLogs.unshift({ text: '🌌 [26구 전용 가챠] 영원한 26구 클릭커 당첨!!', at: new Date().toISOString() });
  }
  user.version += 1;
  saveDB(db);
  res.json({ ok: true, won, user });
});

app.post('/api/plant/gacha', (req, res) => {
  const { userId } = req.body;
  const db = loadDB();
  const user = getOrCreateUser(db, userId);
  const cost = GACHA_CONFIG.plantGacha.cost;
  if (user.plantCoins < cost) return res.status(400).json({ error: 'INSUFFICIENT_PLANT_COINS' });

  const minuteInCycle = new Date().getMinutes() % 30;
  if (minuteInCycle >= 10) {
    return res.status(403).json({ error: 'PLANT_SHOP_CLOSED' });
  }

  user.plantCoins -= cost;
  const roll = crypto.randomInt(0, 1000);
  let wonPlant = 'three_clover';
  if (roll < 862) wonPlant = 'three_clover';
  else if (roll < 900) wonPlant = 'four_clover';
  else if (roll < 950) wonPlant = 'gold_clover';
  else if (roll < 999) wonPlant = 'diamond_clover';
  else wonPlant = 'rainbow_clover';

  user.ownedPlants[wonPlant] = (user.ownedPlants[wonPlant] || 0) + 1;
  user.acqLogs.unshift({ text: `🌱 [식물 가챠] ${wonPlant} 획득`, at: new Date().toISOString() });
  const rewards = checkCompletionRewards(user);
  user.version += 1;
  saveDB(db);
  res.json({ ok: true, wonPlant, rewards, user });
});


app.post('/api/gacha/christmas', (req, res) => {
  const { userId } = req.body;
  const db = loadDB();
  const user = getOrCreateUser(db, userId);
  const cost = 300;
  if (user.clovers < cost) return res.status(400).json({ error: 'INSUFFICIENT_CLOVERS' });

  user.clovers -= cost;
  const roll = crypto.randomInt(0, 1000);
  let wonId = 'snowman';
  if (roll < 300) wonId = 'snowman';
  else if (roll < 600) wonId = 'rudolph';
  else if (roll < 850) wonId = 'xmastree';
  else if (roll < 950) wonId = 'santa';
  else wonId = 'christmas6';

  user.ownedClickers[wonId] = (user.ownedClickers[wonId] || 0) + 1;
  user.acqLogs.unshift({ text: `🎄 [크리스마스 뽑기] ${wonId} 획득`, at: new Date().toISOString() });
  user.version += 1;
  saveDB(db);
  res.json({ ok: true, wonId, user });
});

app.post('/api/clicker/fusion', (req, res) => {
  const { userId, slot1, slot2 } = req.body;
  const db = loadDB();
  const user = getOrCreateUser(db, userId);
  const cost = 50;
  if (!slot1 || !slot2 || user.clovers < cost) return res.status(400).json({ error: 'INVALID_FUSION_REQUEST' });
  if (slot1 === slot2 && (user.ownedClickers[slot1] || 0) < 2) return res.status(400).json({ error: 'INSUFFICIENT_MATERIAL' });
  if (slot1 !== slot2 && ((user.ownedClickers[slot1] || 0) < 1 || (user.ownedClickers[slot2] || 0) < 1)) {
    return res.status(400).json({ error: 'INSUFFICIENT_MATERIAL' });
  }

  user.clovers -= cost;
  user.ownedClickers[slot1] -= 1;
  user.ownedClickers[slot2] -= 1;

  const roll = crypto.randomInt(0, 1000);
  let grade = 'rare';
  if (roll < 10) grade = 'eternal';
  else if (roll < 60) grade = 'secret';
  else if (roll < 210) grade = 'legendary';
  else if (roll < 550) grade = 'epic';

  const pool = Object.keys(CLICKER_GRADES).filter((id) => CLICKER_GRADES[id] === grade && !['tteokguk', 'childrensbear', 'dokdosealion'].includes(id));
  const wonId = pool[crypto.randomInt(0, pool.length)];
  user.ownedClickers[wonId] = (user.ownedClickers[wonId] || 0) + 1;
  user.acqLogs.unshift({ text: `⚗️ [클릭커 합성] ${wonId} (${grade}) 탄생`, at: new Date().toISOString() });
  const rewards = checkCompletionRewards(user);
  user.version += 1;
  saveDB(db);
  res.json({ ok: true, wonId, grade, rewards, user });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`MINGAMZA CLICKER v3.0 server running on http://localhost:${PORT}`));

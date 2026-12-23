// Complete the 阴阳无极刀 (skill 1101) data set.
//
// The retail APK only ships an illustration row for 1101.  This script fills in
// five normal moves, three ultimates, their action configs, skill conditions and
// language rows.  All animations reuse resources that already exist for other
// blade skills, so no new art assets are required.
//
// Run from analysis/harness:  node patch-wuji-skill.js
"use strict";

const fs = require("fs");
const path = require("path");

const CONFIG_DIR = path.join(__dirname, "..", "configs");
const read = (name) => JSON.parse(fs.readFileSync(path.join(CONFIG_DIR, name + ".json"), "utf8"));
const write = (name, value) => fs.writeFileSync(path.join(CONFIG_DIR, name + ".json"), JSON.stringify(value));
const clone = (value) => JSON.parse(JSON.stringify(value));

const skill = read("skill");
const feat = read("skill1");
const act = read("ActconfigNew");
const illustration = read("illustartion");
const condition = read("skill_condition");
const lang = read("lang_zh");

// ---------------------------------------------------------------------------
// Language
// ---------------------------------------------------------------------------
lang[10964] =
  "此套刀法乃从四象八卦之变化中参悟,刀招沉猛狠辣,又有八八六十四种变化,穷尽刀法之精妙.刀势分合之间暗藏阴阳之理,配合【炼神分心术】威力大增.\r\n" +
  "【伤害】2,【命中】4,【招架】2,【悟性加成】大量,【身法加成】一般";

lang[990001] = "四象轮回";
lang[990002] = "[4]脚踏四象之位,[7]随身轮转,一招[8],刀光如环,层层斩向[5].";

lang[990003] = "两仪分光";
lang[990004] =
  "阴阳无极刀绝招之一.双刀交错,一阴一阳,刀光乍分乍合,似两仪初开,令敌人无从捉摸.\r\n" +
  "【伤害】5.2,【命中】4,【招架】1,【臂力加成】大量,【身法加成】一般";
lang[990006] = "[4]双刀交错,[7]划出一阴一阳两道刀光,一招[8],分光裂影斩向[5].";

lang[990007] = "四象归元";
lang[990008] =
  "阴阳无极刀绝招之一.引四象之力归于刀锋,十字刀芒交错而出,势如天罗地网,可同时重创多名敌人.\r\n" +
  "【伤害】7.6,【命中】6,【招架】1,【臂力加成】大量,【悟性加成】一般";
lang[990009] = "[4]引四象之力归于[7],一招[8],十字刀芒纵横交错,笼罩[5]周身.";

lang[990010] = "八荒无极";
lang[990011] =
  "阴阳无极刀最终奥义.刀势穷尽八荒,阴阳二气随之倒转,刀风所过之处万物俱寂,可横扫大片敌人.\r\n" +
  "【伤害】10,【命中】8,【招架】2,【臂力加成】大量,【悟性加成】大量";
lang[990012] = "[4]刀势穷尽八荒,[7]卷起漫天刀风,一招[8],阴阳倒转,横扫[5]及其周围.";

lang[990016] = "阴阳无极刀秘籍（需基础刀法或内功达到条件后研读）";

// ---------------------------------------------------------------------------
// Normal moves 110101 - 110105
// ---------------------------------------------------------------------------
const normalSpecs = [
  {
    id: 110101, name: 11120, description: 11297, damage: 165,
    move: "Qkuaidtg", hit: "0", addHit: 10, buffChance: 0, buffs: []
  },
  {
    id: 110102, name: 11121, description: 11298, damage: 205,
    move: "QshupaiDG", hit: "0", addHit: 15, buffChance: 20, buffs: [1059]
  },
  {
    id: 110103, name: 11122, description: 11299, damage: 250,
    move: "Qhuoydg", hit: "0", addHit: 20, buffChance: 25, buffs: [1149]
  },
  {
    id: 110104, name: 11123, description: 11300, damage: 305,
    move: "QheidaoG", hit: "0", addHit: 25, buffChance: 30, buffs: [1059, 1060]
  },
  {
    id: 110105, name: 990001, description: 990002, damage: 350,
    move: "Qyingrsdl", hit: "0", addHit: 30, buffChance: 35, buffs: [1059, 1149]
  }
];

for (const spec of normalSpecs) {
  const row = feat[spec.id] ? clone(feat[spec.id]) : clone(feat[110104]);
  row.ID = spec.id;
  row.Name = spec.name;
  row.DamegePercent = spec.damage;
  row.AtkCor = 100;
  row.AddHit = spec.addHit;
  row.AddMiss = 0;
  row.MTargetType = 1;
  row.Move = 2;
  row.ActId = "dao";
  row.MoveEffect = spec.move;
  row.MEffectLv = 0;
  row.EffectID = "0";
  row.AtkAct = "hit";
  row.AtkEffect = spec.hit;
  row.Buff1Probability = spec.buffChance;
  row.Buff1ID = spec.buffs.slice();
  row.Buff2Probability = 0;
  row.Buff2ID = [];
  row.AttackDescription = [spec.description];
  row.MissDescription = [];
  row.NoHurt = 0;
  feat[spec.id] = row;
}

// ---------------------------------------------------------------------------
// Ultimate effects 116001 - 116003
// ---------------------------------------------------------------------------
function makeUltimateEffect(sourceId, id, nameLang, descLang, overrides) {
  const row = clone(feat[sourceId]);
  row.ID = id;
  row.Name = nameLang;
  row.AttackDescription = [descLang];
  row.MissDescription = [];
  Object.assign(row, overrides);
  feat[id] = row;
  return row;
}

makeUltimateEffect("191401", 116001, 990003, 990006, {
  DamegePercent: 520,
  AtkCor: 100,
  AddHit: 40,
  MTargetType: 3,
  Move: 2,
  ActId: "dao",
  MoveEffect: "Qsandao",
  AtkAct: "hit",
  AtkEffect: "0",
  Buff1Probability: 100,
  Buff1ID: [1059, 1060],
  Buff2Probability: 0,
  Buff2ID: [],
  LevelupNum: 60
});

makeUltimateEffect("208501", 116002, 990007, 990009, {
  DamegePercent: 760,
  AtkCor: 80,
  AddHit: 60,
  MTargetType: 14,
  Move: 4,
  ActId: "dao",
  MoveEffect: "QxuanfengQJ",
  AtkAct: "hit",
  AtkEffect: "0",
  Buff1Probability: 100,
  Buff1ID: [2712, 2875],
  LevelupNum: 34
});

makeUltimateEffect("208401", 116003, 990010, 990012, {
  DamegePercent: 1000,
  AtkCor: 70,
  AddHit: 100,
  MTargetType: 13,
  Move: 2,
  ActId: "dao",
  MoveEffect: "Qmjszd",
  AtkAct: "hit",
  AtkEffect: "0",
  Buff1Probability: 100,
  Buff1ID: [2660, 2709],
  Buff2Probability: 100,
  Buff2ID: [2660, 2709],
  Buff3Probability: 100,
  Buff3ID: [2660, 2709],
  LevelupNum: 30
});

// ---------------------------------------------------------------------------
// Ultimate skill rows 1160 - 1162
// ---------------------------------------------------------------------------
function makeUltimateSkill(id, nameLang, descLang, effectId, actId, cost, cd) {
  const row = clone(skill["1150"]);
  row.ID = id;
  row.Name = nameLang;
  row.Description = descLang;
  row.Type = 5;
  row.Type1 = 3;
  row.Cost = cost;
  row.CD = cd;
  row.ID1 = effectId;
  for (let i = 2; i <= 10; i++) {
    row["Unlock" + i + "level"] = 0;
    row["Probability" + i] = 0;
    row["ID" + i] = 0;
  }
  row.BigSkill = [];
  row.Group = ["1353:0.1", "1354:0.2", "1355:0.3", "1356:0.4", "1123:1", "1090:1"];
  row.Coefficient = 0;
  row.act = actId;
  row.buffall = [];
  row.SpecialCast = [];
  row.PassiveSkill = [];
  row.newCD = 0;
  row.op_quality = 1;
  row.ed_quality = 3;
  row.uniqueskill = 1;
  row.follow = 0;
  row.isdelete = 0;
  skill[id] = row;
  return row;
}

makeUltimateSkill(1160, 990003, 990004, 116001, 1160, 400, 3);
makeUltimateSkill(1161, 990007, 990008, 116002, 1161, 600, 3);
makeUltimateSkill(1162, 990010, 990011, 116003, 1162, 700, 4);

// ---------------------------------------------------------------------------
// Base skill 1101
// ---------------------------------------------------------------------------
const base = skill["1101"];
base.Probability1 = 30;
base.Probability2 = 25;
base.Probability3 = 18;
base.Probability4 = 12;
base.ID5 = 110105;
base.Unlock5level = 120;
base.Probability5 = 15;
base.BigSkill = [1160, 1161, 1162];
base.Group = ["1353:0.1", "1354:0.2", "1355:0.3", "1356:0.4", "1123:1", "1090:1"];
base.Description = 10964;
base.Type = 5;
base.Type1 = 2;
base.Coefficient = 2;
base.newCD = 90;
base.act = 1101;

// ---------------------------------------------------------------------------
// Action configs
// ---------------------------------------------------------------------------
// Give the normal attacks a heavier blade animation than the old placeholder.
act["1101"] = clone(act["1100"]);
act["1101"].ID = 1101;
act["1101"].undefined = "2";

// Use the three basic blade body animations as a neutral base; the actual
// action beats and all particles/slashes/formations are produced by the custom
// client-side 阴阳无极刀 effect director, not by another skill's ultimate.
// Type1=3 ultimate skills must use a single-animation JSON.  The three basic
// blade act sets are full skeletons and have zero-duration animations, which
// froze the ultimate action.  These are valid ultimate animations with real
// durations (1.57s / 2.2s / 3.33s).
act["1160"] = clone(act["1151"]);
act["1160"].ID = 1160;
act["1160"].undefined = "3";

act["1161"] = clone(act["1152"]);
act["1161"].ID = 1161;
act["1161"].undefined = "3";

act["1162"] = clone(act["2084"]);
act["1162"].ID = 1162;
act["1162"].undefined = "3";

// ---------------------------------------------------------------------------
// Skill conditions for using the three ultimates
// ---------------------------------------------------------------------------
function makeCondition(id, level, useLevel, getUltimateLang) {
  condition[id] = {
    ID: id,
    Condition1: [4, 1101, level],
    Condition2: [],
    Condition3: [],
    Condition4: [],
    Condition5: [],
    IsRealise: 0,
    usecondition: [4, 1101, useLevel],
    getultimate: getUltimateLang
  };
}

makeCondition(1160, 30, 45, 990004);
makeCondition(1161, 60, 75, 990008);
makeCondition(1162, 90, 105, 990011);

// ---------------------------------------------------------------------------
// Illustration row 98
// ---------------------------------------------------------------------------
const ill = illustration["98"];
ill.available = 1;
ill.getskill = 990016;
ill.bigskill = [1160, 1161, 1162];
ill.coordinate =
  "1101,-50,1,112,0,0|1160,-150,1,260,0,0|1161,-150,0.9,260,0,0|1162,-150,1,260,0,0";

write("skill", skill);
write("skill1", feat);
write("ActconfigNew", act);
write("illustartion", illustration);
write("skill_condition", condition);
write("lang_zh", lang);

console.log("patched 阴阳无极刀: 5 normals, 3 ultimates, illustration row 98");

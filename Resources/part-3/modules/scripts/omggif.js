omggif: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "42d1cBX9n9Acq3JnnDJoBI0", "omggif");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.GifReader = void 0;
var i = function() {
function t() {
this.buf = null;
this.width = 0;
this.height = 0;
this.frames = [];
this.loop_count = null;
}
t.prototype.decode = function(t) {
var e = 0;
if (71 !== t[e++] || 73 !== t[e++] || 70 !== t[e++] || 56 !== t[e++] || 56 != (t[e++] + 1 & 253) || 97 !== t[e++]) throw new Error("Invalid GIF 87a/89a header.");
this.buf = t;
var o = t[e++] | t[e++] << 8, i = t[e++] | t[e++] << 8, n = t[e++], r = n >> 7, a = 1 << 1 + (7 & n);
t[e++];
t[e++];
var s = null, l = null;
if (r) {
s = e;
l = a;
e += 3 * a;
}
var c = !0, p = 0, h = null, u = 0;
this.width = o;
this.height = i;
for (;c && e < t.length; ) switch (t[e++]) {
case 33:
switch (t[e++]) {
case 255:
if (11 !== t[e] || 78 == t[e + 1] && 69 == t[e + 2] && 84 == t[e + 3] && 83 == t[e + 4] && 67 == t[e + 5] && 65 == t[e + 6] && 80 == t[e + 7] && 69 == t[e + 8] && 50 == t[e + 9] && 46 == t[e + 10] && 48 == t[e + 11] && 3 == t[e + 12] && 1 == t[e + 13] && 0 == t[e + 16]) {
e += 14;
this.loop_count = t[e++] | t[e++] << 8;
e++;
} else {
e += 12;
for (;;) {
if (!((b = t[e++]) >= 0)) throw Error("Invalid block size");
if (0 === b) break;
e += b;
}
}
break;

case 249:
if (4 !== t[e++] || 0 !== t[e + 4]) throw new Error("Invalid graphics extension block.");
var f = t[e++];
p = t[e++] | t[e++] << 8;
h = t[e++];
0 == (1 & f) && (h = null);
u = f >> 2 & 7;
e++;
break;

case 1:
case 254:
for (;;) {
if (!((b = t[e++]) >= 0)) throw Error("Invalid block size");
if (0 === b) break;
e += b;
}
break;

default:
throw new Error("Unknown graphic control label: 0x" + t[e - 1].toString(16));
}
break;

case 44:
var d = t[e++] | t[e++] << 8, g = t[e++] | t[e++] << 8, m = t[e++] | t[e++] << 8, y = t[e++] | t[e++] << 8, v = t[e++], _ = v >> 6 & 1, S = 1 << 1 + (7 & v), M = s, I = l, E = !1;
if (v >> 7) {
E = !0;
M = e;
I = S;
e += 3 * S;
}
var T = e;
e++;
for (;;) {
var b;
if (!((b = t[e++]) >= 0)) throw Error("Invalid block size");
if (0 === b) break;
e += b;
}
var C = {
x: d,
y: g,
w: m,
h: y,
has_local_palette: E,
palette_offset: M,
palette_size: I,
data_offset: T,
data_length: e - T,
transparent_index: h,
interlaced: !!_,
delay: p,
disposal: u
};
this.frames.push(C);
break;

case 59:
c = !1;
break;

default:
throw new Error("Unknown gif block: 0x" + t[e - 1].toString(16));
}
};
t.prototype.numFrames = function() {
return this.frames.length;
};
t.prototype.frameInfo = function(t) {
if (t < 0 || t >= this.frames.length) throw new Error("Frame index out of range.");
return this.frames[t];
};
t.prototype.decodeAndBlitFrameRGBA = function(t, e) {
var o = this.frameInfo(t), i = o.w * o.h, n = new Uint8Array(i);
this.GifReaderLZWOutputIndexStream(this.buf, o.data_offset, n, i);
var r = o.palette_offset, a = o.transparent_index;
null === a && (a = 256);
var s = o.w, l = this.width - s, c = s, p = 4 * (o.y * this.width + o.x), h = 4 * ((o.y + o.h) * this.width + o.x), u = p, f = 4 * l;
!0 === o.interlaced && (f += 28 * this.width);
for (var d = 8, g = 0, m = n.length; g < m; ++g) {
var y = n[g];
if (0 === c) {
c = s;
if ((u += f) >= h) {
f = 4 * l + 4 * this.width * (d - 1);
u = p + (s + l) * (d << 1);
d >>= 1;
}
}
if (y === a) u += 4; else {
var v = this.buf[r + 3 * y], _ = this.buf[r + 3 * y + 1], S = this.buf[r + 3 * y + 2];
e[u++] = v;
e[u++] = _;
e[u++] = S;
e[u++] = 255;
}
--c;
}
};
t.prototype.GifReaderLZWOutputIndexStream = function(t, e, o, i) {
for (var n = t[e++], r = 1 << n, a = r + 1, s = a + 1, l = n + 1, c = (1 << l) - 1, p = 0, h = 0, u = 0, f = t[e++], d = new Int32Array(4096), g = null; ;) {
for (;p < 16 && 0 !== f; ) {
h |= t[e++] << p;
p += 8;
1 === f ? f = t[e++] : --f;
}
if (p < l) break;
var m = h & c;
h >>= l;
p -= l;
if (m !== r) {
if (m === a) break;
for (var y = m < s ? m : g, v = 0, _ = y; _ > r; ) {
_ = d[_] >> 8;
++v;
}
var S = _;
if (u + v + (y !== m ? 1 : 0) > i) {
console.log("Warning, gif stream longer than expected.");
return;
}
o[u++] = S;
var M = u += v;
y !== m && (o[u++] = S);
_ = y;
for (;v--; ) {
_ = d[_];
o[--M] = 255 & _;
_ >>= 8;
}
if (null !== g && s < 4096) {
d[s++] = g << 8 | S;
if (s >= c + 1 && l < 12) {
++l;
c = c << 1 | 1;
}
}
g = m;
} else {
s = a + 1;
c = (1 << (l = n + 1)) - 1;
g = null;
}
}
u !== i && console.log("Warning, gif stream shorter than expected.");
return o;
};
t._instance = null;
return t;
}();
o.GifReader = i;
cc._RF.pop();
}, {} ],
"pcg-random": [ function(t, e) {
"use strict";
cc._RF.push(e, "6aa2e0SER9Li6ZE3LwfisXu", "pcg-random");
var o = function() {
function t(t, e, o, i) {
this.setSeed(t, e, o, i);
}
t.prototype.setSeed = function(t, e, o, n) {
if (null == e && null == t) {
e = 4294967295 * Math.random() >>> 0;
t = 0;
} else if (null == e) {
e = t;
t = 0;
}
if (null == n && null == o) {
n = this.state_ ? this.state_[3] : 4150755663;
o = this.state_ ? this.state_[2] : 335903614;
} else if (null == n) {
n = o;
o = 0;
}
this.state_ = new Int32Array([ 0, 0, o >>> 0, (1 | n) >>> 0 ]);
this.next_();
i(this.state_, this.state_[0], this.state_[1], t >>> 0, e >>> 0);
this.next_();
return this;
};
t.prototype.getState = function() {
return [ this.state_[0], this.state_[1], this.state_[2], this.state_[3] ];
};
t.prototype.setState = function(t) {
this.state_[0] = t[0];
this.state_[1] = t[1];
this.state_[2] = t[2];
this.state_[3] = 1 | t[3];
};
var e = Math.imul;
e || (e = function(t, e) {
var o = 65535 & t, i = 65535 & e;
return o * i + ((t >>> 16 & 65535) * i + o * (e >>> 16 & 65535) << 16 >>> 0) | 0;
});
function o(t, o, i, n, r) {
var a = (i >>> 16) * (65535 & r) >>> 0, s = (65535 & i) * (r >>> 16) >>> 0, l = (65535 & i) * (65535 & r) >>> 0, c = (i >>> 16) * (r >>> 16) + (s >>> 16) + (a >>> 16) >>> 0;
(l = l + (s = s << 16 >>> 0) >>> 0) >>> 0 < s >>> 0 && (c = c + 1 >>> 0);
(l = l + (a = a << 16 >>> 0) >>> 0) >>> 0 < a >>> 0 && (c = c + 1 >>> 0);
c = (c = c + e(i, n) >>> 0) + e(o, r) >>> 0;
t[0] = c;
t[1] = l;
}
function i(t, e, o, i, n) {
var r = e + i >>> 0, a = o + n >>> 0;
a >>> 0 < o >>> 0 && (r = r + 1 | 0);
t[0] = r;
t[1] = a;
}
t.prototype.next_ = function() {
var t = this.state_[0] >>> 0, e = this.state_[1] >>> 0;
o(this.state_, t, e, 1481765933, 1284865837);
i(this.state_, this.state_[0], this.state_[1], this.state_[2], this.state_[3]);
var n = t >>> 18, r = (e >>> 18 | t << 14) >>> 0, a = ((r = (r ^ e) >>> 0) >>> 27 | (n = (n ^ t) >>> 0) << 5) >>> 0, s = t >>> 27;
return (a >>> s | a << ((-s >>> 0 & 31) >>> 0)) >>> 0;
};
t.prototype.integer = function(t) {
if (!t) return this.next_();
if (0 == ((t >>>= 0) & t - 1)) return this.next_() & t - 1;
var e = 0, o = (-t >>> 0) % t >>> 0;
for (e = this.next_(); e < o; e = this.next_()) ;
return e % t;
};
t.prototype.number = function() {
return (134217728 * (67108863 & this.next_()) + 1 * (134217727 & this.next_())) / 9007199254740992;
};
return t;
}();
"undefined" != typeof e && e.exports && (e.exports = o);
cc._RF.pop();
}, {} ]
}, {}, [ "Bootstrap", "BattleEntity", "BattleInfoRecorder", "BattleSystem", "BattleSystemRogue", "BattleUtils", "ConfigMgr", "Entity", "Equipment", "EquipmentBase", "EquipmentType", "Flags", "ItemUtils", "MainPlayerEntity", "MathUtils", "MpSkillParams", "NpcBattleEntity", "PlayerBattleEntity", "RogueSuit", "SkillTypes", "Suit", "AcupointBonus", "AgeBonus", "AttrConvertBonus", "AttrPicker", "Attribute", "Attributelv1", "Attributelv2", "BaseAttribute", "CaWOParryBonus", "ConsumingSpeed", "DependantBonus", "DharmaAttr", "DmgAddBySEBonus", "EmotionAttr", "EquipSkillDmgBonus", "EvilMpBonus", "FinalBonus", "GenderBonus", "HpAttr", "HungerAttr", "LuckBonus", "RageBonus", "RawBonus", "RecoverAttribute", "ResistBonus", "SDAttr", "StateBonus", "StateBonusSp", "VolatileAttrFixLimit", "VolatileAttribute", "ActionInfo", "AnimInfo", "AtkInfo", "BreatheInfo", "CounterAtkInfo", "DOTInfo", "EscapeInfo", "HitInfo", "RecordTypes", "UsePotionInfo", "LLIterator", "LLNode", "LinkedList", "Acupoint", "MeridianFactory", "BonusPassiveSkill", "PassiveSkillBase", "PassiveSkillFactory", "pcg-random", "SkHpr1181", "SkHpr1182", "SkHpr1183", "SkHpr1485", "SkHpr1790", "SkillHelper", "SkillHelperFactory", "AssasinateSkill", "BangDaYuanYuang", "Baoyulihua", "BingXinJQSkill", "ComboSkill", "CunQuan", "DugujiujianSkill", "EvilCompareSkill", "ExpContestSkill", "FatherLoveSkill", "FrogCollideSkill", "HuagongDFSkill", "JiuYinSheHunSkill", "JizijueSkill", "Kanglongyouhui", "LangjiTYSkill", "LionRoar", "LookCompRetaSkill", "LookCompareSkill", "LookCompareSkillB", "LuoXuanWanSkill", "LuoyinbinfenSkill", "ManaBurnSkill", "MpCompeteSkill", "PerishSkill", "PoZhangShi", "ReckoningSkill", "RetaliateSkill", "SacrificeSkill", "SacrificeSkillB", "SanhuanTaoyueSkill", "SeizeDragonSkill", "ShJianHBSkill", "ShizidaoSkill", "Skill", "SkillBase", "SkillFactory", "SmokeSkill", "TiaoJiaoBianChi", "XixiangSkill", "XuehualiuchuBase", "XuehualiuchuSSkill", "XuehualiuchuSkill", "YiXin2YongSkill", "YinyangjueSkill", "BangDaYYDataSkill", "DataSkill", "DataSkillFactory", "DugujiujianDataSkill", "EvilContestDataSkill", "Feat", "FrogCollideDataSkill", "JYSHDataSkill", "KanglongyouhuiSkill", "LangjiTYDataSkill", "LookContestDataSkill", "LuoXuanWanDataSkill", "LuoYinBinFenDataSkill", "MainSkill", "MpDataSkill", "PerishDataSkill", "PoZhangShiDataSkill", "QiShangQuanDataSkill", "QianKunLuanWuDataSkill", "QingTianYiZhuDataSkill", "SeizeDragonDataSkill", "XueHuaLiuChuDataSkill", "YYJDataSkill", "AddDmgExtraSpell", "CastEfSpell", "Change25SESpell", "ChangeToMpAtkSpell", "DecSpell13", "DecSpell14", "DecSpell15", "DecSpell24", "DecSpell34", "DecSpell35", "DecSpell37", "DecSpell40", "DecSpell5", "DecSpell50", "DoubleAtkSpell", "EvilBonusSpell", "HitEfSpell", "ReplaceUltSkillSpell", "RestoreHPSpell", "SEDecoratorSpellBase", "SkillAttrBonusSpell", "SkillTypeDmgSpell", "Spell", "Spell10", "Spell17", "Spell2", "Spell20", "Spell21", "Spell23", "Spell25", "Spell27", "Spell28", "Spell30", "Spell31", "Spell32", "Spell33", "Spell36", "Spell38", "Spell39", "Spell41", "Spell42", "Spell43", "Spell44", "Spell46", "Spell47", "Spell48", "Spell49", "Spell51", "Spell52", "Spell53", "Spell54", "Spell55", "Spell56", "Spell57", "Spell58", "Spell59", "Spell60", "Spell61", "Spell62", "Spell64", "Spell65", "Spell66", "Spell67", "Spell68", "Spell69", "Spell70", "Spell71", "Spell72", "Spell73", "Spell75", "Spell76", "Spell77", "Spell78", "Spell79", "Spell80", "Spell81", "Spell82", "Spell83", "Spell84", "Spell85", "Spell86", "Spell87", "Spell88", "Spell89", "Spell90", "Spell91", "Spell92", "Spell93", "Spell94", "Spell95", "Spell96", "Spell97", "Spell98", "SpellFactory", "SpellGroup", "SpellUtils", "AccThirstDecline", "Add2TriggerEf", "AddBnsEfBase", "AlwaysHitEf", "AntiRetaEffect", "Atker2VictimTrigEf", "AttackTriggerEf", "AttrAddEffect", "AttrConvertEf", "AttrCopyEf", "AttrMultEffect", "AttrPoison", "BlindEffect", "CDStepEf", "CaWOParryEf", "ChNAtkDisplayEf", "ChaosAtkEf", "CopyEf", "CounterAtkIncrease", "DOTEffectB", "DOTEffectC", "DamageOverTimeEffect", "DeathRuneState", "DisableResolveEf", "DispersableNfChBonusEf", "DmgAddBySEEf", "DotEfBase", "DoubleNAtkEf", "Ef100", "Ef101", "Ef102", "Ef103", "Ef105", "Ef110", "Ef111", "Ef112", "Ef113", "Ef114", "Ef117", "Ef118", "Ef119", "Ef120", "Ef121", "Ef122", "Ef123", "Ef124", "Ef125", "Ef126", "Ef127", "Ef128", "Ef129", "Ef130", "Ef131", "Ef132", "Ef133", "Ef134", "Ef135", "Ef136", "Ef137", "Ef138", "Ef139", "Ef140", "Ef141", "Ef142", "Ef143", "Ef144", "Ef145", "Ef146", "Ef147", "Ef148", "Ef149", "Ef150", "Ef151", "Ef152", "Ef153", "Ef154", "Ef155", "Ef156", "Ef157", "Ef158", "Ef159", "Ef160", "Ef161", "Ef163", "Ef164", "Ef165", "Ef166", "Ef167", "Ef168", "Ef169", "Ef170", "Ef171", "Ef172", "Ef173", "Ef174", "Ef175", "Ef176", "Ef177", "Ef178", "Ef179", "Ef180", "Ef181", "Ef182", "Ef183", "Ef184", "Ef185", "Ef186", "Ef187", "Ef188", "Ef189", "Ef190", "Ef191", "Ef192", "Ef193", "Ef194", "Ef195", "Ef196", "Ef197", "Ef198", "Ef199", "Ef200", "Ef201", "Ef202", "Ef203", "Ef205", "Ef206", "Ef207", "Ef208", "Ef209", "Ef210", "Ef211", "Ef212", "Ef213", "Ef214", "Ef215", "Ef216", "Ef217", "Ef218", "Ef219", "Ef220", "Ef221", "Ef222", "Ef223", "Ef224", "Ef225", "Ef226", "Ef227", "Ef228", "Ef229", "Ef230", "Ef231", "Ef232", "Ef233", "Ef234", "Ef235", "Ef236", "Ef237", "Ef238", "Ef239", "Ef240", "Ef241", "Ef242", "Ef243", "Ef244", "Ef245", "Ef246", "Ef248", "Ef249", "Ef250", "Ef252", "Ef253", "Ef256", "Ef261", "Ef262", "Ef263", "Ef264", "Ef265", "Ef266", "Ef267", "Ef268", "Ef269", "Ef271", "Ef272", "Ef273", "Ef275", "Ef277", "Ef278", "Ef280", "Ef281", "Ef282", "Ef283", "Ef284", "Ef285", "Ef286", "Ef287", "Ef288", "Ef289", "Ef290", "Ef291", "Ef292", "Ef294", "Ef295", "Ef296", "Ef297", "Ef298", "Ef299", "Ef300", "Ef304", "Ef90", "Ef91", "Ef92", "Ef93", "Ef95", "EquipDmgRdEf", "EvilMpEf", "ExtrDmgB", "ExtraDmgA", "FinalAtkBonusEf", "FinalDmgRdEf", "FistParryWeaponEf", "FlyingState", "FriendHit2OverlapEf", "FrozenEffect", "GenderAttackBuff", "HasteEffect", "HealOverTimeEf", "HealResistEf", "HgThComsumeReduce", "HitTrigExtraDmgEf", "HitTriggerEf", "Hp2MpBonusEf", "HpVampire", "ImmuneByTypeEf", "Immunity", "InitOpponentDebuff", "InvisibleEffect", "ManaShield", "MissTrigEf", "MotherStateEf", "MpDmgReflectEf", "MpHitTriggerEf", "MpRecoverOverTimeEf", "MpSkillDmgBufEf", "MpSkillImmunityEf", "MpVampire", "N70Ef", "N71StatusEf", "NerfImmunityEf", "NormalAtkIncrEf", "OneOnOneEf", "OverTimeEffect", "OverlapEffect", "ParryChIncrease", "PoisonA", "PoisonB", "PoisonBase", "RageEffect", "RebirthState", "RetaliationEffect", "RunawayState", "SEBase", "SealEffect", "SecondHandEf", "ShipoActionEf", "ShipoEf", "ShipoImmuneEf", "ShortSightedEffect", "SkillDmgByC", "SkillDmgByCForKl", "SkillHitBonusEf", "SkillLvBonusEf", "SpecificSkillAtkBuff", "SpecificSkillBonusEf", "SpecificSkillVampBuff", "StateTrigRandState", "StateTrigState", "StateVampiricEf", "StatusEffectFactory", "SummonCreatureEf", "TOAParrier", "TargetEquipDmgEf", "TrainingBonusPassive", "TrigState", "UltComplication", "UltSkillMpRdEf", "UnarmedEffect", "Victim2AtkerTrigEf", "Victim2CloseAEf2", "Victim2CloseAtkerTrigEf", "ArrayUtils", "Event", "EventBus", "WeaponTypes", "BinaryHeap", "QuadTree", "QuadTreeNode", "CustomEvent", "MessageCenter", "GIF", "GIFSprite", "LZW", "lz-string", "msgpack", "omggif", "ANode", "AStar", "Grid", "PathUtils", "GroupLoader", "ResLoader", "ResMgr", "Overlay", "PopUpMgr", "RectUtils", "AppData", "CFMgr", "GlobalData", "LangMgr", "Platform", "CFSkillVO", "CfBuffVO", "CircleTaskVO", "ConfigItemVO", "ConstVO", "DropItVO", "FeatVO", "LevelVO", "RandEqAttrVO", "GSceneMap", "MapTile", "MapTilePool", "StaticLayer", "StaticLayerPool", "AdvTrigger", "ApproachNpcTrigger", "BattleTriggerA", "BattleTriggerAOnce", "CopyTrigger", "DartTrigger", "DutyAlertTrigger", "EventTrigger", "EventTriggerFactory", "InstDgEnPortal", "LimitTaskTrigger", "MapChangeTrigger", "PortalTrigger", "PortalTriggerA", "RogueBackTrigger", "SpecialEventTrigger", "SquareTrigger", "TaskTrigger", "TransferPortalOnceTgr", "TransferPortalTrgr", "TreasuryTrigger", "BFSHelper", "NPCManager", "NpcFactory", "ObjParseHelper", "TouchHelper", "MapUtils", "Tileset", "TilesetGroup", "AdventNpc", "AreaMaster64", "BrushNpc", "BuildHouseNpc", "ChildrenNpc", "CollectNpc", "ColorMstNpc", "CopyGearNpc", "DartRobberNpc", "DeadNpc", "ElitExitNpc", "EmceeNpc", "EventNpc", "FloorNpc", "GradenNpc", "GuestNpc", "HouseWifeNpc", "HumanNpc", "IceBedNpc", "InnGuestNPC", "InnTable", "JumpPoint", "LeaderBoardObj", "MiniNPCSpecial", "MiniNpc", "MistNpc", "NPC64", "NPC65", "NPC94", "NPC95", "NPC96", "NormalNpc", "Npc", "ObjectBase", "PartnerNpc", "TouchableObj", "TreasureSO", "WareHouseNpc", "WifeNpc", "AnimationState", "Costumes", "DirectionIndicator", "MountCostumes", "PStater", "PathDrawer", "PlayerBubble", "PlayerTitle", "Runner", "TowerCostumes", "TrackPathDrawer", "BallNpc", "FashionPlayer", "InnGuest", "MhzPlayer", "Monster", "MountAvatar", "MountPlayer", "PandaPlayer", "Player", "PlayerAvatar", "PlayerBase", "SchoolHonor", "Ship", "ShopMountPlayer", "TeamShip", "TowerPlayer", "BrothelScene", "CalendarMgr", "DartCarScene", "DungeonScene", "InnScene", "MainMenuMgr", "MultiPlayerScene", "SaveVillageScene", "SceneEvent", "SchoolSquareScene", "TowerScene", "WedHouseScene", "WelcomeMarryScene", "WorldBossScene", "SoundControl", "AutoFightHelper", "BattlePanelMediator", "BattlePlayerPanel", "FSSettings", "FightToKillUI", "PanelMediatorBase", "WBBuyGodHelpUI", "WBossUIMediator", "AncientActor", "IBattleActor", "AncientAtkPlayer", "AncientBreathePlayer", "AncientEscPlayer", "AncientPlayerBase", "AncientSwitchPlayer", "AncientUseItemPlayer", "DodgeAction", "DodgeAtkAction", "DugujiujianAction", "NormalAtkAction", "ParryAction", "ParryDodgeActionBase", "PartnerPlayerAction", "ResolveAction", "SHTYAction", "SkillActionBase", "SpecialAtkAction", "TransferAction", "BreatheCtrlr", "EscCtrlr", "IPlayable", "NAtkPlayerCtrler", "PlayerCtrlerBase", "SwitchCtrlr", "UltPlayerCtrler", "UseItemCtrlr", "ActionPlayerBase", "AttackPlayer", "AttackPlayerBase", "DodgeAtkPlayer", "DodgePlayer", "DugujiujianPlayer", "EscPlayer", "NParryPlayer", "ParryCaBase", "PartnerPlayer", "ResolvePlayer", "SanHTYPlayer", "SkillPlayerBase", "SpecialCAPlayer", "SpecialParryPlayer", "TransferPlayer", "ActorDir", "ActorStates", "AtkSeriesMgr", "BattleActor", "BattleDesHelper", "BattleNumber", "BattleSkData", "BtInfoRecorder", "FSCamera", "FSPhyObj", "FightItemBtn", "ItemSelectView", "Juggler", "PShadow", "PartnerActor", "PrgInfo", "QuickUseView", "SkeletonState", "UltBtn", "UltSkSelectionPane", "Wall", "AResMgrBase", "BAResMgrFactory", "IActorResMgr", "NpcResMgr", "PlayerResMgr", "BattleSkAssembler", "ColorChanger", "AIBtPanel", "ActiveFSceneBase", "BtScPanelBase", "DanceMgr", "FSceneAncient", "FSceneAvatars", "FSceneBase", "FightScene", "FightSceneState", "IFightScene", "PveSvrBtPanel", "RTBattlePanel", "RankPanel", "ReplayPanelMediator", "RoguePanel", "SPLangHPanel", "ScrollingBg", "WatchPanelMediator", "BattleResultMediator", "FubenResultMediator", "KuafuResultMediator", "ElitRewards", "LangHRwds", "NormalMpRwds", "NormalRewards", "BeginGuideUI", "GuideMgr", "MapNavigator", "MapSystem", "MapTouchHelper", "MiniMap", "MiniMapMark", "MiniMapMgr", "MiniMapScene", "MiniPlayer", "MiniSceneEvent", "Shuntianfu", "DogMPBattleUI", "MPBattleUIBase", "MPProgressBar", "MPUIMediator", "MPlayerState", "MovGrid", "MpActorMediator", "MpBattleUtils", "MpPlayerInfo", "QTEBattleUI", "RTMPBattleUI", "RogueMPBattleUI", "SPMPBattleUI", "SelectionMark", "ShowGrid", "TowerMPBattleUI", "TransitionCover", "AOEActionBase", "AOEColAction", "AOEColActionB", "AOERowAction", "ActionBase", "ActionFactory", "AtkActionBase", "BezierCurve", "BreathAction", "ChainAtkAction", "EscAction", "MovAction", "MultiMeleeAction", "MultiRangedAtkAction", "Projectile", "STargetAtkAction", "SuicideAction", "SwitchAction", "UseItemAction", "MovNpcActor", "MpActor", "MpPartnerActor", "NpcActor", "NpcActorBase", "PlayerActor", "BubblePanel", "BubblePlotPlayer", "EnlargePlayer", "PlotFactory", "NetFail", "NetLoading", "NetWorkBtnList", "NetworkUI", "FriendCellRender", "MiniRegistrationUI", "ShowFriendInfo", "ShowReqInfo", "ShowSearchInfo", "SwornUI", "CheckRoleEquipUI", "RankCellUI", "RankMainUI", "RankRoleInfo", "BooksRender", "IllustrationUI", "OtherDetails", "RaidersGameUI", "SetRandomNpcUI", "SettingUI", "SignalCdkUI", "OnlineCellRender", "OnlineRewardUI", "RewardShowUI", "BarrageModuleUI", "ChatPKBarrageUI", "ComBgUI", "HDShopBgUI", "InnerScrollControl", "KillDeadUI", "ONHookBeginUI", "ONHookEndUI", "ONHookUI", "ONhookBgUI", "PlayCartoonUI", "PromptUI", "RoleInfoUI", "ShareAdReward", "VideoBarrageUI", "ChooseItemUI", "ChoosebagUI", "StoreSelectBox", "Alert", "Alert4", "AlertScript", "FightDialogueUI", "RewardUI", "Screenshot", "ScrollNItem", "ScrollViewNUI", "ShowMultiTalk", "TaskBubbleUI", "TextSubsituter", "UIComponent", "UISuperItem", "UISuperLayout", "UISuperScrollView", "WBDmgRank", "WBRewardUI", "BattleMgr", "BattlePlayMgr", "BulletTitleMgr", "BundleMgr", "DebugMgr", "FadeawayMgr", "GSceneMgr", "GameSettings", "LayerMgr", "LoadRoleMgr", "LocalStorageMgr", "LogOutMgr", "LoginMgr", "MsgPack", "PlantSystemMgr", "SaveDataMgr", "SnapshotMgr", "SoundMgr", "StoryDialogMgr", "TimeMgr", "UIMgr", "AncBattleRes3V3Loader", "AncBattleResLoader", "B1v1Base", "BattleState", "BossFightMgr", "ChatFightMgr", "CrossSvrFightMgr", "DogFightMgr", "DogFightSingMgr", "GroupMPBtMgr", "IBattleResLoader", "LangHMode", "LangHMpMgr", "LangHSingleMgr", "Local1v1Base", "Local1v1Mgr", "MpMgrBase", "NormalMPBattleMgr", "PveSvr1v1Mgr", "Pvp3V3Mgr", "RankMgr", "RealTimeMgr", "RogueBattleMgr", "RogueMpFightMgr", "SBattleRes3V3Loader", "SBattleResLoader", "SPMpBtMgr", "StaticFigResLoader", "TeamAssemblyFightMgr", "WulinAssemblyFightMgr", "AchieveModel", "ActiveModel", "AdModel", "BattleModel", "BrushNpcModel", "BytedanceModel", "ChangeBirthModel", "ChatVSFightModel", "ChiefDiscipleModel", "ChildrenModel", "CollectItemModel", "ColorVerModel", "CopyCollectModel", "CopyFightModel", "CopyTeamModel", "CrossServiceModel", "CustomAIModel", "DartModel", "DriverModel", "EntrustModel", "EquipWashModel", "ExaminationModel", "ExchangeModel", "ExploreEventModel", "FindGirlModel", "FishingModel", "GamblingModel", "GameSaveModel", "GameStates", "GrowthModel", "GuestModel", "HalloweenModel", "HalloweenShopModel", "HangUpModel", "HolidayActiveMoel", "HomeActiveModel", "HomePlantModel", "HouseAdventModel", "IceBedModel", "InhertEquipModel", "InnManageModel", "InstDungeonModel", "IntimacyModel", "InventoryDB", "InventoryModel", "ItemQuickUseModel", "JinmaiModel", "LogModel", "LoginModel", "MPBattleModel", "MakeUpModel", "MarryHouseModel", "MarryModel", "MasterModel", "MultiPlayerModel", "MuzhuangModel", "NetworkModel", "NewAdventureModel", "NewYearActiveModel", "NonBattleBuffModel", "NoticeModel", "NpcDeadModel", "OneUnloadModel", "PackageModel", "PartnerModel", "QTEBattleModel", "RTBattleModel", "RankModel", "RebirthModel", "RecastModel", "RecruitModel", "RoleOtherInfo", "RumorModel", "SServerFightModel", "SchoolModel", "SchoolSquareModel", "SelectSkillHelper", "ServerListModel", "SkillModel", "SkillTable", "SkillUpgradeModel", "SlotMachModel", "SnowManModel", "SpecialAdventureModel", "SpecialGoodsModel", "StealModel", "StoreModel", "SwornModel", "TalkDataModel", "TaskModel", "TaskSystemMgr", "TeamLvFightModel", "TeamModel", "TianJiWuXingModel", "TowerModel", "TrainingMpModel", "TreasureModel", "UpgradeEquipModel", "UserModel", "WMapAdvModel", "WashModel", "WedHouseModel", "WeiXinQQModel", "WifeUpdateModel", "WorldBossModel", "WorldChatModel", "MpTrainingBonus", "TimeBasedBuff", "TimeBasedBuffFactory", "CrystalItem", "EqItem", "IvItem", "PlayerInfo", "RoleBaseInfo", "SkillItem", "ActiveSingle", "ChatSocketSingle", "CrossChatSingle", "CrossSTeamSingle", "CrossServerSingle", "MountSocketSingle", "SchoolSingle", "SchoolSquareSingle", "TeamSocketSingle", "WebSocketFactory", "WebSocketModel", "WuLinAssemblySingle", "ChatPkHttp", "HttpClient", "HttpConst", "MadHttpClient", "MadHttpClientNew", "MatchWordsHttp", "Net", "NetMgr", "MaskLight", "BattleTest", "BattleTypes", "BtActionType", "CollisionGroup", "CryptoMgr", "EqUtils", "ErrorMsg", "EvName", "LayerMask", "MadConst", "MadNumber", "MadUtils", "MadUtilsTS", "SFightUtils", "SkillUtils", "SpineUtils", "SvrBattleTypes" ]);
Npc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d281b+FQ8JAt7DCTiJEIkcZ", "Npc");
var i, n = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.Npc = void 0;
var a = t("./TouchableObj"), s = t("../../gameconfigs/CFMgr"), l = t("../../models/ColorVerModel"), c = t("../../core/events/MessageCenter"), p = t("../../utils/EvName"), h = t("../../models/TaskModel"), u = t("../../mgrs/TimeMgr"), f = t("../../models/NpcDeadModel"), d = t("../../models/CopyFightModel"), g = t("../../utils/LayerMask"), m = t("../../utils/MadUtilsTS"), y = t("../../utils/MadConst"), v = t("../../models/WeiXinQQModel"), _ = t("../../gameconfigs/AppData"), S = t("../eventtriggers/EventTriggerFactory"), M = t("../../mgrs/GSceneMgr"), I = t("../../models/TaskSystemMgr"), E = t("../../gameconfigs/LangMgr"), T = t("../../models/vos/RoleBaseInfo"), b = t("../../models/WorldBossModel"), C = cc._decorator.ccclass, A = function(e) {
n(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.isBoss = !1;
t.dead = !1;
t._npcData = {
isRmd: !1
};
t.npcScale = y.madConst.NPC_SCALE;
t.spriteNode = null;
t._npcID = 0;
t.spriteFrame = null;
t.taskNode = null;
t.modelID = 0;
t.scaleCoe = 1;
t._spEfs = [];
t.state = !1;
t.bubble = null;
t.talksArr = [ [], [], [] ];
t.triggerNames = [];
return t;
}
o.prototype.setDead = function() {
this.dead = !0;
this.changeNpcModel();
};
o.prototype.testMethod = function(t) {
var e = this.spriteNode.parent.convertToNodeSpaceAR(t, this.out), o = this.spriteNode.getBoundingBox();
this.outV2.x = e.x;
this.outV2.y = e.y;
if (this.spriteFrame && this.spriteFrame.getRect().width > 10 && this.spriteFrame.getRect().height > 10) {
var i = this.spriteFrame.getOffset(), n = this.spriteFrame.getRect(), r = this.spriteFrame.getOriginalSize(), a = .5 * (r.width - n.width) + i.x, s = .5 * (r.height - n.height) + i.y;
o.x += a * this.npcScale * this.scaleCoe;
o.y += s * this.npcScale * this.scaleCoe;
o.width = n.width * this.npcScale * this.scaleCoe;
o.height = n.height * this.npcScale * this.scaleCoe;
}
return o.contains(this.outV2);
};
o.prototype.setNpcScale = function(t) {
this.spriteNode && this.spriteNode.setScale(cc.v3(t, t, 1));
this.npcScale = t;
};
o.prototype.setNpcID = function(t) {
this._npcID = t;
var e = s.getItem(this._npcID, "npc");
for (var o in e) this._npcData[o] = e[o];
};
o.prototype.setNpcData = function(t) {
for (var e in t) this._npcData[e] = t[e];
};
o.prototype.getNpcID = function() {
return this._npcID;
};
o.prototype.getNpcData = function() {
return this._npcData;
};
o.prototype.setImg = function(t) {
t.addRef();
if (cc.isValid(this.spriteNode, !0)) {
var e = this.spriteNode.getComponent(cc.Sprite);
e.trim = !1;
e.type = cc.Sprite.Type.SIMPLE;
e.sizeMode = cc.Sprite.SizeMode.RAW;
e.spriteFrame = t;
this.spriteFrame && this.spriteFrame.decRef();
this.spriteFrame = t;
this.node.width = this.spriteNode.width;
this.node.height = this.spriteNode.height;
} else t.decRef();
};
o.prototype.getImagePng = function(t) {
void 0 === t && (t = 0);
var e = "2015", o = d.CopyFightModel.killMasterNpc;
if (this._npcID > 0 && (this.isDead() || o.indexOf(Math.floor(this._npcID)) >= 0)) {
var i = s.getItem(this._npcID, "npc");
i.hasOwnProperty("sex") && 1 == i.sex ? e = "2015_1" : i.hasOwnProperty("sex") && 9 == i.sex && (e = i.ModelID + "_9");
return "npcs/" + e;
}
if (t) return v.WeiXinQQModel.isWeiXinGame() ? "npcs/" + v.WeiXinQQModel.getSpecialNpcName(t) : v.WeiXinQQModel.isBytedanceGame() ? "npcs/" + v.WeiXinQQModel.getBytedanceNpcName(t) : "npcs/" + t;
var n = s.getItem(this._npcID, "npc");
if (n) return "npcs/" + n.ModelID;
cc.error("Table npc doesn't contain id " + this._npcID);
return "npcs/1000";
};
o.prototype.changeRprsntn = function(t) {
var e = this;
if (t) {
var o = d.CopyFightModel.killMasterNpc;
this._npcID > 0 && (this.isDead() || o.indexOf(Math.floor(this._npcID)) >= 0) ? this.hideTaskTip() : this.openTaskTip();
this.modelID != t && this.beforeModelCh();
this.modelID = t;
if (!this.spriteNode) return;
var i = this.getImagePng(t), n = l.ColorVerModel.getCurrentRes();
1012 == this._npcID && cc.sys.platform == cc.sys.BYTEDANCE_GAME && (i += "_dy");
_.lang == _.L_EN && n.getInfoWithPath(i + "_en") && (i += "_en");
n.load(i, cc.SpriteFrame, function(t, o) {
if (t) cc.log(t); else {
e.state = !0;
e.setImg(o);
}
});
}
};
o.prototype.onLoad = function() {
var t = this;
this.initSpLooks();
this.spriteNode = new cc.Node();
this.spriteNode.groupIndex = this.node.groupIndex;
var e = this.spriteNode.getScale(this.out);
e.x = e.y = this.npcScale * this.scaleCoe;
this.spriteNode.setScale(e);
this.spriteNode.setAnchorPoint(.5, 0);
this.node.addChild(this.spriteNode);
this.spriteNode.setSiblingIndex(0);
this.spriteNode.addComponent(cc.Sprite);
var o = null;
this.checkDutyTaskChange();
var i = s.getItem(this._npcID, "npc");
o = 0 != this.modelID ? this.getImagePng(this.modelID) : i && i.hasOwnProperty("ModelID") ? this.getImagePng(i.ModelID) : this.getImagePng();
if (!i || 96 != i.Type) {
if (o && o.length) {
var n = l.ColorVerModel.getCurrentRes();
1012 == this._npcID && cc.sys.platform == cc.sys.BYTEDANCE_GAME && (o += "_dy");
_.lang == _.L_EN && n.getInfoWithPath(o + "_en") && (o += "_en");
if (!n.getInfoWithPath(o)) {
cc.log("=========缺少图片=========", o);
return;
}
n.load(o, cc.SpriteFrame, function(e, o) {
e ? cc.log(e) : t.state || t.setImg(o);
});
this.setChildNode();
c.MessageCenter.on(p.EvName.OPEN_BUBBLE_UI_EVENT, this.onBubbleUI, this);
}
this.openTaskTip();
this.addTalkEvt();
}
};
o.prototype.start = function() {
this.welcome();
};
o.prototype.setChildNode = function() {};
o.prototype.onBubbleUI = function(t, e) {
this.bubbleUI(e);
};
o.prototype.bubbleUI = function(e, o) {
var i = this;
void 0 === o && (o = !0);
if (this.spriteNode && this.node.active && e.fightData && e.fightData.npcID == this._npcID) {
if (this.bubble && cc.isValid(this.bubble)) {
this.bubble.getComponent("FightDialogueUI").resetWords(e);
return;
}
Promise.resolve().then(function() {
return t("../../../scripts3/gamescenes3/maputils3/MapTalkUtils");
}).then(function(t) {
t.MapTalkUtils.mapBubbleUI(i.node, e).then(function(t) {
i.bubble = t;
});
});
}
};
o.prototype.isHumanNpc = function() {
var t = this._npcData;
return 1 == t.Type || 2 == t.Type || 3 == t.Type || 4 == t.Type || 12 == t.Type || 19 == t.Type || 20 == t.Type || 28 == t.Type || 38 == t.Type;
};
o.prototype.hideTaskTip = function() {
this.taskNode && (this.taskNode.active = !1);
};
o.prototype.showTaskTip = function() {
this.taskNode && (this.taskNode.active = !0);
};
o.prototype.showNpc = function() {
this.node.active = !0;
c.MessageCenter.on(p.EvName.OPEN_BUBBLE_UI_EVENT, this.onBubbleUI, this);
};
o.prototype.hideNpc = function() {
this.node.active = !1;
c.MessageCenter.off(p.EvName.OPEN_BUBBLE_UI_EVENT, this.onBubbleUI, this);
};
o.prototype.isDead = function() {
var t = u.TimeMgr.getSTimestamp();
return f.NpcDeadModel.readNpcKillData(this._npcID) > 0 && t < f.NpcDeadModel.readNpcKillData(this._npcID);
};
o.prototype.openTaskTip = function() {
if (null == this.taskNode) {
if (!this.isDead() && h.TaskModel.getMapNpcTaskState(this._npcID) && cc.isValid(this.node, !0)) {
this.taskNode = h.TaskModel.task_Guide_tip();
m.MadUtilsTS.changeLayerFor(this.taskNode, g.LayerMask.map);
this.setSpriteFrame(this.taskNode, "ui/task/taskguide");
this.taskNode.setPosition(cc.v3(0, 195));
this.taskNode.setScale(cc.v3(this.npcScale, this.npcScale, this.npcScale));
this.node.addChild(this.taskNode);
}
} else this.showTaskTip();
};
o.prototype.checkTaskTip = function() {
if (!(this._npcID <= 0)) {
var t = d.CopyFightModel.killMasterNpc;
this.isDead() || t.indexOf(Math.floor(this._npcID)) >= 0 || !h.TaskModel.getMapNpcTaskState(this._npcID) ? this.hideTaskTip() : this.openTaskTip();
}
};
o.prototype.addTalkEvt = function() {
var t, e = this._npcData.npcTalk;
if (e && !(e.length <= 0)) {
this.triggerNames = [];
for (var o = 0; o < e.length; o++) {
var i = e[o], n = null === (t = s.getItem(i, "mapNpcTalk")) || void 0 === t ? void 0 : t.type1;
if (n) switch (n[0]) {
case 1:
var r = n[1] + ":" + n[2];
if (this.triggerNames.indexOf(r) >= 0) continue;
this.triggerNames.push(r);
var a = M.GSceneMgr.scene.getNpcById(n[1]);
if (!a) continue;
a.getPosition(this.outV2);
var l = 2 * n[2] + 1, c = S.EventTriggerFactory.getCustomETObj("approachNpc");
c.id = parseInt(this._npcID) + n[1] + n[2];
c.width = 80 * l;
c.height = 80 * l;
c.name = n[1] + ":" + n[2];
var p = this.outV2.x - c.width / 2, h = this.outV2.y - c.height / 2;
M.GSceneMgr.scene.addCostumEventTrigger(p, h, c);
this.talksArr[0].push(i);
break;

case 2:
this.talksArr[1].push(i);
break;

case 3:
this.talksArr[2].push(i);
}
}
}
};
o.prototype.alert = function(t) {
this.triggerNames.indexOf(t) < 0 || this.talksArr[0] && 0 == this.talksArr[0].length || this.checkTalkConditions(1, t.split(":"));
};
o.prototype.talkWeather = function(t) {
this.talksArr[1] && 0 == this.talksArr[1].length || this.checkTalkConditions(2, [ t ]);
};
o.prototype.welcome = function() {
this.talksArr[2] && 0 == this.talksArr[2].length || this.checkTalkConditions(3, [ M.GSceneMgr.getCurSceneID() ]);
};
o.prototype.checkTalkConditions = function(t, e) {
if (this.node.active) if (this.isDead() || b.WorldBossModel.hasEvent() && b.WorldBossModel.getBossMapID() == M.GSceneMgr.curSceneID) cc.log("Npc " + this._npcID + " is dead, can't bubble."); else {
var o = this._npcData.npcTalk;
if (o && !(o.length <= 0)) {
for (var i = [], n = {}, r = 0; r < o.length; r++) {
var a = o[r], l = s.getItem(a, "mapNpcTalk"), c = l.type1, p = !1;
if (t == c[0]) {
switch (c[0]) {
case 1:
e[0] == c[1] && e[1] == c[2] && (p = !0);
break;

case 2:
case 3:
p = !0;
}
if (p && this.randomChance(l.rate)) {
var h = l.type2.split("|"), u = h.length - 1, f = parseInt(h[u]);
0 == f && (f = u);
for (var d = 0; d < u; d++) {
I.default.checkAttribute(h[d]) && f--;
if (f <= 0) break;
}
if (f <= 0) {
var g = l.group;
if (g.length > 0) {
n[g[0]] || (n[g[0]] = {
s: null,
w: 0
});
var m = n[g[0]];
if (g[1] > m.w) {
m.w = g[1];
m.s = l.text;
}
} else i.push(l.text);
}
}
}
}
for (var d in n) i.push(n[d].s);
if (i.length > 0) {
var y = i[Math.floor(Math.random() * i.length)], v = y[Math.floor(Math.random() * y.length)];
this.bubbleUI({
str: E.getText(v).replace(/\[mapnpc\]/, T.RoleBaseInfo.userName),
type: 2,
fightData: {
npcID: this._npcID
},
time: 5
});
}
}
}
};
o.prototype.randomChance = function(t) {
var e = !1;
100 == t ? e = !0 : 100 * Math.random() < t && (e = !0);
return e;
};
o.prototype.upgradeState = function() {};
o.prototype.checkDutyTaskChange = function() {};
o.prototype.initSpLooks = function() {
var t = s.getItem(this._npcID, "npc");
if (t && t.speciallook && "0" != t.speciallook) {
var e = t.speciallook.split("|");
if (e.length > 0) for (var o = 0; o < e.length; o++) {
var i = e[o].split(",");
if (i && i.length > 1) if (5 == i[0]) this.scaleCoe = Number(i[1]); else if (6 == i[0]) {
var n = i[3] ? parseInt(i[3]) : 0, r = i[4] ? parseInt(i[4]) : 0, a = new cc.Node();
a.setAnchorPoint(.5, 0);
a.addComponent(sp.Skeleton);
a.setPosition(n, r);
this.node.addChild(a);
this.addSpineAction(a, "ui/uiSpine/mapanimation/" + i[1], this.npcScale * this.scaleCoe, i[2]);
this._spEfs.push(a);
}
}
}
};
o.prototype.clearSpEffects = function() {
for (;this._spEfs.length > 0; ) {
var t = this._spEfs.pop(), e = t.getComponent(sp.Skeleton).skeletonData;
t.destroy();
e.decRef();
}
};
o.prototype.beforeModelCh = function() {
this.clearSpEffects();
this.initSpLooks();
this.spriteNode && this.spriteNode.setScale(this.npcScale * this.scaleCoe);
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
if (this.spriteFrame) {
this.spriteFrame.decRef();
this.spriteFrame = null;
}
this._npcData = null;
c.MessageCenter.off(p.EvName.OPEN_BUBBLE_UI_EVENT, this.onBubbleUI, this);
};
return r([ C ], o);
}(a.TouchableObj);
o.Npc = A;
cc._RF.pop();
}, {
"../../../scripts3/gamescenes3/maputils3/MapTalkUtils": void 0,
"../../core/events/MessageCenter": "MessageCenter",
"../../gameconfigs/AppData": "AppData",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../mgrs/TimeMgr": "TimeMgr",
"../../models/ColorVerModel": "ColorVerModel",
"../../models/CopyFightModel": "CopyFightModel",
"../../models/NpcDeadModel": "NpcDeadModel",
"../../models/TaskModel": "TaskModel",
"../../models/TaskSystemMgr": "TaskSystemMgr",
"../../models/WeiXinQQModel": "WeiXinQQModel",
"../../models/WorldBossModel": "WorldBossModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName",
"../../utils/LayerMask": "LayerMask",
"../../utils/MadConst": "MadConst",
"../../utils/MadUtilsTS": "MadUtilsTS",
"../eventtriggers/EventTriggerFactory": "EventTriggerFactory",
"./TouchableObj": "TouchableObj"
} ],
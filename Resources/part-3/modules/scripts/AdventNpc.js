AdventNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b690bS8C2VE9qsDdKJFZE3U", "AdventNpc");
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
o.AdventNpc = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../mgrs/StoryDialogMgr"), l = t("../../models/HouseAdventModel"), c = t("../../models/NpcDeadModel"), p = t("../../utils/LayerMask"), h = t("../../utils/MadConst"), u = t("../../utils/MadUtilsTS"), f = t("./TouchableObj"), d = cc._decorator.ccclass, g = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._npcData = {
isRmd: !1
};
e.npcScale = h.madConst.NPC_SCALE;
e.spriteNode = null;
e._npcID = 0;
return e;
}
e.prototype.onLoad = function() {
this.spriteNode = new cc.Node();
this.spriteNode.groupIndex = p.LayerMask.map;
var t = this.spriteNode.getScale(this.out);
t.x = t.y = this.npcScale;
this.spriteNode.setScale(t);
this.spriteNode.setAnchorPoint(.5, 0);
this.spriteNode.addComponent(cc.Sprite);
this.node.addChild(this.spriteNode);
this.setColorSpriteFrame(this.spriteNode, "npcs/" + l.HouseAdventModel.getAdventNpcPic());
};
e.prototype.testMethod = function(t) {
var e = this.spriteNode.convertToNodeSpaceAR(t, this.out), o = this.spriteNode.getBoundingBox();
this.outV2.x = e.x;
this.outV2.y = e.y;
return o.contains(this.outV2);
};
e.prototype.setNpcScale = function(t) {
this.node.setScale(t);
};
e.prototype.updateNpcData = function(t) {
this._npcData = t;
this.updateSkillData();
};
e.prototype.reaction = function() {
var t = this, e = l.HouseAdventModel.getCurAdventID(), o = l.HouseAdventModel.getEventTypeId(), i = a.getItem(e, "house_trigger"), n = l.HouseAdventModel.judgeEventTimeState(), r = l.HouseAdventModel.checkDialogId(n ? i.dialogout : i.dialogend);
switch (o) {
case 2:
n ? s.default.addDialogEvent(r, 0, function() {
l.HouseAdventModel.reqFinishAdventEvent(0, 0);
}) : s.default.addDialogEvent(r, 0, function() {
l.HouseAdventModel.onLogicBattle(0, t._npcData);
});
break;

case 3:
n ? s.default.addDialogEvent(r, 0, function() {
l.HouseAdventModel.reqFinishAdventEvent(0, 0);
}) : l.HouseAdventModel.reqGetShopData();
break;

case 4:
var c = l.HouseAdventModel.checkDialogId(i.dialogend);
s.default.addDialogEvent(c, 0, null, function() {
l.HouseAdventModel.onLogicBattle(1, t._npcData);
}, function() {
var t = l.HouseAdventModel.checkDialogId(i.dialogout);
s.default.addDialogEvent(t, 0, function() {
l.HouseAdventModel.reqFinishAdventEvent(2, 0);
});
});
break;

case 5:
if (n) {
var p = l.HouseAdventModel.checkDialogId(i.dialogend);
s.default.addDialogEvent(p, 0, function() {
l.HouseAdventModel.reqFinishAdventEvent(0, 0);
});
} else {
var h = i.dialog2;
if (h.length) {
var u = Math.floor(Math.random() * h.length);
s.default.addDialogEvent(h[u], 0);
}
}
}
};
e.prototype.updateSkillData = function() {
this._npcData.skillID2Level = u.MadUtilsTS.getNpcSkLvDic(this._npcData);
var t = c.NpcDeadModel.getNpcDeadNum(this._npcID);
for (var e in this._npcData.skillID2Level) 3 != a.getItem(e, "skill").Type1 && (this._npcData.skillID2Level[e] = Math.min(this._npcData.skillID2Level[e] + 10 * t, 999));
var o = 10 * t;
this._npcData.jineng[1] += o;
this._npcData.jineng[1] > 999 && (this._npcData.jineng[1] = 999);
this._npcData.qinggong[1] += o;
this._npcData.qinggong[1] > 999 && (this._npcData.qinggong[1] = 999);
this._npcData.neigong[1] += o;
this._npcData.neigong[1] > 999 && (this._npcData.neigong[1] = 999);
this._npcData.fistSkill[1] += o;
this._npcData.fistSkill[1] > 999 && (this._npcData.fistSkill[1] = 999);
this._npcData.exp *= 1 + .1 * t;
this._npcData.exp = Math.floor(this._npcData.exp);
this._npcData.bili += t;
this._npcData.shenfa += t;
this._npcData.gengu += t;
this._npcData.wuxing += t;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this._npcData = null;
};
return r([ d ], e);
}(f.TouchableObj);
o.AdventNpc = g;
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../../models/HouseAdventModel": "HouseAdventModel",
"../../models/NpcDeadModel": "NpcDeadModel",
"../../utils/LayerMask": "LayerMask",
"../../utils/MadConst": "MadConst",
"../../utils/MadUtilsTS": "MadUtilsTS",
"./TouchableObj": "TouchableObj"
} ],
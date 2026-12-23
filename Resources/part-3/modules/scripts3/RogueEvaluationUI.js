RogueEvaluationUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3e8ddVzysdCH6whBP6rw0nG", "RogueEvaluationUI");
var i, s = this && this.__extends || (i = function(t, e) {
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RogueEvaluationUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../model3/RogueModel"), h = t("../../../scripts/mgrs/GSceneMgr"), u = t("../../mgrs3/RogueMgr"), d = t("../../../scripts/mgrs/BundleMgr"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/RogueEvaluationUI";
e.bg = null;
e.skeleton = null;
e.title = null;
e.bossLayout = null;
e.roundNum = null;
e.bossName = null;
e.enemyNum = null;
e.skillNum = null;
e.collectNum = null;
e.consumNum = null;
e.difficulty = null;
e.numItem = null;
e.experienceNum = null;
e.judge = null;
e.btnGet = null;
e.picPath = "ui/rogue/";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.numItem.removeFromParent(!1);
this.roundNum = this.getPathByNode("bg/bossLayout/roundNum").getComponent(cc.RichText);
this.bossName = this.getPathByNode("bg/bossLayout/bossName").getComponent(cc.Label);
this.enemyNum = this.getPathByNode("bg/enemyNum").getComponent(cc.RichText);
this.skillNum = this.getPathByNode("bg/skillNum").getComponent(cc.RichText);
this.collectNum = this.getPathByNode("bg/collectNum").getComponent(cc.RichText);
this.consumNum = this.getPathByNode("bg/consumNum").getComponent(cc.RichText);
this.difficulty = this.getPathByNode("bg/difficulty").getComponent(cc.Label);
this.addButtonListen(this.btnGet, this, this.onClickGet);
var e = l.RogueModel.endData, o = c.getItem(e.levelId, "rogue_level");
this.setSpriteFrame(this.bg, "ui/rogue/entrance" + o.pic.toString());
var i = "ui/uiSpine/rogue/entrance" + o.pic;
if (d.default.common.getInfoWithPath(i)) {
this.setSkeletonData(this.skeleton, i, "atk01");
this.skeleton.active = !0;
} else this.skeleton.active = !1;
var s = e.win ? "title_success" : "title_fail";
this.setSpriteFrame(this.title, this.picPath + s);
this.bossLayout.active = e.finalBoosId > 0;
if (this.bossLayout.active) {
this.setNum1(this.roundNum, 6003386, e.bossTurn);
var n = c.getItem(e.finalBoosId, "npc");
this.bossName.string = p.getText(n.NpcName);
}
this.setNum1(this.enemyNum, 6003387, e.fightCount);
this.setNum1(this.skillNum, 6003388, e.skillCount);
this.setNum1(this.collectNum, 6003389, e.treasureCount);
this.setNum1(this.consumNum, 6003390, e.useCoins);
this.setNum2(this.experienceNum, e.score);
this.difficulty.string = p.getText(6003398).replace(/\[1\]/g, p.getText(o.chapter));
this.setSpriteFrame(this.judge, this.picPath + "judge" + e.evaluateLevel.toString());
};
e.prototype.setNum1 = function(t, e, o) {
t.string = p.getText(e).replace(/\[1\]/g, o.toString());
};
e.prototype.setNum2 = function(t, e) {
t.removeAllChildren();
for (var o = e.toString().split(""), i = 0; i < o.length; i++) {
var s = cc.instantiate(this.numItem);
this.setSpriteFrame(s, this.picPath + "s_" + o[i]);
t.addChild(s);
}
};
e.prototype.onClickGet = function() {
h.GSceneMgr.mode == h.GSceneMgr.modeMap.rogue && u.RogueMgr.leave();
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.numItem.destroy();
};
n([ f(cc.Node) ], e.prototype, "bg", void 0);
n([ f(cc.Node) ], e.prototype, "skeleton", void 0);
n([ f(cc.Node) ], e.prototype, "title", void 0);
n([ f(cc.Node) ], e.prototype, "bossLayout", void 0);
n([ f(cc.Node) ], e.prototype, "numItem", void 0);
n([ f(cc.Node) ], e.prototype, "experienceNum", void 0);
n([ f(cc.Node) ], e.prototype, "judge", void 0);
n([ f(cc.Node) ], e.prototype, "btnGet", void 0);
return n([ m ], e);
}(a.UIComponent);
o.RogueEvaluationUI = y;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../mgrs3/RogueMgr": "RogueMgr",
"../../model3/RogueModel": "RogueModel"
} ],
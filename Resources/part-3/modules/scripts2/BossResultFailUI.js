BossResultFailUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "df361v0pp5G07cD0tdHXQp2", "BossResultFailUI");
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
o.BossResultFailUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/models/CopyFightModel"), h = t("../../../../scripts/mgrs/BundleMgr"), d = t("../../../../scripts/mgrs/LayerMgr"), u = cc._decorator, g = u.ccclass, f = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.description = null;
e.btRound = null;
e.opponentName = null;
e.dmgLabel = null;
e.npcID = 0;
e.win = !1;
e.esc = !1;
e.result = null;
e.resolve = null;
e.battleInfo = {};
e.bossImg = null;
e.standNodeAy = [];
e.bossNodeAy = [];
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.node.once(cc.Node.EventType.TOUCH_END, function(t) {
t.stopPropagation();
e.resolve && e.resolve(e.win);
l.PopUpMgr.removePopUp(e.node);
}, this);
};
e.prototype.setResultData = function(t, e) {
void 0 === e && (e = []);
this.battleInfo = t;
this.win = t.win;
this.setShowResult();
};
e.prototype.setShowResult = function() {
var t = c.getItem(this.battleInfo.npcID, "npc"), e = this.battleInfo;
this.btRound.string = e.rounds;
this.dmgLabel.string = e.dmgPct + "%";
this.opponentName.string = a.getText(t.NpcName);
this.showFailPicture();
};
e.prototype.failChangeStrongth = function() {};
e.prototype.showFailPicture = function() {
var t = this.battleInfo.npcID, e = c.getItem(t, "settlement");
if (2 == e.type) {
this.bossImg.active = !1;
this.showSpecialFailPic(this.battleInfo.formationId);
} else {
var o = "copy_fail_" + e.boss;
if (1 == e.type) {
o = "copy_fail_" + e.boss + "_0";
var i = e.parameter, s = this.battleInfo.restrictedItems;
for (var n in s) if (i.indexOf(parseInt(n)) >= 0) {
o = "copy_fail_" + e.boss + "_1";
break;
}
}
this.bossImg.active = !0;
this.setSpriteFrame(this.bossImg, "ui/BattleResult/FUBENlose/boss/" + o);
}
var r = 0;
for (var a in this.battleInfo.players) r++;
if (2 != e.type) for (var l = 0; l < r; l++) this.setSpriteFrame(this.standNodeAy[l], "ui/BattleResult/FUBENlose/boss/" + e.player1 + "_0" + Math.floor(l + 1).toString());
};
e.prototype.showSpecialFailPic = function(t) {
if (0 != t) {
for (var e = [], o = c.getItem(t, "fightarray").array_a, i = 0; i < o.length; i++) o[i] > 0 && e.push(o[i]);
for (var s = 0; s < 5; s++) {
var n = 13022 + Number(s);
e.indexOf(n) >= 0 ? this.bossNodeAy[s].active = !0 : this.bossNodeAy[s].active = !1;
}
}
};
e.prototype.onOpenHurtCallBack = function() {
p.CopyFightModel.openBossHurtUI(this.opponentName.string);
};
e.prototype.onStrongClick = function() {
h.default.prefabs.load("network/settingUI/RaidersGameUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
l.PopUpMgr.addPopUp(o, d.LayerMgr.topLayer, 1, !0);
});
};
n([ f(cc.Label) ], e.prototype, "description", void 0);
n([ f(cc.Label) ], e.prototype, "btRound", void 0);
n([ f(cc.Label) ], e.prototype, "opponentName", void 0);
n([ f(cc.Label) ], e.prototype, "dmgLabel", void 0);
n([ f(cc.Node) ], e.prototype, "bossImg", void 0);
n([ f(cc.Node) ], e.prototype, "standNodeAy", void 0);
n([ f(cc.Node) ], e.prototype, "bossNodeAy", void 0);
return n([ g ], e);
}(r.UIComponent);
o.BossResultFailUI = m;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/CopyFightModel": void 0
} ],
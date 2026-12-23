GoodEvilMainNode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "27c5fO7KbBGC6DvdrFKV38x", "GoodEvilMainNode");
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
o.GoodEvilMainNode = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../model3/GoodEvilModel"), l = t("../../../../scripts/core/events/MessageCenter"), h = t("../../../../scripts/utils/EvName"), u = t("../../../gamescenes3/maputils3/GoodEvilUtil"), d = t("../../../mgrs3/GoodEvilMgr"), g = t("../../../../scripts/mgrs/TimeMgr"), m = cc._decorator, f = m.ccclass, y = m.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btnBgs = Array();
e.btnLabel1 = null;
e.btnLabel2 = null;
e.hateTip = null;
e.targetNode = null;
e.targetContent = null;
e.targetItem = null;
e.btnChange = null;
e.changeLabel = null;
e.changeMask = null;
e.hateBook = null;
e.hateContent = null;
e.hateItem = null;
e.myScore = null;
e.index = 1;
e.lastShowWordTime = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.targetItem.removeFromParent(!1);
this.hateItem.removeFromParent(!1);
this.btnLabel1 = this.getPathByNode("btn1/btnBg1/btnLabel1").getComponent(cc.Label);
this.btnLabel2 = this.getPathByNode("btn2/btnBg2/btnLabel2").getComponent(cc.Label);
this.changeLabel = this.getPathByNode("targetNode/btnChange/Background/changeLabel").getComponent(cc.Label);
this.myScore = this.getPathByNode("myScore").getComponent(cc.Label);
this.addButtonListen(this.btnChange, this, this.onClickChange);
this.refreshBtnBgs();
this.btnLabel1.string = a.getText(c.RoleBaseInfo.goodEvilCamp == c.RoleBaseInfo.goodCamp ? 6000595 : 6000524);
this.btnLabel2.string = a.getText(c.RoleBaseInfo.goodEvilCamp == c.RoleBaseInfo.goodCamp ? 6000729 : 6000526);
this.loadTargetItems();
this.myScore.string = p.GoodEvilModel.myScore.toString();
};
e.prototype.refreshBtnBgs = function() {
this.setSpriteFrameName(this.btnBgs[0], "ui/ge/ge1_UI", u.GoodEvilUtil.getTitleBgName(c.RoleBaseInfo.goodEvilCamp, 1 == this.index));
this.setSpriteFrameName(this.btnBgs[1], "ui/ge/ge1_UI", u.GoodEvilUtil.getTitleBgName(c.RoleBaseInfo.goodEvilCamp, 2 == this.index));
var t = 3 == this.index ? "note_2" : "note_1";
this.setSpriteFrameName(this.btnBgs[2], "ui/ge/ge1_UI", t);
this.hateTip.active = p.GoodEvilModel.isHaveNewHate;
};
e.prototype.onClickChange = function() {
1 == this.index ? p.GoodEvilModel.refreshPlayerData() : 2 == this.index && p.GoodEvilModel.refreshNpcData();
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.GOOD_EVIL_GET_PLAYER_DATA, this.refreshPlayer, this);
l.MessageCenter.on(h.EvName.GOOD_EVIL_GET_HATE_DATA, this.refreshHate, this);
l.MessageCenter.on(h.EvName.GOOD_EVIL_GET_NPC_DATA, this.refreshNpc, this);
l.MessageCenter.on(h.EvName.GOOD_EVIL_REFRESH_MAIN, this.onCheckFail, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.GOOD_EVIL_GET_PLAYER_DATA, this.refreshPlayer, this);
l.MessageCenter.off(h.EvName.GOOD_EVIL_GET_HATE_DATA, this.refreshHate, this);
l.MessageCenter.off(h.EvName.GOOD_EVIL_GET_NPC_DATA, this.refreshNpc, this);
l.MessageCenter.off(h.EvName.GOOD_EVIL_REFRESH_MAIN, this.onCheckFail, this);
};
e.prototype.onCheckFail = function(t, e) {
1 == e ? this.refreshPlayer() : 2 == e && (p.GoodEvilModel.isHaveHate ? this.refreshHate() : this.refreshPlayer());
};
e.prototype.refreshNpc = function() {
this.index = 2;
this.refresh();
};
e.prototype.refreshPlayer = function() {
this.index = 1;
this.refresh();
};
e.prototype.refreshHate = function() {
if (p.GoodEvilModel.isHaveHate) {
this.index = 3;
this.refresh();
}
};
e.prototype.loadTargetItems = function() {
this.targetContent.removeAllChildren();
for (var t = 1 == this.index ? p.GoodEvilModel.playerTargets : p.GoodEvilModel.npcTargets, e = 0; e < t.length; e++) {
var o = cc.instantiate(this.targetItem);
o.getComponent("GoodEvilTargetItem").setData(u.GoodEvilUtil.getTargetData(this.index, e));
this.targetContent.addChild(o);
}
};
e.prototype.loadHateItems = function() {
this.hateContent.removeAllChildren();
for (var t = 0; t < p.GoodEvilModel.hateTargets.length; t++) {
var e = cc.instantiate(this.hateItem);
e.getComponent("GoodEvilHateItem").setData(t);
this.hateContent.addChild(e);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.targetItem.destroy();
this.hateItem.destroy();
};
e.prototype.loadItems = function() {
1 == this.index || 2 == this.index ? this.loadTargetItems() : 3 == this.index && this.loadHateItems();
};
e.prototype.refresh = function() {
this.refreshBtnBgs();
this.targetNode.active = 1 == this.index || 2 == this.index;
this.hateBook.active = 3 == this.index;
this.loadItems();
};
e.prototype.onClickBtn = function(t, e) {
var o = parseInt(e);
if (this.index != o) if (2 != o || p.GoodEvilModel.npcTargets) {
if (3 == o) {
if (!p.GoodEvilModel.isHaveHate) {
if (g.TimeMgr.getSTimestamp() - this.lastShowWordTime < 1e3) return;
this.lastShowWordTime = g.TimeMgr.getSTimestamp();
d.GoodEvilMgr.showScreenWord(a.getText(6000730));
return;
}
if (!p.GoodEvilModel.hateTargets) {
p.GoodEvilModel.getHateData();
return;
}
}
this.index = o;
this.refresh();
} else p.GoodEvilModel.getNpcData();
};
e.prototype.update = function() {
var t = g.TimeMgr.getSTimestamp() - p.GoodEvilModel.lastRefreshTime, e = t <= 5e3;
this.changeMask.active = e;
var o = "";
e && (o = Math.ceil((5e3 - t) / 1e3).toString());
this.changeLabel.string = a.getText(6000536) + o;
};
n([ y([ cc.Node ]) ], e.prototype, "btnBgs", void 0);
n([ y(cc.Node) ], e.prototype, "hateTip", void 0);
n([ y(cc.Node) ], e.prototype, "targetNode", void 0);
n([ y(cc.Node) ], e.prototype, "targetContent", void 0);
n([ y(cc.Node) ], e.prototype, "targetItem", void 0);
n([ y(cc.Node) ], e.prototype, "btnChange", void 0);
n([ y(cc.Node) ], e.prototype, "changeMask", void 0);
n([ y(cc.Node) ], e.prototype, "hateBook", void 0);
n([ y(cc.Node) ], e.prototype, "hateContent", void 0);
n([ y(cc.Node) ], e.prototype, "hateItem", void 0);
return n([ f ], e);
}(r.UIComponent);
o.GoodEvilMainNode = v;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../gamescenes3/maputils3/GoodEvilUtil": "GoodEvilUtil",
"../../../mgrs3/GoodEvilMgr": "GoodEvilMgr",
"../../../model3/GoodEvilModel": "GoodEvilModel"
} ],
DollUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7e2f4I1lV1Fwbv8NrI7GN0L", "DollUI");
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
o.DollUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/gui/uicomponents/Alert"), h = t("../../../../scripts/gui/uicomponents/UIComponent"), u = t("../../../../scripts/mgrs/LayerMgr"), d = t("../../../../scripts/mgrs/SoundMgr"), g = t("../../../../scripts/utils/EvName"), m = t("../../../model3/DollModel"), f = cc._decorator, y = f.ccclass, v = (f.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/dollUI";
e.items = [];
e.itemSprites = [];
e.catchItems = {};
e.catchIndexIds = [];
e.bg = null;
e.gearHand = null;
e.gear = null;
e.idle = !0;
e.ready2Close = !1;
e.requestingStr = !1;
e.radius = 30;
e.rage = 0;
e.gearType = 0;
e.lockScene = null;
e.gearbtn = [];
e.gearLabel = [];
e.tips = null;
e.reset = null;
e.resetLabel = null;
e.coinLabel = null;
e.rewardLabel = null;
e.close = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
cc.director.getCollisionManager().enabled = !0;
d.SoundMgr.playMusic("jinglebells", !0);
this.tips = this.getPathByNode("doll/closeNode/tanhao");
this.addButtonListen(this.tips, this, this.onTipsBtn);
this.close = this.getPathByNode("doll/closeNode/close");
this.addButtonListen(this.close, this, this.onCloseBtn);
this.reset = this.getPathByNode("doll/closeNode/dollGearType/reset");
this.addButtonListen(this.reset, this, this.onResetCallBack);
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("doll/closeNode/dollGearType/gear" + (e + 1)), i = this.getPathByNode("doll/closeNode/dollGearType/gear" + (e + 1) + "/label");
this.addButtonListen(o, this, this.onSelectHandCallBack, e + 1);
this.gearbtn.push(o);
this.gearLabel.push(i);
}
this.coinLabel = this.getPathByNode("doll/closeNode/coin/coinLabel");
this.rewardLabel = this.getPathByNode("doll/closeNode/reward/rewardLabel");
this.resetLabel = this.getPathByNode("doll/closeNode/dollGearType/reset/label");
this.bg = this.getPathByNode("doll/bg");
this.gearHand = this.getPathByNode("doll/dollGear");
this.gear = this.gearHand.addComponent("DollGrear");
this.lockScene = this.getPathByNode("lockScene");
this.lockScene.active = !1;
};
e.prototype.start = function() {
var t = this;
this.itemSprites = [];
this.node.on(cc.Node.EventType.TOUCH_END, function() {
if (t.ready2Close) {
r.MessageCenter.dispatch(g.EvName.CHANGE_BGM);
a.PopUpMgr.removePopUp(t.node);
} else 0 == t.gear.state && (0 == t.gearType ? m.DollModel.getCurItemNum(8117) > 0 ? t.startCatch() : l.default.show(p.getText("7900")) : 0 != t.gearType && t.startCatch());
}, this);
this.items = m.DollModel.items;
this.addItems();
this.updateValue();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(g.EvName.CATCH_DOLL_EVENT, this.catchDollEvent, this);
r.MessageCenter.on(g.EvName.UPDATE_DOLL_EVENT, this.updateDollEvent, this);
r.MessageCenter.on(g.EvName.UPDATE_DOLL_VALUE, this.updateDollValue, this);
r.MessageCenter.on(g.EvName.CATCH_DOLL_ROAD, this.catchDollDoad, this);
r.MessageCenter.on(g.EvName.CATCH_DOLL_LOCK, this.catchDollLock, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(g.EvName.CATCH_DOLL_EVENT, this.catchDollEvent, this);
r.MessageCenter.off(g.EvName.UPDATE_DOLL_EVENT, this.updateDollEvent, this);
r.MessageCenter.off(g.EvName.UPDATE_DOLL_VALUE, this.updateDollValue, this);
r.MessageCenter.off(g.EvName.CATCH_DOLL_ROAD, this.catchDollDoad, this);
r.MessageCenter.off(g.EvName.CATCH_DOLL_LOCK, this.catchDollLock, this);
};
e.prototype.catchDollDoad = function(t, e) {
if (100 == e.tag) {
d.SoundMgr.stopEffects();
this.gear.unstretch();
}
};
e.prototype.catchDollLock = function(t, e) {
this.lockScene.active = e.lockData;
};
e.prototype.onTipsBtn = function() {
cc.assetManager.getBundle("dollBundle").load("prefabs/dollTipsUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
a.PopUpMgr.addPopUp(o, u.LayerMgr.topLayer, a.Modal.Translucent, !0);
var i = o.addComponent("DollTips");
i || (i = o.getComponent("DollTips"));
i.setContent(p.getText("7896"));
});
};
e.prototype.onCloseBtn = function() {
r.MessageCenter.dispatch(g.EvName.CHANGE_BGM);
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.catchDollEvent = function(t, e) {
if (e) {
e.sort(function(t, e) {
return e - t;
});
for (var o = 0; o < e.length; o++) {
this.bg.removeChild(this.itemSprites[e[o]]);
this.itemSprites.splice(e[o], 1);
this.items.splice(e[o], 1);
}
} else for (o = 0; o < this.itemSprites.length; o++) this.itemSprites[o].active = !0;
this.updateValue();
this.requestingStr = !1;
this.lockScene.active = !1;
};
e.prototype.updateDollEvent = function() {
this.items = m.DollModel.items;
this.addItems();
this.updateValue();
this.requestingStr = !1;
this.lockScene.active = !1;
};
e.prototype.onResetCallBack = function() {
var t = this;
0 == m.DollModel.getTimes() ? c.getConstByID("325") - m.DollModel.buyRefreshTimes > 0 ? l.default.show(p.getText("7865").replace(/\[1\]/, c.getConstByID("325") - m.DollModel.buyRefreshTimes) + "\n\n\n" + p.getText("7866").replace(/\[1\]/, c.getConstByID("324")), [ {
flag: 0,
name: p.getText("634")
}, {
flag: 1,
name: p.getText("333")
} ], function(t) {
0 == t && m.DollModel.reqBuyUFORefreshTimes();
}, p.getText("7864")) : l.default.show(p.getText("7353")) : l.default.show(p.getText("7885"), [ {
flag: 0,
name: p.getText("634")
}, {
flag: 1,
name: p.getText("333")
} ], function(e) {
if (0 == e) {
m.DollModel.useUFOrefresh();
t.requestingStr = !0;
}
}, p.getText("7884"));
};
e.prototype.checkItemsQuality = function(t) {
for (var e = 0; e < this.items.length; e++) if (this.items[e].quality == t) return !0;
return !1;
};
e.prototype.onSelectHandCallBack = function(t) {
var e = this, o = t.node.tag1;
if (0 == this.gearType) if (m.DollModel.getCurItemNum(1 == o ? 8119 : 8120) > 0) if (this.items.length < 5) l.default.show(p.getText("7861"), [ {
flag: 0,
name: p.getText("634")
}, {
flag: 1,
name: p.getText("333")
} ], function(t) {
if (0 == t) {
e.gearType = o;
e.gear.changeHand(e.gearType);
e.setSpriteFrame(e.gearbtn[o - 1], "resource/reset_hook", !0, null, cc.assetManager.getBundle("dollBundle"));
e.gearLabel[o - 1].active = !1;
}
}); else if (this.checkItemsQuality(4)) {
this.gearType = o;
this.gear.changeHand(this.gearType);
this.setSpriteFrame(this.gearbtn[o - 1], "resource/reset_hook", !0, null, cc.assetManager.getBundle("dollBundle"));
this.gearLabel[o - 1].active = !1;
} else l.default.show(p.getText("7862"), [ {
flag: 0,
name: p.getText("634")
}, {
flag: 1,
name: p.getText("333")
} ], function(t) {
if (0 == t) {
e.gearType = o;
e.gear.changeHand(e.gearType);
e.setSpriteFrame(e.gearbtn[o - 1], "resource/reset_hook", !0, null, cc.assetManager.getBundle("dollBundle"));
e.gearLabel[o - 1].active = !1;
}
}); else l.default.show(p.getText("7900")); else if (0 != this.gearType) if (this.gearType == o) {
this.gearType = 0;
this.gear.changeHand(this.gearType);
this.setSpriteFrame(this.gearbtn[o - 1], "resource/item_hook_" + o, !0, null, cc.assetManager.getBundle("dollBundle"));
this.gearLabel[o - 1].active = !0;
} else if (m.DollModel.getCurItemNum(1 == o ? 8119 : 8120) > 0) {
this.setSpriteFrame(this.gearbtn[1 == o ? 1 : 0], "resource/item_hook_" + (1 == o ? 2 : 1), !0, null, cc.assetManager.getBundle("dollBundle"));
this.gearLabel[1 == o ? 1 : 0].active = !0;
this.gearType = o;
this.gear.changeHand(this.gearType);
this.setSpriteFrame(this.gearbtn[o - 1], "resource/reset_hook", !0, null, cc.assetManager.getBundle("dollBundle"));
this.gearLabel[o - 1].active = !1;
} else l.default.show(p.getText("7900"));
};
e.prototype.updateDollValue = function() {
this.updateValue();
};
e.prototype.updateValue = function() {
this.coinLabel.getComponent(cc.Label).string = "x" + m.DollModel.getCurItemNum(8117);
this.rewardLabel.getComponent(cc.Label).string = "x" + m.DollModel.getCurItemNum(8118);
this.resetLabel.getComponent(cc.Label).string = "x" + m.DollModel.getTimes();
this.gearLabel[0].getComponent(cc.Label).string = "x" + m.DollModel.getCurItemNum(8119);
this.gearLabel[1].getComponent(cc.Label).string = "x" + m.DollModel.getCurItemNum(8120);
};
e.prototype.resetGear = function() {
this.gear.changeHand(0);
for (var t = 0; t < 2; t++) this.setSpriteFrame(this.gearbtn[t], "resource/item_hook_" + (t + 1), !0, null, cc.assetManager.getBundle("dollBundle"));
this.gearType = 0;
this.gearLabel[0].active = !0;
this.gearLabel[1].active = !0;
};
e.prototype.rangeCatch = function(t, e, o) {
for (var i = 0; i < this.itemSprites.length; i++) if (1 == this.itemSprites[i].active) {
var s = this.itemSprites[i].getPosition();
if (Math.pow(t.x - s.x, 2) + Math.pow(t.y - s.y, 2) < Math.pow(e, 2)) {
this.itemSprites[i].active = !1;
this.runMoveAni(t, i);
if (--o <= 0) return;
}
}
};
e.prototype.runMoveAni = function(t, e) {
var o = this, i = e;
cc.tween(this.itemSprites[i]).to(.1, {
position: cc.v3(.1, t, 0)
}).call(function() {
o.itemSprites[i].active = !1;
o.gear.catchBag(o.items[i], o.gearType);
o.catchItems[o.items[i].itemId] ? o.catchItems[o.items[i].itemId]++ : o.catchItems[o.items[i].itemId] = 1;
o.catchIndexIds.push(i);
}).start();
};
e.prototype.update = function(t) {
if (!this.requestingStr) {
this.gear.updateStick(t);
for (var e = this.bg.getContentSize(), o = 0; o < this.itemSprites.length; o++) if (1 == this.itemSprites[o].active) {
var i = this.itemSprites[o].x;
if ((i += this.items[o].speed * t) < 60 - e.width / 2) {
i = 60 - e.width / 2;
this.items[o].speed = Math.abs(this.items[o].speed);
} else if (i > e.width / 2 - 60) {
i = e.width / 2 - 60;
this.items[o].speed = -Math.abs(this.items[o].speed);
}
this.itemSprites[o].x = i;
}
if (!this.idle) if (4 == this.gear.state) {
m.DollModel.reqRewardUFO(this.catchItems, this.catchIndexIds, this.gearType);
this.requestingStr = !0;
this.resetGear();
this.gear.state = 0;
this.idle = !0;
} else if (1 == this.gear.state) {
var s = this.gear.getHandPos();
if (this.gear.limit > 0) for (o = 0; o < this.itemSprites.length; o++) if (1 == this.itemSprites[o].active) {
var n = this.itemSprites[o].getPosition();
if (Math.pow(s.x - n.x, 2) + Math.pow(s.y - n.y, 2) < Math.pow(this.radius + this.items[o].radius, 2) && s.y > n.y) {
this.itemSprites[o].active = !1;
this.gear.catchBag(this.items[o], this.gearType);
this.catchItems[this.items[o].itemId] ? this.catchItems[this.items[o].itemId]++ : this.catchItems[this.items[o].itemId] = 1;
this.catchIndexIds.push(o);
if (2 == this.gearType) {
this.rangeCatch(s, 150, 3);
this.requestingStr = !0;
var r = this;
this.gear.playDrawAni(function() {
r.requestingStr = !1;
});
}
if (this.gear.limit <= 0) {
d.SoundMgr.stopEffects();
d.SoundMgr.playEffect("wawaji_gouzhong", !1);
break;
}
d.SoundMgr.playEffect("wawaji_gouzhong", !1);
}
}
}
}
};
e.prototype.startCatch = function() {
this.catchIndexIds = [];
this.catchItems = {};
this.gear.stretch(1 == this.gearType ? 5 : 1);
this.idle = !1;
d.SoundMgr.playEffect("wawaji_chugou", !1);
};
e.prototype.addItems = function() {
this.bg.getContentSize();
var t = 0;
for (t = 0; t < this.itemSprites.length; t++) this.bg.removeChild(this.itemSprites[t]);
this.itemSprites = [];
for (t = 0; t < this.items.length; t++) {
var e = new cc.Node();
e.addComponent(cc.Sprite);
this.setSpriteFrame(e, "resource/Reward_Lv_" + this.items[t].quality, !0, null, cc.assetManager.getBundle("dollBundle"));
e.setPosition(this.items[t].pos.x, this.items[t].pos.y + 150);
e.scale = this.items[t].scale / 100;
this.bg.addChild(e);
this.itemSprites.push(e);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
cc.assetManager.getBundle("dollBundle").release("prefabs/dollUI", cc.Prefab);
};
return n([ y ], e);
}(h.UIComponent));
o.DollUI = v;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/DollModel": "DollModel"
} ],
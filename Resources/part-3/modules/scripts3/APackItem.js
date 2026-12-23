APackItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "dbc4fBge0pCBpl/ZX+JCJeP", "APackItem");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/gameconfigs/AppData"), l = t("../../model3/AchievementModel"), h = t("../../../scripts/utils/EvName"), u = t("./APGroupUI"), d = t("../../../scripts/mgrs/BundleMgr"), g = t("../../../scripts/core/ui/mgrs/PopUpMgr"), m = t("../../../scripts/mgrs/LayerMgr"), f = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.sv = null;
e.content = null;
e.titleLabel = null;
e.prgLabel = null;
e.desLabel = null;
e.items = [];
e.frameTemplate = null;
e.bako = null;
e.final = null;
e.boxAnim = null;
e.suitId = 0;
e.curNum = 0;
e._startX = 0;
e._scrollS = 0;
e._pSc = null;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("sv/view/content");
this.titleLabel = this.getPathByNode("title").getComponent(cc.Label);
this.prgLabel = this.getPathByNode("pct").getComponent(cc.Label);
this.desLabel = this.getPathByNode("des").getComponent(cc.Label);
this.bako = this.getPathByNode("bako");
this.final = this.getPathByNode("end");
this.addButtonListen(this.bako, this, this.onClickBox);
this.sv = this.getPathByNode("sv");
this.sv.on(cc.Node.EventType.TOUCH_START, function() {
e._startX = e.content.x;
e._scrollS = u.ScrollState.BEGAN;
}, this, !0);
var o = new cc.Component.EventHandler();
o.target = this.node;
o.component = "APackItem";
o.handler = "onScrollRightEvt";
o.customEventData = "";
this.sv.getComponent(cc.ScrollView).scrollEvents.push(o);
this.setSpriteFrameName(this.final, "ui/achievements/achievements" + ("en" == p.lang ? "_en" : ""), "complete");
};
e.prototype.showItem = function(t, e, o) {
this.suitId = t;
this._pSc = o;
this.frameTemplate = e[0];
this.curNum = this.getCurNum();
this.showFrameList();
this.showBase();
};
e.prototype.callRefresh = function(t) {
this.curNum = this.getCurNum();
if (this.suitId != t) {
this.suitId = t;
this.showFrameList();
}
this.showBase();
};
e.prototype.showFrameList = function() {
var t = a.getItem(this.suitId, "achieve_suit");
if (t) {
if (this.items.length > t.achieve.length) for (var e = t.achieve.length; e < this.items.length; e++) this._pSc.putBackItem(this.items[e]);
for (e = 0; e < t.achieve.length; e++) {
var o = void 0;
if (e < this.items.length) o = this.items[e]; else {
o = this._pSc.getFrameItem();
this.items.push(o);
this.content.addChild(o);
}
o.getComponent("AchievementSuitFrame").initView(t.achieve[e]);
}
} else this.recycleNodes();
this.content.getComponent(cc.Layout).updateLayout();
if (this.content.width < this.content.parent.width) {
var i = this.content.parent.width / 2 - this.content.width / 2;
this.content.setPosition(i, 0);
}
};
e.prototype.recycleNodes = function() {
for (var t = 0; t < this.items.length; t++) this._pSc.putBackItem(this.items[t]);
this.items.length = 0;
};
e.prototype.showBase = function() {
var t = 0, e = l.AchievementModel.suitIds, o = a.getItem(this.suitId, "achieve_suit");
if (o) for (var i = 0; i < o.achieve.length; i++) l.AchievementModel.checkAchieved(o.achieve[i]) && t++;
this.titleLabel.string = o ? c.getText(o.name) : "";
this.desLabel.string = o ? c.getText(o.describe) : "";
this.prgLabel.string = "(" + t + "/" + this.curNum + ")";
var s = t >= this.curNum, n = !!e[this.suitId] && e[this.suitId].includes(this.curNum), r = !!o && o.order[0] >= 0;
this.changeSpriteMaterial(this.bako, !s);
this.bako.angle = 0;
if (s && !n) {
if (!this.boxAnim) {
var p = cc.tween().by(.05, {
angle: 10
}).by(.1, {
angle: -20
}).by(.1, {
angle: 20
}).by(.1, {
angle: -20
}).by(.05, {
angle: 10
}).delay(1);
this.boxAnim = cc.tween(this.bako).repeatForever(p).start();
}
} else if (this.boxAnim) {
this.boxAnim.stop();
this.boxAnim = null;
}
this.final.active = n && r;
};
e.prototype.onScrollRightEvt = function(t, e) {
var o = cc.ScrollView.EventType;
if (e == o.SCROLLING) {
if (this._scrollS == u.ScrollState.BEGAN && Math.abs(this._startX - this.content.x) > 5) {
this.node.dispatchEvent(new cc.Event(h.EvName.SCROLL_HORIZONTAL, !0));
this._scrollS = u.ScrollState.SCROLL;
}
} else if (e == o.TOUCH_UP || e == o.BOUNCE_RIGHT || e == o.BOUNCE_LEFT) {
this.node.dispatchEvent(new cc.Event(h.EvName.SCROLL_ENDED, !0));
this._scrollS = u.ScrollState.RELEASE;
} else if (e == o.SCROLL_ENDED) {
this._scrollS != u.ScrollState.RELEASE && this.node.dispatchEvent(new cc.Event(h.EvName.SCROLL_ENDED, !0));
this._scrollS = u.ScrollState.STOP;
}
};
e.prototype.stopScroll = function() {
this.sv.getComponent(cc.ScrollView).enabled = !1;
};
e.prototype.resumeScroll = function() {
this.sv.getComponent(cc.ScrollView).enabled = !0;
};
e.prototype.getCurNum = function() {
var t = 0, e = l.AchievementModel.suitIds[this.suitId], o = a.getItem(this.suitId, "achieve_suit");
if (o) for (var i = o.reward.split("&"), s = 0; s < i.length; s++) {
var n = parseInt(i[s].split("|")[0]);
t = n;
if (!e || !e.includes(n)) break;
}
return t;
};
e.prototype.onClickBox = function() {
var t = this;
d.default.prefabs.load("network/achievement/AchievementTakarabako", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), s = i.addComponent("AchievementTakarabako");
g.PopUpMgr.addPopUp(i, m.LayerMgr.popUpLayer, 1, !0);
s.setSuitData(t.suitId, t.curNum);
});
};
return n([ f ], e);
}(r.UIComponent);
o.default = y;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/AchievementModel": "AchievementModel",
"./APGroupUI": "APGroupUI"
} ],
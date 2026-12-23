StoreMenuItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "01326ItbBVOTLprMTaJ4sQb", "StoreMenuItem");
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
o.StoreMenuItem = void 0;
var r = t("../../../scripts/mgrs/TimeMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/models/InventoryDB"), p = t("../../../scripts/gameconfigs/AppData"), h = t("../../../scripts/models/StoreModel"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.menusBtn = [];
e.sps = [];
e.lbTimes = [];
e.endTimes = {};
e.idx = 0;
e.callBack = null;
e.callBack1 = null;
e.tips = [];
e.timeLimits = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 1; e < 3; e++) {
var o = this.getPathByNode("menu" + e);
o.active = !1;
this.menusBtn.push(o);
var i = this.getPathByNode("menu" + e + "/Sprite");
this.sps.push(i);
var s = this.getPathByNode("menu" + e + "/countdown");
this.lbTimes.push(s);
var n = this.getPathByNode("menu" + e + "/Spritetip");
this.tips.push(n);
this.timeLimits.push(this.getPathByNode("menu" + e + "/timelimit"));
}
};
e.prototype.start = function() {
var t = 2 * this.idx, e = 1, o = this.data.length;
t + 1 < this.data.length && (e = 2);
for (var i = h.StoreModel.shopListEndTime, s = 0; s < e; s++) {
var n = 2 * this.idx + s;
this.menusBtn[s].active = !0;
this.addButtonListen(this.menusBtn[s], this, this.onClick, t + s, 350);
var r = this.data[t + s].shopPic;
r = r;
"tw" == p.lang && (r += "_tw");
this.setSpriteFrame(this.sps[s], r, !0, n == o - 1 ? this.callBack1 : null, cc.assetManager.getBundle("store"));
var c = this.data[t + s].activeId, l = a.getItem(c, "active");
l && (this.endTimes[c] = l.endtime);
i.hasOwnProperty(c) && 1 == i[c][1] ? this.tips[s].active = !0 : this.tips[s].active = !1;
}
};
e.prototype.setData = function(t, e, o, i) {
this.data = t;
this.idx = e;
this.callBack = o;
this.callBack1 = i;
};
e.prototype.onClick = function(t) {
var e = t.node.tag1;
this.callBack && this.callBack(this.data[e]);
};
e.prototype.update = function() {
var t = 2 * this.idx, e = 1;
t + 1 < this.data.length && (e = 2);
for (var o = r.TimeMgr.getSTimestamp(), i = h.StoreModel.shopListEndTime, s = 0; s < e; s++) {
var n = this.data[t + s].activeId;
if (1 == this.data[t + s].showTime && this.endTimes[n] && this.endTimes[n] >= o) {
var a = (this.endTimes[n] - o) / 1e3;
this.lbTimes[s].active = !0;
this.lbTimes[s].getComponent(cc.Label).string = l.InventoryDB.getDayDurationTime(a);
} else if (i.hasOwnProperty(n) && i[n][0] > o) {
var c = (i[n][0] - o) / 1e3;
this.lbTimes[s].active = !0;
this.lbTimes[s].getComponent(cc.Label).string = l.InventoryDB.getDayDurationTime(c);
} else this.lbTimes[s].active = !1;
7 == this.data[t + s].shopType && i.hasOwnProperty(n) && i[n][0] > o ? this.timeLimits[s].active = !0 : this.timeLimits[s].active = !1;
}
};
return n([ d ], e);
}(c.UIComponent);
o.StoreMenuItem = u;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/models/StoreModel": void 0
} ],
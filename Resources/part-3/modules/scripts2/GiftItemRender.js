GiftItemRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e981bSglr5DZIdN+VQmrbqS", "GiftItemRender");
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
}, r = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(s, n) {
function r(t) {
try {
c(i.next(t));
} catch (t) {
n(t);
}
}
function a(t) {
try {
c(i.throw(t));
} catch (t) {
n(t);
}
}
function c(t) {
t.done ? s(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(r, a);
var e;
}
c((i = i.apply(t, e || [])).next());
});
}, a = this && this.__generator || function(t, e) {
var o, i, s, n, r = {
label: 0,
sent: function() {
if (1 & s[0]) throw s[1];
return s[1];
},
trys: [],
ops: []
};
return n = {
next: a(0),
throw: a(1),
return: a(2)
}, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
return this;
}), n;
function a(t) {
return function(e) {
return c([ t, e ]);
};
}
function c(n) {
if (o) throw new TypeError("Generator is already executing.");
for (;r; ) try {
if (o = 1, i && (s = 2 & n[0] ? i.return : n[0] ? i.throw || ((s = i.return) && s.call(i), 
0) : i.next) && !(s = s.call(i, n[1])).done) return s;
(i = 0, s) && (n = [ 2 & n[0], s.value ]);
switch (n[0]) {
case 0:
case 1:
s = n;
break;

case 4:
r.label++;
return {
value: n[1],
done: !1
};

case 5:
r.label++;
i = n[1];
n = [ 0 ];
continue;

case 7:
n = r.ops.pop();
r.trys.pop();
continue;

default:
if (!(s = r.trys, s = s.length > 0 && s[s.length - 1]) && (6 === n[0] || 2 === n[0])) {
r = 0;
continue;
}
if (3 === n[0] && (!s || n[1] > s[0] && n[1] < s[3])) {
r.label = n[1];
break;
}
if (6 === n[0] && r.label < s[1]) {
r.label = s[1];
s = n;
break;
}
if (s && r.label < s[2]) {
r.label = s[2];
r.ops.push(n);
break;
}
s[2] && r.ops.pop();
r.trys.pop();
continue;
}
n = e.call(t, r);
} catch (t) {
n = [ 6, t ];
i = 0;
} finally {
o = s = 0;
}
if (5 & n[0]) throw n[1];
return {
value: n[0] ? n[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.GiftItemRender = void 0;
var c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/models/RumorModel"), h = t("../../../scripts/mgrs/TimeMgr"), d = t("../../../scripts/models/ActiveModel"), u = t("./GiftCellRender"), g = cc._decorator, f = g.ccclass, m = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.list = null;
e.itemRender = null;
e.itemData = null;
e.btnLabel = null;
e.btn = null;
e.mask = null;
e.moreIcon = null;
e.btnMask = null;
e.lockTimeLabel = null;
e.cdTime = 0;
e.lockBuy = !1;
e.index = 0;
e.remove = null;
e._gener = null;
e.cellDatas = [];
e.cellIndex = 0;
e.fx = 0;
e.fy = 0;
e.increment = cc.v2(0, 0);
e.verRolling = !1;
e.view = null;
e.listview = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.list = this.getPathByNode("view/content");
this.btnLabel = this.getPathByNode("label_1/get2");
this.btn = this.getPathByNode("label_1");
this.addButtonListen(this.btn, this, this.onTapSelect);
this.mask = this.getPathByNode("mask");
this.lockTimeLabel = this.getPathByNode("mask/lockTime");
this.moreIcon = this.getPathByNode("drop_down_2");
this.itemRender = this.getPathByNode("view/content/Item");
this.itemRender.addComponent(u.GiftCellRender);
this.mask.active = !1;
this.node.show = this.show.bind(this);
this.node.on("scrolling", this.scrollEndedEvent, this);
};
e.prototype.start = function() {};
e.prototype.scrollEndedEvent = function() {
var t = this.getPathByNode("view");
this.list.position.x <= -170 + t.width - this.list.width ? this.moreIcon.active = !1 : this.moreIcon.active = !0;
};
e.prototype.onRemove = function() {
this.remove && this.remove(this.index);
};
e.prototype.showUI = function() {
return r(this, void 0, void 0, function() {
var t, e, o, i, s;
return a(this, function(n) {
switch (n.label) {
case 0:
this.mask.active = !1;
this.btnLabel.active = !0;
this.btn.active = !0;
this.moreIcon.active = !1;
this.btn.getComponent(cc.Button).interactable = !0;
if (1 == this.itemData.s) this.btnLabel.getComponent(cc.Label).string = c.getText(0 == this.itemData.p ? "7398" : "593"); else if (2 == this.itemData.s) {
this.btn.getComponent(cc.Button).interactable = !1;
this.btnLabel.getComponent(cc.Label).string = c.getText("791");
} else if (3 == this.itemData.s) {
this.btn.active = !1;
this.mask.active = !0;
this.cdTime = this.itemData.d;
this.lockTimeLabel.getComponent(cc.Label).string = c.getText(7567) + this.getActiveTimeStr(this.cdTime);
} else this.btnLabel.getComponent(cc.Label).string = c.getText(this.itemData.n) + "\n   " + c.getText(7327);
this.node.getComponent(cc.ScrollView).stopAutoScroll();
this.node.getComponent(cc.ScrollView).scrollToLeft();
this.cellDatas = [];
t = this.itemData.a;
for (e in t) this.cellDatas.push({
key: parseInt(e),
data: t[e]
});
this.cellIndex = 0;
for (o = 0; o < this.list.children.length; o++) if (o < this.cellDatas.length) {
i = this.list.children[o].getComponent(u.GiftCellRender);
this.list.children[o].active = !0;
i.setData(this.cellDatas[o].key, this.cellDatas[o].data);
this.cellIndex++;
} else this.list.children[o].active = !1;
return this.cellDatas.length - this.cellIndex > 0 ? [ 4, this.executePreFrame(this._getGenerator(this.cellDatas.length - this.cellIndex), 1) ] : [ 3, 2 ];

case 1:
n.sent();
return [ 3, 3 ];

case 2:
s = this.list.parent.width;
this.list.getComponent(cc.Layout).updateLayout();
this.moreIcon.active = this.list.getContentSize().width > s;
n.label = 3;

case 3:
return [ 2 ];
}
});
});
};
e.prototype.show = function(t, e, o) {
this.itemData = t;
this.remove = o;
this.index = e;
this.showUI();
};
e.prototype.getActiveTimeStr = function(t) {
var e = h.TimeMgr.getSTimestamp();
if (t >= e) {
var o = t - e, i = Math.floor(o / 864e5);
return 0 == i ? p.RumorModel.showSecondTime((o - 864e5 * i) / 1e3) : i.toString() + c.getText(3784) + p.RumorModel.showSecondTime((o - 864e5 * i) / 1e3);
}
return "";
};
e.prototype.setItem = function(t) {
this.itemRender = t;
};
e.prototype.setData = function(t) {
this.itemData = t;
};
e.prototype.checkBuyId = function(t) {
if (this.lockBuy && t.indexOf(parseInt(this.itemData.id)) >= 0) {
this.itemData.s = 1;
this.btnLabel.getComponent(cc.Label).string = c.getText(0 == this.itemData.p ? "7398" : "593");
this.lockBuy = !1;
return !0;
}
this.lockBuy = !1;
return !1;
};
e.prototype.onTapSelect = function() {
if (1 == this.itemData.s) {
d.ActiveModel.reqNewRolePayReward(this.itemData.id);
this.itemData.s = 2;
this.btn.getComponent(cc.Button).interactable = !1;
this.btnLabel.getComponent(cc.Label).string = c.getText("791");
} else if (0 == this.itemData.s) {
this.lockBuy = !0;
d.ActiveModel.reqNewRoleGetPayData(this.itemData.id, c.getText(this.itemData.n));
}
};
e.prototype._initItemPrefab = function() {
var t = cc.instantiate(this.itemRender), e = t.getComponent(u.GiftCellRender);
t.setPosition(cc.v2(0, 0));
t.active = !0;
this.list.addChild(t);
e.setData(this.cellDatas[this.cellIndex].key, this.cellDatas[this.cellIndex].data);
this.cellIndex++;
};
e.prototype._getGenerator = function(t) {
var e, o;
return a(this, function(i) {
switch (i.label) {
case 0:
e = 0;
i.label = 1;

case 1:
return e < t ? [ 4, this._initItemPrefab() ] : [ 3, 4 ];

case 2:
i.sent();
i.label = 3;

case 3:
e++;
return [ 3, 1 ];

case 4:
o = this.list.parent.width;
this.list.getComponent(cc.Layout).updateLayout();
this.moreIcon.active = this.list.getContentSize().width > o;
return [ 2 ];
}
});
};
e.prototype.executePreFrame = function(t, e) {
var o = this;
return new Promise(function(i) {
var s = t, n = function() {
for (var t = new Date().getTime(), r = s.next(); ;r = s.next()) {
if (null == r || r.done) {
i(!0);
return;
}
if (new Date().getTime() - t > e) {
o.scheduleOnce(function() {
n();
});
return;
}
}
};
n();
});
};
e.prototype.update = function() {
if (this.cdTime > 0) if (this.cdTime - h.TimeMgr.getSTimestamp() > 0) this.lockTimeLabel.getComponent(cc.Label).string = c.getText(7567) + this.getActiveTimeStr(this.itemData.d); else {
this.cdTime = 0;
this.lockTimeLabel.active = !1;
}
};
return n([ f ], e);
}(l.UIComponent));
o.GiftItemRender = m;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/ActiveModel": void 0,
"../../../scripts/models/RumorModel": void 0,
"./GiftCellRender": "GiftCellRender"
} ],
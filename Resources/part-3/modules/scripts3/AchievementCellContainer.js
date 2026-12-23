AchievementCellContainer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "eb026Y0j4xLfKC4uj6v17mj", "AchievementCellContainer");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = cc._decorator.ccclass, c = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.ps = [];
e.items = new Array(4);
e.params = new Array(4);
e.aItem = null;
e.iItem = null;
e._finishSpr = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 0; e < 4; e++) this.ps.push(this.getPathByNode("p_" + e));
};
e.prototype.showItem = function(t, e, o, i) {
var s = this;
this.aItem = e;
this.iItem = i;
var n = function(t, e, o, n) {
var r = s.items[n] ? s.items[n] : cc.instantiate(o), a = s.ps[n];
s.items[n] = r;
var c = r.getComponent(e);
c || (c = r.addComponent(e));
r.parent || a.addChild(r);
r.setPosition(0, 0);
c.initView(t, i);
};
if (Array.isArray(t) ? this.params[0] > 0 : this.params[1] >= 0) for (var r = 0; r < this.ps.length; r++) {
this.ps[r].destroyAllChildren();
this.items[r] = null;
this.params[r] = 0;
}
if (Array.isArray(t)) for (r = 1; r < this.ps.length; r++) if (t[r - 1]) {
this.params[r] = t[r - 1];
n(t[r - 1], "AchievementFrame", o, r);
} else {
this.params[r] = 0;
this.ps[r].destroyAllChildren();
this.items[r] = null;
} else {
this.params[0] = t;
if (t > 0) n(t, "AchievementCell", e, 0); else {
this.ps[0].destroyAllChildren();
this._finishSpr = new cc.Node();
this._finishSpr.addComponent(cc.Sprite);
this.ps[0].addChild(this._finishSpr);
this.setSpriteFrameName(this._finishSpr, "ui/achievements/achievements", "tobe");
}
}
};
e.prototype.callRefresh = function(t) {
var e;
if (Array.isArray(t)) for (var o = 0; o < this.ps.length; o++) {
var i = t[o], s = null === (e = this.items[o + 1]) || void 0 === e ? void 0 : e.getComponent("AchievementFrame");
this.params[o + 1] == i ? null == s || s.initView(i, this.iItem) : null == s || s.updateShow(i);
this.params[o + 1] = i;
} else {
i = t;
if (this.params[0] == i) (s = this.items[0].getComponent("AchievementCell")).initView(i, this.iItem); else if (0 == i) {
this.ps[0].destroyAllChildren();
this._finishSpr = new cc.Node();
this._finishSpr.addComponent(cc.Sprite);
this.ps[0].addChild(this._finishSpr);
this.setSpriteFrameName(this._finishSpr, "ui/achievements/achievements", "tobe");
} else {
this.params[0] = i;
var n = cc.instantiate(this.aItem), r = this.items[0];
this.items[0] = n;
var a = n.addComponent("AchievementCell");
this.ps[0].addChild(n);
n.setSiblingIndex(0);
n.setPosition(0, 0);
n.opacity = 60;
a.initView(i, this.iItem);
a.setPageTouchable(!1);
cc.tween(r).to(.4, {
x: this.node.parent.width
}).start();
cc.tween(n).to(.4, {
opacity: 255
}).start();
this.scheduleOnce(function() {
r.removeFromParent();
r.destroy();
a.setPageTouchable(!0);
}, .4);
}
}
};
return n([ a ], e);
}(r.UIComponent);
o.default = c;
cc._RF.pop();
}, {
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],
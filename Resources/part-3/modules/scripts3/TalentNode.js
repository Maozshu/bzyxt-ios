TalentNode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6c5186+5/1EqpbRpQea8QOw", "TalentNode");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = cc._decorator, p = c.ccclass, l = (c.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.title = null;
e.lvLabel = null;
e.ps = null;
e.selected = !1;
e.lv = 0;
e.parentSc = null;
e._state = -1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bg = this.getPathByNode("bg");
this.ps = this.getPathByNode("particlesystem");
this.title = this.getPathByNode("name");
this.lvLabel = this.getPathByNode("lv");
};
e.prototype.setData = function(t, e, o) {
this.data = t;
this.parentSc = o;
this.changeLv(e);
};
e.prototype.updateIcon = function() {
var t = "ui/rogue/", e = this.data.pic;
t += e && "0" != e ? e : "talent";
switch (this._state) {
case 1:
t += "_open";
break;

case 2:
t += "_full";
break;

default:
t += "_lock";
}
this.setSpriteFrame(this.bg, t);
};
e.prototype.changeLv = function(t) {
void 0 === t ? t = this.lv : this.lv = t;
"0" == this.data.pic ? this.lvLabel.getComponent(cc.Label).string = "" + t : this.lvLabel.active = !1;
this.setState(this.parentSc.curFloor < this.data.floor ? 0 : this.upgradable ? 1 : 2);
this.ps.active = this.upgradable && this.selected;
this.title.getComponent(cc.Label).string = a.getText(this.data.name) + "(" + this.lv + "/" + this.data.maxlv + ")";
};
e.prototype.onSelected = function(t) {
this.selected = t;
t ? cc.tween(this.bg).to(.1, {
scale: 1.3
}).start() : this.bg.setScale(1);
this.ps.active = this.upgradable && this.selected;
};
Object.defineProperty(e.prototype, "upgradable", {
get: function() {
return this.lv < this.data.maxlv;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "floor", {
get: function() {
return this.data && this.data.hasOwnProperty("floor") ? this.data.floor : 0;
},
enumerable: !1,
configurable: !0
});
e.prototype.setState = function(t, e) {
void 0 === e && (e = !1);
if (e || this._state != t) {
this._state = t;
this.updateIcon();
}
};
return n([ p ], e);
}(r.UIComponent));
o.default = l;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],
SpecialWeather: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6e1083U/MFKY4LSBYH1+FyE", "SpecialWeather");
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
o.SpecialWeather = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/mgrs/TimeMgr"), l = cc._decorator, p = l.ccclass, h = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.weatherSprite = null;
e.desLabel = null;
return e;
}
e.prototype.setData = function(t, e) {
var o = r.getCfItem(t.h, "gametime"), i = a.getText(o.name), s = new Date(c.TimeMgr.getSTimestamp());
s.setTime(t.start);
i += "(" + this.getTimeStr(s.getHours(), s.getMinutes());
s.setTime(t.start + 18e5);
i += "~" + this.getTimeStr(s.getHours(), s.getMinutes()) + ")";
var n = r.getCfItem(t.w, "weather");
this.desLabel.string = i + "    " + a.getText(n.name);
this.weatherSprite.spriteFrame = e.getSpriteFrame("weather_" + t.w);
};
e.prototype.getTimeStr = function(t, e) {
return (t >= 10 ? t.toString() : "0" + t.toString()) + ":" + (e > 10 ? e.toString() : "0" + e.toString());
};
n([ h(cc.Sprite) ], e.prototype, "weatherSprite", void 0);
n([ h(cc.Label) ], e.prototype, "desLabel", void 0);
return n([ p ], e);
}(cc.Component);
o.SpecialWeather = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0
} ],
WeatherPage: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "791563z8zBB87uOUy6drPz8", "WeatherPage");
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
o.WeatherPage = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/battlesystem/pcg-random"), l = t("../../../scripts/mgrs/TimeMgr"), p = t("../../../scripts/models/vos/RoleBaseInfo"), h = cc._decorator, d = h.ccclass, u = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.areaLabel = null;
e.weatherLabel = null;
e.weatherSprite = null;
e.tip = null;
e.specialWeathers = [];
e.curWeather = 0;
e.mapID = 0;
return e;
}
e.prototype.setData = function(t, e) {
this.mapID = t[0];
var o = t[1], i = r.getItem(t[0], "map"), s = i.area, n = .001 * l.TimeMgr.getSTimestamp(), h = Math.floor(n / 1800);
n = 1800 * h;
for (var d = 0; d < 48; ++d) {
var u = h + d, g = n + 1800 * d, f = u + p.RoleBaseInfo.roleID, m = Math.floor(g / 1800) % 12 + 1, v = this.hasSpWeather(m, o);
if (v || 0 === d) {
var y = g - 1800 * (f - p.RoleBaseInfo.roleID), I = r.getItem(m, "gametime"), b = 1e3 * g, C = b >= I.begintime && b <= I.endtime ? "festival" : "weather", _ = 0;
if ("0" != I[C + s]) {
var M = I[C + s], B = new c(f + s);
t = M.split("|");
t: for (var N = 0; N < t.length; ++N) {
var S = t[N].split(","), T = 100 * B.number();
cc.log(T);
if (T < parseInt(S[1])) {
var L = r.getItem(S[0], "weather");
_ = parseInt(S[0]);
if (0 == d) {
y >= L.time && (_ = 0);
this.curWeather = _;
}
v && _ == v && this.specialWeathers.push({
h: m,
w: _,
start: 18e5 * u
});
break t;
}
}
}
}
}
this.weatherSprite.spriteFrame = e.getSpriteFrame("weather_" + this.curWeather);
L = r.getItem(this.curWeather, "weather");
this.weatherLabel.string = a.getText(L.name);
this.areaLabel.string = a.getText(i.WeatherDescribe[0]);
this.tip.active = this.specialWeathers.length > 0;
};
e.prototype.hasSpWeather = function(t, e) {
for (var o = 0; o < e.length; ++o) {
var i = e[o].split(",");
if (parseInt(i[0]) == t) return parseInt(i[1]);
}
return 0;
};
n([ u(cc.Label) ], e.prototype, "areaLabel", void 0);
n([ u(cc.Label) ], e.prototype, "weatherLabel", void 0);
n([ u(cc.Sprite) ], e.prototype, "weatherSprite", void 0);
n([ u(cc.Node) ], e.prototype, "tip", void 0);
return n([ d ], e);
}(cc.Component);
o.WeatherPage = g;
cc._RF.pop();
}, {
"../../../scripts/battlesystem/pcg-random": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],
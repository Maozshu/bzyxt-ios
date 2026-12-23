CalendarMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6adb5UQaSxI4blcD7mAWjCf", "CalendarMgr");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.CalendarMgr = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../battlesystem/pcg-random"), l = t("../../mgrs/TimeMgr"), c = t("../../models/vos/RoleBaseInfo"), p = t("../../mgrs/BundleMgr"), h = t("./MainMenuMgr"), u = t("../GSceneMap"), f = t("../../core/events/MessageCenter"), d = t("../../utils/EvName"), g = t("../../mgrs/SoundMgr"), m = cc._decorator, y = m.ccclass, v = m.property, _ = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.scene = null;
e.menuMgr = null;
e.maskSp = null;
e.duration = 0;
e.seedBase = 0;
e.time = 0;
e.wPath = "";
return e;
}
o = e;
e.prototype.start = function() {
this.setupHour();
this.setupWeather();
};
e.prototype.setupHour = function() {
var t = .001 * l.TimeMgr.getSTimestamp();
this.seedBase = Math.floor(t / 1800) + c.RoleBaseInfo.roleID;
o.curHour = Math.floor(t / 1800) % 12 + 1;
this.time = t - 1800 * (this.seedBase - c.RoleBaseInfo.roleID);
this.menuMgr.setHour(o.curHour);
};
e.prototype.setupWeather = function(t) {
var e = this;
void 0 === t && (t = -1);
var i = o.weather;
this.clearWeather();
var n = a.getItem(o.curHour, "gametime"), r = a.getItem(this.scene.id, "map"), c = l.TimeMgr.getSTimestamp(), h = c >= n.begintime && c <= n.endtime ? "festival" : "weather";
if (r.area && "0" != n[h + r.area]) for (var u = n[h + r.area], g = new s(this.seedBase + r.area), m = u.split("|"), y = 0; y < m.length; ++y) {
var v = m[y].split(",");
if (100 * g.number() < parseInt(v[1])) {
var _ = a.getItem(v[0], "weather");
if (this.time <= _.time - 60) {
o.weather = parseInt(v[0]);
this.duration = _.time;
break;
}
}
}
i != o.weather && f.MessageCenter.dispatch(d.EvName.PARTNER_EVENT, 4);
t >= 0 && t != o.weather && f.MessageCenter.dispatch(d.EvName.WEATHER_CHANGE_EVENT, o.weather);
if (o.weather && cc.isValid(this.scene, !0) && cc.isValid(this.scene.weatherLayer, !0)) {
var S = new cc.Node("");
S.setAnchorPoint(cc.v2(.5, .5));
var M = S.addComponent(sp.Skeleton);
M.premultipliedAlpha = !1;
this.scene.weatherLayer.addChild(S);
var I = a.getItem(o.weather, "weather");
cc.isValid(this.maskSp, !0) && ({
feng: 0,
leiyutian: 1,
xiaxuetian: 0,
yutian: 1,
liuxingyu: 0,
wutian: 0
}[I.txname] && r.outdoor ? this.maskSp.active = !0 : this.maskSp.active = !1);
this.wPath = "";
I.txname && "0" != I.txname && (this.wPath = {
feng: "ui/uiSpine/weather/wind/feng",
leiyutian: "ui/uiSpine/weather/thunder/leiyutian",
xiaxuetian: "ui/uiSpine/weather/snow/xiaxuetian",
yutian: "ui/uiSpine/weather/rain/yutian",
liuxingyu: "ui/uiSpine/weather/meteor/liuxingyu",
wutian: "ui/uiSpine/weather/fog/wutian"
}[I.txname]);
p.default.common.load(this.wPath, sp.SkeletonData, function(t, o) {
if (t) cc.log(t); else if (cc.isValid(e.scene, !0) && cc.isValid(e.scene.weatherLayer, !0)) {
M.skeletonData = o;
M.setAnimation(0, r.outdoor ? "atk01" : "atk02", !0);
M.setEventListener(e.onFrameEvent);
}
});
}
};
e.prototype.onFrameEvent = function(t, e) {
var o = e.data.name, i = o.indexOf("_");
"sfx" == o.substring(0, i) && g.SoundMgr.playEffect(o.substring(i + 1));
};
e.prototype.clearWeather = function() {
o.weather = 0;
if (cc.isValid(this.scene, !0) && cc.isValid(this.scene.weatherLayer, !0)) {
this.scene.weatherLayer.removeAllChildren();
cc.isValid(this.maskSp, !0) && (this.maskSp.active = !1);
}
"" != this.wPath && p.default.common.release(this.wPath, sp.SkeletonData);
};
e.prototype.onDestroy = function() {
"" != this.wPath && p.default.common.release(this.wPath, sp.SkeletonData);
};
e.prototype.update = function(t) {
if (cc.isValid(this.scene, !0) && cc.isValid(this.scene.weatherLayer, !0)) {
this.time += t;
var e = o.weather;
o.weather && this.time >= this.duration - 60 && this.clearWeather();
if (this.time >= 1800) {
this.setupHour();
this.setupWeather(e);
}
}
};
var o;
e.curHour = 0;
e.weather = 0;
r([ v(u.GSceneMap) ], e.prototype, "scene", void 0);
r([ v(h.MainMenuMgr) ], e.prototype, "menuMgr", void 0);
r([ v(cc.Node) ], e.prototype, "maskSp", void 0);
return o = r([ y ], e);
}(cc.Component);
o.CalendarMgr = _;
cc._RF.pop();
}, {
"../../battlesystem/pcg-random": "pcg-random",
"../../core/events/MessageCenter": "MessageCenter",
"../../gameconfigs/CFMgr": "CFMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/SoundMgr": "SoundMgr",
"../../mgrs/TimeMgr": "TimeMgr",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName",
"../GSceneMap": "GSceneMap",
"./MainMenuMgr": "MainMenuMgr"
} ],
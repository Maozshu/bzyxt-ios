WeatherForcastPanel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "cef1dZaSfFGXL5wusmFK+gB", "WeatherForcastPanel");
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
o.WeatherForcastPanel = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/Alert"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/gameconfigs/CFMgr"), h = cc._decorator, d = h.ccclass, u = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.container = null;
e.itemTemplate = null;
e.content = null;
e.specialWeatherContainer = null;
e.weatherLabel = null;
e.description = null;
e.areaName = null;
e.content1 = null;
e.imageSet = null;
e.toggleList = [];
e.prefabName = "noticeboard/WeatherForcastPanel";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate.removeFromParent(!1);
this.specialWeatherContainer.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
this.specialWeatherContainer.destroy();
};
e.prototype.start = function() {
this.weatherLabel.node.active = !1;
this.toggleList = [];
var t = p.getTable("map"), e = [];
for (var o in t) "0" != t[o].weather && e.push(o);
e.sort(function(t, e) {
return t < e ? -1 : t > e ? 1 : 0;
});
this.content.removeAllChildren();
for (var i = [], s = 0; s < e.length; ++s) {
var n = e[s], r = t[n].weather.split("|");
i.push([ n, r ]);
}
var a = [];
for (s = 0; s < Math.ceil(i.length / 3); s++) {
var c = 3 * s + 1, l = 3 * s + 2;
(r = []).push(i[3 * s]);
c < i.length && r.push(i[c]);
l < i.length && r.push(i[l]);
a.push(r);
}
for (s = 0; s < a.length; s++) {
var h = cc.instantiate(this.container);
this.content.addChild(h);
h.active = !0;
h.removeAllChildren();
for (var d = a[s], u = 0; u < a[s].length; u++) {
var g = cc.instantiate(this.itemTemplate);
g.getComponent(cc.Widget).horizontalCenter = .34 * u - .34;
h.addChild(g);
g.active = !0;
g.getComponent("WeatherPage").setData(d[u], this.imageSet);
this.toggleList.push(g.getComponent(cc.Toggle));
}
}
};
e.prototype.onWeatherPageClick = function(t) {
for (var e = t.target.getComponent(cc.Toggle), o = 0; o < this.toggleList.length; o++) this.toggleList[o].isChecked = !1;
if (0 == e.isChecked) {
e.isChecked = !0;
var i = t.target.getComponent("WeatherPage"), s = p.getItem(i.mapID, "map"), n = p.getCfItem(i.curWeather, "weather");
this.weatherLabel.string = l.getText(6218) + l.getText(n.name);
this.weatherLabel.node.active = !0;
this.areaName.string = l.getText(s.WeatherDescribe[0]);
this.description.string = l.getText(s.WeatherDescribe[1]);
var r = i.specialWeathers;
this.content1.removeAllChildren();
for (var a = 0; a < r.length; ++a) {
var c = cc.instantiate(this.specialWeatherContainer);
c.getComponent("SpecialWeather").setData(r[a], this.imageSet);
this.content1.addChild(c);
c.active = !0;
}
}
};
e.prototype.onBackBtn = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onTipBtn = function() {
a.default.show(l.getText(7061));
};
n([ u(cc.Node) ], e.prototype, "container", void 0);
n([ u(cc.Node) ], e.prototype, "itemTemplate", void 0);
n([ u(cc.Node) ], e.prototype, "content", void 0);
n([ u(cc.Node) ], e.prototype, "specialWeatherContainer", void 0);
n([ u(cc.Label) ], e.prototype, "weatherLabel", void 0);
n([ u(cc.Label) ], e.prototype, "description", void 0);
n([ u(cc.Label) ], e.prototype, "areaName", void 0);
n([ u(cc.Node) ], e.prototype, "content1", void 0);
n([ u(cc.SpriteAtlas) ], e.prototype, "imageSet", void 0);
return n([ d ], e);
}(c.UIComponent);
o.WeatherForcastPanel = g;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],
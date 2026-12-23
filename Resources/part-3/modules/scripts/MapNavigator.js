MapNavigator: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8321afisk9Dm764o+pDS5th", "MapNavigator");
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
o.MapNavigator = void 0;
var a = t("../../gui/uicomponents/UIComponent"), s = t("../../gameconfigs/LangMgr"), l = t("../../gameconfigs/CFMgr"), c = t("../../core/events/MessageCenter"), p = t("../../utils/EvName"), h = t("../guidUI/GuideMgr"), u = cc._decorator, f = u.ccclass, d = (u.property, 
function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nowMapId = 0;
e.buttonList = [];
e.labelList = [];
return e;
}
e.prototype.onLoad = function() {
var e, o;
t.prototype.onLoad.call(this);
h.GuideMgr.addGuidePage(this);
this.buttonList = [];
this.labelList = [];
for (var i = 1; i <= 9; i++) {
var n = this.getPathByNode("button" + i);
if (n) {
this.buttonList.push(n);
var r = null === (o = null === (e = n.getChildByName("Background")) || void 0 === e ? void 0 : e.getChildByName("Label")) || void 0 === o ? void 0 : o.getComponent(cc.Label);
this.labelList.push(r);
var a = parseInt(r.string), c = l.getItem(a, "map");
r.string = s.getText(c.Name);
this.setButtonCallback(n, a);
a == this.nowMapId && cc.log("玩家当前地图为" + a + "需要增加提示效果");
}
}
};
e.prototype.setButtonCallback = function(t, e) {
var o = new cc.Component.EventHandler();
o.target = this.node;
o.component = "MapNavigator";
o.handler = "showSmallMap";
o.customEventData = String(e);
t.getComponent(cc.Button).clickEvents.push(o);
};
e.prototype.showSmallMap = function(t, e) {
c.MessageCenter.dispatch(p.EvName.OPEN_SMALL_MAP, e);
cc.log("显示小地图ID为" + e);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
h.GuideMgr.deleteGuidePage(this.node.name);
};
return r([ f ], e);
}(a.UIComponent));
o.MapNavigator = d;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/UIComponent": "UIComponent",
"../../utils/EvName": "EvName",
"../guidUI/GuideMgr": "GuideMgr"
} ],
DigginggridsEndUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "339aaZQQZJDsL60Pg9A/iyC", "DigginggridsEndUI");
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
o.DigginggridsEndUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/mgrs/TimeMgr"), p = t("../../../../scripts/models/HalloweenShopModel"), l = t("../../../../scripts/gui/uicomponents/Alert"), h = cc._decorator, u = h.ccclass, d = (h.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/DigginggridsEndUI";
e.timeText = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("frame/Btn2");
this.addButtonListen(e, this, this.onClick, 1);
this.timeText = this.getPathByNode("frame/Text3");
var o = this.getPathByNode("Top/Button");
this.addButtonListen(o, this, this.onClick, 2);
};
e.prototype.onClick = function(t) {
1 == t.node.tag1 ? p.HalloweenShopModel.reqExchangeItemDatas(79) : l.default.show(a.getText(6015528));
};
e.prototype.update = function() {
var t = c.TimeMgr.getSTimestamp();
this.data.endTimeTwo && this.data.endTimeTwo > t && Math.floor(this.data.endTimeTwo - t);
var e = Math.floor(0), o = Math.floor(0), i = Math.floor(0), s = Math.floor(0), n = o > 9 ? o : "0" + o, r = i > 9 ? i : "0" + i, p = s > 9 ? s : "0" + s;
this.timeText.getComponent(cc.Label).string = e > 0 ? a.getText(6001248).replace(/\[1\]/g, e + a.getText(4740) + " " + n + ":" + r + ":" + p) : a.getText(6001248).replace(/\[1\]/g, n + ":" + r + ":" + p);
};
return n([ u ], e);
}(r.UIComponent));
o.DigginggridsEndUI = d;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/HalloweenShopModel": void 0
} ],
TransferToMapUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6f9e0NwkSlClaPdp/Q1GndU", "TransferToMapUI");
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
o.TransferToMapUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/Alert"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/mgrs/GSceneMgr"), h = cc._decorator, u = h.ccclass, d = (h.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.transferList = null;
e.myData = null;
e.prefabName = "activeUI/transferAction/TransferToMapUI";
return e;
}
e.prototype.setData = function(t) {
this.myData = t;
};
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
var o = this.myData.transferAy, i = this.myData.optionAy;
o = this.myData.transferAy;
this.transferList = {};
this.transferList = o;
this.getPathByNode("TextLabel").getComponent(cc.Label).string = a.getText(this.myData.title);
for (var s = i, n = 0; n < 3; n++) {
var r = this.getPathByNode("Button_" + (n + 1).toString());
this.addButtonListen(r, this, this.onSelectEvent, n + 1);
r.getChildByName("Background").getChildByName("Label").getComponent(cc.Label).string = a.getText(s[n]);
}
var c = this.getPathByNode("closeBtn");
this.addButtonListen(c, this, function() {
p.PopUpMgr.removePopUp(e.node);
});
};
e.prototype.onSelectEvent = function(t) {
var e = this, o = t.node.tag1;
if (this.transferList.hasOwnProperty(o)) {
var i = t.node.children[0].children[0].getComponent(cc.Label).string;
r.default.show(a.getText(3827).replace(/\[1\]/, i), [ {
flag: 0,
name: a.getText(332)
}, {
flag: 1,
name: a.getText(333)
} ], function(t) {
if (0 == t) {
var i = e.transferList[o].split(",");
l.GSceneMgr.go2Scene(parseInt(i[0]), cc.v3(parseInt(i[1]), parseInt(i[2])), !1);
p.PopUpMgr.removePopUp(e.node);
}
}, "", !1);
} else r.default.show(a.getText(272));
};
return n([ u ], e);
}(c.UIComponent));
o.TransferToMapUI = d;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/GSceneMgr": void 0
} ],
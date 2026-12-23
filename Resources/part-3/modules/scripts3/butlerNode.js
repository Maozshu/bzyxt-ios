butlerNode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "55803MCWkVCypibvxPyK0P/", "butlerNode");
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
o.butlerNode = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/ColorVerModel"), p = t("../../model3/DelegateModel"), l = t("../../../scripts/gameconfigs/CFMgr"), h = t("../../mgrs3/DelegateMgr"), u = cc._decorator, d = u.ccclass, g = (u.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.butlerIcon = null;
e.butlerName = null;
e.butlerDes = null;
e.butlerNote = null;
e.praiseLabel = null;
e.eviluateData = null;
e.costLabel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.butlerName = this.getPathByNode("butlerName");
this.butlerIcon = this.getPathByNode("butlerIcon");
this.butlerDes = this.getPathByNode("desBox/des_0");
this.butlerNote = this.getPathByNode("desBox/des_1");
this.praiseLabel = this.getPathByNode("praiseLabel");
this.costLabel = this.getPathByNode("costNode/costLabel").getComponent(cc.Label);
this.costLabel.node.parent.active = !1;
};
e.prototype.start = function() {
this.butlerName.getComponent(cc.Label).string = a.getText(this.data.name);
this.butlerDes.getComponent(cc.Label).string = a.getText(this.data.des);
var t;
t = c.ColorVerModel.colorState ? "uiSpine/blackRes/helper_" + this.data.id : "uiSpine/colorRes/helper_" + this.data.id;
var e = l.getItem(this.data.id, "helper"), o = cc.assetManager.getBundle("delegateBundle");
this.setSkeletonData(this.butlerIcon, "resource/" + t, "stand", .8 * e.size_scene * h.DelegateMgr.uiScaleParam, 0, null, !0, !0, o);
var i = this.eviluateData;
this.praiseLabel.getComponent(cc.Label).string = a.getText(6000418).replace(/\[1\]/, i);
var s = "";
if (e.saveTime > 0) {
var n = 100 - 100 * e.saveTime;
s += "*" + a.getText(6001250).replace(/\[1\]/, n + "%");
}
if (e.reward.length > 0) {
var r = l.getItem(e.reward[0], "item");
if (r) {
var p = a.getText(r.Name);
s += (s.length > 0 ? "\r\n" : "") + "*" + a.getText(6001252).replace(/\[1\]/, p).replace(/\[2\]/, "" + e.reward[1]);
}
}
this.butlerNote.getComponent(cc.Label).string = s;
this.butlerNote.active = s.length > 0;
this.updateCost();
};
e.prototype.updateCost = function() {
var t = this.data.price, e = !0;
if (t <= 0 || p.DelegateModel.checkBought(this.data.id)) e = !1; else if (this.data.show && this.data.show.length > 0) switch (this.data.show[0]) {
case 2:
e = !1;
}
this.costLabel.string = "" + t;
this.costLabel.node.parent.active = e;
};
e.prototype.setData = function(t, e) {
this.data = t;
this.eviluateData = e;
};
return n([ d ], e);
}(r.UIComponent));
o.butlerNode = g;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../mgrs3/DelegateMgr": "DelegateMgr",
"../../model3/DelegateModel": "DelegateModel"
} ],
StartExamUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "12bdeFSZw1JSonp+lZ+xdCV", "StartExamUI");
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
o.StartExamUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gui/uicomponents/Alert"), h = t("../../../scripts/gameconfigs/LangMgr"), d = t("../../../scripts/gui/uicomponents/UIComponent"), u = t("../../../scripts/mgrs/LayerMgr"), g = cc._decorator, f = g.ccclass, m = g.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nodeList = [];
e.iconList = [];
e.wIconList = [];
e.curIndex = -1;
e.prefabName = "Question/NormalTest";
return e;
}
e.prototype.start = function() {
for (var t in this.stateArr) if (parseInt(t) < 6) {
this.iconList[parseInt(t) - 1].active = 0 == this.stateArr[t];
this.wIconList[parseInt(t) - 1].active = 2 == this.stateArr[t];
this.nodeList[parseInt(t) - 1].active = !(-1 == this.stateArr[t]);
}
};
e.prototype.setData = function(t) {
this.stateArr = t;
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName.START_EXAMINATION, this.onStartExamination, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName.START_EXAMINATION, this.onStartExamination, this);
};
e.prototype.onStartExamination = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onChoosePaper = function(t, e) {
var o = parseInt(e);
0 != this.stateArr[o] ? c.default.prefabs.load("Question/PaperList", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
i.getComponent("ChoosePaperUI").bankId = o;
a.PopUpMgr.addPopUp(i, u.LayerMgr.popUpLayer);
}) : p.default.show(h.getText(6402));
};
e.prototype.onBackBtn = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onTipBtn = function() {
p.default.show(h.getText(6378));
};
n([ m(cc.Node) ], e.prototype, "nodeList", void 0);
n([ m(cc.Node) ], e.prototype, "iconList", void 0);
n([ m(cc.Node) ], e.prototype, "wIconList", void 0);
return n([ f ], e);
}(d.UIComponent);
o.StartExamUI = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],
ManureUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1e1270aG+VLc7sg4yGpvqSH", "ManureUI");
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
o.ManureUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../model3/PlantTreeModel"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/gameconfigs/CFMgr"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../../scripts/gui/uicomponents/Alert"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btn1 = null;
e.costLabel1 = null;
e.btn2 = null;
e.timeLabel2 = null;
e.costLabel2 = null;
e.fieldId = 1;
return e;
}
e.prototype.getMaxTimes = function() {
var t = c.PlantTreeModel.plantingData[this.fieldId.toString()], e = l.getConstByID(402) - t.c, o = l.getTable("planting_active")[t.tId], i = Math.ceil((o.progress4 - t.v) / l.getConstByID(398));
return Math.min(e, i);
};
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.fieldId = this.data;
this.addButtonListen(this.btn1, this, this.onClickBtn, 1);
var e = this.getPathByNode("bg/btn1/Background/costLabel1").getComponent(cc.Label), o = l.getConstByID(397);
e.string = o;
this.addButtonListen(this.btn2, this, this.onClickBtn, 2);
this.getPathByNode("bg/btn2/Background/timeLabel2").getComponent(cc.Label).string = p.getText(9219).replace(/\[1\]/g, this.getMaxTimes().toString());
this.getPathByNode("bg/btn2/Background/costLabel2").getComponent(cc.Label).string = (this.getMaxTimes() * o).toString();
};
e.prototype.onClickBtn = function(t) {
if (1 == t.node.tag1) c.PlantTreeModel.reqTendingTrees(this.fieldId, 3, 1); else if (2 == t.node.tag1) {
var e = this.getMaxTimes() * l.getConstByID(397);
if (h.RoleBaseInfo.gold < e) {
u.default.show(p.getText(9223));
return;
}
c.PlantTreeModel.reqTendingTrees(this.fieldId, 3, this.getMaxTimes());
}
r.PopUpMgr.removePopUp(this.node);
};
n([ m(cc.Node) ], e.prototype, "btn1", void 0);
n([ m(cc.Node) ], e.prototype, "btn2", void 0);
return n([ g ], e);
}(a.UIComponent);
o.ManureUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../model3/PlantTreeModel": "PlantTreeModel"
} ],
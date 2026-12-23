RogueBuyTimeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "efbce0AhxlE/bi7qodUXbtX", "RogueBuyTimeUI");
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
o.RogueBuyTimeUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gui/uicomponents/Alert"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../model3/RogueModel"), h = t("../../../../scripts/gameconfigs/CFMgr"), u = t("../../../../scripts/models/vos/RoleBaseInfo"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/entrance/RogueBuyTimeUI";
e.title = null;
e.goldNum = null;
e.btnConfirm = null;
e.btnCancel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.title = this.getPathByNode("bg/title").getComponent(cc.Label);
this.goldNum = this.getPathByNode("bg/goldIcon/goldNum").getComponent(cc.Label);
this.addButtonListen(this.btnConfirm, this, this.onClickConfirm);
var e = p.getText(6002738);
e = (e = e.replace(/\[1\]/g, "1")).replace(/\[2\]/g, (h.getConstByID(519) - l.RogueModel.buyAwardsCount).toString());
this.title.string = e;
this.goldNum.string = h.getConstByID(520);
};
e.prototype.onClickConfirm = function() {
if (u.RoleBaseInfo.gold < h.getConstByID(520)) c.default.show(p.getText(9223)); else {
l.RogueModel.buyTime();
a.PopUpMgr.removePopUp(this.node);
}
};
n([ m(cc.Node) ], e.prototype, "btnConfirm", void 0);
n([ m(cc.Node) ], e.prototype, "btnCancel", void 0);
return n([ g ], e);
}(r.UIComponent);
o.RogueBuyTimeUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../model3/RogueModel": "RogueModel"
} ],
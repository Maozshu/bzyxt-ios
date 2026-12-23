SelectTalentUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8dd6c8G7Z1NZYqfTpcudPMc", "SelectTalentUI");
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
o.SelectTalentUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/mgrs/BundleMgr"), h = t("../../../../scripts/gui/uicomponents/Alert"), d = t("../../../../scripts/gameconfigs/LangMgr"), u = t("../../../../scripts/models/ChangeBirthModel"), g = t("../../../../scripts/mgrs/LayerMgr"), f = t("../../../../scripts/core/events/MessageCenter"), m = t("../../../../scripts/utils/EvName"), v = cc._decorator, y = v.ccclass, I = v.property, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.goldTxt = null;
e.prefabName = "Login/SelectTalentUI";
return e;
}
e.prototype.start = function() {
var t = u.ChangeBirthModel.nBirthIdId > 0 ? u.ChangeBirthModel.nBirthIdId : u.ChangeBirthModel.birthIdId, e = u.ChangeBirthModel.nAppearId > 0 ? u.ChangeBirthModel.nAppearId : u.ChangeBirthModel.appearId, o = a.getItem(t, "creat_role"), i = a.getItem(e, "creat_role"), s = a.getItem(u.ChangeBirthModel.appearId, "creat_role"), n = a.getItem(u.ChangeBirthModel.birthIdId, "creat_role"), r = parseInt(o.Price) + parseInt(i.Price) - parseInt(s.Price) - parseInt(n.Price), l = c.RoleBaseInfo.gold > r ? c.RoleBaseInfo.gold - r : 0;
this.goldTxt.string = String(l);
};
e.prototype.onSelectTalent = function(t, e) {
var o = this;
u.ChangeBirthModel.nTalentId = parseInt(e);
p.default.prefabs.load("Login/BetterIdConfirmUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
l.PopUpMgr.removePopUp(o.node);
l.PopUpMgr.addPopUp(i, g.LayerMgr.popUpLayer, 0);
});
};
e.prototype.onBackBtn = function() {
var t = this, e = u.ChangeBirthModel.checkJumpTo(1, -1);
if ("" != e) {
u.ChangeBirthModel.nAppearId = 0;
p.default.prefabs.load("Login/" + e, cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
"SelectAppearanceUI" == e && (s.getComponent("SelectAppearanceUI").type = 1);
l.PopUpMgr.removePopUp(t.node);
l.PopUpMgr.addPopUp(s, g.LayerMgr.popUpLayer, 0);
});
} else {
f.MessageCenter.dispatch(m.EvName.QUIT_CHANGE_BIRTH);
l.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.onTipBtn = function() {
h.default.show(d.getText("323"));
};
n([ I(cc.Label) ], e.prototype, "goldTxt", void 0);
return n([ y ], e);
}(r.UIComponent);
o.SelectTalentUI = b;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/ChangeBirthModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],
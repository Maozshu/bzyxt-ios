BetterIdConfirmUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "952eddYPcRBvbEYucJU/UTm", "BetterIdConfirmUI");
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
o.BetterIdConfirmUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/mgrs/BundleMgr"), h = t("../../../../scripts/gameconfigs/LangMgr"), d = t("../../../../scripts/models/ChangeBirthModel"), u = t("../../../../scripts/core/events/MessageCenter"), g = t("../../../../scripts/utils/EvName"), f = t("../../../../scripts/models/StoreModel"), m = t("../../../../scripts/utils/MadUtils"), v = t("../../../../scripts/mgrs/LayerMgr"), y = cc._decorator, I = y.ccclass, b = y.property, C = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.items = [];
e.tipLabel = null;
e.imageNode = null;
e.dressScript = null;
e.cost = 0;
e.prefabName = "Login/BetterIdConfirmUI";
return e;
}
e.prototype.start = function() {
var t = a.getItem(d.ChangeBirthModel.nBirthIdId, "creat_role"), e = a.getItem(d.ChangeBirthModel.nAppearId, "creat_role"), o = a.getItem(d.ChangeBirthModel.nTalentId, "creat_role"), i = a.getItem(c.RoleBaseInfo.appearId, "creat_role"), s = a.getItem(c.RoleBaseInfo.birthIdId, "creat_role"), n = a.getItem(c.RoleBaseInfo.talentId, "creat_role");
this.cost = (t ? parseInt(t.Price) - parseInt(s.Price) : 0) + (e ? parseInt(e.Price) - parseInt(i.Price) : 0) + (o ? parseInt(o.Price) - parseInt(n.Price) : 0);
this.items[0].string = h.getText(d.ChangeBirthModel.nBirthIdId > 0 ? d.ChangeBirthModel.nBirthIdId : c.RoleBaseInfo.birthIdId);
this.items[1].string = h.getText(d.ChangeBirthModel.nAppearId > 0 ? d.ChangeBirthModel.nAppearId : c.RoleBaseInfo.appearId);
this.items[2].string = h.getText(d.ChangeBirthModel.nTalentId > 0 ? d.ChangeBirthModel.nTalentId : c.RoleBaseInfo.talentId);
this.tipLabel.string = h.getText(382).replace(/\[35\]/, this.cost);
this.showRoleDress();
};
e.prototype.showRoleDress = function() {
var t = this;
if (!this.dressScript) {
var e = a.getCreateRole(d.ChangeBirthModel.nAppearId > 0 ? d.ChangeBirthModel.nAppearId : c.RoleBaseInfo.appearId).Award[1];
p.default.prefabs.load("home/RoleDressUI", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
t.dressScript = s.addComponent("RoleDressUI");
s.setPosition(-128, -108);
s.setScale(.8, .8);
var n = m.calAppearance(10, 0, e), r = {
bValue: m.calBody(0),
fValue: n,
equipments: {
1: 0,
2: 0,
3: 0,
4: 0,
5: 0,
6: 0,
7: 0
},
equips: {}
};
t.dressScript.setDressData(r, -1, 0);
t.imageNode.addChild(s);
});
}
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(g.EvName.RESET_ROLE, this.onResetRole, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(g.EvName.RESET_ROLE, this.onResetRole, this);
};
e.prototype.onResetRole = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.onConfirmBtn = function() {
if (this.cost > c.RoleBaseInfo.gold) f.StoreModel.openChargeList(); else {
if (d.ChangeBirthModel.checkSame()) {
l.PopUpMgr.removePopUp(this.node);
u.MessageCenter.dispatch(g.EvName.QUIT_CHANGE_BIRTH);
return;
}
d.ChangeBirthModel.resetRole();
}
};
e.prototype.onCancleBtn = function() {
var t = this, e = d.ChangeBirthModel.checkJumpTo(0, 1);
d.ChangeBirthModel.nBirthIdId = 0;
d.ChangeBirthModel.nAppearId = 0;
d.ChangeBirthModel.nTalentId = 0;
p.default.prefabs.load("Login/" + e, cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
l.PopUpMgr.removePopUp(t.node);
"SelectAppearanceUI" == e && (s.getComponent("SelectAppearanceUI").type = 1);
l.PopUpMgr.addPopUp(s, v.LayerMgr.popUpLayer, 0);
});
};
n([ b([ cc.Label ]) ], e.prototype, "items", void 0);
n([ b(cc.Label) ], e.prototype, "tipLabel", void 0);
n([ b(cc.Node) ], e.prototype, "imageNode", void 0);
return n([ I ], e);
}(r.UIComponent);
o.BetterIdConfirmUI = C;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/ChangeBirthModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts/utils/MadUtils": void 0
} ],
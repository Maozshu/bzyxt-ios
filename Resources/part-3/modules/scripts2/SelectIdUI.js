SelectIdUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "96662e/zPJCq5U1RWzI2CVt", "SelectIdUI");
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
o.SelectIdUI = void 0;
var r = t("../../../../scripts/models/vos/RoleBaseInfo"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/mgrs/BundleMgr"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../scripts/gui/uicomponents/Alert"), d = t("../../../../scripts/models/ChangeBirthModel"), u = t("../../../../scripts/core/events/MessageCenter"), g = t("../../../../scripts/utils/EvName"), f = t("../../../../scripts/gameconfigs/CFMgr"), m = t("../../../../scripts/mgrs/LayerMgr"), v = cc._decorator, y = v.ccclass, I = v.property, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.goldTxt = null;
e.titles = [];
e.costs = [];
e.textMap = [];
e.prefabName = "Login/SelectIdUI";
return e;
}
e.prototype.start = function() {
this.goldTxt.string = r.RoleBaseInfo.gold.toString();
this.textMap = [ 279, 280, 281, 282 ];
1 == r.RoleBaseInfo.sexId && (this.textMap = [ 283, 284, 285, 286 ]);
for (var t = f.getItem(d.ChangeBirthModel.birthIdId, "creat_role"), e = 0; e < this.titles.length; e++) {
var o = f.getItem(this.textMap[e], "creat_role");
this.titles[e].string = c.getText(this.textMap[e]);
var i = parseInt(o.Price) - (t ? parseInt(t.Price) : 0);
this.costs[e].string = i < 0 ? "0" : String(i);
this.titles[e].node.parent.getComponent(cc.Button).interactable = this.textMap[e] <= d.ChangeBirthModel.birthIdId;
}
};
e.prototype.onSelected = function(t, e) {
var o = this, i = Number(e), s = this.textMap[i];
d.ChangeBirthModel.nBirthIdId = s;
var n = d.ChangeBirthModel.checkJumpTo(1, 1);
l.default.prefabs.load("Login/" + n, cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
"SelectAppearanceUI" == n && (i.getComponent("SelectAppearanceUI").type = 1);
p.PopUpMgr.removePopUp(o.node);
p.PopUpMgr.addPopUp(i, m.LayerMgr.popUpLayer, 0);
});
};
e.prototype.onBackBtn = function() {
u.MessageCenter.dispatch(g.EvName.QUIT_CHANGE_BIRTH);
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.onTipBtn = function() {
h.default.show(c.getText("287"));
};
n([ I(cc.Label) ], e.prototype, "goldTxt", void 0);
n([ I([ cc.Label ]) ], e.prototype, "titles", void 0);
n([ I([ cc.Label ]) ], e.prototype, "costs", void 0);
return n([ y ], e);
}(a.UIComponent);
o.SelectIdUI = b;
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
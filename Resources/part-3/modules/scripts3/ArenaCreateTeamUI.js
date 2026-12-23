ArenaCreateTeamUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "03e49pVGHRJBJilnNe46B38", "ArenaCreateTeamUI");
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
o.ArenaCreateTeamUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/SkillTable"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/models/UserModel"), h = t("../../../scripts/battlesystem/SkillTypes"), u = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/mgrs/BundleMgr"), g = t("../../model3/ArenaTeamModel"), m = t("../../../scripts/models/RoleOtherInfo"), f = cc._decorator, y = f.ccclass, v = f.property, _ = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.nameEdit = null;
t.btnDice = null;
t.declareEdit = null;
t.place = null;
t.myName = null;
t.skill1 = null;
t.skill2 = null;
t.skill3 = null;
t.skill4 = null;
t.btnCreate = null;
t.playerNode = null;
return t;
}
o.prototype.getMaxBaseLv = function() {
for (var t = 0, e = 1; e < 8; e++) t = Math.max(t, a.SkillTable.getSkillLevel(e));
return t;
};
o.prototype.getSkillText = function(t) {
var e = l.UserModel.entity.getEquippedSkill(t), o = c.getItem(e, "skill");
return a.SkillTable.getSkillTypeDes(t) + ": " + p.getText(o.Name);
};
o.prototype.setSkillTexts = function() {
var t = l.UserModel.entity;
if (t.skillTypeEquipped != h.FIST) {
this.skill1.string = this.getSkillText(h.FIST);
this.skill2.string = this.getSkillText(t.skillTypeEquipped);
this.skill3.string = this.getSkillText(h.QINGONG);
this.skill4.string = this.getSkillText(h.NEIGONG);
} else {
this.skill1.string = this.getSkillText(h.FIST);
this.skill2.string = this.getSkillText(h.QINGONG);
this.skill3.string = this.getSkillText(h.NEIGONG);
this.skill4.node.active = !1;
}
};
o.prototype.onLoad = function() {
var o = this;
e.prototype.onLoad.call(this);
this.addButtonListen(this.btnDice, this, this.onClickDice);
this.btnDice.active = !1;
this.place = this.getPathByNode("place").getComponent(cc.Label);
this.myName = this.getPathByNode("myName").getComponent(cc.Label);
this.skill1 = this.getPathByNode("skill1").getComponent(cc.Label);
this.skill2 = this.getPathByNode("skill2").getComponent(cc.Label);
this.skill3 = this.getPathByNode("skill3").getComponent(cc.Label);
this.skill4 = this.getPathByNode("skill4").getComponent(cc.Label);
this.addButtonListen(this.btnCreate, this, this.onClickCreate);
this.place.string = p.getText(9701) + g.ArenaTeamModel.getMyPlaceText();
this.myName.string = g.ArenaTeamModel.getMyName();
this.setSkillTexts();
d.default.prefabs.load("home/RoleDressUI", cc.Prefab, function(e, i) {
Promise.resolve().then(function() {
return t("../../../scripts2/ui/homeSystem/RoleDressUI");
}).then(function(t) {
var e = t.RoleDressUI, s = cc.instantiate(i);
s.addComponent(e).setDressData({}, 0, 0);
o.playerNode.addChild(s);
});
});
};
o.prototype.onClickDice = function() {
var t = [ "sdf", "sdfsf", "sdfsdfhg" ];
this.nameEdit.string = t[Math.floor(Math.random() * t.length)];
};
o.prototype.onClickCreate = function() {
"" != this.nameEdit.string ? "" != this.declareEdit.string ? m.RoleOtherInfo.hasAllBadWords(this.nameEdit.string) || m.RoleOtherInfo.hasAllBadWords(this.declareEdit.string) ? u.default.show(p.getText(480)) : g.ArenaTeamModel.reqCreate(this.nameEdit.string, this.declareEdit.string) : u.default.show(p.getText(6000230)) : u.default.show(p.getText(6000229));
};
n([ v(cc.EditBox) ], o.prototype, "nameEdit", void 0);
n([ v(cc.Node) ], o.prototype, "btnDice", void 0);
n([ v(cc.EditBox) ], o.prototype, "declareEdit", void 0);
n([ v(cc.Node) ], o.prototype, "btnCreate", void 0);
n([ v(cc.Node) ], o.prototype, "playerNode", void 0);
return n([ y ], o);
}(r.UIComponent);
o.ArenaCreateTeamUI = _;
cc._RF.pop();
}, {
"../../../scripts/battlesystem/SkillTypes": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts2/ui/homeSystem/RoleDressUI": void 0,
"../../model3/ArenaTeamModel": "ArenaTeamModel"
} ],
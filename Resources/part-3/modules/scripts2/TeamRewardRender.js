TeamRewardRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e0337S46ixN4pJn/i2SqJMk", "TeamRewardRender");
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
o.TeamRewardRender = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/models/CopyFightModel"), p = t("../../../../scripts/models/RoleOtherInfo"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../../scripts/gui/uicomponents/Alert"), u = t("../../../../scripts/utils/EqUtils"), g = cc._decorator, f = g.ccclass, m = g.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.rewardData = {};
e.itemTxt = null;
e.roleArray = [];
e.selectBtn = null;
e.rollBtn = null;
e.selectLabel = null;
e.roleArrayValue = {};
e.rollNumMap = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.setShowUI = function(t) {
this.rewardData = t;
var e = this.rewardData.rollInfo, o = e.RoleRollValueList, i = c.getItem(e.ItemID, "item");
this.itemTxt.string = a.getText(i.Name) + " * " + e.ItemCount.toString();
this.itemTxt.node.color = p.RoleOtherInfo.getItemQuatityColor(e.ItemID);
this.refreshUI(o);
this.selectBtn.active = 0 == l.CopyFightModel.rewardState;
this.rollBtn.active = 0 == l.CopyFightModel.rewardState;
};
e.prototype.refreshUI = function(t) {
for (var e = l.CopyFightModel.rollRoleMap, o = 0; o < this.roleArray.length; o++) if (o < t.length) {
this.roleArray[o].active = !0;
this.roleArray[o].getComponent(cc.Label).string = e[t[o].RoleID] + this.getStateString(t[o].RollValue);
this.roleArrayValue[t[o].RoleID] = this.roleArray[o];
this.rollNumMap[t[o].RoleID] = t[o].RollValue;
}
};
e.prototype.getStateString = function(t) {
return 1 == l.CopyFightModel.rewardState ? "√" : "(" + (0 == t ? a.getText("3386") : -1 == t ? a.getText("3387") : t.toString()) + ")";
};
e.prototype.getCurItemID = function() {
return this.rewardData.rollInfo.ItemID;
};
e.prototype.onSelectCallBack = function() {
l.CopyFightModel.reqRollReward(this.rewardData.index, 1);
};
e.prototype.onStartRoll = function() {
l.CopyFightModel.reqRollReward(this.rewardData.index, 0);
};
e.prototype.updateRoleRoll = function(t) {
for (var e = l.CopyFightModel.rollRoleMap, o = !1, i = 0; i < t.length; i++) {
var s = t[i].RoleID;
if (this.roleArrayValue.hasOwnProperty(s)) {
this.roleArrayValue[s].getComponent(cc.Label).string = e[s] + this.getStateString(t[i].RollValue);
this.rollNumMap[s] = t[i].RollValue;
}
h.RoleBaseInfo.roleID == s && (o = !0);
}
if (o) {
this.selectBtn.active = !1;
this.rollBtn.active = !1;
}
var n = !1, r = 0, a = 0;
for (var c in this.rollNumMap) {
if (0 == Math.floor(this.rollNumMap[c])) {
n = !0;
break;
}
if (Math.floor(this.rollNumMap[c]) > a) {
a = parseInt(this.rollNumMap[c]);
r = Number(c);
}
}
!n && a > 0 && (this.roleArrayValue[r].getComponent(cc.Label).string = e[r] + "(" + a.toString() + ")√");
};
e.prototype.onClickCheckReward = function() {
var t = this.rewardData.rollInfo;
if (t && t.ItemAttribute) {
cc.log(t.ItemAttribute);
var e = JSON.parse(t.ItemAttribute);
d.default.showRich(u.EqUtils.getMateriaDes(e[0], e[1], e[2]));
}
};
n([ m(cc.Label) ], e.prototype, "itemTxt", void 0);
n([ m(cc.Node) ], e.prototype, "roleArray", void 0);
n([ m(cc.Node) ], e.prototype, "selectBtn", void 0);
n([ m(cc.Node) ], e.prototype, "rollBtn", void 0);
n([ m(cc.Node) ], e.prototype, "selectLabel", void 0);
return n([ f ], e);
}(r.UIComponent);
o.TeamRewardRender = v;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/CopyFightModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EqUtils": void 0
} ],
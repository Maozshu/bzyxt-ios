BatchUsedUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1fd7ajE0bdFYpFbxEKIBzmp", "BatchUsedUI");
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
o.BatchUsedUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/models/InventoryModel"), p = t("../../../scripts/models/TowerModel"), h = t("../../../scripts/models/UserModel"), d = t("../../../scripts/gui/uicomponents/Alert"), u = t("../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI"), g = t("../../../scripts/models/vos/RoleBaseInfo"), f = t("../../../scripts/utils/SkillUtils"), m = t("../../../scripts/models/RoleOtherInfo"), v = t("../../../scripts/models/vos/PlayerInfo"), y = cc._decorator.ccclass, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemType = 0;
e.itemId = 0;
e.itemNum = 1;
e.hungerLabel = null;
e.hundredButton = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.hungerLabel = this.getPathByNode("Bg/hungerLabel");
this.hungerLabel.active = !1;
this.hundredButton = this.getPathByNode("Bg/hundredButton");
this.hundredButton.active = !1;
this.addButtonListen(this.hundredButton, this, this.onHundredClick);
this.itemType = 0;
this.itemId = 0;
this.itemNum = 1;
this.setBatchUsedUI(!0);
};
e.prototype.start = function() {
this.itemId = this.data.ID;
this.itemType = this.data.Effect;
1 == this.itemType || 19 == this.itemType || 32 == this.itemType || 34 == this.itemType ? this.tenBtn.getComponentInChildren(cc.Label).string = "+10" : this.tenBtn.getComponentInChildren(cc.Label).string = a.getText(950);
if (1 == this.itemType) {
this.hungerLabel.active = !0;
this.hundredButton.active = !0;
this.setHunger();
}
if (19 == this.itemType || 32 == this.itemType || 34 == this.itemType) {
this.maxBtn.active = !0;
this.hungerLabel.active = !0;
this.hungerLabel.getComponent(cc.Label).string = a.getText(6011435).replace(/\[1\]/g, g.RoleBaseInfo.getItemNum(this.itemId));
}
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
this.titleLabel.getComponent(cc.Label).string = a.getText(this.data.Name);
};
e.prototype.setHunger = function() {
if (1 == this.itemType) {
var t = h.UserModel.entity.hunger, e = parseInt(t.remaining + this.itemNum * parseInt(this.data.Data1)), o = a.getText(6011437) + ":" + e.toString() + "/" + t.limit.toString();
this.hungerLabel.getComponent(cc.Label).string = o;
e >= t.limit ? this.hungerLabel.color = cc.Color.RED : this.hungerLabel.color = cc.Color.BLACK;
}
};
e.prototype.check19 = function() {
if (19 == this.itemType) {
var t = parseInt(v.playerInfo.entity.age.finalValue) - m.RoleOtherInfo.buyAgeTime, e = Math.ceil((t - 23) / parseInt(this.data.Data1));
this.itemNum = Math.min(e, this.itemNum);
}
};
e.prototype.onHundredClick = function() {
var t = g.RoleBaseInfo.getItemNum(this.itemId);
1 == this.itemType && (this.itemNum + 100 <= t ? this.itemNum += 100 : this.itemNum = t);
this.setHunger();
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
};
e.prototype.onMaxClick = function() {
this.itemNum = g.RoleBaseInfo.getItemNum(this.itemId);
this.check19();
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
};
e.prototype.onChangeNumEvent = function(t) {
var e = parseInt(t.node.tag1);
if (1 == e) this.itemNum > 1 && this.itemNum--; else if (2 == e) {
var o = g.RoleBaseInfo.getItemNum(this.itemId);
c.getItem(this.itemId, "lh_temporary") && (o = p.TowerModel.getTowerItemNum(this.itemId));
if (1 == this.itemType || 19 == this.itemType || 32 == this.itemType || 34 == this.itemType) o > this.itemNum && this.itemNum++; else if (2 == this.itemType) {
if (o > this.itemNum) {
var i = h.UserModel.entity.hp, s = this.itemNum * parseInt(this.data.Data1);
i.remaining + s < i.limit ? this.itemNum++ : d.default.show(a.getText(953));
}
} else if (3 == this.itemType) {
if (o > this.itemNum) {
var n = h.UserModel.entity.mp, r = m.RoleOtherInfo.getAddDegreeMp(parseInt(this.data.Data1)), l = this.itemNum * r;
n.remaining + l < n.limit ? this.itemNum++ : d.default.show(a.getText("953"));
}
} else if (47 == this.itemType && this.itemNum < o) {
var u = h.UserModel.entity.mpTrainedBonus.baseValue, v = f.SkillUtils.getMaxNGBonus(), y = c.getItem(this.itemId, "item"), I = Math.ceil((v - u) / y.Data1);
this.itemNum >= I ? d.default.show(a.getText("953")) : this.itemNum++;
}
} else if (3 == e) {
var b = g.RoleBaseInfo.getItemNum(this.itemId);
c.getItem(this.itemId, "lh_temporary") && (b = p.TowerModel.getTowerItemNum(this.itemId));
if (1 == this.itemType || 19 == this.itemType || 32 == this.itemType || 34 == this.itemType) this.itemNum + 10 <= b ? this.itemNum += 10 : this.itemNum = b; else if (2 == this.itemType) {
var C = h.UserModel.entity.hp, _ = C.limit - C.remaining, M = Math.ceil(_ / parseInt(this.data.Data1));
this.itemNum = M <= b ? M : b;
} else if (3 == this.itemType) {
var B = (n = h.UserModel.entity.mp).limit - n.remaining, N = (r = m.RoleOtherInfo.getAddDegreeMp(parseInt(this.data.Data1)), 
Math.ceil(B / r));
this.itemNum = N <= b ? N : b;
} else if (47 == this.itemType) {
u = h.UserModel.entity.mpTrainedBonus.baseValue, v = f.SkillUtils.getMaxNGBonus(), 
y = c.getItem(this.itemId, "item"), I = Math.ceil((v - u) / y.Data1);
this.itemNum = I > b ? b : I;
}
}
this.setHunger();
this.check19();
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
};
e.prototype.onBuyClick = function() {
var t = this;
if (this.itemNum > 0) {
if (1 == this.itemType) {
var e = h.UserModel.entity.hunger;
if (this.itemNum * this.data.Data1 >= 10 * e.limit) {
d.default.show(a.getText(6011436), [ {
flag: 0,
name: a.getText("332")
}, {
flag: 1,
name: a.getText("333")
} ], function(e) {
if (0 == e) {
l.InventoryModel.useItemFunc(t.data.ID, t.itemType, t.itemNum);
r.PopUpMgr.removePopUp(t.node);
}
});
return;
}
}
if (19 == this.itemType) {
var o = c.getConstByID(72);
if (m.RoleOtherInfo.buyAgeTime + this.itemNum * this.data.Data1 > parseInt(o)) {
d.default.show(a.getText(1174));
return !0;
}
}
l.InventoryModel.useItemFunc(this.data.ID, this.itemType, this.itemNum);
}
r.PopUpMgr.removePopUp(this.node);
};
return n([ y ], e);
}(u.ChooseItemUI);
o.BatchUsedUI = I;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/TowerModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/PlayerInfo": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/SkillUtils": void 0
} ],
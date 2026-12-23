RogueBatchUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "54596PTeptPO4HB8iraAD7s", "RogueBatchUI");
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
o.RogueBatchUI = void 0;
var r = t("../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../model3/vos/RogueRoleInfo"), l = t("../../../../scripts/gui/uicomponents/Alert"), h = t("../../../utils3/RogueUtils"), u = t("../../../model3/RogueRoleModel"), d = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), g = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemType = 0;
e.itemId = 0;
e.itemNum = 1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemType = 0;
this.itemId = 0;
this.itemNum = 1;
this.setBatchUsedUI(!0);
};
e.prototype.start = function() {
this.itemId = this.data.ID;
this.itemType = this.data.Effect;
1 == this.itemType ? this.tenBtn.getComponentInChildren(cc.Label).string = "+10" : this.tenBtn.getComponentInChildren(cc.Label).string = a.getText(950);
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
this.titleLabel.getComponent(cc.Label).string = a.getText(this.data.Name);
};
e.prototype.onChangeNumEvent = function(t) {
var e = parseInt(t.node.tag1);
if (1 == e) this.itemNum > 1 && this.itemNum--; else if (2 == e) {
var o = p.RogueRoleInfo.getItemNum(this.itemId);
if (1 == this.itemType) o > this.itemNum && this.itemNum++; else if (2 == this.itemType) {
if (o > this.itemNum) {
var i = p.RogueRoleInfo.entity.hp, s = this.itemNum * parseInt(this.data.Data1);
i.remaining + s < i.limit ? this.itemNum++ : l.default.show(a.getText(953));
}
} else if (3 == this.itemType) {
if (o > this.itemNum) {
var n = p.RogueRoleInfo.entity.mp, r = h.RogueUtils.getAddDegreeMp(parseInt(this.data.Data1)), u = this.itemNum * r;
n.remaining + u < n.limit ? this.itemNum++ : l.default.show(a.getText("953"));
}
} else if (47 == this.itemType) {
if (this.itemNum < o) {
var d = p.RogueRoleInfo.entity.mpTrainedBonus.baseValue, g = h.RogueUtils.getMaxNGBonus(), m = c.getItem(this.itemId, "item"), f = Math.ceil((g - d) / m.Data1);
this.itemNum >= f ? l.default.show(a.getText("953")) : this.itemNum++;
}
} else this.itemNum < o && this.itemNum++;
} else if (3 == e) {
var y = p.RogueRoleInfo.getItemNum(this.itemId);
if (1 == this.itemType) this.itemNum + 10 <= y ? this.itemNum += 10 : this.itemNum = y; else if (2 == this.itemType) {
var v = p.RogueRoleInfo.entity.hp, _ = v.limit - v.remaining, M = Math.ceil(_ / parseInt(this.data.Data1));
this.itemNum = M <= y ? M : y;
} else if (3 == this.itemType) {
var C = (n = p.RogueRoleInfo.entity.mp).limit - n.remaining, I = (r = h.RogueUtils.getAddDegreeMp(parseInt(this.data.Data1)), 
Math.ceil(C / r));
this.itemNum = I <= y ? I : y;
} else if (47 == this.itemType) {
d = p.RogueRoleInfo.entity.mpTrainedBonus.baseValue, g = h.RogueUtils.getMaxNGBonus(), 
m = c.getItem(this.itemId, "item"), f = Math.ceil((g - d) / m.Data1);
this.itemNum = f > y ? y : f;
} else this.itemNum = y;
}
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
};
e.prototype.onBuyClick = function() {
if (this.itemNum > 0) {
u.RogueRoleModel.useItemFunc(this.data.ID, this.itemType, this.itemNum);
if (1 == this.itemType) {
var t = p.RogueRoleInfo.entity.hunger;
parseInt(t.remaining + this.itemNum * parseInt(this.data.Data1)) >= t.limit && l.default.show(a.getText(239));
}
}
d.PopUpMgr.removePopUp(this.node);
};
return n([ g ], e);
}(r.ChooseItemUI);
o.RogueBatchUI = m;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../model3/RogueRoleModel": "RogueRoleModel",
"../../../model3/vos/RogueRoleInfo": "RogueRoleInfo",
"../../../utils3/RogueUtils": "RogueUtils"
} ],
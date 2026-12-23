ExchangeRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bc9f1pv4ylKTYfHHQWWvbxo", "ExchangeRender");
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
o.ExchangeRender = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/models/vos/RoleBaseInfo"), c = t("../../../scripts/models/ExchangeModel"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), d = t("../../../scripts/models/SkillTable"), u = t("../../../scripts/gameconfigs/AppData"), g = t("../../../scripts/models/RecastModel"), f = t("../../../scripts/gui/uicomponents/UIComponent"), m = t("../../../scripts/utils/EqUtils"), v = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curItemData = [];
e.itemName = null;
e.expendItem = null;
e.descName = null;
e.isLearned = null;
e.selectIndex = 0;
e.tag = 0;
e.index = 0;
e.selectTag = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.curItemData = [];
this.itemName = this.getPathByNode("Name");
this.expendItem = this.getPathByNode("Material");
this.descName = this.getPathByNode("Own");
this.isLearned = this.getPathByNode("learned");
this.isLearned.active = !1;
this.addButtonListen(this.node, this, this.onTapCallBack);
};
e.prototype.onTapCallBack = function() {
c.ExchangeModel.reqExchangeLimit(this.curItemData);
};
e.prototype.getItemNum = function(t) {
var e = r.getItem(t, "item");
return e && 1 == e.Type ? m.EqUtils.equipNum(t) : a.RoleBaseInfo.getItemNum(t);
};
e.prototype.setData = function(t, e, o, i, s) {
void 0 === i && (i = 0);
void 0 === s && (s = !1);
this.selectIndex = e;
this.tag = o;
this.index = i;
this.selectTag = s;
this.curItemData = t;
var n = t, c = r.getItem(n[2], "item"), p = n[3] > 1 ? "x" + n[3] : "";
if (c) {
this.itemName.getComponent(cc.Label).string = l.getText(c.Name) + p;
for (var h = n[4].split("|"), f = "", m = !1, v = 0; v < h.length; v++) {
var y = h[v].split(","), I = r.getItem(y[0], "item"), b = this.getItemNum(y[0]), C = ":" + y[1] + "/" + b.toString();
f = f + l.getText(I.Name) + C + "  ";
parseInt(y[1]) > b && (m = !0);
}
if (c.Data1 > 0) if (5 == c.Effect || 11 == c.Effect) if (d.SkillTable.isSkillLearned(c.Data1)) {
this.setSpriteFrame(this.isLearned, "ui/multilingual/" + u.lang + "/pic/Learned");
this.isLearned.active = !0;
} else this.isLearned.active = !1; else if (20 == c.Effect && g.RecastModel.CheckFormula(c.Data1)) {
this.setSpriteFrame(this.isLearned, "ui/multilingual/" + u.lang + "/pic/Learned");
this.isLearned.active = !0;
} else this.isLearned.active = !1; else this.isLearned.active = !1;
this.expendItem.getComponent(cc.Label).string = f;
this.expendItem.color = m ? cc.color(150, 150, 150, 255) : cc.color(0, 0, 0, 255);
this.descName.getComponent(cc.Label).string = l.getText("3266") + ":" + a.RoleBaseInfo.getItemNum(n[2]);
}
};
e.prototype.updateItem = function(t, e) {
e == this.curItemData[2] && (this.descName.getComponent(cc.Label).string = l.getText("3266") + ":" + a.RoleBaseInfo.getItemNum(e));
this.setData(this.curItemData, this.selectIndex, this.tag, this.index, this.selectTag);
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(h.EvName.EXCHANGE_UPDATE_SHOP, this.updateItem, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(h.EvName.EXCHANGE_UPDATE_SHOP, this.updateItem, this);
};
return n([ v ], e);
}(f.UIComponent);
o.ExchangeRender = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/ExchangeModel": void 0,
"../../../scripts/models/RecastModel": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0
} ],
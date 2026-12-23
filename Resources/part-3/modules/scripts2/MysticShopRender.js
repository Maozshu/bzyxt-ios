MysticShopRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8eb11CGfD1NdpFnGZLZK6Jf", "MysticShopRender");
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
o.MysticShopRender = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/AppData"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/core/resmgr/ResMgr"), h = t("../../../scripts/models/TowerModel"), d = t("../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/gui/uicomponents/UIComponent"), f = t("../../../scripts/models/SkillTable"), m = t("../../../scripts/models/RecastModel"), v = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.labels = [];
e.icon = null;
e.selectTag = !1;
e.selfData = null;
e.isLearned = null;
e.type = 0;
e.tag1 = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.selectTag = !1;
this.bg = this.getPathByNode("Bg");
this.bg.active = !1;
for (var e = 0; e < 4; e++) {
var o = this.getPathByNode("label" + (e + 1));
o.getComponent(cc.Label).string = "";
this.labels.push(o);
}
this.icon = this.getPathByNode("etherdust");
this.addButtonListen(this.node, this, this.onClick);
this.isLearned = this.getPathByNode("learned");
this.isLearned.active = !1;
};
e.prototype.start = function() {
this.selectTag = !1;
var t = r.getItem(this.data.item, "item");
this.labels[0].getComponent(cc.Label).string = a.getText(t.Name);
this.labels[1].getComponent(cc.Label).string = this.data.price;
if (0 == this.data.limit) this.labels[2].getComponent(cc.Label).string = "∞"; else {
var e = this.data.limit;
this.selfData.hasOwnProperty(this.data.item) && (e = this.data.limit - this.selfData[this.data.item].n);
this.labels[2].getComponent(cc.Label).string = e;
}
r.getItem(this.data.item, "lh_temporary") ? h.TowerModel.towerItemData.hasOwnProperty(this.data.item) ? this.labels[3].getComponent(cc.Label).string = h.TowerModel.towerItemData[this.data.item] : this.labels[3].getComponent(cc.Label).string = "0" : this.labels[3].getComponent(cc.Label).string = d.RoleBaseInfo.getItemNum(this.data.item).toString();
1 == this.type ? this.icon.getComponent(cc.Sprite).spriteFrame = p.ResMgr.commonAtlas.getSpriteFrame("shopgold") : this.icon.getComponent(cc.Sprite).spriteFrame = p.ResMgr.commonAtlas.getSpriteFrame("etherdust");
if (t.Data1 > 0) if (5 == t.Effect || 11 == t.Effect) if (f.SkillTable.isSkillLearned(t.Data1)) {
this.setSpriteFrame(this.isLearned, "ui/multilingual/" + c.lang + "/pic/Learned");
this.isLearned.active = !0;
} else this.isLearned.active = !1; else if (20 == t.Effect && m.RecastModel.CheckFormula(t.Data1)) {
this.setSpriteFrame(this.isLearned, "ui/multilingual/" + c.lang + "/pic/Learned");
this.isLearned.active = !0;
} else this.isLearned.active = !1; else this.isLearned.active = !1;
};
e.prototype.setData = function(t, e, o, i) {
this.data = t;
this.tag1 = e;
this.selfData = o;
this.type = i;
};
e.prototype.onClick = function() {
l.MessageCenter.dispatch(u.EvName.TOWER_SWEEP_UI_SHOP_SELECT_ITEM_EVENT, {
tag: this.tag1,
target: this
});
};
e.prototype.selectItem = function() {
this.selectTag = !this.selectTag;
this.bg.active = this.selectTag;
};
e.prototype.setCurrentItemNum = function(t) {
r.getItem(this.data.item, "lh_temporary") ? this.labels[3].getComponent(cc.Label).string = h.TowerModel.towerItemData[this.data.item] : this.labels[3].getComponent(cc.Label).string = d.RoleBaseInfo.getItemNum(this.data.item).toString();
this.labels[2].getComponent(cc.Label).string = this.data.limit > 0 ? t : "∞";
};
return n([ v ], e);
}(g.UIComponent);
o.MysticShopRender = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/resmgr/ResMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RecastModel": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/TowerModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],
NewOptionalGiftNode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "523d1/dTCxNbJt3CT9wvN8q", "NewOptionalGiftNode");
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
o.NewOptionalGiftNode = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/mgrs/LocalStorageMgr"), p = t("../../../../scripts/models/RoleOtherInfo"), l = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../../scripts/gui/uicomponents/UIComponent"), u = t("../../../../scripts/core/events/MessageCenter"), d = t("../../../../scripts/utils/EvName"), g = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), m = t("../../../../scripts/gui/uicomponents/Alert"), f = t("../../../../scripts/models/InventoryModel"), y = cc._decorator, v = y.ccclass, _ = y.property, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "storeUI/NewOptionalGiftNode";
e.itemTemplate = null;
e.content = null;
e.desLabel = null;
e.id = -1;
e.idArr = [];
e.index = -1;
e.listAy = [];
e.checkId = -1;
e.data = null;
e.neednum = -1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
};
e.prototype.start = function() {
this.showItemInfo();
this.idArr = this.getArr();
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(d.EvName.SELECT_GIFT_ID, this.onSelectGiftId, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(d.EvName.SELECT_GIFT_ID, this.onSelectGiftId, this);
};
e.prototype.onSelectGiftId = function(t, e) {
var o = this.isInArr(e);
this.desLabel.string = "";
if (-1 == o) {
if (1 == this.neednum) {
this.idArr = [];
this.idArr.push(e);
this.refreshList();
} else this.idArr.push(e);
this.showItemInfo();
} else this.idArr.splice(o, 1);
};
e.prototype.isInArr = function(t) {
for (var e = 0; e < this.idArr.length; e++) if (t[0] == this.idArr[e][0] && t[1] == this.idArr[e][1]) return e;
return -1;
};
e.prototype.refreshList = function() {
for (var t in this.listAy) this.listAy[t].refreshNode(this.idArr[0]);
};
e.prototype.getArr = function() {
var t = [], e = {}, o = c.LocalStorageMgr.getItem(l.RoleBaseInfo.roleID + p.RoleOtherInfo.giftendtime + "localGiftData");
o && (e = JSON.parse(o));
e[this.id].hasOwnProperty("choose" + this.index) && (t = e[this.id]["choose" + this.index]);
return t;
};
e.prototype.setData = function(t, e, o) {
var i = {};
this.data = t;
this.id = e;
this.index = o;
var s = c.LocalStorageMgr.getItem(l.RoleBaseInfo.roleID + p.RoleOtherInfo.giftendtime + "localGiftData");
s && (i = JSON.parse(s));
this.listAy = [];
this.content.removeAllChildren(!1);
for (var n = 0; n < t.giftObj[e]["awardArr" + o].length; n++) {
var r = cc.instantiate(this.itemTemplate), a = r.getComponent("NewOptionalGiftNodeCell");
this.listAy.push(a);
this.content.addChild(r);
a.setData(t.giftObj[e]["awardArr" + o][n][0], t.giftObj[e]["awardArr" + o][n][1], this.id, this.index, i);
if (i[this.id].hasOwnProperty("choose" + this.index)) for (var h = i[this.id]["choose" + this.index], u = 0; u < h.length; u++) h[u][0] == t.giftObj[e]["awardArr" + o][n][0] && this.onSelectGiftId(null, [ t.giftObj[e]["awardArr" + o][n][0], t.giftObj[e]["awardArr" + o][n][1] ]);
}
this.neednum = t.giftObj[e]["n" + o];
};
e.prototype.showItemInfo = function() {
if (1 == this.idArr.length) {
var t = a.getItem(this.idArr[0][0], "item"), e = r.getText(t.Description) + f.InventoryModel.getCycleNotRemainDes(t);
this.desLabel.string = e;
} else this.desLabel.string = "";
};
e.prototype.onEnterBtn = function() {
if (this.idArr.length == this.neednum) {
var t = {}, e = c.LocalStorageMgr.getItem(l.RoleBaseInfo.roleID + p.RoleOtherInfo.giftendtime + "localGiftData");
e && (t = JSON.parse(e));
t[this.id]["choose" + this.index] = this.idArr;
c.LocalStorageMgr.setItem(l.RoleBaseInfo.roleID + p.RoleOtherInfo.giftendtime + "localGiftData", JSON.stringify(t));
u.MessageCenter.dispatch(d.EvName.SELECT_OPTIONAL_ID);
g.PopUpMgr.removePopUp(this.node);
} else m.default.show(r.getText(4509));
};
e.prototype.onCancleBtn = function() {
g.PopUpMgr.removePopUp(this.node);
};
n([ _(cc.Node) ], e.prototype, "itemTemplate", void 0);
n([ _(cc.Node) ], e.prototype, "content", void 0);
n([ _(cc.Label) ], e.prototype, "desLabel", void 0);
return n([ v ], e);
}(h.UIComponent);
o.NewOptionalGiftNode = M;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/LocalStorageMgr": void 0,
"../../../../scripts/models/InventoryModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],
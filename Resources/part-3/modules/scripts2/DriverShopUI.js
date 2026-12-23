DriverShopUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a8afaz7AVtE6aWysJyKVSg1", "DriverShopUI");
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
o.DriverShopUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../scripts/models/RoleOtherInfo"), d = t("../../../scripts/models/DriverModel"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/gui/uicomponents/Alert"), f = t("../../../scripts/core/ui/mgrs/PopUpMgr"), m = t("../../../scripts/models/StoreModel"), v = t("../../../scripts/models/MarryModel"), y = t("../../../scripts/models/InventoryModel"), I = t("../../../scripts/gamescenes/objects/components/PStater"), b = t("../../../scripts/gamescenes/objects/components/Runner"), C = t("../../../scripts/models/UserModel"), _ = t("../../../scripts/models/SwornModel"), M = t("../../../scripts/models/CrossServiceModel"), B = cc._decorator.ccclass, N = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.container = null;
e.lbDes = null;
e.lbSelPrice = null;
e.silverNum = null;
e.goldNum = null;
e.closeBtn = null;
e.tipBtn = null;
e.saveBtn = null;
e.sv = null;
e.payLabel = null;
e.goldSpr = null;
e.roleNode = null;
e.playerAction = null;
e.stableCell = null;
e.driverListData = [];
e.selectDriverId = 0;
e.visitType = 0;
e.driverName = "";
e.selectItemjs = null;
e.voiceToggle = null;
e.syncToggle = null;
e.title = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.container = this.getPathByNode("frame2/scrollview/view/content");
this.lbDes = this.getPathByNode("frame1/label3").getComponent(cc.Label);
this.lbSelPrice = this.getPathByNode("frame1/shopgold/label5").getComponent(cc.Label);
this.saveBtn = this.getPathByNode("frame1/button3");
this.sv = this.getPathByNode("frame1/label3").getComponent(cc.ScrollView);
this.payLabel = this.getPathByNode("frame1/label4");
this.goldSpr = this.getPathByNode("frame1/shopgold");
this.roleNode = this.getPathByNode("frame1/sprite1");
this.stableCell = this.getPathByNode("frame2/scrollview/stableCell");
this.stableCell.removeFromParent(!1);
this.lbDes.string = "";
this.voiceToggle = this.getPathByNode("frame1/toggle");
this.addButtonListen(this.voiceToggle, this, this.onClickVoiceToggle);
this.syncToggle = this.getPathByNode("frame1/syncToggle");
this.syncToggle.active = 2 == this.visitType;
this.title = this.getPathByNode("title");
this.title.active = 2 == this.visitType;
this.tipBtn = this.getPathByNode("frame1/tip");
this.tipBtn.active = 2 != this.visitType;
if (2 == this.visitType) {
this.saveBtn.getComponentInChildren(cc.Label).string = a.getText(6011670);
this.syncToggle.getChildByName("checkmark").active = h.RoleOtherInfo.isSyncMount;
this.addButtonListen(this.syncToggle, this, this.onClickSyncToggle);
}
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(u.EvName.SUCCESS_SAVE_MOUNT_EVENT, this.updateStatus, this);
l.MessageCenter.on(u.EvName.SELECT_ITEM_EVENT, this.selectItemEvent, this);
l.MessageCenter.on(u.EvName.SET_ROLE_INFO_MOUNT_SYNC, this.setMountSync, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(u.EvName.SUCCESS_SAVE_MOUNT_EVENT, this.updateStatus, this);
l.MessageCenter.off(u.EvName.SELECT_ITEM_EVENT, this.selectItemEvent, this);
l.MessageCenter.off(u.EvName.SET_ROLE_INFO_MOUNT_SYNC, this.setMountSync, this);
};
e.prototype.setMountSync = function() {
this.syncToggle.getChildByName("checkmark").active = h.RoleOtherInfo.isSyncMount;
var t = h.RoleOtherInfo.showMountObj.e;
if (this.selectDriverId != t) {
for (var e = null, o = 0; o < this.container.children.length; o++) {
var i = this.container.children[o].getComponent("DriverShopCell");
i.data == h.RoleOtherInfo.showMountObj.e && (e = i);
}
if (this.selectItemjs) {
this.selectItemjs.selectEvent(!1);
this.selectItemjs = null;
}
if (e) {
this.selectItemjs = e;
e.selectEvent(!0);
}
this.selectDriverId = t;
if (this.selectDriverId > 0) {
var s = r.getItem(this.selectDriverId, "mount");
this.lbDes.string = a.getText(s.describe);
var n = h.RoleOtherInfo.mountObj;
this.setPayInfo(!n.hasOwnProperty(this.selectDriverId));
n.hasOwnProperty(s.replace) ? this.lbSelPrice.string = s.upgrade : this.lbSelPrice.string = s.price;
}
this.showRoleAction(this.selectDriverId);
}
};
e.prototype.start = function() {
var t = this;
this.lbSelPrice.string = "";
this.addButtonListen(this.saveBtn, this, this.onClickSave);
cc.assetManager.getBundle("fashion").load("coatIcon/icon_mont", cc.SpriteAtlas, function(e, o) {
if (!e) {
t.showListItems();
o.addRef();
var i = h.RoleOtherInfo.mountObj.e;
2 == t.visitType && (i = h.RoleOtherInfo.showMountObj.e);
d.DriverModel.getLocationMountState() ? t.driverListData.indexOf(i) < 0 && t.showRoleAction(i) : t.showRoleAction(i);
}
});
};
e.prototype.showRoleAction = function(t) {
this.roleNode.destroyAllChildren();
if (t > 0) {
d.DriverModel.isShopState = !0;
var e = C.UserModel.getShopMountPlayerRole(), o = e.getComponent("ShopMountPlayer");
o.setActionName("qi_run_F1");
o.setMapIsUI(t);
var i = e.getComponent(I.PStater), s = e.getComponent(b.Runner);
s.running = 1;
i.state = I.State.STATE_MOVE;
s.direction = b.Direction.LEFT;
this.playerAction = e;
this.roleNode.addChild(this.playerAction);
var n = r.getItem(t, "mount");
this.lbDes.string = a.getText(n.describe);
} else {
this.playerAction = C.UserModel.getFashionPlayerRole();
this.roleNode.addChild(this.playerAction);
}
};
e.prototype.onClickTip = function() {
g.default.show(a.getText(0 == this.visitType ? 1536 : 1537));
};
e.prototype.onClickClose = function() {
f.PopUpMgr.removePopUp(this.node, !0);
};
e.prototype.onClickSave = function() {
var t = this, e = h.RoleOtherInfo.mountObj;
if (0 == this.visitType) if (e.hasOwnProperty(this.selectDriverId)) d.DriverModel.reqBuyMount(this.selectDriverId); else {
var o = this, i = r.getItem(this.selectDriverId, "mount");
if (i) {
var s = i.price, n = i.call, c = a.getText("1063").replace(/\[1\]/, s);
c = c.replace(/\[2\]/, a.getText(n));
if (0 != i.replace) {
var f = p.RoleBaseInfo.getStorableItemObj(), I = v.MarryModel.storageEquip;
if (e.hasOwnProperty(i.replace)) {
s = i.upgrade;
n = i.call;
var b = r.getItem(i.replace, "mount").call;
c = (c = a.getText("5787").replace(/\[1\]/, s).replace(/\[2\]/, a.getText(b)).replace(/\[3\]/, a.getText(n))).replace(/\[2\]/, a.getText(n));
} else {
if (f.hasOwnProperty(i.bag)) {
g.default.show(a.getText(5798), [ {
flag: 0,
name: a.getText("332")
}, {
flag: 1,
name: a.getText("333")
} ], function(t) {
0 == t && y.InventoryModel.itemUsePopLayer(f[i.bag]);
}.bind(this));
return;
}
if (I.hasOwnProperty(i.bag)) {
g.default.show(a.getText(5867));
return;
}
}
}
g.default.show(c, [ {
flag: 0,
name: a.getText("332")
}, {
flag: 1,
name: a.getText("333")
} ], function(t) {
0 == t && (p.RoleBaseInfo.gold < parseInt(s) ? m.StoreModel.openChargeList() : d.DriverModel.reqBuyMount(o.selectDriverId));
}.bind(this));
}
} else if (2 == this.visitType) {
M.CrossServiceModel.needLocalUrlAndPort(function() {
d.DriverModel.reqBuyMount(t.selectDriverId, 1);
});
l.MessageCenter.dispatch(u.EvName.CLOSE_DRIVER_SHOP);
} else d.DriverModel.reqBuyMount(this.selectDriverId);
};
e.prototype.setData = function(t, e) {
this.driverListData = t;
this.selectItemjs = null;
this.visitType = e;
};
e.prototype.showListItems = function() {
var t = h.RoleOtherInfo.mountObj;
2 == this.visitType && (t = h.RoleOtherInfo.showMountObj);
if (t.hasOwnProperty("e")) {
this.selectDriverId = t.e;
this.showRoleAction(this.selectDriverId);
}
this.container.getComponent("UISuperLayout").total(this.driverListData.length);
this.setPayInfo(!1);
};
e.prototype.setPayInfo = function(t) {
this.payLabel && (this.payLabel.active = 1 != this.visitType && t);
this.goldSpr && (this.goldSpr.active = 1 != this.visitType && t);
if (this.voiceToggle) {
var e = !1;
this.selectDriverId > 0 && (e = 1 == r.getItem(this.selectDriverId, "mount").voice && !t);
(e = e && 2 != this.visitType) && (this.voiceToggle.getChildByName("checkmark").active = d.DriverModel.isVoiceOpen(this.selectDriverId));
this.voiceToggle.active = e;
}
};
e.prototype.onRefreshEvent = function(t, e) {
t.active = !0;
var o = t.getComponent("DriverShopCell");
if (o) {
this.selectDriverId == this.driverListData[e] && (this.selectItemjs = o);
o.setData(this.driverListData[e], this.visitType, this.selectDriverId);
o.start();
} else {
o = t.addComponent("DriverShopCell");
this.selectDriverId == this.driverListData[e] && (this.selectItemjs = o);
o.setData(this.driverListData[e], this.visitType, this.selectDriverId);
}
};
e.prototype.selectItemEvent = function(t, e) {
if (this.selectDriverId != e.tag1) {
if (this.selectItemjs) {
this.selectItemjs.selectEvent(!1);
this.selectItemjs = null;
}
this.selectItemjs = e.target;
e.target.selectEvent(!0);
this.selectDriverId = e.tag1;
var o = r.getItem(this.selectDriverId, "mount");
this.lbDes.string = a.getText(o.describe);
var i = h.RoleOtherInfo.mountObj;
this.setPayInfo(!i.hasOwnProperty(e.tag1));
i.hasOwnProperty(o.replace) ? this.lbSelPrice.string = o.upgrade : this.lbSelPrice.string = o.price;
} else if (0 != this.visitType) {
this.selectDriverId = 0;
this.lbDes.string = "";
this.lbSelPrice.string = "";
this.selectItemjs = null;
e.target.selectEvent(!1);
}
this.showRoleAction(this.selectDriverId);
};
e.prototype.updateStatus = function() {
if (0 == this.visitType) {
var t = h.RoleOtherInfo.mountObj;
this.setPayInfo(!t.hasOwnProperty(this.selectDriverId));
}
};
e.prototype.onClickSyncToggle = function() {
h.RoleOtherInfo.isSyncMount || M.CrossServiceModel.needLocalUrlAndPort(function() {
_.SwornModel.setPlayerCardMoutsSync();
});
};
e.prototype.onClickVoiceToggle = function(t) {
var e = d.DriverModel.isVoiceOpen(this.selectDriverId);
t.node.getChildByName("checkmark").active = !e;
d.DriverModel.openVoice(this.selectDriverId, !e);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
var e = cc.assetManager.getBundle("fashion").get("coatIcon/icon_mont", cc.SpriteAtlas);
e && e.decRef();
d.DriverModel.isShopState = !1;
this.stableCell.destroy();
};
return n([ B ], e);
}(c.UIComponent);
o.DriverShopUI = N;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/objects/components/PStater": void 0,
"../../../scripts/gamescenes/objects/components/Runner": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/CrossServiceModel": void 0,
"../../../scripts/models/DriverModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/SwornModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],
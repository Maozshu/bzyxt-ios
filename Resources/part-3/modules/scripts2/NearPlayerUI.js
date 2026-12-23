NearPlayerUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d3849Npb91G46FI1r3vdShR", "NearPlayerUI");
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
o.NearPlayerUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/SwornModel"), c = t("../../../scripts/models/MultiPlayerModel"), l = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/core/events/MessageCenter"), d = t("../../../scripts/utils/EvName"), u = t("../../../scripts/mgrs/LayerMgr"), g = cc._decorator, f = g.ccclass, m = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "huashan/NearBy";
e.listView = null;
e.itemRender = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.listView = this.getPathByNode("Bg/RightNode/scrollview/view/content");
this.itemRender = this.getPathByNode("line");
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
e.prototype.start = function() {
a.SwornModel.reqFriendList(1);
};
e.prototype.checkRoleFriend = function(t, e) {
var o = {};
if (e.hasOwnProperty("friendList")) {
var i = e.friendList;
for (var s in i) o[i[s].friendId] = i[s];
}
var n = c.MultiPlayerModel.getMultiPlayerList(o);
this.showNearListUI(n);
};
e.prototype.showNearListUI = function(t) {
this.listView.removeAllChildren();
for (var e = 0; e < t.length; e++) {
var o = cc.instantiate(this.itemRender);
o.active = !0;
this.listView.addChild(o);
o.addComponent("NearRoleRender").dataChanged(t[e]);
}
};
e.prototype.findFriendCallBack = function(t, e) {
if (1 == e.eRet) {
p.PopUpMgr.removePopUp(this.node);
l.default.prefabs.load("comUI/RoleInfoUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
p.PopUpMgr.addPopUp(i, u.LayerMgr.popUpLayer, 1, !0);
i.addComponent("NearPlayerInfo").setBtns(e);
});
}
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(d.EvName.MULTIP_NEAR_PLAYER_EVENT, this.checkRoleFriend, this);
h.MessageCenter.on(d.EvName.FINS_FRIENDID, this.findFriendCallBack, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(d.EvName.MULTIP_NEAR_PLAYER_EVENT, this.checkRoleFriend, this);
h.MessageCenter.off(d.EvName.FINS_FRIENDID, this.findFriendCallBack, this);
};
return n([ f ], e);
}(r.UIComponent));
o.NearPlayerUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/MultiPlayerModel": void 0,
"../../../scripts/models/SwornModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],
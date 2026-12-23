ShowNearPlayerUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "91027Yh2fBC55MyVn5RwtY3", "ShowNearPlayerUI");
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
o.ShowNearPlayerUI = void 0;
var r = t("../../../scripts/models/MultiPlayerModel"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/mgrs/LayerMgr"), h = t("../../../scripts/core/events/MessageCenter"), d = t("../../../scripts/utils/EvName"), u = cc._decorator, g = u.ccclass, f = (u.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "fuben/nearPlayer";
e.nearArray = [];
e.list = null;
e.itemRender = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.list = this.getPathByNode("frame1/scrollview1/view/content");
this.itemRender = this.getPathByNode("frame1/scrollview1/view/content/framecopy");
this.itemRender.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemRender.destroy();
};
e.prototype.setData = function() {
this.nearArray = r.MultiPlayerModel.getCopyNearPlayer();
this.list.removeAllChildren();
for (var t = 0; t < this.nearArray.length; t++) {
var e = cc.instantiate(this.itemRender);
this.list.addChild(e);
e.addComponent("ShowNearPlayerRender").dataChanged(this.nearArray[t]);
}
};
e.prototype.findFriendCallBack = function(t, e) {
1 == e.eRet && c.default.prefabs.load("comUI/RoleInfoUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
l.PopUpMgr.addPopUp(i, p.LayerMgr.popUpLayer, 1, !0);
i.addComponent("TeamShowPlayer").setNewDatas(e, [ 3374, 1459, 1458 ], 0);
});
};
e.prototype.onRoleFriendCallBack = function(t, e) {
1 == e.eRet && c.default.prefabs.load("comUI/RoleInfoUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
l.PopUpMgr.addPopUp(i, p.LayerMgr.popUpLayer, 1, !0);
i.addComponent("TeamShowPlayer").setNewDatas(e, [ 1459, 1458 ], 1);
});
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(d.EvName.FINS_FRIENDID, this.findFriendCallBack, this);
h.MessageCenter.on(d.EvName.FINDS_FRIEND_INFO, this.onRoleFriendCallBack, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(d.EvName.FINS_FRIENDID, this.findFriendCallBack, this);
h.MessageCenter.off(d.EvName.FINDS_FRIEND_INFO, this.onRoleFriendCallBack, this);
};
return n([ g ], e);
}(a.UIComponent));
o.ShowNearPlayerUI = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/MultiPlayerModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],
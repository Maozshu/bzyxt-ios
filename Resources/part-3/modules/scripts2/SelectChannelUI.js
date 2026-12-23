SelectChannelUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bb31dX2yR5CXJ3YiUIPMUAc", "SelectChannelUI");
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
o.SelectChannelUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/MultiPlayerModel"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/gameconfigs/LangMgr"), u = t("../../../scripts/models/ColorVerModel"), g = t("../../../scripts/mgrs/GSceneMgr"), f = t("../../../scripts/models/UserModel"), m = t("../../../scripts/models/CopyFightModel"), v = cc._decorator, y = v.ccclass, I = (v.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "huashan/ChooseLine";
e.mapId = 0;
e.listView = null;
e.item = null;
e.selected = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.mapId = 0;
this.listView = this.getPathByNode("Bg/RightNode/scrollview/view/content");
this.item = this.getPathByNode("Bg/RightNode/scrollview/view/content/line");
this.item.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
if (!this.selected) {
m.CopyFightModel.destroy();
u.ColorVerModel.changeColorBeforeOut(null, function() {
g.GSceneMgr.go2Scene(g.GSceneMgr.getCurSceneID(), cc.v3(f.UserModel.playerPos.x, f.UserModel.playerPos.y), !1, !0);
});
}
};
e.prototype.start = function() {
a.MultiPlayerModel.reqEnterMapJam();
};
e.prototype.updateCallBackEvent = function(t, e) {
this.mapId = e.mapId;
for (var o = e.mapJamInfo, i = [], s = 0; s < o.length; s++) {
var n = o[s], r = {
sceneID: n.sceneID,
status: n.status,
index: Math.ceil(s + 1),
RoleCount: n.RoleCount,
Limit: n.RoleLimit
};
i.push(r);
}
this.listView && this.listView.removeAllChildren();
for (var a = 0; a < i.length; a++) {
var c = cc.instantiate(this.item);
this.listView.addChild(c);
c.addComponent("ChannelRender").dataChanged(i[a]);
}
};
e.prototype.selectChanelCallBack = function(t, e) {
if (4 == e.status) h.default.show(d.getText(1495)); else {
c.PopUpMgr.removePopUp(this.node);
a.MultiPlayerModel.reqEnterMapScene(e.sceneID, e.index);
this.selected = !0;
}
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(p.EvName.STC_SUCCESS_ENTER_MAP, this.updateCallBackEvent, this);
l.MessageCenter.on(p.EvName.SELECT_CHANNEL_EVENT, this.selectChanelCallBack, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(p.EvName.STC_SUCCESS_ENTER_MAP, this.updateCallBackEvent, this);
l.MessageCenter.off(p.EvName.SELECT_CHANNEL_EVENT, this.selectChanelCallBack, this);
};
return n([ y ], e);
}(r.UIComponent));
o.SelectChannelUI = I;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../../scripts/models/CopyFightModel": void 0,
"../../../scripts/models/MultiPlayerModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],
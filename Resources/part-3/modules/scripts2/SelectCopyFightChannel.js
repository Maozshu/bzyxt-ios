SelectCopyFightChannel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bcac9CWnshNjY8a4plMBt0B", "SelectCopyFightChannel");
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
o.SelectCopyFightChannel = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/SServerFightModel"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/models/CopyFightModel"), d = t("../../../scripts/models/ColorVerModel"), u = t("../../../scripts/mgrs/GSceneMgr"), g = t("../../../scripts/models/UserModel"), f = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curLineArray = [];
e.curIdx = 0;
e.channelLineArray = [];
e.serverMap = [];
e.selectServerIdx = 0;
e.countList = [];
e.serverArray = [];
e.svrLineNode = [];
e.selected = !1;
e.list = null;
e.itemRender = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.list = this.getPathByNode("Bg/RightNode/scrollview/view/content");
this.itemRender = this.getPathByNode("Bg/RightNode/scrollview/view/content/line");
for (var e = 1; e <= 10; e++) {
var o = this.getPathByNode("Bg/LeftNode/toggleContainer/toggle" + e);
this.getPathByNode("Bg/LeftNode/toggleContainer/toggle" + e + "/Label").getComponent(cc.Label).string = a.getText(4402).replace(/\[1\]/, e);
this.addButtonListen(o, this, this.onBtnListItemSelect, e - 1);
this.svrLineNode.push(o);
}
for (var i = 1; i <= 4; i++) {
var s = this.getPathByNode("Bg/toggleContainer/toggle" + i);
this.addButtonListen(s, this, this.onSelectCallBack, i - 1);
}
this.itemRender.removeFromParent(!1);
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(p.EvName.SELECT_COPY_SERVER_EVENT, this.selectServerList, this);
l.MessageCenter.on(p.EvName.SELECT_COPY_CHANNEL_EVENT, this.onListItemSelect, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(p.EvName.SELECT_COPY_SERVER_EVENT, this.selectServerList, this);
l.MessageCenter.off(p.EvName.SELECT_COPY_CHANNEL_EVENT, this.onListItemSelect, this);
};
e.prototype.setData = function(t, e) {
this.countList = t;
this.serverMap = e;
};
e.prototype.start = function() {
this.showBaseUI();
};
e.prototype.showBaseUI = function() {
for (var t = 0; t < 10; t++) if (t < this.countList.length) {
var e = {
id: this.countList[t],
index: t + 1
};
this.serverArray.push(e);
} else this.svrLineNode[t].active = !1;
if (this.serverMap.length > 0) {
this.channelLineArray = this.serverMap[0];
this.serverMap[0].length && this.showServerLineData();
}
};
e.prototype.onBtnListItemSelect = function(t) {
var e = t.node.tag1;
if (e != this.selectServerIdx) {
this.selectServerIdx = e;
c.SServerFightModel.reqAllServerList(e + 1);
}
};
e.prototype.onSelectCallBack = function(t) {
var e = t.node.tag1;
this.curIdx != e && this.resetLineStart(e);
};
e.prototype.resetLineStart = function(t) {
this.curIdx = t;
this.showServerLineData();
};
e.prototype.showServerLineData = function() {
this.list.removeAllChildren();
this.curLineArray = this.getChannelLine();
for (var t = 0; t < this.curLineArray.length; t++) {
var e = cc.instantiate(this.itemRender);
this.list.addChild(e);
e.active = !0;
e.addComponent("CopyChannelRender").dataChanged(this.curLineArray[t]);
}
};
e.prototype.getChannelLine = function() {
var t = [], e = 10 * this.curIdx, o = 10 * this.curIdx + 10;
if (e >= this.channelLineArray.length) return t;
for (var i = e; i < o; i++) if (i < this.channelLineArray.length) {
var s = this.channelLineArray[i], n = {
index: parseInt(e + t.length + 1),
sceneID: s.sceneID,
status: s.status,
RoleLimit: s.RoleLimit,
RoleCount: 0
};
s.hasOwnProperty("RoleCount") && (n.RoleCount = s.RoleCount);
t.push(n);
}
return t;
};
e.prototype.selectServerList = function(t, e) {
e.length && e[0].length ? this.channelLineArray = e[0] : this.channelLineArray = [];
this.resetLineStart(0);
};
e.prototype.onListItemSelect = function(t, e) {
var o = this.serverArray[this.selectServerIdx];
c.SServerFightModel.reqConnectServers(parseInt(o.id), e.sceneID);
this.selected = !0;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemRender.destroy();
if (!this.selected) {
h.CopyFightModel.setSelectCopyModel(1);
c.SServerFightModel.destroy();
d.ColorVerModel.changeColorBeforeOut(null, function() {
u.GSceneMgr.go2Scene(u.GSceneMgr.getCurSceneID(), cc.v3(g.UserModel.playerPos.x, g.UserModel.playerPos.y), !1, !0);
});
}
};
return n([ f ], e);
}(r.UIComponent);
o.SelectCopyFightChannel = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../../scripts/models/CopyFightModel": void 0,
"../../../scripts/models/SServerFightModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],
ArenaInviteUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1837aPvj85LtaZW/2zpdPdc", "ArenaInviteUI");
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
o.ArenaInviteUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gui/uicomponents/Alert"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/gui/uicomponents/UISuperLayout"), l = t("../../../scripts/utils/EvName"), h = t("../../model3/ArenaTeamModel"), u = t("../../../scripts/gameconfigs/LangMgr"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.item = null;
e.nameEdit = null;
e.btnSearch = null;
e.emptyBg = null;
e.superLayout = null;
e.reg = "";
e.page = 1;
e.list = [];
e.haveMore = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.addButtonListen(this.btnSearch, this, this.onClickSearch);
this.emptyBg = this.getPathByNode("scrollview/empty");
this.superLayout = this.content.getComponent(p.default);
h.ArenaTeamModel.reqQueryRole(this.page, this.reg);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName.ARENA_T_GET_ROLE_LIST, this.onGetRoleList, this);
r.MessageCenter.on(l.EvName.ARENA_T_INVITE_SUCCESS, this.onInviteSuccess, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName.ARENA_T_GET_ROLE_LIST, this.onGetRoleList, this);
r.MessageCenter.off(l.EvName.ARENA_T_INVITE_SUCCESS, this.onInviteSuccess, this);
};
e.prototype.onGetRoleList = function(t, e) {
this.page = e.Page;
1 == this.page && (this.list = []);
if (e) {
for (var o = e.wuLinTeamRoleInfoForQueryList, i = 0; i < o.length; i++) this.list.push(o[i]);
this.haveMore = e.TotalCount > this.list.length;
}
this.emptyBg.active = this.list.length <= 0;
this.superLayout.total(this.list.length);
};
e.prototype.onInviteSuccess = function(t, e) {
for (var o = -1, i = 0; i < this.list.length; i++) if (this.list[i].RoleId == e) {
o = i;
break;
}
if (o < 0) cc.log("不存在这个可邀请玩家"); else {
this.list[o].Status = 1;
var s = this.superLayout.childrenByIndex(o);
s && this.superLayout.notifyRefreshItem(s);
}
};
e.prototype.onRefreshEvent = function(t, e) {
var o = this.list[e];
o && t && cc.isValid(t, !0) && t.show && t.show(o);
};
e.prototype.onPullUpEvent = function() {
if (this.haveMore) {
this.page++;
this.haveMore = !1;
h.ArenaTeamModel.reqQueryRole(this.page, this.reg);
}
};
e.prototype.onClickSearch = function() {
var t = this.nameEdit.getComponent(cc.EditBox);
if (t.string.split(" ").length <= 0) a.default.show(u.getText(6000233)); else {
this.reg = t.string;
this.page = 1;
this.haveMore = !1;
h.ArenaTeamModel.reqQueryRole(this.page, this.reg);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ m(cc.Node) ], e.prototype, "content", void 0);
n([ m(cc.Node) ], e.prototype, "item", void 0);
n([ m(cc.Node) ], e.prototype, "nameEdit", void 0);
n([ m(cc.Node) ], e.prototype, "btnSearch", void 0);
return n([ g ], e);
}(c.UIComponent);
o.ArenaInviteUI = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/ArenaTeamModel": "ArenaTeamModel"
} ],
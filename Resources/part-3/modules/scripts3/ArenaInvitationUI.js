ArenaInvitationUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3ed50SrqQlIZYpG8hzC0mhB", "ArenaInvitationUI");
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
o.ArenaInvitationUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/utils/EvName"), p = t("../../model3/ArenaTeamModel"), l = t("./ArenaInvitationItem"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.item = null;
e.tip = null;
e.list = [];
e.idx = 0;
e.scrollView = null;
e.emptyBg = null;
e.tempLength = 120;
e.maxPage = 4;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.tip = this.getPathByNode("tip");
this.emptyBg = this.getPathByNode("scrollview/empty");
this.tip.active = !1;
this.scrollView = this.content.parent.parent;
p.ArenaTeamModel.reqInviteList();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(c.EvName.ARENA_T_GET_INVITE_LIST, this.onGetInviteList, this);
r.MessageCenter.on(c.EvName.ARENA_T_DELETE_INVITE, this.onDeleteSuccess, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(c.EvName.ARENA_T_GET_INVITE_LIST, this.onGetInviteList, this);
r.MessageCenter.off(c.EvName.ARENA_T_DELETE_INVITE, this.onDeleteSuccess, this);
};
e.prototype.onDeleteSuccess = function(t, e) {
for (var o = -1, i = 0; i < this.list.length; i++) if (this.list[i].TeamId == e) {
o = i;
break;
}
if (o < 0) cc.log("没有哇！"); else {
this.list.splice(o, 1);
var s = this.content.children[o];
s.removeFromParent();
s.destroy();
this.emptyBg.active = this.list.length <= 0;
}
};
e.prototype.onGetInviteList = function(t, e) {
if (e) {
for (var o = e.WuLinTeamInviteInfoList, i = 0; i < o.length; i++) this.list.push(o[i]);
this.loadItems();
}
this.emptyBg.active = this.list.length <= 0;
};
e.prototype.loadItems = function() {
for (var t = this.idx; t < this.list.length; t++) {
var e = cc.instantiate(this.item);
e.getComponent(l.ArenaInvitationItem).setData(this.list[t]);
this.content.addChild(e);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ d(cc.Node) ], e.prototype, "content", void 0);
n([ d(cc.Node) ], e.prototype, "item", void 0);
return n([ u ], e);
}(a.UIComponent);
o.ArenaInvitationUI = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/ArenaTeamModel": "ArenaTeamModel",
"./ArenaInvitationItem": "ArenaInvitationItem"
} ],
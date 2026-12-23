ArenaJoinTeamUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "27d869TkzZJ7ZZ3GZJuw3S2", "ArenaJoinTeamUI");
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
o.ArenaJoinTeamUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gui/uicomponents/Alert"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/utils/EvName"), l = t("../../model3/ArenaTeamModel"), h = t("./ArenaJoinItem"), u = t("../../../scripts/gameconfigs/LangMgr"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.item = null;
e.nameEdit = null;
e.btnSearch = null;
e.reg = "";
e.page = 1;
e.list = [];
e.idx = 0;
e.scrollView = null;
e.haveMore = !1;
e.emptyBg = null;
e.tempLength = 120;
e.maxPage = 4;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.addButtonListen(this.btnSearch, this, this.onClickSearch);
this.emptyBg = this.getPathByNode("scrollview/empty");
l.ArenaTeamModel.reqTeamList(this.page, this.reg);
this.scrollView = this.content.parent.parent;
this.scrollView.on("bounce-bottom", this.onBounce, this);
};
e.prototype.onBounce = function() {
if (this.content.y - (this.content.height * this.content.anchorY - this.content.parent.height) > this.tempLength && this.haveMore) {
this.page++;
this.haveMore = !1;
l.ArenaTeamModel.reqTeamList(this.page, this.reg);
}
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(p.EvName.ARENA_T_GET_TEAM_LIST, this.onGetList, this);
r.MessageCenter.on(p.EvName.ARENA_T_APPLY_SUCCESS, this.onSendApply, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(p.EvName.ARENA_T_GET_TEAM_LIST, this.onGetList, this);
r.MessageCenter.off(p.EvName.ARENA_T_APPLY_SUCCESS, this.onSendApply, this);
};
e.prototype.onSendApply = function(t, e) {
for (var o = -1, i = 0; i < this.list.length; i++) if (this.list[i].TeamId == e) {
o = i;
break;
}
var s = this.list[o];
if (1 != s.Status) {
s.Status = 1;
this.content.children[o].getComponent(h.ArenaJoinItem).setData(this.list[o]);
} else cc.log("数据有问题吧，怎么已经申请过了？-Akasaka");
};
e.prototype.onGetList = function(t, e) {
if (1 == this.page) {
this.list = [];
this.idx = 0;
this.content.destroyAllChildren();
}
if (e) {
for (var o = e.WuLinTeamInfoForQueryList, i = 0; i < o.length; i++) this.list.push(o[i]);
this.haveMore = e.TotalCount > this.list.length;
}
this.emptyBg.active = this.list.length <= 0;
this.loadItems();
};
e.prototype.loadItems = function() {
for (var t = this.idx; t < this.list.length; t++) {
var e = cc.instantiate(this.item);
e.getComponent(h.ArenaJoinItem).setData(this.list[t]);
this.content.addChild(e);
}
};
e.prototype.onClickSearch = function() {
var t = this.nameEdit.getComponent(cc.EditBox);
if (t.string.split(" ").length <= 0) a.default.show(u.getText(6000233)); else {
this.page = 1;
this.reg = t.string;
this.haveMore = !1;
l.ArenaTeamModel.reqTeamList(this.page, this.reg);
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
o.ArenaJoinTeamUI = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/ArenaTeamModel": "ArenaTeamModel",
"./ArenaJoinItem": "ArenaJoinItem"
} ],
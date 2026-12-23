ArenaBgUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4a1d6rTdvVBfKkTyhzdimqr", "ArenaBgUI");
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
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gui/uiComSCript/ComBgUI"), p = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/utils/EvName"), h = t("../../mgrs3/WuLinAssemblyMgr"), u = t("../../model3/WuLinAssemblyModel"), d = t("./ArenaBtnList"), g = cc._decorator, m = g.ccclass, f = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curNode = null;
e.curPage = "";
e.lastPage = "";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = p.default.wulinBundle.get("arenaMatchUI/ArenaBtnList", cc.Prefab);
if (e) {
var o = cc.instantiate(e);
o.addComponent(d.default);
this.midleNode.addChild(o);
}
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName.CHANGE_PAGE, this.onPageBtn, this);
r.MessageCenter.on(l.EvName.CHECK_WULIN_CROSS, this.onOpenChooseServer, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName.CHANGE_PAGE, this.onPageBtn, this);
r.MessageCenter.off(l.EvName.CHECK_WULIN_CROSS, this.onOpenChooseServer, this);
};
e.prototype.start = function() {};
e.prototype.onBack = function(e) {
t.prototype.onBack.call(this, e);
this.closeWeb();
};
e.prototype.closeWeb = function() {
h.WuLinAssemblyMgr.reqCloseAssembly();
u.WuLinAssemblyModel.reqCancleWulinType(1);
};
e.prototype.onOpenChooseServer = function() {
a.PopUpMgr.removePopUp(this.node);
this.closeWeb();
};
e.prototype.onPageBtn = function(t, e) {
if (e != this.curPage) {
if ("close" == e) {
if (!(this.lastPage.length > 0)) {
a.PopUpMgr.removePopUp(this.node);
return;
}
this.changePage(this.lastPage);
this.lastPage = "";
}
"ArenaTSignUpUI" == this.curPage && [ "ArenaCreateTeamUI", "ArenaInvitationUI", "ArenaInviteUI", "ArenaJoinTeamUI", "ArenaReviewUI" ].indexOf(e) >= 0 && (this.lastPage = this.curPage);
this.changePage(e);
}
};
e.prototype.changePage = function(t) {
var e = this;
this.curPage = t;
p.default.wulinBundle.load("arenaMatchUI/" + t, cc.Prefab, function(o, i) {
if (o) cc.log(o.stack + "--Akasaka"); else {
if (e.curNode && cc.isValid(e.curNode, !0)) {
e.curNode.removeFromParent();
e.curNode.destroy();
}
var s = cc.instantiate(i);
s.addComponent(t);
e.midleNode.addChild(s);
e.curNode = s;
}
});
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return n([ m ], e);
}(c.ComBgUI));
o.default = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uiComSCript/ComBgUI": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/utils/EvName": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr",
"../../model3/WuLinAssemblyModel": "WuLinAssemblyModel",
"./ArenaBtnList": "ArenaBtnList"
} ],
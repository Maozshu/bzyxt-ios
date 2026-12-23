TeamBtnList: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "17ffeYBs1hNvac/vE9KzBGa", "TeamBtnList");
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
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../scripts/mgrs/LayerMgr"), d = t("../arenaMatchUI/WulinHelpAlert"), g = t("../../mgrs3/WuLinAssemblyMgr"), m = cc._decorator, f = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.toggles = [];
e.sent = !1;
e.curPage = "";
e.curStateData = null;
e.t = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.curStateData = g.WuLinAssemblyMgr.getCurStateData();
this.t = g.WuLinAssemblyMgr.getSTimestamp();
this.toggles = this.getPathByNode("Bg/toggleContainer").children;
for (var e = [ "ArenaTSignUpUI", "积分赛预制体", "淘汰赛预制体", "决赛预制体" ], o = 0; o < this.toggles.length; o++) {
var i = this.toggles[o];
this.addButtonListen(i, this, this.onSelectPage, e[o]);
}
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(c.EvName.GET_ASSEMBLY_INFO_EVENT, this.onGetAssemblyInfo, this);
r.MessageCenter.on(c.EvName.JOIN_WULIN_PK_EVENT, this.onGetJoinData, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(c.EvName.GET_ASSEMBLY_INFO_EVENT, this.onGetAssemblyInfo, this);
r.MessageCenter.off(c.EvName.JOIN_WULIN_PK_EVENT, this.onGetJoinData, this);
};
e.prototype.onGetAssemblyInfo = function() {};
e.prototype.onGetJoinData = function() {};
e.prototype.start = function() {
0 == g.WuLinAssemblyMgr.getConnectType() && g.WuLinAssemblyMgr.reqJoinPKServer();
if (this.curStateData.MatchType <= 2) {
this.sent = !0;
this.checkPageBtns();
}
};
e.prototype.checkPageBtns = function() {
var t = this.curStateData.MatchType, e = t >= 2 ? 2 : t - 1;
this.curPage = this.toggles[e].tag1;
this.toggles[e].getChildByName("checkmark").active = !0;
var o = this.toggles[e].tag1;
r.MessageCenter.dispatch(c.EvName.CHANGE_PAGE, o);
};
e.prototype.onTipBtn = function() {
l.default.wulinBundle.load("arenaMatchUI/WulinHelpAlert", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent(d.default).setString(p.getText(9143));
h.PopUpMgr.addPopUp(o, u.LayerMgr.topLayer, h.Modal.Translucent, !0);
});
};
e.prototype.onSelectPage = function(t) {
var e = t.node.tag1;
if (this.sent && e != this.curPage) {
this.curPage = e;
for (var o = 0; o < this.toggles.length; o++) {
var i = this.toggles[o].getChildByName("checkmark");
i.active && (i.active = !1);
}
t.node.getChildByName("checkmark").active = !0;
r.MessageCenter.dispatch(c.EvName.CHANGE_PAGE, e);
}
};
return n([ f ], e);
}(a.UIComponent));
o.default = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/utils/EvName": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr",
"../arenaMatchUI/WulinHelpAlert": "WulinHelpAlert"
} ],
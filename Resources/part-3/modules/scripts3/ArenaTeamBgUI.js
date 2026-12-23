ArenaTeamBgUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2f18bWGC6pKPrdEH5sBlkia", "ArenaTeamBgUI");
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
o.ArenaTeamBgUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/utils/EvName"), h = t("../../../scripts/gameconfigs/LangMgr"), u = t("../../../scripts/gameconfigs/CFMgr"), d = t("../../mgrs3/WuLinAssemblyMgr"), g = t("../arenaMatchUI/WulinHelpAlert"), m = t("../../model3/WuLinAssemblyModel"), f = t("../../../scripts/mgrs/LayerMgr"), y = t("../../model3/ArenaTeamModel"), v = cc._decorator, _ = v.ccclass, M = v.property, C = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "arenaTeam/ArenaTeamBgUI";
e.middleNode = null;
e.btnBack = null;
e.btnExplain = null;
e.toggles = [];
e.toggleTitles = [];
e.curPrefabName = "";
e.enterInfoPage = "";
e.names = [];
e.titles = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = this.getPathByNode("Bg/toggleContainer").children, o = 0; o < e.length; o++) {
var i = e[o].getChildByName("label").getComponent(cc.Label);
this.toggleTitles.push(i);
this.addButtonListen(e[o], this, this.onSelecttPage, o);
}
this.toggles = e;
this.updateToggles();
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnExplain, this, this.onClickExplain);
this.show(this.getFirstTimeEntry());
0 == d.WuLinAssemblyMgr.getConnectType() && y.ArenaTeamModel.reqGetAssemblyInfo();
};
e.prototype.updateToggles = function() {
var t = d.WuLinAssemblyMgr.getCurStateData();
this.names = [ "ArenaTSignUpUI", "ArenaTScoreUI", "ArenaTElimUI" ];
this.titles = [ 9693, 8970, 8971 ];
if (t.MatchType > 1 && !y.ArenaTeamModel.isCanMatch()) {
this.names = [ "ArenaTScoreUI", "ArenaTElimUI" ];
this.titles = [ 8970, 8971 ];
}
for (var e = 0; e < this.toggles.length; e++) {
this.toggles[e].active = e < this.names.length;
this.toggleTitles[e].string = e < this.titles.length ? h.getText(this.titles[e]) : "";
}
};
e.prototype.getFirstTimeEntry = function() {
var t = d.WuLinAssemblyMgr.getCurStateData(), e = this.names[0];
t && (2 == t.MatchType ? e = "ArenaTScoreUI" : t.MatchType >= 3 && (e = "ArenaTElimUI"));
var o = this.names.indexOf(e);
this.toggles[o].getComponent(cc.Toggle).isChecked = !0;
return e;
};
e.prototype.update = function() {};
e.prototype.onSelecttPage = function(t) {
var e = t.node.tag1, o = this.names[e];
o != this.curPrefabName && this.changePage(o);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName.ARENA_T_SHOW_PAGE, this.eventShow, this);
r.MessageCenter.on(l.EvName.CHECK_WULIN_CROSS, this.onOpenChooseServer, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName.ARENA_T_SHOW_PAGE, this.eventShow, this);
r.MessageCenter.off(l.EvName.CHECK_WULIN_CROSS, this.onOpenChooseServer, this);
};
e.prototype.onOpenChooseServer = function() {
a.PopUpMgr.removePopUp(this.node);
this.closeWeb();
};
e.prototype.eventShow = function(t, e) {
"close" != e ? this.curPrefabName != e && this.show(e) : a.PopUpMgr.removePopUp(this.node);
};
e.prototype.closeWeb = function() {
d.WuLinAssemblyMgr.reqCloseAssembly();
m.WuLinAssemblyModel.reqCancleWulinType(1);
};
e.prototype.onClickBack = function() {
for (var t = !1, e = [ "ArenaTSignUpUI", "ArenaTScoreUI", "ArenaTElimUI" ], o = 0; o < e.length; o++) if (this.curPrefabName == e[o]) {
t = !0;
break;
}
if (t) {
a.PopUpMgr.removePopUp(this.node);
this.closeWeb();
} else if ("ArenaTeamInfoUI" == this.curPrefabName && this.enterInfoPage.length > 0) {
this.show(this.enterInfoPage);
this.enterInfoPage = "";
} else this.show("ArenaTSignUpUI");
};
e.prototype.getTipText = function() {
for (var t = h.getText(9695), e = [ /\[1\]/, /\[2\]/, /\[3\]/, /\[4\]/, /\[5\]/, /\[6\]/ ], o = [ 403, 404, 405, 406, 407, 408 ], i = 0; i < e.length; i++) t = t.replace(e[i], u.getConstByID(o[i]));
return t;
};
e.prototype.onClickExplain = function() {
var t = this;
p.default.wulinBundle.load("arenaMatchUI/WulinHelpAlert", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.addComponent(g.default).setString(t.getTipText());
a.PopUpMgr.addPopUp(i, f.LayerMgr.topLayer, a.Modal.Translucent, !0);
});
};
e.prototype.show = function(t) {
"ArenaTeamInfoUI" == t && (this.enterInfoPage = this.curPrefabName);
this.changePage(t);
};
e.prototype.changePage = function(t) {
var e = this;
p.default.wulinBundle.load("arenaTeam/" + t, cc.Prefab, function(o, i) {
if (o) {
cc.log(o.stack + "--Akasaka");
i && p.default.wulinBundle.release("arenaTeam/" + t, cc.Prefab);
} else {
var s = cc.instantiate(i);
s.getComponent(t) || s.addComponent(t);
e.middleNode.destroyAllChildren();
e.middleNode.addChild(s);
e.curPrefabName = t;
}
});
};
n([ M(cc.Node) ], e.prototype, "middleNode", void 0);
n([ M(cc.Node) ], e.prototype, "btnBack", void 0);
n([ M(cc.Node) ], e.prototype, "btnExplain", void 0);
return n([ _ ], e);
}(c.UIComponent);
o.ArenaTeamBgUI = C;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/utils/EvName": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr",
"../../model3/ArenaTeamModel": "ArenaTeamModel",
"../../model3/WuLinAssemblyModel": "WuLinAssemblyModel",
"../arenaMatchUI/WulinHelpAlert": "WulinHelpAlert"
} ],
ArenaTeamInfoUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "da699yVQt1MG7H8YqSVVylq", "ArenaTeamInfoUI");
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
o.ArenaTeamInfoUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/mgrs/LayerMgr"), h = t("../../../scripts/utils/EvName"), u = t("../../model3/ArenaTeamModel"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.teamName = null;
e.content = null;
e.item = null;
e.itemEmpty1 = null;
e.itemEmpty2 = null;
e.note = null;
e.desLabel = null;
e.isInTeam = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.itemEmpty1.removeFromParent(!1);
this.itemEmpty2.removeFromParent(!1);
this.teamName = this.getPathByNode("teamName").getComponent(cc.Label);
this.note = this.getPathByNode("note").getComponent(cc.Label);
this.desLabel = this.getPathByNode("des").getComponent(cc.Label);
this.isInTeam = u.ArenaTeamModel.isInTeam();
this.loadMembers();
this.note.node.active = this.isInTeam;
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(h.EvName.ARENA_T_REFRESH_TEAM_INFO, this.check4Refresh, this);
r.MessageCenter.on(h.EvName.GET_ADJUST_DATA_EVENT, this.onOpenAdjust, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(h.EvName.ARENA_T_REFRESH_TEAM_INFO, this.check4Refresh, this);
r.MessageCenter.off(h.EvName.GET_ADJUST_DATA_EVENT, this.onOpenAdjust, this);
};
e.prototype.onOpenAdjust = function() {
p.default.wulinBundle.load("arenaMatchUI/AdjustBgUI", cc.Prefab, function(t, e) {
if (t) cc.log(t); else {
var o = cc.instantiate(e);
o.addComponent("AdjustBgUI");
a.PopUpMgr.addPopUp(o, l.LayerMgr.popUpLayer);
}
});
};
e.prototype.check4Refresh = function() {
this.loadMembers();
};
e.prototype.loadMembers = function() {
this.content.destroyAllChildren();
var t = u.ArenaTeamModel.getTeamInfoSpecial();
if (t) {
this.teamName.string = t.TeamName;
this.desLabel.string = t.TeamDeclaration;
}
for (var e = t.TeamMembers, o = 0; o < e.length; o++) if (e[o] && e[o].UniqueId) {
var i = cc.instantiate(this.item);
i.getComponent("ArenaTeamInfoItem").setData(t, o);
this.content.addChild(i);
} else {
var s = this.isInTeam ? this.itemEmpty2 : this.itemEmpty1, n = cc.instantiate(s);
n.getChildByName("place").getComponent(cc.Label).string = u.ArenaTeamModel.getPlaceTextByPos(o);
this.content.addChild(n);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
this.itemEmpty1.destroy();
this.itemEmpty2.destroy();
};
n([ m(cc.Node) ], e.prototype, "content", void 0);
n([ m(cc.Node) ], e.prototype, "item", void 0);
n([ m(cc.Node) ], e.prototype, "itemEmpty1", void 0);
n([ m(cc.Node) ], e.prototype, "itemEmpty2", void 0);
return n([ g ], e);
}(c.UIComponent);
o.ArenaTeamInfoUI = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/ArenaTeamModel": "ArenaTeamModel"
} ],
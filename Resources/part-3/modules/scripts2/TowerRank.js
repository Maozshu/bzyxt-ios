TowerRank: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "04e13RKT95EUYsC0yGPmdIX", "TowerRank");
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
o.TowerRank = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/models/RankModel"), p = t("../../../scripts/models/TowerModel"), h = t("../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../scripts/utils/EvName"), u = t("../../../scripts/gui/uicomponents/UIComponent"), g = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "towerUI/TowerRank";
e.backBtn = null;
e.content = null;
e.labels = [];
e.towerRankRender = null;
e.rankList = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.rankList = [];
this.backBtn = this.getPathByNode("Bg/frame1/button");
this.addButtonListen(this.backBtn, this, this.onClick);
this.content = this.getPathByNode("Bg/frame1/scrollview/view/content");
for (var e = 0; e < 4; e++) {
var o = this.getPathByNode("Bg/frame1/frame3/label1" + e);
this.labels.push(o);
}
this.towerRankRender = this.getPathByNode("TowerRankRender");
this.towerRankRender.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.towerRankRender.destroy();
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(d.EvName.TOWER_RANK_SELECT_ITEM_EVENT, this.towerRankSelectItemEvent, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(d.EvName.TOWER_RANK_SELECT_ITEM_EVENT, this.towerRankSelectItemEvent, this);
};
e.prototype.start = function() {
this.rankList = this.data;
this.addItem(this.rankList);
if (p.TowerModel.towerData.length > 0) {
var t = this.checkOnselfRank();
if (t > 10) {
var e = [ h.RoleBaseInfo.roleID, h.RoleBaseInfo.userName, h.RoleBaseInfo.school, p.TowerModel.towerData[1] ];
this.labels[0].getComponent(cc.Label).string = t >= 1e3 ? r.getText(1424) : t;
this.labels[1].getComponent(cc.Label).string = e[1];
this.labels[2].getComponent(cc.Label).string = r.getSchool(e[2]);
this.labels[3].getComponent(cc.Label).string = e[3];
}
}
};
e.prototype.onClick = function() {
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.checkOnselfRank = function() {
for (var t = 1e3, e = this.rankList, o = 0; o < e.length; o++) if (e[0] == h.RoleBaseInfo.roleID) {
t = e[3];
break;
}
return t;
};
e.prototype.towerRankSelectItemEvent = function(t, e) {
var o = parseInt(e.rankId) - 1;
h.RoleBaseInfo.roleID != this.rankList[o][0] && l.RankModel.reqRankLook(this.rankList[o][0], 1);
};
e.prototype.addItem = function(t) {
this.getPathByNode("Bg/frame1/scrollview").getComponent(cc.ScrollView).scrollToTop();
this.content.removeAllChildren();
for (var e = 0; e < t.length; e++) {
var o = cc.instantiate(this.towerRankRender);
o.active = !0;
this.content.addChild(o);
o.addComponent("TowerRankRender").setData(t[e], e);
}
};
return n([ g ], e);
}(u.UIComponent);
o.TowerRank = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RankModel": void 0,
"../../../scripts/models/TowerModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],
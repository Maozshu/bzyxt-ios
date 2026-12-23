GoodEvilBoardUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5a40bISotRHrJG2s2nJpb5s", "GoodEvilBoardUI");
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
o.GoodEvilBoardUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/gui/uicomponents/Alert"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), d = t("../../../../scripts/mgrs/BundleMgr"), g = t("../../../../scripts/mgrs/LayerMgr"), m = t("../../../../scripts/models/SchoolModel"), f = cc._decorator, y = f.ccclass, v = f.property, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "goodEvil/goodEvilBoard/GoodEvilBoardUI";
e.icon = null;
e.title = null;
e.des = null;
e.chief = null;
e.skill = null;
e.btnComment = null;
e.rankTitle = null;
e.btnExplain = null;
e.content = null;
e.item = null;
e.btnBack = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.title = this.getPathByNode("bg/title").getComponent(cc.Label);
this.des = this.getPathByNode("bg/scrollview/view/content/des").getComponent(cc.Label);
this.chief = this.getPathByNode("bg/chief").getComponent(cc.Label);
this.skill = this.getPathByNode("bg/skill").getComponent(cc.Label);
this.rankTitle = this.getPathByNode("bg/rankTitle").getComponent(cc.Label);
this.addButtonListen(this.btnComment, this, this.onClickComment);
this.addButtonListen(this.btnExplain, this, this.onClickExplain);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.setSpriteFrame(this.icon, "ui/menpai/sect_" + this.data.school);
this.title.getComponent(cc.Label).string = p.getSchool(this.data.school);
this.des.getComponent(cc.Label).string = p.getText(this.data.jianjie);
this.chief.getComponent(cc.Label).string = p.getText(this.data.zhangmen);
this.skill.getComponent(cc.Label).string = p.getText(this.data.wugong);
this.rankTitle.getComponent(cc.Label).string = p.getText(this.data.chenghao);
m.SchoolModel.reqSchoolRank(this.data.school);
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.GOT_RANK_LIST, this.onGetRankList, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.GOT_RANK_LIST, this.onGetRankList, this);
};
e.prototype.onGetRankList = function(t, e) {
this.content.removeAllChildren();
for (var o = 0; o < e.maxLength; o++) {
var i = cc.instantiate(this.item);
i.getComponent("GoodEvilBoardItem").setData(o, e.rankData[o] ? e.rankData[o] : null);
this.content.addChild(i);
}
};
e.prototype.onClickBack = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickExplain = function() {
var t = c.RoleBaseInfo.goodEvilCamp == c.RoleBaseInfo.goodCamp ? 6000911 : 6000912;
l.default.show(p.getText(t));
};
e.prototype.onClickComment = function() {
var t = this;
d.default.prefabs.load("menpai/Forum", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
r.PopUpMgr.addPopUp(i, g.LayerMgr.popUpLayer);
i.addComponent("GoodEvilForum").setSchool(t.data.school);
});
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ v(cc.Node) ], e.prototype, "icon", void 0);
n([ v(cc.Node) ], e.prototype, "btnComment", void 0);
n([ v(cc.Node) ], e.prototype, "btnExplain", void 0);
n([ v(cc.Node) ], e.prototype, "content", void 0);
n([ v(cc.Node) ], e.prototype, "item", void 0);
n([ v(cc.Node) ], e.prototype, "btnBack", void 0);
return n([ y ], e);
}(a.UIComponent);
o.GoodEvilBoardUI = _;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/SchoolModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],
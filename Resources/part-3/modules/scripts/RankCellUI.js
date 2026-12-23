RankCellUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d0311rZ6DNHro5FWeb2vioU", "RankCellUI");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RankCellUI = void 0;
var a = t("../../uicomponents/UIComponent"), s = t("../../../gameconfigs/LangMgr"), l = t("../../../core/resmgr/ResMgr"), c = t("../../../models/UserModel"), p = t("../../../models/vos/RoleBaseInfo"), h = t("../../../models/RankModel"), u = t("../../../models/MultiPlayerModel"), f = t("../../uicomponents/Alert"), d = t("../../../mgrs/GSceneMgr"), g = t("../../../mgrs/TimeMgr"), m = t("../../../models/RoleOtherInfo"), y = cc._decorator, v = y.ccclass, _ = y.property, S = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.rankNum = null;
e.nameTxt = null;
e.artTxt = null;
e.descTxt = null;
e.bgSprite = null;
e.obj = null;
e.checkType = null;
e.spIcons = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.rankNum = this.getPathByNode("ItemBg/Label_0").getComponent(cc.Label);
this.nameTxt = this.getPathByNode("ItemBg/Label_1").getComponent(cc.Label);
this.artTxt = this.getPathByNode("ItemBg/Label_2").getComponent(cc.Label);
this.descTxt = this.getPathByNode("ItemBg/Label_3").getComponent(cc.Label);
for (var e = 0; e < 4; e++) this.spIcons.push(this.getPathByNode("ItemBg/Sprite" + (e + 1)));
};
e.prototype.setData = function(t, e) {
this.node.active = !0;
this.checkType = e;
this.obj = t;
this.rankNum.string = this.obj.index;
this.nameTxt.string = "" == this.obj.name ? s.getText(336) : m.RoleOtherInfo.changeInputWordStr(this.obj.name);
this.artTxt.string = "" == this.obj.name ? "" : this.obj.art;
this.descTxt.string = this.obj.des;
if (this.obj.uid == p.RoleBaseInfo.roleID) {
this.bgSprite.getComponent(cc.Sprite).spriteFrame = l.ResMgr.commonAtlas.getSpriteFrame("frame3_1");
var o = c.UserModel.entity.age.finalValue;
this.obj.index > 1e3 && (this.rankNum.string = s.getText(parseInt(o) < 23 ? "1116" : "1117"));
}
};
e.prototype.onSelected = function(t, e) {
var o = this.obj;
if (o.hasOwnProperty("uid") && o.uid != p.RoleBaseInfo.roleID) if (0 != o.uid) h.RankModel.reqRankLook(o.uid, this.checkType); else {
if (u.MultiPlayerModel.studyMapId > 0) {
f.default.show(s.getText(1489));
return;
}
if (2 == d.GSceneMgr.mode) {
f.default.show(s.getText(1627));
return;
}
o.index < t && e <= g.TimeMgr.getSTimestamp() && h.RankModel.reqChangeRank(o.index);
} else cc.log("占位");
};
r([ _(cc.Label) ], e.prototype, "rankNum", void 0);
r([ _(cc.Label) ], e.prototype, "nameTxt", void 0);
r([ _(cc.Label) ], e.prototype, "artTxt", void 0);
r([ _(cc.Label) ], e.prototype, "descTxt", void 0);
r([ _(cc.Node) ], e.prototype, "bgSprite", void 0);
return r([ v ], e);
}(a.UIComponent);
o.RankCellUI = S;
cc._RF.pop();
}, {
"../../../core/resmgr/ResMgr": "ResMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/GSceneMgr": "GSceneMgr",
"../../../mgrs/TimeMgr": "TimeMgr",
"../../../models/MultiPlayerModel": "MultiPlayerModel",
"../../../models/RankModel": "RankModel",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../models/UserModel": "UserModel",
"../../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../uicomponents/Alert": "Alert",
"../../uicomponents/UIComponent": "UIComponent"
} ],
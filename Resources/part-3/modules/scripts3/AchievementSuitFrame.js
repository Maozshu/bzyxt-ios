AchievementSuitFrame: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "720a2wn+ZZBYp8jcMOWSLjk", "AchievementSuitFrame");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../model3/AchievementModel"), l = t("../../../scripts/mgrs/BundleMgr"), h = t("../../model3/SkinModel"), u = t("../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../scripts/gui/uicomponents/Alert"), g = t("../../../scripts/models/WeiXinQQModel"), m = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.spr = null;
e.bookName = null;
e.nameLabel = null;
e.achId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.spr = this.getPathByNode("mask/spr");
this.bookName = this.getPathByNode("mask/spr/label").getComponent(cc.Label);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.bg = this.getPathByNode("bg");
this.addButtonListen(this.node, this, this.onClick2Check);
};
e.prototype.initView = function(t) {
this.achId = t;
this.refreshView();
};
e.prototype.updateShow = function(t) {
this.achId = t;
this.refreshView();
};
e.prototype.refreshView = function() {
var t = a.getItem(this.achId, "achieve_list"), e = p.AchievementModel.awardIds.includes(this.achId), o = p.AchievementModel.receivedIds.includes(this.achId), i = e || o, s = cc.color().fromHEX(i ? "#00740C" : "#000000");
this.nameLabel.node.color = s;
this.nameLabel.string = c.getText(t.title);
this.setSpriteFrameName(this.bg, "ui/achievements/achievements", "suit_" + (i ? "get" : "lock"));
this.changeSpriteMaterial(this.spr, !i);
this.setIconSprite();
};
e.prototype.setIconSprite = function() {
var t = this, e = 1, o = a.getItem(this.achId, "achieve_list"), i = o.require.split("|"), s = "", n = "", r = "", p = l.default.common, d = parseInt(o.type1.split(",")[0]);
switch (parseInt(o.type)) {
case 2:
switch (d) {
case 3:
var m = i[1].split(",")[0];
this.setItemSprite(this.spr, m);
this.spr.setScale(e);
}
break;

case 3:
switch (d) {
case 1:
e = .6;
var f = i[1], y = h.SkinModel.getIllustrateCf(f), v = a.getItem(f, "skill");
s = "book" + y.rare;
p = cc.assetManager.getBundle("illustrate");
r = c.getText(v.protoN ? v.protoN : v.Name);
break;

case 2:
e = .8;
var _ = i[1], M = a.getItem(_, "item"), C = a.getItem(_, "fashionall");
s = 9 == M.EquipType ? "coatIcon/icon_yifu" : "coatIcon/icon_toushi";
n = C.icon + "_" + u.RoleBaseInfo.sexId;
p = cc.assetManager.getBundle("fashion");
break;

case 3:
e = .8;
s = "coatIcon/icon_mont";
n = "mo" + i[1];
p = cc.assetManager.getBundle("fashion");
break;

case 4:
e = 1;
s = "resource/helper_" + i[1];
p = cc.assetManager.getBundle("delegateBundle");
break;

case 5:
e = .36;
var I = a.getItem(i[1], "skillskin");
if (I) {
s = h.SkinModel.getIllPicPath(I.skill);
cc.sys.platform == cc.sys.BYTEDANCE_GAME && (p = cc.assetManager.getBundle("common_s")).getAssetInfo("illustrate/" + s) ? s = "illustrate/" + s : p = cc.assetManager.getBundle("illustrate");
} else cc.log("skillskin doesn't contain " + i[1] + ". Please check config.");
break;

case 11:
e = .68;
var b = a.getItem(i[1].split(",")[0], "skill_Trick"), N = a.getItem(b.Trick_des_group, "trick_group");
p = cc.assetManager.getBundle("skillGrasp");
s = "resources/GraspUI/GraspUI_icon/" + N.icon + "_0" + b.Trick_quality + "_B";
break;

case 13:
e = .6;
s = "ui/rogue/item" + a.getItem(i[1].split(",")[0], "rogue_item").rare;
}
break;

case 5:
switch (d) {
case 7:
e = .4;
p = l.default.constCBd;
var T = a.getItem(i[0], "npc"), R = i[0];
T && T.hasOwnProperty("ModelID") && (R = T.ModelID);
s = "npcs/";
g.WeiXinQQModel.isWeiXinGame() ? s += g.WeiXinQQModel.getSpecialNpcName(R) : s += R;
break;

case 13:
e = .4;
s = "ui/rogue/" + a.getItem(i[0].split(",")[0], "rogue_career").pic;
}
}
this.bookName.string = r;
this.spr.active = !1;
s && (n ? this.setSpriteFrameName(this.spr, s, n, function() {
t.spr.active = !0;
t.spr.setScale(e);
}, p) : this.setSpriteFrame(this.spr, s, !0, function() {
t.spr.setScale(e);
}, p));
};
e.prototype.onClick2Check = function() {
var t = a.getItem(this.achId, "achieve_list");
d.default.show(c.getText(t.des), void 0, void 0, c.getText(t.title));
};
return n([ m ], e);
}(r.UIComponent);
o.default = f;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/WeiXinQQModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../model3/AchievementModel": "AchievementModel",
"../../model3/SkinModel": "SkinModel"
} ],
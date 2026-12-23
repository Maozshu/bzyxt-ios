CheckAchievementUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a5de356AQlNyoURH2NiMX0o", "CheckAchievementUI");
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
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/models/MakeUpModel"), h = t("../../../scripts/models/RoleOtherInfo"), u = t("../../../scripts/models/vos/RoleBaseInfo"), d = t("../../mgrs3/DelegateMgr"), g = t("../../model3/SkinModel"), m = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.title = null;
e.des = null;
e.spr = null;
e.anim = null;
e.dress = null;
e.animNode = null;
e.bookName = null;
e.playBtn = null;
e.achId = 0;
e._scale = 1;
e.prefabName = "network/achievement/CheckAchievementUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.title = this.getPathByNode("bg/l_0/title").getComponent(cc.Label);
this.spr = this.getPathByNode("bg/l_1/spr");
this.anim = this.getPathByNode("bg/l_1/butler");
this.dress = this.getPathByNode("bg/l_1/dressUI");
this.animNode = this.getPathByNode("bg/l_1/butler/butlerIcon");
this.bookName = this.getPathByNode("bg/l_1/spr/label").getComponent(cc.Label);
this.des = this.getPathByNode("bg/l_2/des").getComponent(cc.Label);
this.playBtn = this.getPathByNode("bg/l_1/spr/play");
this.addButtonListen(this.playBtn, this, this.onClickPlayBtn);
this.title.node.zIndex = 1e3;
this.spr.active = !1;
this.anim.active = !1;
};
e.prototype.setData = function(t) {
this.achId = t;
this.showSprite();
};
e.prototype.showSprite = function() {
var t = this;
this._scale = 1;
this.playBtn.active = !1;
var e = r.getItem(this.achId, "achieve_list");
this.title.string = a.getText(e.title);
var o = parseInt(e.type1.split(",")[0]), i = e.require.split("|")[1].split(",")[0], s = "", n = "", c = "", m = "", f = null, y = p.default.common;
switch (o) {
case 1:
var v = g.SkinModel.getIllustrateCf(i), _ = r.getItem(i, "skill");
s = "book" + v.rare;
y = cc.assetManager.getBundle("illustrate");
n = a.getText(_.protoN ? _.protoN : _.Name);
m = a.getText(v.getskill);
break;

case 2:
var M = r.getItem(i, "item");
f = h.RoleOtherInfo.getRoleDressInfo();
9 == M.EquipType ? f.roleFashion = i : f.roleWig = i;
l.MakeUpModel.checkRoleFashionSame({
8: f.roleWig,
9: f.roleFashion
}) || f.makeInfo.hasOwnProperty(5) && (f.makeInfo[5] = 0);
break;

case 3:
var C = r.getItem(i, "mount");
this._scale = .4 * C.pagescale[0] / 100;
this.anim.height = this.anim.height / (C.pagescale[0] / 100);
this.animNode.y += C.pagescale[1];
(C.pagescale[2] > 0 || C.pagescale[2] < 0) && (this.animNode.x = C.pagescale[2]);
s = "newActionRes/mount_" + i;
var I = C.qi_stand_F.split(",");
c = I.length > 1 && u.RoleBaseInfo.sexId ? I[1] : I[0];
y = p.default.colorAvatars;
break;

case 4:
var b = r.getItem(i, "helper");
this._scale = b.size_scene * d.DelegateMgr.uiScaleParam * .85;
c = "stand";
s = "resource/uiSpine/colorRes/helper_" + i;
y = cc.assetManager.getBundle("delegateBundle");
break;

case 5:
var N = r.getItem(i, "skillskin");
if (N) {
s = g.SkinModel.getIllPicPath(N.skill);
this.playBtn.active = !0;
this.changButtonTag(this.playBtn, i);
cc.sys.platform == cc.sys.BYTEDANCE_GAME && (y = cc.assetManager.getBundle("common_s")).getAssetInfo("illustrate/" + s) ? s = "illustrate/" + s : y = cc.assetManager.getBundle("illustrate");
} else cc.log("skillskin doesn't contain " + i + ". Please check config.");
break;

case 11:
var T = r.getItem(i, "skill_Trick"), R = r.getItem(T.Trick_des_group, "trick_group");
y = cc.assetManager.getBundle("skillGrasp");
s = "resources/GraspUI/GraspUI_icon/" + R.icon + "_0" + T.Trick_quality + "_B";
}
this.bookName.string = n;
if (s) if (c) {
this.anim.active = !0;
this.setSkeletonData(this.animNode, s, c, this._scale, 0, null, !0, !0, y);
} else {
this.spr.active = !0;
this.setSpriteFrame(this.spr, s, !0, function() {
t.spr.setScale(t._scale);
}, y);
} else if (f) {
var P = this.dress.addComponent("CheckOtherDressUI");
this.dress.active = !0;
P.setDressData(f);
}
this.des.string = a.getText(6013126) + (m || a.getText(e.des));
};
e.prototype.onClickPlayBtn = function(t) {
var e = t.node.tag1;
g.SkinModel.showSkinAnimation(e);
};
return n([ m ], e);
}(c.UIComponent);
o.default = f;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/MakeUpModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../mgrs3/DelegateMgr": "DelegateMgr",
"../../model3/SkinModel": "SkinModel"
} ],
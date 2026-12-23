PlayerResMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c2579PRcQtFH7LpZ9ytzGRU", "PlayerResMgr");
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
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.PlayerResMgr = void 0;
var r = t("../../../../battlesystem/utils/WeaponTypes"), a = t("../../../../utils/MadUtilsTS"), s = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.headStr = "";
e.hairStr = "";
e.skillHeadStr = null;
e.weaponID = null;
return e;
}
e.prototype.init = function(e) {
t.prototype.init.call(this, e);
this.faceStr = a.MadUtilsTS.getFaceStr(e);
this.headStr = a.MadUtilsTS.getHeadStr(e);
var o = a.MadUtilsTS.getHairID(e);
this.hairStr = "hair_" + o + "_" + this.sexID;
var i = a.MadUtilsTS.getSkinID(e);
if (0 !== i) {
this.bodyID = i.toString();
this.bundle.getInfoWithPath("bodies/" + this.skinDir + "/battleactor_common") || (this.bodyID = "2700");
}
};
e.prototype.getBasicAtlases = function(t, e) {
void 0 === e && (e = 0);
this.weaponID = this.getWeaponID(t);
var o = "hands_atlas";
1902 == e && t === r.FIST && (o = "hands_huanyushou_atlas");
var i = [ "hairs/" + this.hairStr + "_atlas", "faces/" + this.faceStr + "_atlas", "touxing/" + this.headStr + "_atlas", "expressions/expression_" + this.sexID + "_atlas", "naked/naked_" + this.sexID + "_atlas", o, "bodies/" + this.skinDir + "/battleactor_common_atlas" ];
this.weaponID && i.push("weapons/wuqi_" + this.weaponID + "_atlas");
if (57 == this.weaponID) for (var n = 1; n < 3; n++) {
var a = "weapons/wuqi_" + this.weaponID + "_" + n + "_atlas";
this.bundle.getInfoWithPath(a) && i.push(a);
}
return i;
};
e.prototype.getBasicTextures = function(t, e) {
void 0 === t && (t = 0);
void 0 === e && (e = 0);
var o = this.bundle;
this.weaponID = this.getWeaponID(t);
var i = "hands";
1902 == e && t === r.FIST && (i = "hands_huanyushou");
var n = [ o.get("hairs/" + this.hairStr, cc.Texture2D), o.get("faces/" + this.faceStr, cc.Texture2D), o.get("touxing/" + this.headStr, cc.Texture2D), o.get("expressions/expression_" + this.sexID, cc.Texture2D), o.get("naked/naked_" + this.sexID, cc.Texture2D), o.get(i, cc.Texture2D), o.get("bodies/" + this.skinDir + "/battleactor_common", cc.Texture2D) ];
this.weaponID && n.push(o.get("weapons/wuqi_" + this.weaponID, cc.Texture2D));
if (57 == this.weaponID) for (var a = 1; a < 3; a++) {
var s = "weapons/wuqi_" + this.weaponID + "_" + a;
this.bundle.getInfoWithPath(s) && n.push(o.get(s, cc.Texture2D));
}
return n;
};
e.prototype.getBasicTextureNames = function(t, e) {
void 0 === t && (t = 0);
void 0 === e && (e = 0);
this.weaponID = this.getWeaponID(t);
var o = "hands.png";
1902 == e && t === r.FIST && (o = "hands_huanyushou.png");
var i = [ this.hairStr + ".png", this.faceStr + ".png", this.headStr + ".png", "expression_" + this.sexID + ".png", "naked_" + this.sexID + ".png", o, "battleactor_common.png" ];
this.weaponID && i.push("wuqi_" + this.weaponID + ".png");
if (57 == this.weaponID) for (var n = 1; n < 3; n++) {
var a = "weapons/wuqi_" + this.weaponID + "_" + n;
this.bundle.getInfoWithPath(a) && i.push("wuqi_" + this.weaponID + "_" + n + ".png");
}
return i;
};
e.prototype.getBasicStr = function(t) {
for (var e = null, o = 0; o < t.length; o++) {
e = t[o][1];
switch (parseInt(e)) {
case 0:
this.hairStr = "hair_" + t[o][2] + "_" + this.sexID;
break;

case 1:
this.faceStr = "hair_" + t[o][2] + "_" + this.sexID;
break;

case 2:
this.skillHeadStr = t[o][2];
break;

case 8:
this.weaponID = t[o][2];
}
}
};
e.prototype.getEnemyAtlases = function() {
return [ "hairs/hair_2600_0_atlas", "faces/face_f2_0_atlas", "touxing/tou_normal_atlas", "expressions/expression_0_atlas", "naked/naked_0_atlas", "hands_atlas", "hands_huanyushou_atlas", "bodies/2700_0/battleactor_common_atlas", "weapons/wuqi_2_atlas" ];
};
e.prototype.getEnemyTextures = function() {
var t = this.bundle;
return [ t.get("hairs/hair_2600_0", cc.Texture2D), t.get("faces/face_f2_0", cc.Texture2D), t.get("touxing/tou_normal", cc.Texture2D), t.get("expressions/expression_0", cc.Texture2D), t.get("naked/naked_0", cc.Texture2D), t.get("hands", cc.Texture2D), t.get("hands_huanyushou", cc.Texture2D), t.get("bodies/2700_0/battleactor_common", cc.Texture2D), t.get("weapons/wuqi_2", cc.Texture2D) ];
};
e.prototype.getEnemyTextureNames = function() {
return [ "hair_2600_0.png", "face_f2_0.png", "tou_normal.png", "expression_0.png", "naked_0.png", "hands.png", "hands_huanyushou.png", "battleactor_common.png", "wuqi_2.png" ];
};
e.prototype.getMenpaiAtlases = function(t, e, o, i) {
void 0 === e && (e = null);
void 0 === o && (o = null);
void 0 === i && (i = null);
this.weaponID = this.getWeaponID(t);
var n = "hair_" + o + "_" + this.sexID;
e && this.getBasicStr(e);
var r = [ "hairs/" + n + "_atlas", "faces/" + this.faceStr + "_atlas", "expressions/expression_" + this.sexID + "_atlas", "naked/naked_" + this.sexID + "_atlas", "hands_atlas", "hands_huanyushou_atlas", "bodies/" + i + "/battleactor_common_atlas" ];
this.weaponID && r.push("weapons/wuqi_" + this.weaponID + "_atlas");
this.skillHeadStr ? r.push("touxing/" + this.skillHeadStr + "_atlas") : r.push("touxing/tou_normal_atlas");
return r;
};
e.prototype.getMenpaiTextures = function(t, e, o, i) {
void 0 === t && (t = 0);
void 0 === e && (e = null);
void 0 === o && (o = null);
void 0 === i && (i = null);
var n = this.bundle;
this.weaponID = this.getWeaponID(t);
var r = "hair_" + o + "_" + this.sexID;
e && this.getBasicStr(e);
var a = [ n.get("hairs/" + r, cc.Texture2D), n.get("faces/" + this.faceStr, cc.Texture2D), n.get("expressions/expression_" + this.sexID, cc.Texture2D), n.get("naked/naked_" + this.sexID, cc.Texture2D), n.get("hands", cc.Texture2D), n.get("hands_huanyushou", cc.Texture2D), n.get("bodies/" + i + "/battleactor_common", cc.Texture2D) ];
this.weaponID && a.push(n.get("weapons/wuqi_" + this.weaponID, cc.Texture2D));
this.skillHeadStr ? a.push(n.get("touxing/" + this.skillHeadStr, cc.Texture2D)) : a.push(n.get("touxing/tou_normal", cc.Texture2D));
return a;
};
e.prototype.getMenpaiTextureNames = function(t, e, o, i) {
void 0 === t && (t = 0);
void 0 === e && (e = null);
void 0 === o && (o = null);
void 0 === i && (i = null);
this.weaponID = this.getWeaponID(t);
var n = "hair_" + o + "_" + this.sexID;
e && this.getBasicStr(e);
var r = [ n + ".png", this.faceStr + ".png", "expression_" + this.sexID + ".png", "naked_" + this.sexID + ".png", "hands.png", "hands_huanyushou.png", "battleactor_common.png" ];
this.weaponID && r.push("wuqi_" + this.weaponID + ".png");
this.skillHeadStr ? r.push(this.skillHeadStr + ".png") : r.push("tou_normal.png");
return r;
};
e.prototype.getChangeSexBasicAtlases = function(t, e, o, i, n, r) {
void 0 === r && (r = null);
for (var a = [ "hairs/hair_" + o + "_" + e + "_atlas", "faces/" + i + "_atlas", "expressions/expression_" + e + "_atlas", "naked/naked_" + e + "_atlas", "hands_atlas", "hands_huanyushou_atlas", "bodies/" + n + "/battleactor_common_atlas" ], s = this.getWeaponID(t), l = 0; l < r.length; l++) 8 == r[l][1] && (s = Number(r[l][2]));
s && a.push("weapons/wuqi_" + s + "_atlas");
this.skillHeadStr ? a.push("touxing/" + this.skillHeadStr + "_atlas") : a.push("touxing/tou_normal_atlas");
return a;
};
e.prototype.getChangeSexBasicTextures = function(t, e, o, i, n, r) {
void 0 === r && (r = null);
for (var a = this.bundle, s = "hair_" + o + "_" + e, l = [ a.get("hairs/" + s, cc.Texture2D), a.get("faces/" + i, cc.Texture2D), a.get("expressions/expression_" + e, cc.Texture2D), a.get("naked/naked_" + e, cc.Texture2D), a.get("hands", cc.Texture2D), a.get("hands_huanyushou", cc.Texture2D), a.get("bodies/" + n + "/battleactor_common", cc.Texture2D) ], c = this.getWeaponID(t), p = 0; p < r.length; p++) 8 == r[p][1] && (c = Number(r[p][2]));
c && l.push(a.get("weapons/wuqi_" + c, cc.Texture2D));
this.skillHeadStr ? l.push(a.get("touxing/" + this.skillHeadStr, cc.Texture2D)) : l.push(a.get("touxing/tou_normal", cc.Texture2D));
return l;
};
e.prototype.getChangeSexBasicTextureNames = function(t, e, o, i, n, r) {
void 0 === r && (r = null);
for (var a = [ "hair_" + o + "_" + e + ".png", i + ".png", "expression_" + e + ".png", "naked_" + e + ".png", "hands.png", "hands_huanyushou.png", "battleactor_common.png" ], s = this.getWeaponID(t), l = 0; l < r.length; l++) 8 == r[l][1] && (s = Number(r[l][2]));
s && a.push("wuqi_" + s + ".png");
this.skillHeadStr ? a.push(this.skillHeadStr + ".png") : a.push("tou_normal.png");
return a;
};
return e;
}(t("./AResMgrBase").AResMgrBase);
o.PlayerResMgr = s;
cc._RF.pop();
}, {
"../../../../battlesystem/utils/WeaponTypes": "WeaponTypes",
"../../../../utils/MadUtilsTS": "MadUtilsTS",
"./AResMgrBase": "AResMgrBase"
} ],
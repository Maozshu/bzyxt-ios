PlayerActor: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "213faDcVTFLsqBa4Cs4LVIQ", "PlayerActor");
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
o.PlayerActor = void 0;
var a = t("../../../utils/SpineUtils"), s = t("../../../gameconfigs/CFMgr"), l = t("../../../utils/MadUtilsTS"), c = t("./MpActor"), p = cc._decorator.ccclass, h = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.pre = "";
e.colorFolder = "";
e.face = "";
e.skinStr = "";
e.hairStr = null;
e.headStr = "";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.isHuman = !0;
this.type = 1;
};
e.prototype.setup = function(t, e, o, i, n, r, c, p, h) {
void 0 === h && (h = 0);
this.sex = t;
this.skin = String(e || 2700);
this.hairID = o;
this.weaponID = i;
this.weaponskinId = h;
var u = {
titivateObj: {
5: 0
}
};
this.playerInfo.hasOwnProperty("makeUpID") && (u.titivateObj[5] = this.playerInfo.makeUpID);
var f = l.MadUtilsTS.getAppearanceValueImage(p, n, r, u);
this.face = f;
var d = this.bundle, g = 0 === t ? "Cboy_atk" : "Cgirl_atk";
this.colorFolder = "roleSpine/" + (0 === t ? "Cboy/" : "Cgirl/");
this.pre = g;
var m = g + "/" + g + "_json", y = d.get(m, cc.TextAsset).text;
this.skeletonStr = y;
var v = d.get(g + "/" + this.skin + "_" + t + "_acc_json", cc.TextAsset).text;
this.skinStr = v;
var _ = o ? d.get(g + "/" + o + "_" + t + "_acc_json", cc.TextAsset).text : null;
this.hairStr = _;
var S = s.getItem(c, "body"), M = 2 == p ? "F_tou2" : "F_tou0";
1 == S.head && (M = 2 == p ? "pang_F_tou2" : "pang_F_tou0");
5 == S.head && (M = 2 == p ? "shou_F_tou2" : "shou_F_tou0");
this.playerInfo.makeUpID > 0 && (M = M + "_" + this.playerInfo.makeUpID.toString());
this.headStr = M;
var I = cc.assetManager.getBundle("coloravatars");
this.atlas = I.get(this.colorFolder + g + "_atlas", cc.TextAsset).text;
this.atlas += d.get("pvpcommon/texiao_atlas", cc.TextAsset).text;
this.atlas += I.get(this.colorFolder + this.skin + "_" + t + "_acc_atlas", cc.TextAsset).text;
this.atlas += I.get(this.colorFolder + "biaoqing_" + t + "_acc_atlas", cc.TextAsset).text;
this.atlas += I.get(this.colorFolder + "tou_" + t + "_acc_atlas", cc.TextAsset).text;
this.atlas += I.get("roleSpine/common/1001_acc_atlas", cc.TextAsset).text;
this.atlas += I.get("roleSpine/common/1101_acc_atlas", cc.TextAsset).text;
this.atlas += I.get("roleSpine/common/1201_acc_atlas", cc.TextAsset).text;
this.atlas += I.get("roleSpine/common/1211_acc_atlas", cc.TextAsset).text;
this.atlas += I.get("roleSpine/common/1301_acc_atlas", cc.TextAsset).text;
this.atlas += I.get("roleSpine/common/1401_acc_atlas", cc.TextAsset).text;
this.textures = [ I.get(this.colorFolder + g, cc.Texture2D), d.get("pvpcommon/texiao", cc.Texture2D), I.get(this.colorFolder + this.skin + "_" + t + "_acc", cc.Texture2D), I.get(this.colorFolder + "biaoqing_" + t + "_acc", cc.Texture2D), I.get(this.colorFolder + "tou_" + t + "_acc", cc.Texture2D), I.get("roleSpine/common/1001_acc", cc.Texture2D), I.get("roleSpine/common/1101_acc", cc.Texture2D), I.get("roleSpine/common/1201_acc", cc.Texture2D), I.get("roleSpine/common/1211_acc", cc.Texture2D), I.get("roleSpine/common/1301_acc", cc.Texture2D), I.get("roleSpine/common/1401_acc", cc.Texture2D) ];
this.textureNames = [ g + ".png", "texiao.png", this.skin + "_" + t + "_acc.png", "biaoqing_" + t + "_acc.png", "tou_" + t + "_acc.png", "1001_acc.png", "1101_acc.png", "1201_acc.png", "1211_acc.png", "1301_acc.png", "1401_acc.png" ];
if (o) {
this.atlas += I.get(this.colorFolder + o + "_" + t + "_acc_atlas", cc.TextAsset).text;
this.textures.push(I.get(this.colorFolder + o + "_" + t + "_acc", cc.Texture2D));
this.textureNames.push(o + "_" + t + "_acc.png");
}
var E = s.getItem(i, "item"), T = 0;
E && (T = E.WeaponType);
if (this.weaponskinId) {
var b = s.getItem(this.weaponskinId, "weaponskin");
if (b) {
this.atlas += I.get("roleSpine/common/" + b.equip + "_acc_atlas", cc.TextAsset).text;
this.textures.push(I.get("roleSpine/common/" + b.equip + "_acc", cc.Texture2D));
this.textureNames.push(b.equip + "_acc.png");
T = b.WeaponType;
i = b.equip;
}
} else {
if (i && 1e3 != i) {
this.atlas += I.get("roleSpine/common/" + i + "_acc_atlas", cc.TextAsset).text;
this.textures.push(I.get("roleSpine/common/" + i + "_acc", cc.Texture2D));
this.textureNames.push(i + "_acc.png");
}
for (var C in this.skillMap) if (!isNaN(Number(C))) {
var A = s.getItem(C, "skill");
if (A && A.mweapon) {
i = A.mweapon;
this.weaponID = i;
this.atlas += I.get("roleSpine/common/" + i + "_acc_atlas", cc.TextAsset).text;
this.textures.push(I.get("roleSpine/common/" + i + "_acc", cc.Texture2D));
this.textureNames.push(i + "_acc.png");
break;
}
}
}
this.defaultSkData = this.createSkeletonData(this.getCommonActs());
var k = a.SpineUtils.createSkeletonJsonMP(y, [ this.newCopy(d.get(g + "/stand_" + t, cc.JsonAsset)) ], v, _, i, f, M, T);
this.unarmedSkData = this.getSkeletonData(k, this.atlas, this.textures, this.textureNames);
};
e.prototype.getCommonActs = function() {
var t = this.sex, e = 0 === t ? "Cboy_atk" : "Cgirl_atk", o = this.bundle;
return [ this.newCopy(o.get(e + "/hit_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/atk_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/anqi_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/stand_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/juqi_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/quan_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/gun_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/dao_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/bian_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/jian_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/taopao_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/taopaoshibai_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/hitjitui_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/hitjifei_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/hitjidao_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/yao_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/gedang_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/dazuo_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/neili1_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/neili2_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/huajie_" + t, cc.JsonAsset)), this.newCopy(o.get(e + "/yichu_" + t, cc.JsonAsset)) ];
};
e.prototype.getActJson = function(t) {
var e = 0 === this.sex ? "Cboy_atk" : "Cgirl_atk";
return this.newCopy(this.bundle.get(e + "/" + t + "_" + this.sex, cc.JsonAsset));
};
e.prototype.createSkeletonData = function(t) {
var e = s.getItem(this.weaponID, "item"), o = 0;
e && (o = e.WeaponType);
var i = this.weaponID;
if (this.weaponskinId) {
var n = s.getItem(this.weaponskinId, "weaponskin");
if (n) {
i = n.equip;
o = n.WeaponType;
}
}
var r = a.SpineUtils.createSkeletonJsonMP(this.skeletonStr, t, this.skinStr, this.hairStr, i, this.face, this.headStr, o);
return this.getSkeletonData(r, this.atlas, this.textures, this.textureNames);
};
return r([ p ], e);
}(c.MpActor);
o.PlayerActor = h;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../utils/MadUtilsTS": "MadUtilsTS",
"../../../utils/SpineUtils": "SpineUtils",
"./MpActor": "MpActor"
} ],
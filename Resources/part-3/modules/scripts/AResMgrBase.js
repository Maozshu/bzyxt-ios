AResMgrBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "53e47ERLpRHFa++ltxXGaX2", "AResMgrBase");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AResMgrBase = void 0;
var i = t("../../../../utils/MadUtilsTS"), n = t("../../../../gameconfigs/CFMgr"), r = t("../../../../battlesystem/EquipmentType"), a = function() {
function t() {
this.weaponT = 0;
this.displayWeaponID = 0;
this.sexID = 0;
this.bundle = null;
this._skinDir = "";
this.bodyID = "2700";
this.entity = null;
this.faceStr = "";
}
t.prototype.getWeaponID = function(t) {
if (t === this.weaponT) {
if (this.entity.weaponskinId && (o = n.getItem(this.entity.weaponskinId, "weaponskin")) && o.WeaponType == t && "0" != o.weaponFightSkin && "" != o.weaponFightSkin) {
var e = this.entity.attackSkillEquipped;
if (n.getItem(e, "ActconfigNew").weaponFightType == o.WeaponType) {
if (this.bundle.getInfoWithPath("weapons/wuqi_" + o.weaponFightSkin)) {
console.log("========武器外观=======武器外观id " + this.entity.weaponskinId + " 战斗武器外观模型id " + o.weaponFightSkin);
return o.weaponFightSkin;
}
console.log("========武器外观=====战斗里没有这个资源目录singlebattle/weapons=====", o.weaponFightSkin);
}
}
if (this.bundle.get("weapons/wuqi_" + this.displayWeaponID, cc.Texture2D)) return this.displayWeaponID;
} else if (6 === t && this.entity.weaponskinId) {
var o;
if ((o = n.getItem(this.entity.weaponskinId, "weaponskin")) && o.WeaponType == t && "0" != o.weaponFightSkin && "" != o.weaponFightSkin) {
if (this.bundle.getInfoWithPath("weapons/wuqi_" + o.weaponFightSkin)) {
console.log("========武器外观=======武器外观id " + this.entity.weaponskinId + " 战斗武器外观模型id " + o.weaponFightSkin);
return o.weaponFightSkin;
}
console.log("========武器外观=====战斗里没有这个资源目录singlebattle/weapons=====", o.weaponFightSkin);
}
}
return i.MadUtilsTS.getBasicWeapon(t);
};
t.prototype.init = function(t) {
this.entity = t;
this.bundle = cc.assetManager.getBundle("singlebattle");
this.sexID = 1 === t.sex ? 1 : 0;
var e = t.attackSkillEquipped, o = t.getEquipment(r.WEAPON);
if (o) {
var i = o.data.itemID;
o.hasOwnProperty("parentID") && o.parentID && (i = o.parentID);
var a = n.getItem(i, "item"), s = n.getItem(e, "ActconfigNew").weaponFightType;
if (s) {
var l = s === a.weaponFightType ? a.weaponFightSkin : s;
if (l) {
this.displayWeaponID = l;
this.weaponT = a.WeaponType;
}
}
}
};
Object.defineProperty(t.prototype, "skinDir", {
get: function() {
return "" !== this._skinDir ? this._skinDir : this.bodyID + "_" + this.sexID;
},
enumerable: !1,
configurable: !0
});
return t;
}();
o.AResMgrBase = a;
cc._RF.pop();
}, {
"../../../../battlesystem/EquipmentType": "EquipmentType",
"../../../../gameconfigs/CFMgr": "CFMgr",
"../../../../utils/MadUtilsTS": "MadUtilsTS"
} ],
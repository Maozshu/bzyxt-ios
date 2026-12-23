NpcResMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "481d2uExfRIJa0OPOpq4OXT", "NpcResMgr");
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
o.NpcResMgr = void 0;
var r = t("./AResMgrBase"), a = t("../../../../gameconfigs/CFMgr"), s = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.modelID = "common";
return e;
}
e.prototype.init = function(e) {
t.prototype.init.call(this, e);
var o = e.npcID, i = a.getItem(o, "npc"), n = i.head;
this.faceStr = "expressions";
0 !== n && this.bundle.getInfoWithPath("npcs/" + n) && (this.modelID = String(n));
i.skin && "" !== i.skin && "0" !== i.skin && (this._skinDir = i.skin);
};
e.prototype.getBasicAtlases = function(t) {
var e = [ "npcs/" + this.modelID + "_atlas", "expressions/expression_" + this.sexID + "_atlas", "naked/naked_" + this.sexID + "_atlas", "hands_atlas", "bodies/" + this.skinDir + "/battleactor_common_atlas" ], o = this.getWeaponID(t);
o && e.push("weapons/wuqi_" + o + "_atlas");
return e;
};
e.prototype.getBasicTextures = function(t) {
void 0 === t && (t = 0);
var e = this.bundle, o = [ e.get("npcs/" + this.modelID, cc.Texture2D), e.get("expressions/expression_" + this.sexID, cc.Texture2D), e.get("naked/naked_" + this.sexID, cc.Texture2D), e.get("hands", cc.Texture2D), e.get("bodies/" + this.skinDir + "/battleactor_common", cc.Texture2D) ], i = this.getWeaponID(t);
i && o.push(e.get("weapons/wuqi_" + i, cc.Texture2D));
return o;
};
e.prototype.getBasicTextureNames = function(t) {
void 0 === t && (t = 0);
var e = [ this.modelID + ".png", "expression_" + this.sexID + ".png", "naked_" + this.sexID + ".png", "hands.png", "battleactor_common.png" ], o = this.getWeaponID(t);
o && e.push("wuqi_" + o + ".png");
return e;
};
return e;
}(r.AResMgrBase);
o.NpcResMgr = s;
cc._RF.pop();
}, {
"../../../../gameconfigs/CFMgr": "CFMgr",
"./AResMgrBase": "AResMgrBase"
} ],
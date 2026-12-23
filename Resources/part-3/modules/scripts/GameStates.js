GameStates: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e1d3f6ON/BCZ7x9WmoN6Q+W", "GameStates");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.GameStates = void 0;
var i = t("./UserModel"), n = t("../mgrs/LocalStorageMgr"), r = t("./vos/RoleBaseInfo"), a = function() {
function t() {
this._savedMapID = "1004";
this._lastMapId = null;
this.spawnX = 0;
this.spawnY = 0;
}
t.prototype.getSavedMapID = function() {
return Number(this._savedMapID);
};
t.prototype.setLastMapID = function(t) {
this._lastMapId = t;
};
t.prototype.getLastMapID = function() {
return Number(this._lastMapId);
};
t.prototype.clear = function() {
this._lastMapId = null;
this._savedMapID = "1004";
this.spawnX = 0;
this.spawnY = 0;
};
t.prototype.save = function() {
var t = {
spawnX: 0,
spawnY: 0,
savedMapID: ""
};
null == this._lastMapId ? t.savedMapID = "1004" : t.savedMapID = this._lastMapId;
t.spawnX = i.UserModel.playerPos.x;
t.spawnY = i.UserModel.playerPos.y;
var e = JSON.stringify(t);
n.LocalStorageMgr.setItem("_GS" + r.RoleBaseInfo.roleID, e);
};
t.prototype.read = function() {
var t = n.LocalStorageMgr.getItem("_GS" + r.RoleBaseInfo.roleID);
if (t && "" != t) try {
var e = JSON.parse(t);
this._savedMapID = e.savedMapID ? e.savedMapID : "1004";
e.spawnX = Number(e.spawnX);
e.spawnY = Number(e.spawnY);
if (!isNaN(e.spawnX) && !isNaN(e.spawnY)) {
this.spawnX = e.spawnX;
this.spawnY = e.spawnY;
}
} catch (t) {
cc.error(t.stack);
}
};
t.prototype.destroy = function() {
n.LocalStorageMgr.removeItem("_GS" + r.RoleBaseInfo.roleID);
};
return t;
}();
o.GameStates = new a();
cc._RF.pop();
}, {
"../mgrs/LocalStorageMgr": "LocalStorageMgr",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],
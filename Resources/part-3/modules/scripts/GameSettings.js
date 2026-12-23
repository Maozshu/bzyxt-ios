GameSettings: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5110fRTZthBfpe7X58Dgn83", "GameSettings");
Object.defineProperty(o, "__esModule", {
value: !0
});
var i = t("../models/vos/RoleBaseInfo"), n = t("./LocalStorageMgr"), r = function() {
function t() {}
t.save = function() {
var t = {
musicVolume: this.musicVolume,
effectVolume: this.effectVolume,
isMusicOn: this.isMusicOn,
isEffectOn: this.isEffectOn,
actionMode: this.actionMode,
playSpeed: this.playSpeed
};
cc.sys.localStorage.setItem("settings", JSON.stringify(t));
};
t.read = function() {
var t = cc.sys.localStorage.getItem("settings");
if (t) {
var e = JSON.parse(t);
this.musicVolume = e.musicVolume;
this.effectVolume = e.effectVolume;
this.isMusicOn = e.isMusicOn;
this.isEffectOn = e.isEffectOn;
this.playSpeed = e.playSpeed && !isNaN(parseInt(e.playSpeed)) ? e.playSpeed : 1;
this.actionMode = e.hasOwnProperty("actionMode") ? e.actionMode : 1;
}
};
Object.defineProperty(t, "taskGuideStateKey", {
get: function() {
return i.RoleBaseInfo.userAccount + "_AAtkGuide";
},
enumerable: !1,
configurable: !0
});
t.getTaskGuideState = function() {
return n.LocalStorageMgr.getItem(this.taskGuideStateKey);
};
t.setTaskGuideState = function() {
n.LocalStorageMgr.getItem(this.taskGuideStateKey) ? n.LocalStorageMgr.removeItem(this.taskGuideStateKey) : n.LocalStorageMgr.setItem(this.taskGuideStateKey, 1);
};
t.isMusicOn = !0;
t.isEffectOn = !0;
t.isMenuOn = !0;
t.actionMode = 2;
t.playSpeed = 1;
t.musicVolume = .5;
t.effectVolume = .5;
return t;
}();
o.default = r;
cc._RF.pop();
}, {
"../models/vos/RoleBaseInfo": "RoleBaseInfo",
"./LocalStorageMgr": "LocalStorageMgr"
} ],
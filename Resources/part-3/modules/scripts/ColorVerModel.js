ColorVerModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8fd4fHvUGpL+6Pt85/xYLJK", "ColorVerModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ColorVerModel = void 0;
var i = t("../core/ui/mgrs/PopUpMgr"), n = t("../mgrs/BundleMgr"), r = t("../mgrs/GSceneMgr"), a = t("../mgrs/LayerMgr"), s = t("./UserModel"), l = function() {
function t() {
this.isLoadState = 0;
this._am = null;
this._percent = 0;
this.changeSaveTempData = {};
this.mapJson = null;
}
t.prototype.init = function() {
this.isLoadState = 0;
this._am = null;
this._percent = 0;
this.changeSaveTempData = {};
this.mapJson = null;
};
t.prototype.getCurrentRes = function() {
return n.default.colorBd;
};
Object.defineProperty(t.prototype, "pullInCopyState", {
get: function() {
var t = cc.sys.localStorage.getItem("ColorVerModelpullInCopyState");
return null != t && "" != t ? Number(t) : -1;
},
set: function(t) {
cc.sys.localStorage.setItem("ColorVerModelpullInCopyState", t.toString());
},
enumerable: !1,
configurable: !0
});
t.prototype.setPullInCopyState = function(t) {
this.pullInCopyState = t;
};
Object.defineProperty(t.prototype, "enterState", {
get: function() {
var t = cc.sys.localStorage.getItem("ColorVerModelenterState");
return null != t && "" != t ? Number(t) : -1;
},
set: function(t) {
cc.sys.localStorage.setItem("ColorVerModelenterState", t.toString());
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "colorState", {
get: function() {
var t = cc.sys.localStorage.getItem("colorver");
return null != t && "" != t ? Number(t) : 0;
},
set: function(t) {
cc.sys.localStorage.setItem("colorver", t.toString());
},
enumerable: !1,
configurable: !0
});
t.prototype.setColorState = function(t) {
this.colorState = t;
};
t.prototype.setColorMapJson = function(t) {
this.mapJson = t;
};
t.prototype.getColorMapJson = function() {
return this.mapJson;
};
t.prototype.getColorMountRes = function() {
return "mountAct/MontPlayer";
};
t.prototype.autoChangeColor = function(t) {
void 0 === t && (t = null);
if (this.colorState > 0) {
this.colorState = 0;
r.GSceneMgr.removePlayer();
r.GSceneMgr.clearPlayer();
var e = r.GSceneMgr.getCurSceneID(), o = cc.instantiate(n.default.prefabs.get("gamemap/sceneloading", cc.Prefab));
cc.find("Label", o).getComponent(cc.Label).string = "初次切换会有卡顿哦...";
i.PopUpMgr.addPopUp(o, a.LayerMgr.popUpLayer);
Promise.all([ n.default.loadBundle("colorRes"), n.default.loadBundle("coloravatars") ]).then(function(a) {
i.PopUpMgr.removePopUp(o);
n.default.colorBd = a[0];
n.default.avatars = a[1];
var l = r.GSceneMgr.go2Scene(e, cc.v3(s.UserModel.playerPos.x, s.UserModel.playerPos.y), !1, !0);
l instanceof Promise && l.then(function() {
t && t();
});
});
} else t && t();
};
t.prototype.saveEnterState = function() {
this.enterState = this.colorState;
};
t.prototype.resetEnterStates = function() {
this.enterState = -1;
this.pullInCopyState = -1;
};
t.prototype.changeColorBeforeEnter = function(t, e) {
void 0 === t && (t = null);
this.enterState = this.colorState;
this.pullInCopyState = e;
this.autoChangeColor(function() {
t && t();
});
};
t.prototype.changeColor = function(t) {
void 0 === t && (t = null);
r.GSceneMgr.removePlayer();
r.GSceneMgr.clearPlayer();
var e = cc.instantiate(n.default.prefabs.get("gamemap/sceneloading", cc.Prefab));
cc.find("Label", e).getComponent(cc.Label).string = "初次切换会有卡顿哦...";
i.PopUpMgr.addPopUp(e, a.LayerMgr.popUpLayer);
Promise.all([ n.default.loadBundle(this.colorState > 0 ? "blackRes" : "colorRes"), n.default.loadBundle(this.colorState > 0 ? "blackavatars" : "coloravatars") ]).then(function(o) {
i.PopUpMgr.removePopUp(e);
n.default.colorBd = o[0];
n.default.avatars = o[1];
t && t();
});
};
t.prototype.changeColorBeforeOut = function(t, e) {
void 0 === t && (t = null);
void 0 === e && (e = null);
if (this.enterState == this.colorState || 0 != this.enterState && 1 != this.enterState) {
this.resetEnterStates();
t && t();
} else {
this.resetEnterStates();
var o = this.colorState > 0 ? 0 : 1;
this.colorState = o;
this.changeColor(function() {
t && t();
e && e();
});
}
};
t.prototype.initColorState = function() {
if (this.enterState != this.colorState && (0 == this.enterState || 1 == this.enterState) && 0 == this.pullInCopyState) {
this.colorState = this.enterState;
this.resetEnterStates();
}
};
return t;
}();
o.ColorVerModel = new l();
cc._RF.pop();
}, {
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LayerMgr": "LayerMgr",
"./UserModel": "UserModel"
} ],
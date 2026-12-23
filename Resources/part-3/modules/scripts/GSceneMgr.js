GSceneMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a4638rR7eRMyLO9nKL3tMMh", "GSceneMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.GSceneMgr = void 0;
var i = t("../gameconfigs/AppData"), n = t("../core/resmgr/ResMgr"), r = t("../models/GameStates"), a = t("./BundleMgr"), s = t("../models/ColorVerModel"), l = t("../core/ui/mgrs/PopUpMgr"), c = t("../core/events/MessageCenter"), p = t("../utils/EvName"), h = t("./LayerMgr"), u = t("../gamescenes/helpers/TouchHelper"), f = t("../models/UserModel"), d = t("./SoundMgr"), g = function() {
function t() {
this.curSceneID = 0;
this.nextSceneID = 0;
this.miniMapID = 0;
this.mode = 0;
this.modeMap = {
normal: 0,
rogue: 10
};
this.showingMiniMap = !1;
this.scene = null;
this.sceneNode = null;
this.inactiveCount = 0;
this.posYState = !1;
this.reloadMark = !1;
this.roleSkeletonData = null;
this.imgData = {};
this.colorVer = 0;
this.costumesDatas = [];
this.touchEnabled = 1;
this.chatState = 0;
this.isContinue = !0;
this.loading = null;
}
t.prototype.enableSceneTouch = function() {
0 === this.touchEnabled && this.scene && cc.isValid(this.scene, !0) && this.scene.getComponent(u.TouchHelper).enableTouch();
++this.touchEnabled;
};
t.prototype.disableSceneTouch = function() {
--this.touchEnabled;
0 === this.touchEnabled && this.scene && cc.isValid(this.scene) && this.scene.getComponent(u.TouchHelper).disableTouch();
};
t.prototype.go2Scene = function(t, e, o, i) {
var n = this;
void 0 === i && (i = !1);
var r = Date.now();
if (!this.showingMiniMap) {
cc.log("sceneID = " + t);
var s = cc.instantiate(a.default.prefabs.get("gamemap/sceneloading", cc.Prefab));
s.flag = 1;
this.loading = s;
l.PopUpMgr.addPopUp(s, h.LayerMgr.popUpLayer, l.Modal.Transparent);
return this.changeToScene(t, e, o).then(function() {
l.PopUpMgr.removePopUp(s);
n.loading = null;
var t = Date.now();
cc.log("加载花费用时:" + (t - r) / 1e3 + "s");
});
}
};
t.prototype.changeToScene = function(t, e, o) {
var l = this;
this.scene && cc.isValid(this.scene.node, !0) && this.cleanScene();
d.SoundMgr.stopEffects();
var g = h.LayerMgr.sceneContainer;
this.reloadMark = !0;
if (this.sceneNode && cc.isValid(this.sceneNode, !0)) {
f.UserModel.checkPlayer(t);
this.sceneNode.removeFromParent();
this.sceneNode.destroy();
}
g.destroyAllChildren();
g.removeAllChildren();
h.LayerMgr.roleControlLayer.destroyAllChildren();
this.nextSceneID = Number(t);
c.MessageCenter.dispatch(p.EvName.CLOSE_TEAM_UI_EVENT);
return new Promise(function(e) {
setTimeout(function() {
cc.sys.garbageCollect();
cc.director.once(cc.Director.EVENT_AFTER_DRAW, function() {
var o = cc.assetManager.getBundle("maps"), i = "newmaps/" + t;
if (!o.getInfoWithPath(i)) {
i = "coloredmaps/" + t;
1 == s.ColorVerModel.colorState && (i = "graymaps/" + t);
}
o.load(i, function(t, n) {
o.release(i);
e(n._nativeAsset.data);
});
});
}, 17);
}).then(function(s) {
for (var f = s.tilesets.length, d = [], g = a.default.colorBd, m = 0; m < f; ++m) {
var y = s.tilesets[m];
if (y.hasOwnProperty("image")) {
var v = l.getImgPath(y.image);
i.lang == i.L_EN && g.getInfoWithPath(v + "_en") && (v += "_en");
g.getInfoWithPath(v) && d.push({
path: v,
bundle: g,
type: cc.Texture2D
});
} else for (var _ in y.tiles) {
v = l.getImgPath(y.tiles[_].image);
i.lang == i.L_EN && g.getInfoWithPath(v + "_en") && (v += "_en");
g.getInfoWithPath(v) && d.push({
path: v,
bundle: g,
type: cc.Texture2D
});
}
}
return new Promise(function(i) {
n.ResMgr.loadGroup(d, function(t, e) {
if (cc.isValid(l.loading, !0)) {
var o = cc.find("Label", l.loading);
cc.isValid(o, !0) && (o.getComponent(cc.Label).string = "loading..." + Math.floor(t / e * 100) + "%");
}
}, function() {
l.sceneNode = null;
l.scene = null;
var n = cc.instantiate(a.default.prefabs.get("gamemap/scenecontent", cc.Prefab));
l.sceneNode = n;
var f = n.getComponent("GSceneMap");
l.scene = f;
f.id = Number(t);
f.from = l.curSceneID;
l.curSceneID = Number(t);
c.MessageCenter.dispatch(p.EvName.ADD_MAIN_MENU_EVENT, 1);
c.MessageCenter.dispatch(p.EvName.CLEAR_POPS);
null == r.GameStates.getLastMapID() && 0 == r.GameStates.getLastMapID() || r.GameStates.setLastMapID(l.curSceneID.toString());
f.setMapDataAndPox(s, e, o);
0 == l.mode && r.GameStates.save();
if (cc.isValid(h.LayerMgr.sceneContainer, !0)) {
h.LayerMgr.sceneContainer.addChild(n);
l.touchEnabled && n.getComponent(u.TouchHelper).enableTouch();
l.addScriptToScene(n);
l.inactiveCount > 0 && l.scene.hide();
}
c.MessageCenter.dispatch(p.EvName.SCENE_CHANGED);
i();
});
});
});
};
t.prototype.getImgPath = function(t) {
var e = (t = t.replace(/[ ]/g, "")).indexOf("ziyuan"), o = t.lastIndexOf(".");
return t.substring(e, o);
};
t.prototype.addScriptToScene = function(t) {
t.addComponent("SceneEvent");
t.addComponent("SceneEvent3");
switch (this.mode) {
case 1:
t.addComponent("DungeonScene");
break;

case 2:
t.addComponent("TowerScene");
break;

case 3:
t.addComponent("HuntTreasureScene");
break;

case 4:
case 5:
t.addComponent("MultiPlayerScene");
break;

case 7:
t.addComponent("SchoolSquareScene");
break;

case 9:
t.addComponent("WulinAssemblyScene");
}
t.addComponent("BrothelScene");
t.addComponent("DartCarScene");
t.addComponent("WorldBossScene");
t.addComponent("SaveVillageScene");
t.addComponent("WedHouseScene");
t.addComponent("WelcomeMarryScene");
t.addComponent("SnowManScene");
t.addComponent("DelegateScene");
t.addComponent("NewYearScene");
t.addComponent("PartnerScene");
202201 == this.curSceneID && t.addComponent("InnScene");
};
t.prototype.cleanScene = function() {
for (var t = [ "DelegateScene", "NewYearScene" ], e = 0; e < t.length; e++) {
var o = this.sceneNode.getComponent(t[e]);
o && o.cleanScene && o.cleanScene();
}
this.scene.clearPlayer();
this.scene.recycleStaticLayers();
this.scene.cleanScene();
};
t.prototype.getCurSceneID = function() {
return this.showingMiniMap ? this.miniMapID : this.curSceneID;
};
t.prototype.hideScene = function() {
0 === this.inactiveCount && this.setRootSceneActive(!1);
++this.inactiveCount;
};
t.prototype.showScene = function() {
--this.inactiveCount;
0 === this.inactiveCount && this.setRootSceneActive(!0);
};
t.prototype.getPlayer = function() {
return this.scene.player;
};
t.prototype.setRootSceneActive = function(t) {
if (h.LayerMgr.sceneContainer) {
h.LayerMgr.sceneContainer.active = t;
!1 === t ? this.scene && this.scene.hide() : this.scene && this.scene.show();
}
};
t.prototype.setMountBundleRes = function(t) {
t();
};
t.prototype.cleanNoUsedRes = function() {
for (var t = this.costumesDatas.length - 1; t > 0; t--) if (this.costumesDatas[t].ref <= 0) {
cc.log("curRef is 0 now, id:" + t);
var e = this.costumesDatas[t].spine, o = this.costumesDatas[t].img;
e.destroy();
e = null;
for (var i in o) {
var n = a.default.avatars.get("roleSpine/" + i, o[i]);
null == n || n.decRef();
}
o = null;
this.costumesDatas.splice(t, 1);
}
};
t.prototype.unlockCamera = function() {
this.scene && this.scene.setCameraLocked(!1);
};
t.prototype.removeScene = function() {
this.scene && h.LayerMgr.sceneContainer.removeChild(this.scene.node);
this.scene = null;
};
t.prototype.removePlayer = function() {
this.scene && this.scene.clearPlayer();
};
t.prototype.clearPlayer = function() {
this.removePlayer();
f.UserModel.clearPlayer();
};
t.prototype.destroy = function() {
this.curSceneID = 0;
this.nextSceneID = 0;
this.miniMapID = 0;
this.mode = 0;
this.showingMiniMap = !1;
this.scene = null;
this.sceneNode = null;
this.inactiveCount = 0;
this.posYState = !1;
this.reloadMark = !1;
this.roleSkeletonData = null;
this.imgData = {};
this.colorVer = 0;
this.costumesDatas = [];
this.touchEnabled = 1;
};
return t;
}();
o.GSceneMgr = new g();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/resmgr/ResMgr": "ResMgr",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/AppData": "AppData",
"../gamescenes/helpers/TouchHelper": "TouchHelper",
"../models/ColorVerModel": "ColorVerModel",
"../models/GameStates": "GameStates",
"../models/UserModel": "UserModel",
"../utils/EvName": "EvName",
"./BundleMgr": "BundleMgr",
"./LayerMgr": "LayerMgr",
"./SoundMgr": "SoundMgr"
} ],
StaticFigResLoader: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2bb1c4+bNBG+YiOFGD9hfUs", "StaticFigResLoader");
var i = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(n, r) {
function a(t) {
try {
l(i.next(t));
} catch (t) {
r(t);
}
}
function s(t) {
try {
l(i.throw(t));
} catch (t) {
r(t);
}
}
function l(t) {
t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(a, s);
var e;
}
l((i = i.apply(t, e || [])).next());
});
}, n = this && this.__generator || function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.StaticFigResLoader = void 0;
var r = t("../BundleMgr"), a = t("../../core/resmgr/ResMgr"), s = t("../../gui/battle/panelscripts/FSceneAvatars"), l = t("../GameSettings"), c = function() {
function t() {
this.panelPath = "";
}
t.prototype.checkPartnerRes = function() {
return i(this, void 0, void 0, function() {
return n(this, function() {
return [ 2, Promise.resolve() ];
});
});
};
t.prototype.loadBattleRes = function(t, e, o) {
this.panelPath = o;
var i = [ {
bundle: r.default.prefabs,
path: "ultskillpane/UltSkillSelectionPane",
type: cc.Prefab
}, {
bundle: r.default.prefabs,
path: o,
type: cc.Prefab
}, {
bundle: r.default.prefabs,
path: "battle/ItemSelect",
type: cc.Prefab
}, {
bundle: r.default.prefabs,
path: "battle/QuickUse",
type: cc.Prefab
}, {
bundle: r.default.common,
path: "ui/spbattle/hit_effect",
type: cc.SpriteFrame
}, {
bundle: r.default.common,
path: "shaders/backMaterial",
type: cc.Material
} ];
(t.partnerId || e.partnerId) && (r.default.prefabs.get("battle/PartnerActor", cc.Prefab) || i.push({
bundle: r.default.prefabs,
path: "battle/PartnerActor",
type: cc.Prefab
}));
return new Promise(function(t) {
a.ResMgr.loadGroup(i, null, function() {
t();
});
});
};
t.prototype.nextLoadBattleRes = function() {
return Promise.resolve();
};
t.prototype.nextRogueLoadBattleRes = function() {
return Promise.resolve();
};
t.prototype.createFightScene = function() {
var t = new cc.Node();
t.addComponent(s.FSceneAvatars);
var e = t.addComponent(cc.AudioSource);
cc.assetManager.getBundle("sfx").load("battle" + (1 + Math.floor(2 * Math.random())), cc.AudioClip, function(t, o) {
e.clip = o;
e.volume = l.default.musicVolume;
e.loop = !0;
e.play();
});
return t;
};
t.prototype.dispose = function() {
r.default.prefabs.release(this.panelPath, cc.Prefab);
r.default.prefabs.release("ultskillpane/UltSkillSelectionPane", cc.Prefab);
r.default.prefabs.release("battle/ItemSelect", cc.Prefab);
r.default.prefabs.release("battle/QuickUse", cc.Prefab);
r.default.common.release("ui/spbattle/hit_effect", cc.SpriteFrame);
r.default.prefabs.release("battle/PartnerActor", cc.Prefab);
r.default.common.release("shaders/backMaterial", cc.Material);
};
return t;
}();
o.StaticFigResLoader = c;
cc._RF.pop();
}, {
"../../core/resmgr/ResMgr": "ResMgr",
"../../gui/battle/panelscripts/FSceneAvatars": "FSceneAvatars",
"../BundleMgr": "BundleMgr",
"../GameSettings": "GameSettings"
} ],
BundleMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8c799nZcdFBPqx6p8TsQAPz", "BundleMgr");
var i = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, n, r = o.call(t), a = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = r.next()).done; ) a.push(i.value);
} catch (t) {
n = {
error: t
};
} finally {
try {
i && !i.done && (o = r.return) && o.call(r);
} finally {
if (n) throw n.error;
}
}
return a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var n = t("./GSceneMgr"), r = t("./UIMgr"), a = function() {
function t() {}
t.loadFrom = function(t, e, o, i) {
void 0 === i && (i = !0);
i && r.uiMgr.networkUI && r.uiMgr.showNetworkUI(!1);
return new Promise(function(n, a) {
t.load(e, o, function(t, e) {
if (t) a(t.stack); else {
n(e);
i && r.uiMgr.networkUI && r.uiMgr.hideNetworkUI();
}
});
});
};
t.loadBundle = function(t) {
return new Promise(function(e, o) {
cc.assetManager.loadBundle(t, function(t, i) {
t ? o(t.stack) : e(i);
});
});
};
t.getFromBundle = function(t, e) {
return new Promise(function(o, i) {
t.load(e, function(t, e) {
t ? i(t.stack) : o(e);
});
});
};
t.promiseLoad = function(e, o, n) {
var r = new Promise(function(e) {
t.prefabs.load(o.pathName, cc.Prefab, function(t, o) {
e(o);
});
}), a = new Promise(function(o) {
t.prefabs.load(e, cc.Prefab, function(t, e) {
o(e);
});
});
Promise.all([ r, a ]).then(function(t) {
var e = i(t, 2), o = (e[0], e[1]);
n && o && n(o);
});
};
t.loadLockScene = function(t, e, o, i) {
void 0 === i && (i = n.GSceneMgr.getCurSceneID());
t.load(e, cc.Prefab, function(r, a) {
n.GSceneMgr.nextSceneID == i ? o(r, a) : t.release(e, cc.Prefab);
});
};
t.common = null;
t.commonRes = null;
t.colorBd = null;
t.prefabs = null;
t.avatars = null;
t.monolopBundle = null;
t.wulinBundle = null;
t.autoActiveBundle = null;
t.constCBd = null;
t.colorAvatars = null;
return t;
}();
o.default = a;
cc._RF.pop();
}, {
"./GSceneMgr": "GSceneMgr",
"./UIMgr": "UIMgr"
} ],
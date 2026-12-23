UIMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0ad2eBupMBDGK0D+lGokrxc", "UIMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.uiMgr = void 0;
var i = t("../core/ui/mgrs/PopUpMgr"), n = t("./LayerMgr"), r = function() {
function e() {
this.networkUI = null;
this.connectionFailedUI = null;
this.networkRefCount = 0;
}
e.prototype.init = function() {
var e = this;
return Promise.resolve().then(function() {
return t("./BundleMgr");
}).then(function(t) {
var o = t.default, i = new Promise(function(t) {
o.prefabs.load("NetLoading", cc.Prefab, function(o, i) {
e.networkUI = cc.instantiate(i);
t();
});
}), n = new Promise(function(t) {
o.prefabs.load("ConnectionFailedUI", cc.Prefab, function(o, i) {
e.connectionFailedUI = cc.instantiate(i);
t();
});
}), r = new Promise(function(t, e) {
o.prefabs.loadDir("gamemap", function(o) {
o ? e(o.stack) : t();
});
});
return Promise.all([ i, n, r ]);
});
};
e.prototype.showNetworkUI = function(t) {
void 0 === t && (t = !0);
this.networkUI.opacity = t ? 255 : 0;
0 === this.networkRefCount && i.PopUpMgr.addPopUp(this.networkUI, n.LayerMgr.topLayer, t ? i.Modal.Translucent : i.Modal.Transparent, !1, 0, void 0, !0);
++this.networkRefCount;
};
e.prototype.hideNetworkUI = function() {
--this.networkRefCount;
this.networkRefCount < 0 && (this.networkRefCount = 0);
if (0 === this.networkRefCount) {
i.PopUpMgr.removePopUp(this.networkUI, !1);
this.networkUI.opacity = 255;
}
};
return e;
}();
o.uiMgr = new r();
cc._RF.pop();
}, {
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"./BundleMgr": "BundleMgr",
"./LayerMgr": "LayerMgr"
} ],
DriverModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d5248hRvQNJErWzqDRyigDN", "DriverModel");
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
o.DriverModel = o.DriverModels = void 0;
var n = t("../gameconfigs/LangMgr"), r = t("../gameconfigs/CFMgr"), a = t("../core/events/MessageCenter"), s = t("../core/ui/mgrs/PopUpMgr"), l = t("../gui/uicomponents/Alert"), c = t("../mgrs/BundleMgr"), p = t("../mgrs/GSceneMgr"), h = t("../mgrs/LayerMgr"), u = t("../net/HttpConst"), f = t("../net/NetMgr"), d = t("../utils/EvName"), g = t("./RoleOtherInfo"), m = t("./vos/RoleBaseInfo"), y = t("./UserModel"), v = t("./MarryModel"), _ = t("../mgrs/LocalStorageMgr"), S = function() {
function e() {
this.curSelectMounstId = 0;
this.mountState = !1;
this.isShopState = !1;
this.mountSaveValue = !1;
this.destP = {
x: 0,
y: 0
};
}
e.prototype.init = function() {
var e = this;
this.curSelectMounstId = 0;
this.mountState = !1;
this.isShopState = !1;
a.MessageCenter.on(u.HttpConst.GET_MOUNTSLIST, function(t, e) {
if (1 == e.eRet) {
var o = new Promise(function(t) {
c.default.prefabs.load("home/stable", cc.Prefab, function(e, o) {
t(o);
});
}), n = new Promise(function(t) {
c.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(e, o) {
t(o);
});
});
Promise.all([ o, n ]).then(function(t) {
var o = i(t, 2), n = (o[0], o[1]), r = cc.instantiate(n);
s.PopUpMgr.addPopUp(r, h.LayerMgr.popUpLayer);
r.addComponent("DriverShopBg").setData(e.MountsArr, 0);
});
}
}, this);
a.MessageCenter.on(u.HttpConst.BUY_MOUNT, function(o, i) {
if (1 != i.type) {
var r = g.RoleOtherInfo.mountObj.e;
if (1 == i.eRet) {
g.RoleOtherInfo.mountObj.e = e.curSelectMounstId;
e.curSelectMounstId > 0 && (g.RoleOtherInfo.mountObj[e.curSelectMounstId] = 0);
l.default.show(n.getText(1538));
a.MessageCenter.dispatch(d.EvName.SUCCESS_SAVE_MOUNT_EVENT);
if (r != g.RoleOtherInfo.mountObj.e) {
cc.sys.localStorage.removeItem(m.RoleBaseInfo.roleID + "mountID");
e.unloadMountState(!1);
e.mountSaveValue && e.setLocationMountState();
p.GSceneMgr.setMountBundleRes(function() {
a.MessageCenter.dispatch(d.EvName.CHANGE_PLAYER_EVENT);
});
Promise.resolve().then(function() {
return t("../../scripts3/utils3/EvName3");
}).then(function(t) {
a.MessageCenter.dispatch(t.EvName3.MOUNT_CHANGED);
});
}
} else 3 == i.eRet ? l.default.show(n.getText(1e3)) : Promise.resolve().then(function() {
return t("./StoreModel");
}).then(function(t) {
t.StoreModel.openChargeList();
});
} else {
g.RoleOtherInfo.showMountObj.e = e.curSelectMounstId;
e.curSelectMounstId > 0 && (g.RoleOtherInfo.showMountObj[e.curSelectMounstId] = 0);
g.RoleOtherInfo.isSyncMount = 1 == i.sync;
a.MessageCenter.dispatch(d.EvName.SET_ROLEINFO_MOUNT);
}
}, this);
};
e.prototype.reqDriverList = function() {
f.NetMgr.http.sendRequest(u.HttpConst.GET_MOUNTSLIST, {}, function() {}.bind(this));
};
e.prototype.reqBuyMount = function(t, e) {
void 0 === e && (e = 0);
this.curSelectMounstId = t;
f.NetMgr.http.sendRequest(u.HttpConst.BUY_MOUNT, {
moutsID: parseInt(t),
type: e
});
};
e.prototype.initMountState = function() {
console.log("roleid = " + m.RoleBaseInfo.roleID);
if (cc.sys.localStorage.getItem(m.RoleBaseInfo.roleID + "mountID")) {
this.mountState = !1;
this.mountSaveValue = !0;
} else this.mountSaveValue = !1;
};
e.prototype.setLocationMountState = function() {
if (this.mountSaveValue) {
this.mountSaveValue = !1;
cc.sys.localStorage.removeItem(m.RoleBaseInfo.roleID + "mountID");
} else {
this.mountSaveValue = !0;
cc.sys.localStorage.setItem(m.RoleBaseInfo.roleID + "mountID", 1);
}
};
e.prototype.getLocationMountState = function(t) {
void 0 === t && (t = null);
return !this.mountState && !!this.isCanUseMount(t) && parseInt(g.RoleOtherInfo.mountObj.e) > 0 && !this.mountSaveValue;
};
e.prototype.isCanUseMount = function(t) {
void 0 === t && (t = null);
return !!(this.isMapShowMount(t) && parseInt(g.RoleOtherInfo.mountObj.e) > 0);
};
e.prototype.isMapShowMount = function(t) {
void 0 === t && (t = null);
null == t && (t = p.GSceneMgr.curSceneID);
var e = r.getItem(t, "map");
return !(!e || 1 != e.fly);
};
e.prototype.unloadMountState = function(t) {
this.mountState = t;
};
e.prototype.isDriverOrHealState = function() {
var t = y.UserModel.entity, e = v.MarryModel.houseMap;
return !(!this.isCanUseMount(null) && t.mp.remaining >= t.mp.limit && t.hp.remaining >= t.hp.limit && t.hp.limit >= t.hp.finalValue && (!e || cc.js.isEmptyObject(e)));
};
e.prototype.setDestPos = function(t, e) {
this.destP.x = t;
this.destP.y = e;
};
e.prototype.isMountDest = function(t) {
return t.x == this.destP.x && t.y == this.destP.y;
};
e.prototype.isVoiceOpen = function(t) {
var e = _.LocalStorageMgr.getItem("mountVoice" + t + m.RoleBaseInfo.roleID);
null === e && (e = !0);
return e;
};
e.prototype.openVoice = function(t, e) {
_.LocalStorageMgr.setItem("mountVoice" + t + m.RoleBaseInfo.roleID, e);
};
e.prototype.destroy = function() {
this.curSelectMounstId = 0;
this.mountState = !1;
this.isShopState = !1;
};
return e;
}();
o.DriverModels = S;
o.DriverModel = new S();
cc._RF.pop();
}, {
"../../scripts3/utils3/EvName3": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./MarryModel": "MarryModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./StoreModel": "StoreModel",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],
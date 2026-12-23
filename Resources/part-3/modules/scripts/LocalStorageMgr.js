LocalStorageMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0995aCAdgFBlKvn1xVOFpe5", "LocalStorageMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.LocalStorageMgr = void 0;
var i = t("../models/vos/RoleBaseInfo"), n = function() {
function t() {}
t.prototype.getUserData = function() {
var t = i.RoleBaseInfo.userAccount;
if (!t && "" === t) return null;
var e = cc.sys.localStorage.getItem(t);
return e && "" != e ? JSON.parse(e) : null;
};
t.prototype.setUserData = function(t) {
var e = i.RoleBaseInfo.userAccount;
if (e) try {
cc.sys.localStorage.setItem(e.toString(), JSON.stringify(t));
} catch (t) {}
};
t.prototype.setItem = function(t, e) {
var o = this.getUserData();
o || (o = {});
o[t] = e;
this.setUserData(o);
};
t.prototype.removeItem = function(t) {
var e = this.getUserData();
if (e) {
e[t] && delete e[t];
this.setUserData(e);
}
};
t.prototype.getItem = function(t) {
var e = this.getUserData();
return e && e.hasOwnProperty(t) ? e[t] : null;
};
t.prototype.clearData = function() {
this.setUserData({});
};
return t;
}();
o.LocalStorageMgr = new n();
var r = JSON.parse;
JSON.parse = function(t, e) {
return t ? r(t, e) : null;
};
cc._RF.pop();
}, {
"../models/vos/RoleBaseInfo": "RoleBaseInfo"
} ],
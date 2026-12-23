MarryHouseModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "edcf3EucPNJfI4bZpe1j1H4", "MarryHouseModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MarryHouseModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("./vos/RoleBaseInfo"), r = t("./RoleOtherInfo"), a = t("./MarryModel"), s = function() {
function t() {
this.houseId = 0;
this.houseId = 0;
}
t.prototype.read = function() {
cc.sys.localStorage.getItem(n.RoleBaseInfo.roleID + "$%#h") ? this.houseId = cc.sys.localStorage.getItem(n.RoleBaseInfo.roleID + "$%#h") : this.houseId = this.getHouseMax();
var t = r.RoleOtherInfo.homeFarmId;
if (t > 0) {
var e = i.getBuildHouseObj(t);
this.houseId = e.mapid_real;
}
};
t.prototype.getHouseMax = function() {
var t = 0, e = a.MarryModel.houseMap;
for (var o in e) 1 == e[o] && parseInt(o) > t && (t = parseInt(o));
return t;
};
t.prototype.save = function(t) {
var e = a.MarryModel.houseMap;
e.hasOwnProperty(t) && 1 == e[t] && cc.sys.localStorage.setItem(n.RoleBaseInfo.roleID + "$%#h", t);
};
t.prototype.getCurHouseId = function() {
if (0 == r.RoleOtherInfo.reBirthTime || n.RoleBaseInfo.getItemNum(4426) > 0) {
this.read();
return this.houseId;
}
return 0;
};
t.prototype.judgeHouseBuildMap = function(t) {
var e = !1, o = i.getTable("house");
for (var n in o) if (o[n].mapid_real == t) {
e = !0;
break;
}
return e;
};
t.prototype.destroy = function() {
cc.sys.localStorage.removeItem(n.RoleBaseInfo.roleID + "$%#h");
};
return t;
}();
o.MarryHouseModel = new s();
cc._RF.pop();
}, {
"../gameconfigs/CFMgr": "CFMgr",
"./MarryModel": "MarryModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],
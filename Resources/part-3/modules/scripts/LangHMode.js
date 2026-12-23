LangHMode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3514bGVYWxOzogPQJf9iI43", "LangHMode");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.LangHMode = void 0;
var i = t("../../models/UserModel"), n = t("../../net/HttpConst"), r = t("../../net/NetMgr"), a = t("./LangHMpMgr"), s = t("./LangHSingleMgr"), l = function() {
function t(t) {
this.singleMgr = new s.LangHSingleMgr();
this.mpMgr = new a.LangHMpMgr();
this.cb = null;
this.parent = null;
this.valid = !0;
this.cb = t;
var e = this.onComplete.bind(this);
this.singleMgr.fightEndCb = e;
this.mpMgr.fightEndCb = e;
}
t.prototype.onComplete = function(t) {
this.dispose();
this.cb(t);
this.cb = null;
};
t.prototype.dispose = function() {
this.singleMgr.valid && this.singleMgr.dispose();
this.mpMgr.valid && this.mpMgr.dispose();
this.valid = !1;
if (this.parent) {
this.parent.mgr = null;
this.parent = null;
}
};
t.prototype.startBattle = function(t) {
var e = i.UserModel.entity;
t.hasOwnProperty("floorLv") ? r.NetMgr.http.sendRequest(n.HttpConst.REQ_LANGHUAN_COMBAT, {
lv: t.floorLv,
npcID: t.npcID,
mp: e.mp.remaining,
gTime: e.totalGameTime.gameTime,
hgtimes: e.numStuffed
}) : r.NetMgr.http.sendRequest(n.HttpConst.REQ_LANGHUAN_COMBAT, {
npcID: t.npcID,
mp: e.mp.remaining,
gTime: e.totalGameTime.gameTime,
hgtimes: e.numStuffed
});
};
return t;
}();
o.LangHMode = l;
cc._RF.pop();
}, {
"../../models/UserModel": "UserModel",
"../../net/HttpConst": "HttpConst",
"../../net/NetMgr": "NetMgr",
"./LangHMpMgr": "LangHMpMgr",
"./LangHSingleMgr": "LangHSingleMgr"
} ],
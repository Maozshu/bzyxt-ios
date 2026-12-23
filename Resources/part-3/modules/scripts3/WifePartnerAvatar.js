WifePartnerAvatar: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "45f0fwPoBdPJ4X123BdyDtY", "WifePartnerAvatar");
var i, s = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/mgrs/GSceneMgr"), l = t("../../../scripts/mgrs/LayerMgr"), h = t("../../../scripts/models/MarryModel"), u = t("../../../scripts/models/PartnerModel"), d = t("./PartnerAvatar"), g = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.inHouse = !1;
e._npcData = {
isRmd: !1
};
e._npcID = 0;
return e;
}
e.prototype.onLoad = function() {
this.inHouse = !1;
var e = h.MarryModel.houseMap;
for (var o in e) if (parseInt(o + e[o]) == p.GSceneMgr.curSceneID) {
this.inHouse = !0;
break;
}
t.prototype.onLoad.call(this);
u.PartnerModel.getSpousePos(p.GSceneMgr.curSceneID) && (this.runner.speed = 80);
};
e.prototype.testMethod = function(t) {
if (this.inHouse) {
var e = this.nonPic.convertToNodeSpaceAR(t, this.out), o = this.nonPic.getBoundingBox();
this.outV2.x = e.x;
this.outV2.y = e.y;
return o.contains(this.outV2);
}
return !1;
};
e.prototype.start = function() {
this._npcID = 1299;
var t = a.getItem(this._npcID, "npc");
for (var e in t) this._npcData[e] = t[e];
var o = h.MarryModel.getWifeNpcId();
if (o > 0) {
var i = a.getItem(o, "propose");
this._npcData.NpcName = i.married_name;
}
};
e.prototype.initActs = function() {
if (this.inHouse) {
this._autoTasks.length = 0;
this._autoTasks.push({
id: -1,
wTime: 5,
counter: 0
});
} else t.prototype.initActs.call(this);
};
e.prototype.checkDistance2Follow = function() {
this.inHouse || t.prototype.checkDistance2Follow.call(this);
};
e.prototype.reaction = function() {
if (this.inHouse) {
var t = this._npcData;
this.runner.stop();
this.doAct(!0);
c.default.prefabs.load("checkNpc/ConvstnBoard", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
r.PopUpMgr.addPopUp(i, l.LayerMgr.popUpLayer, 2, !1, 1);
i.addComponent("ConvstnBoard").setNpcData({}, t);
});
}
};
return n([ g ], e);
}(d.default);
o.default = m;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/PartnerModel": void 0,
"./PartnerAvatar": "PartnerAvatar"
} ],
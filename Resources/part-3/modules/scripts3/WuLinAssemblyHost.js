WuLinAssemblyHost: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f9ed3HZxD5AP7MQHULQXwMY", "WuLinAssemblyHost");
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
o.WuLinAssemblyHost = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gamescenes/objects/NormalNpc"), c = t("../../../scripts/gui/uicomponents/Alert"), p = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/mgrs/LayerMgr"), h = t("../../model3/ArenaTeamModel"), u = t("../../../scripts/gameconfigs/LangMgr"), d = t("../../mgrs3/WuLinAssemblyMgr"), g = t("../../../scripts/models/CrossServiceModel"), m = cc._decorator, f = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.isSelect = !1;
e.status = 0;
e.spriteFrames = [];
return e;
}
e.prototype.reaction = function() {
var t = this;
2 != d.WuLinAssemblyMgr.matchType || 1 != d.WuLinAssemblyMgr.getConnectType() || h.ArenaTeamModel.enterSuccess ? g.CrossServiceModel.isEnterCrossServer(!1) && !d.WuLinAssemblyMgr.table ? c.default.show(u.getText(6013481)) : p.default.wulinBundle.load("arenaMatchUI/HostChatBoard", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), s = i.addComponent("HostChatBoard");
r.PopUpMgr.addPopUp(i, l.LayerMgr.popUpLayer);
s.setData(t._npcData);
}) : c.default.show(u.getText(6000249));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
for (var e = 0; e < this.spriteFrames.length; e++) this.spriteFrames[e] && this.spriteFrames[e].decRef();
this.spriteFrames = null;
};
return n([ f ], e);
}(a.NormalNpc));
o.WuLinAssemblyHost = y;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/objects/NormalNpc": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/CrossServiceModel": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr",
"../../model3/ArenaTeamModel": "ArenaTeamModel"
} ],
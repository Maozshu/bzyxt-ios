CopyTrigger: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0476bHQfx5Hj53Uu6yuybuK", "CopyTrigger");
var i, n = this && this.__extends || (i = function(t, e) {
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
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.CopyTrigger = void 0;
var r = t("../../gui/uicomponents/Alert"), a = t("../../gameconfigs/LangMgr"), s = t("../../models/MultiPlayerModel"), l = t("../../models/CopyFightModel"), c = t("./EventTrigger"), p = t("../../gameconfigs/CFMgr"), h = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.x = 0;
e.y = 8;
return e;
}
e.prototype.execute = function() {
var t = Number(this._name.split(":")[0]), e = this.x, o = this.y;
p.getItem(t, "checkpoint") ? l.CopyFightModel.getIsOrEnterCopyMap(t) ? s.MultiPlayerModel.reqEnterCopyMap(t, e, o) : r.default.show(a.getText(3744)) : s.MultiPlayerModel.reqEnterCopyMap(t, e, o);
};
return e;
}(c.EventTrigger);
o.CopyTrigger = h;
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../models/CopyFightModel": "CopyFightModel",
"../../models/MultiPlayerModel": "MultiPlayerModel",
"./EventTrigger": "EventTrigger"
} ],
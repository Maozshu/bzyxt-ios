StackFirecrackerUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "26bdeknRUVNwo0ccPTsfQlx", "StackFirecrackerUI");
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
o.StackFirecrackerUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/Alert"), c = t("../../../scripts/models/SnowManModel"), p = t("../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../scripts/gameconfigs/CFMgr"), h = t("../../../scripts/gameconfigs/LangMgr"), u = t("../../../scripts/gui/uicomponents/UIComponent"), d = cc._decorator, g = d.ccclass, m = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/StackFirecrackerUI";
e.btnNode = null;
e.tipsNode = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.btnNode = this.getPathByNode("Bg/btnNode");
this.addButtonListen(this.btnNode, this, this.onStackCallBack);
this.tipsNode = this.getPathByNode("Bg/tipsBtn");
this.addButtonListen(this.tipsNode, this, this.onCallBackTip);
};
e.prototype.start = function() {
for (var t = c.SnowManModel.getFirecrackerItems(), e = 0; e < 3; e++) {
var o = this.getPathByNode("Bg/label" + (e + 1)), i = this.getPathByNode("Bg/label_" + (e + 1));
if (e < t.length) {
var s = l.getItem(t[e], "item");
o.getComponent(cc.Label).string = h.getText(s.Name);
var n = p.RoleBaseInfo.getItemNum(t[e]);
i.getComponent(cc.Label).string = n.toString();
} else {
o.active = !1;
i.active = !1;
}
}
};
e.prototype.onCallBackTip = function() {
a.default.show(h.getText(3127));
};
e.prototype.onStackCallBack = function() {
r.PopUpMgr.removePopUp(this.node);
c.SnowManModel.reqThrowFirecracker();
};
return n([ g ], e);
}(u.UIComponent));
o.StackFirecrackerUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/SnowManModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],
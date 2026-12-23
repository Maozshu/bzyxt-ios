ChatVideoOptionsUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "dfcebkFrOhOx7BYVEI65ODa", "ChatVideoOptionsUI");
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
o.ChatVideoOptionsUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gui/uicomponents/Alert"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/models/ChatVSFightModel"), h = t("../../../scripts/utils/EvName"), d = cc._decorator, u = d.ccclass, g = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/ChatVideoOptionsUI";
e.page = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.getPathByNode("toggleContainer").active = !1;
};
e.prototype.onToggle = function(t) {
if ("toggle2" == t.node.name) {
if (0 == p.ChatVSFightModel.roleUniqueId) {
c.default.show(a.getText(4520));
cc.find("toggleContainer/toggle1", this.node).getComponent(cc.Toggle).isChecked = !0;
} else if (0 == this.page) {
this.page = 1;
r.MessageCenter.dispatch(h.EvName.CHANGE_DIF_VIDEO_EVENT, 1);
}
} else if (1 == this.page) {
r.MessageCenter.dispatch(h.EvName.CHANGE_DIF_VIDEO_EVENT, 0);
this.page = 0;
}
};
n([ g ], e.prototype, "prefabName", void 0);
return n([ u ], e);
}(l.UIComponent);
o.ChatVideoOptionsUI = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/ChatVSFightModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],
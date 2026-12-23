DoubleBreakItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "94750AbXkVGbqETDO9b4e4l", "DoubleBreakItem");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../model3/ChatModelEx"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/mgrs/TimeMgr"), h = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nLabel = null;
e.lLabel = null;
e.cLabel = null;
e.tLabel = null;
e._t = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this._t = l.TimeMgr.getSTimestamp();
this.nLabel = this.getPathByNode("name").getComponent(cc.Label);
this.lLabel = this.getPathByNode("level").getComponent(cc.Label);
this.cLabel = this.getPathByNode("chance").getComponent(cc.Label);
this.tLabel = this.getPathByNode("time").getComponent(cc.Label);
var e = this.getPathByNode("btn_1"), o = this.getPathByNode("btn_2");
this.addButtonListen(e, this, this.onClick, 0);
this.addButtonListen(o, this, this.onClick, 1);
};
e.prototype.dataCh = function(t) {
this.data = t;
var e, o = this._t / 1e3 - t.ApplySendTime;
e = o <= 3600 ? c.getText(6015550).replace(/\[1\]/, "" + Math.ceil(o / 60)) : c.getText(6015551).replace(/\[1\]/, "" + Math.floor(o / 3600));
this.nLabel.string = t.ApplyRoleName;
var i = p.getItem(t.ApplySkillLevel, "level");
this.lLabel.string = c.getText(i.SkillEvaluate);
this.cLabel.string = t.SuccessRate + "%";
this.tLabel.string = e;
};
e.prototype.onClick = function(t) {
0 == t.node.tag1 ? a.ChatModelEx.reqAcceptDouble(this.data.ApplyUniqueId) : a.ChatModelEx.reqIgnoreDouble(this.data.ApplyUniqueId);
};
return n([ h ], e);
}(r.UIComponent);
o.default = u;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../model3/ChatModelEx": "ChatModelEx"
} ],
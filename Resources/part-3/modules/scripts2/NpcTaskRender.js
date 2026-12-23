NpcTaskRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "62667iBW7dB6YMXEHM2TKXP", "NpcTaskRender");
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
o.NpcTaskRender = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/utils/EvName"), p = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curData = {};
e.label = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.label = this.getPathByNode("sprite/label");
this.addButtonListen(this.node, this, this.onClickEvent);
};
e.prototype.onClickEvent = function() {
a.MessageCenter.dispatch(l.EvName.TASK_OPEN_EVENT, this.curData);
};
e.prototype.setName = function(t) {
this.curData = t;
var e = t.npcState, o = t.taskObj.TaskID, i = r.getText(o);
1 == e ? i = i.toString() + "[" + r.getText(1433) + "]" : 2 == e ? i = i.toString() + "[" + r.getText(1434) + "]" : 3 == e && (i = i.toString() + "[" + r.getText(1435) + "]");
this.label.getComponent(cc.Label).string = i;
};
return n([ p ], e);
}(c.UIComponent);
o.NpcTaskRender = h;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0
} ],
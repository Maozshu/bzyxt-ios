MyReputationUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f8f6ajJEmFJPKnZwuirFFYj", "MyReputationUI");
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
o.MyReputationUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/models/SchoolModel"), p = t("../../../scripts/gui/uicomponents/Alert"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "menpai/reputation";
e.labelNums = [];
e.backBtn = null;
e.tipsBtn = null;
e.content = null;
e.item = null;
e.schoolContribution = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.backBtn = this.getPathByNode("bg1/button");
this.addButtonListen(this.backBtn, this, this.onBackClick);
this.tipsBtn = this.getPathByNode("background/bg_002/B_explain");
this.addButtonListen(this.tipsBtn, this, this.onTispClick);
for (var e = 0; e < 8; e++) {
var o = this.getPathByNode("background/Bg/menpai_" + (e + 1) + "/label" + (e + 1));
this.labelNums.push(o);
}
this.content = this.getPathByNode("background/Bg/scrollview/view/content");
this.item = this.getPathByNode("item");
};
e.prototype.start = function() {
this.schoolContribution = l.SchoolModel.schoolTaskData.schoolContribution;
for (var t = [ [ 0, 0, 1 ], [ 0, 0, 1 ], [ 0, 0, 1 ], [ 0, 0, 1 ], [ 0, 0, 1 ], [ 0, 0, 1 ], [ 0, 0, 1 ], [ 0, 0, 1 ] ], e = 0; e < t.length; e++) {
this.schoolContribution[e + 1] && (t[e] = this.schoolContribution[e + 1]);
this.labelNums[e].getComponent(cc.Label).string = t[e][0];
this.addItem(t[e], e + 1);
}
};
e.prototype.onBackClick = function() {
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.onTispClick = function() {
var t = a.getText(6111), e = r.getSectLevelData(1, 2);
t = t.replace(/\[1\]/, e.need_pre);
e = r.getSectLevelData(1, 3);
t = t.replace(/\[2\]/, e.need_pre);
e = r.getSectLevelData(9, 2);
t = t.replace(/\[3\]/, e.need_pre);
p.default.show(a.getText(6006) + t);
};
e.prototype.addItem = function(t, e) {
var o = cc.instantiate(this.item);
o.active = !0;
this.content.addChild(o);
o.addComponent("MyReputationRenderUI").setData(t, e);
};
return n([ d ], e);
}(h.UIComponent);
o.MyReputationUI = u;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/SchoolModel": void 0
} ],
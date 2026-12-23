ChoosePaperRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d12d8lYQnVPrLaMaed2gf9z", "ChoosePaperRender");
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
o.ChoosePaperRender = void 0;
var r = t("../../../scripts/gui/uicomponents/Alert"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/models/ExaminationModel"), h = cc._decorator, d = h.ccclass, u = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.titleText = null;
e.proTxt = null;
e.icon = null;
e.wIcon = null;
e.lockState = -1;
e.paperId = -1;
e.reviewState = 0;
return e;
}
e.prototype.setData = function(t) {
this.data = t;
this.lockState = t.lockStatus;
this.paperId = t.paper;
var e = l.getItem(this.paperId, "paper"), o = c.getText(e.name);
if (this.data.hasOwnProperty("reviewStatus")) {
this.reviewState = this.data.reviewStatus;
this.reviewState && (o += c.getText(6381));
} else this.reviewState = 0;
this.titleText.string = o;
this.lockState ? this.icon.active = !0 : this.proTxt.string = this.data.rightCount + "/" + this.data.sumCount;
this.data.hasOwnProperty("doing") && (this.wIcon.active = !0);
};
e.prototype.onClickEvent = function() {
this.lockState ? r.default.show(c.getText(6403)) : p.ExamModel.getQuestionList(this.paperId, this.reviewState);
};
n([ u(cc.Label) ], e.prototype, "titleText", void 0);
n([ u(cc.Label) ], e.prototype, "proTxt", void 0);
n([ u(cc.Node) ], e.prototype, "icon", void 0);
n([ u(cc.Node) ], e.prototype, "wIcon", void 0);
return n([ d ], e);
}(a.UIComponent);
o.ChoosePaperRender = g;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/ExaminationModel": void 0
} ],
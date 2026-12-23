ChoosePaperUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3b566kdG9VA+K6L6IzltqFm", "ChoosePaperUI");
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
o.ChoosePaperUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/models/ExaminationModel"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = cc._decorator, d = h.ccclass, u = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemTemplate = null;
e.content = null;
e.bankId = -1;
e.prefabName = "Question/PaperList";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
};
e.prototype.start = function() {
c.ExamModel.getPaperList(this.bankId);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName.LOAD_PAPER_LIST, this.onGetPaperList, this);
r.MessageCenter.on(l.EvName.START_EXAMINATION, this.onStartExamination, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName.LOAD_PAPER_LIST, this.onGetPaperList, this);
r.MessageCenter.off(l.EvName.START_EXAMINATION, this.onStartExamination, this);
};
e.prototype.onGetPaperList = function(t, e) {
e.hasOwnProperty("currentQuestionsInfo") ? this.curData = e.currentQuestionsInfo : this.curData = {};
this.bankId = e.bankId;
this.papersData = e.questionsData;
this.content.removeAllChildren();
this.initializeData(this.papersData);
};
e.prototype.initializeData = function(t) {
this.content.removeAllChildren();
for (var e in t) {
var o = t[e];
if (this.curData.hasOwnProperty("paperId") && o.paper == this.curData.paperId) {
o.answerCount = this.curData.currentAnswerCount;
o.doing = !0;
}
var i = cc.instantiate(this.itemTemplate);
i.getComponent("ChoosePaperRender").setData(o);
this.content.addChild(i);
}
};
e.prototype.onStartExamination = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onBackBtn = function() {
a.PopUpMgr.removePopUp(this.node);
};
n([ u(cc.Node) ], e.prototype, "itemTemplate", void 0);
n([ u(cc.Node) ], e.prototype, "content", void 0);
return n([ d ], e);
}(p.UIComponent);
o.ChoosePaperUI = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/ExaminationModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],